import copy
import json
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))

from calculator import calculate, choose_cable, format_report, parse_appliance  # noqa: E402


def base_config():
    return {
        "appliances": [
            {"name": "Lights", "watts": 10, "surge_watts": 10, "hours_per_day": 5, "quantity": 4},
            {"name": "Fridge", "watts": 100, "surge_watts": 600, "hours_per_day": 10, "quantity": 1},
            {"name": "Router", "watts": 10, "surge_watts": 10, "hours_per_day": 24, "quantity": 1},
        ],
        "station_usable_wh": 1000,
        "inverter_watts": 1000,
        "inverter_surge_watts": 2000,
        "expansion_battery_wh": 1000,
        "expansion_battery_count": 1,
        "expansion_battery_voltage": 48,
        "station_input_min_volts": 40,
        "station_input_max_volts": 60,
        "solar_max_volts": 100,
        "solar_max_amps": 20,
        "solar_max_watts": 1000,
        "panel_watts": 400,
        "panel_voc": 40,
        "panel_isc": 13,
        "panel_count": 2,
        "panel_wiring": "series",
        "voc_cold_factor": 1.0,
        "battery_voltage": 48,
        "battery_max_discharge_amps": 50,
        "cable_length_m": 2,
        "system_voltage": 48,
        "sun_hours": 5,
        "solar_efficiency": 0.75,
    }


class RuntimeTests(unittest.TestCase):
    def test_daily_peak_and_surge(self):
        result = calculate(base_config())
        self.assertEqual(result["daily_wh"], 1440)
        self.assertEqual(result["peak_watts"], 150)
        self.assertEqual(result["surge_watts"], 650)

    def test_runtime_station_one_and_two_expansion_batteries(self):
        result = calculate(base_config())
        self.assertAlmostEqual(result["runtime_hours"]["station_alone"], 1000 / 150)
        self.assertAlmostEqual(result["runtime_hours"]["with_one_expansion"], 2000 / 150)
        self.assertAlmostEqual(result["runtime_hours"]["with_two_expansion"], 3000 / 150)

    def test_panels_needed_rounds_up(self):
        result = calculate(base_config())
        # One sample panel gives 400 x 5 x 0.75 = 1500 watt hours a day.
        self.assertEqual(result["panels_needed"], 1)

    def test_parse_appliance_flag(self):
        item = parse_appliance("Fridge:100:600:10:1")
        self.assertEqual(item["name"], "Fridge")
        self.assertEqual(item["watts"], 100.0)
        self.assertEqual(item["quantity"], 1)


class PanelTests(unittest.TestCase):
    def test_series_adds_voltage(self):
        result = calculate(base_config())
        self.assertEqual(result["panel_string_volts"], 80)
        self.assertEqual(result["panel_string_amps"], 13)
        self.assertTrue(result["panel_check_ok"])

    def test_parallel_adds_current(self):
        config = base_config()
        config["panel_wiring"] = "parallel"
        result = calculate(config)
        self.assertEqual(result["panel_string_volts"], 40)
        self.assertEqual(result["panel_string_amps"], 26)
        self.assertFalse(result["panel_check_ok"])

    def test_series_parallel(self):
        config = base_config()
        config.update(panel_count=4, panel_wiring="series-parallel",
                      panels_in_series=2, parallel_strings=2,
                      solar_max_amps=30, solar_max_watts=2000)
        result = calculate(config)
        self.assertEqual(result["panel_string_volts"], 80)
        self.assertEqual(result["panel_string_amps"], 26)

    def test_cold_factor_can_push_voltage_over(self):
        config = base_config()
        config["voc_cold_factor"] = 1.3
        result = calculate(config)
        self.assertTrue(any("voltage" in r.lower() for r in result["refusals"]))


class CableTests(unittest.TestCase):
    def test_cable_choice_and_voltage_drop(self):
        cable = choose_cable(current_amps=20, length_m=5, system_voltage=48)
        self.assertGreaterEqual(cable["ampacity_amps"], cable["fuse_amps"])
        self.assertLessEqual(cable["voltage_drop_percent"], 3.0)
        self.assertGreater(cable["voltage_drop_volts"], 0)

    def test_long_run_needs_thicker_cable(self):
        short = choose_cable(current_amps=20, length_m=1, system_voltage=12)
        long = choose_cable(current_amps=20, length_m=15, system_voltage=12)
        self.assertGreater(long["mm2"], short["mm2"])

    def test_fuse_is_at_least_125_percent_of_current(self):
        cable = choose_cable(current_amps=20, length_m=2, system_voltage=48)
        self.assertGreaterEqual(cable["fuse_amps"], 25)


class RefusalTests(unittest.TestCase):
    def assert_refused(self, config, words):
        result = calculate(config)
        joined = " ".join(result["refusals"]).lower()
        for word in words:
            self.assertIn(word, joined)
        self.assertEqual(result["shopping_list"], [])
        self.assertIn("REFUSED", format_report(result))
        return result

    def test_panel_voltage_over_limit(self):
        config = base_config()
        config["panel_count"] = 3
        self.assert_refused(config, ["panel", "voltage"])

    def test_panel_current_over_limit(self):
        config = base_config()
        config["panel_wiring"] = "parallel"
        self.assert_refused(config, ["panel", "current"])

    def test_surge_over_inverter_surge(self):
        config = base_config()
        config["appliances"][1]["surge_watts"] = 5000
        self.assert_refused(config, ["surge", "inverter"])

    def test_peak_over_inverter_watts(self):
        config = base_config()
        config["appliances"].append(
            {"name": "Heater", "watts": 2000, "surge_watts": 2000,
             "hours_per_day": 1, "quantity": 1})
        self.assert_refused(config, ["peak", "inverter"])

    def test_battery_discharge_over_limit(self):
        config = base_config()
        config["battery_max_discharge_amps"] = 2
        self.assert_refused(config, ["discharge"])

    def test_cable_too_thin(self):
        config = base_config()
        config["cable_mm2"] = 1.5
        config["appliances"][1]["watts"] = 900
        config["inverter_watts"] = 2000
        config["inverter_surge_watts"] = 3000
        self.assert_refused(config, ["cable", "thin"])

    def test_mixed_battery_voltages(self):
        config = base_config()
        config["battery_voltages"] = [48, 24]
        self.assert_refused(config, ["mixed", "voltage"])

    def test_expansion_voltage_outside_station_input_range(self):
        config = base_config()
        config["expansion_battery_voltage"] = 24
        config["battery_voltage"] = 24
        config["system_voltage"] = 24
        self.assert_refused(config, ["expansion", "input range"])


class ShoppingAndCliTests(unittest.TestCase):
    def test_shopping_list_contents(self):
        result = calculate(base_config())
        joined = "\n".join(result["shopping_list"]).lower()
        for word in ["expansion battery", "solar panel", "cable", "fuse", "multimeter"]:
            self.assertIn(word, joined)

    def test_cli_json_config_and_exit_code(self):
        with tempfile.TemporaryDirectory() as tmp:
            path = Path(tmp) / "config.json"
            path.write_text(json.dumps(base_config()), encoding="utf-8")
            run = subprocess.run(
                [sys.executable, str(ROOT / "calculator.py"), "--config", str(path), "--json"],
                capture_output=True, text=True, timeout=30)
            self.assertEqual(run.returncode, 0, run.stderr)
            self.assertEqual(json.loads(run.stdout)["daily_wh"], 1440)

    def test_cli_refusal_exit_code_and_no_shopping_list(self):
        config = copy.deepcopy(base_config())
        config["panel_count"] = 9
        with tempfile.TemporaryDirectory() as tmp:
            path = Path(tmp) / "config.json"
            path.write_text(json.dumps(config), encoding="utf-8")
            run = subprocess.run(
                [sys.executable, str(ROOT / "calculator.py"), "--config", str(path)],
                capture_output=True, text=True, timeout=30)
            self.assertNotEqual(run.returncode, 0)
            self.assertIn("REFUSED", run.stdout)
            self.assertNotIn("Shopping list", run.stdout)

    def test_cli_appliance_flag(self):
        run = subprocess.run(
            [sys.executable, str(ROOT / "calculator.py"),
             "--appliance", "Lights:10:10:5:4",
             "--station-usable-wh", "1000", "--inverter-watts", "1000",
             "--inverter-surge-watts", "2000", "--json"],
            capture_output=True, text=True, timeout=30)
        self.assertEqual(run.returncode, 0, run.stderr)
        self.assertEqual(json.loads(run.stdout)["daily_wh"], 200)

    def test_report_file_only_when_asked(self):
        with tempfile.TemporaryDirectory() as tmp:
            report = Path(tmp) / "report.txt"
            run = subprocess.run(
                [sys.executable, str(ROOT / "calculator.py"),
                 "--appliance", "Lights:10:10:5:4",
                 "--station-usable-wh", "1000", "--inverter-watts", "1000",
                 "--report", str(report)],
                capture_output=True, text=True, timeout=30)
            self.assertEqual(run.returncode, 0, run.stderr)
            self.assertIn("watt hours a day", report.read_text(encoding="utf-8").lower())

    def test_invalid_input_raises(self):
        config = base_config()
        config["appliances"][0]["hours_per_day"] = 30
        with self.assertRaises(ValueError):
            calculate(config)


if __name__ == "__main__":
    unittest.main()
