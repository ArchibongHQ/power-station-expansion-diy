#!/usr/bin/env python3
"""Size a power station expansion and refuse unsafe combinations.

This tool runs on your own computer. It makes no network calls, sends no
telemetry, and writes no files unless you ask for a report with --report.
It checks the numbers you give it. It cannot check your real wiring, so
read the maker manual for every device before you connect anything.
"""

import argparse
import json
import math
import sys

# Copper cable sizes: (square millimetres, resistance in ohms per kilometre
# for one core, safe current in amps for a short enclosed run). The safe
# current values are conservative planning values. Your local electrical
# code and the cable maker sheet win over this table.
CABLES = [
    (1.5, 12.1, 15), (2.5, 7.41, 20), (4, 4.61, 28), (6, 3.08, 36),
    (10, 1.83, 50), (16, 1.15, 66), (25, 0.727, 83), (35, 0.524, 103),
    (50, 0.387, 125), (70, 0.268, 160), (95, 0.193, 195), (120, 0.153, 230),
]
FUSE_SIZES = [5, 7.5, 10, 15, 20, 25, 30, 40, 50, 60, 80, 100, 125, 150, 200, 250]


def _num(config, key, default=None, minimum=0.0, exclusive=False):
    value = config.get(key, default)
    if value is None:
        return None
    try:
        value = float(value)
    except (TypeError, ValueError):
        raise ValueError(f"{key} must be a number.")
    if exclusive and value <= minimum:
        raise ValueError(f"{key} must be more than {minimum:g}.")
    if not exclusive and value < minimum:
        raise ValueError(f"{key} must be at least {minimum:g}.")
    return value


def parse_appliance(text):
    """Parse one appliance flag in the form name:watts:surge:hours:quantity."""
    parts = [part.strip() for part in str(text).split(":")]
    if len(parts) < 2 or not parts[0]:
        raise ValueError("Each appliance needs at least a name and watts, "
                         "for example Lights:10:10:5:4.")
    parts += [""] * (5 - len(parts))
    try:
        watts = float(parts[1])
        surge = float(parts[2]) if parts[2] else watts
        hours = float(parts[3]) if parts[3] else 1.0
        quantity = int(float(parts[4])) if parts[4] else 1
    except ValueError:
        raise ValueError(f"Could not read the appliance numbers in: {text}")
    return {"name": parts[0], "watts": watts, "surge_watts": surge,
            "hours_per_day": hours, "quantity": quantity}


def _clean_appliances(raw):
    if not raw:
        raise ValueError("Give at least one appliance, in the JSON file or "
                         "with the --appliance flag.")
    cleaned = []
    for item in raw:
        if isinstance(item, str):
            item = parse_appliance(item)
        watts = _num(item, "watts", exclusive=True)
        surge = _num(item, "surge_watts", watts)
        hours = _num(item, "hours_per_day", 1.0)
        if hours > 24:
            raise ValueError("hours_per_day cannot be more than 24, because "
                             "a day has 24 hours.")
        quantity = int(_num(item, "quantity", 1, minimum=1))
        cleaned.append({"name": str(item.get("name", "Appliance")),
                        "watts": watts, "surge_watts": max(surge, watts),
                        "hours_per_day": hours, "quantity": quantity})
    return cleaned


def choose_cable(current_amps, length_m, system_voltage):
    """Pick the smallest copper cable that carries the current safely.

    The fuse is at least 125 percent of the steady current, because a fuse
    that runs at its full rating all day can open for no fault. The cable
    must carry the fuse rating, and the voltage lost in the cable must stay
    at or below 3 percent of the system voltage.
    """
    fuse = next((size for size in FUSE_SIZES if size >= current_amps * 1.25), None)
    if fuse is None:
        raise ValueError("The current is too high for the fuse sizes in this tool. "
                         "Stop and get a licensed electrician to design this.")
    for mm2, resistance, ampacity in CABLES:
        drop = 2 * length_m * current_amps * resistance / 1000
        drop_percent = drop / system_voltage * 100
        if ampacity >= fuse and drop_percent <= 3.0:
            return {"mm2": mm2, "ampacity_amps": ampacity, "fuse_amps": fuse,
                    "voltage_drop_volts": round(drop, 3),
                    "voltage_drop_percent": round(drop_percent, 2)}
    raise ValueError("No cable in the table carries this current over this "
                     "distance with a safe voltage drop. Shorten the run or "
                     "raise the system voltage, and get expert help.")


def calculate(config):
    """Return sizing results, warnings, refusals, and a shopping list."""
    appliances = _clean_appliances(config.get("appliances"))
    daily_wh = sum(a["watts"] * a["hours_per_day"] * a["quantity"] for a in appliances)
    peak_watts = sum(a["watts"] * a["quantity"] for a in appliances)
    surge_watts = sum(a["surge_watts"] * a["quantity"] for a in appliances)

    station_wh = _num(config, "station_usable_wh", exclusive=True)
    inverter_watts = _num(config, "inverter_watts", exclusive=True)
    inverter_surge = _num(config, "inverter_surge_watts", inverter_watts)
    expansion_wh = _num(config, "expansion_battery_wh", 0)
    expansion_count = int(_num(config, "expansion_battery_count", 0))
    battery_voltage = _num(config, "battery_voltage")
    expansion_voltage = _num(config, "expansion_battery_voltage", battery_voltage)
    system_voltage = _num(config, "system_voltage",
                           battery_voltage or expansion_voltage or 48, exclusive=True)
    cable_length = _num(config, "cable_length_m", 2, exclusive=True)
    sun_hours = _num(config, "sun_hours", 5, exclusive=True)
    efficiency = _num(config, "solar_efficiency", 0.75, exclusive=True)
    if efficiency > 1:
        raise ValueError("solar_efficiency is a share from 0 to 1, for example 0.75.")

    refusals = []
    warnings = []

    if peak_watts > inverter_watts:
        refusals.append(
            f"REFUSED: the peak load is {peak_watts:g} watts, which is over the "
            f"inverter rating of {inverter_watts:g} watts. Run fewer appliances "
            "at once or use a bigger power station.")
    if surge_watts > inverter_surge:
        refusals.append(
            f"REFUSED: the surge load is {surge_watts:g} watts, which is over the "
            f"inverter surge rating of {inverter_surge:g} watts. A motor start "
            "can trip or damage the inverter, so remove that load or size up.")

    voltages = config.get("battery_voltages") or []
    voltages = [float(v) for v in voltages]
    if battery_voltage and expansion_voltage and battery_voltage != expansion_voltage:
        voltages += [battery_voltage, expansion_voltage]
    if len(set(voltages)) > 1:
        refusals.append(
            "REFUSED: mixed battery voltages were given ("
            + ", ".join(f"{v:g} volts" for v in sorted(set(voltages)))
            + "). Batteries of different voltages must never be wired together.")

    input_min = _num(config, "station_input_min_volts")
    input_max = _num(config, "station_input_max_volts")
    if expansion_count and expansion_voltage and (input_min or input_max):
        if (input_min and expansion_voltage < input_min) or \
                (input_max and expansion_voltage > input_max):
            refusals.append(
                f"REFUSED: the expansion battery is {expansion_voltage:g} volts, "
                f"which is outside the station input range of "
                f"{input_min or 0:g} to {input_max or 0:g} volts. Use a battery "
                "inside the range in the maker manual.")

    # Solar panel string checks.
    panel_watts = _num(config, "panel_watts")
    panel_count = int(_num(config, "panel_count", 0))
    panel_string_volts = panel_string_amps = panels_needed = None
    panel_check_ok = True
    if panel_watts:
        per_panel_day = panel_watts * sun_hours * efficiency
        panels_needed = math.ceil(daily_wh / per_panel_day)
    if panel_count:
        voc = _num(config, "panel_voc", exclusive=True)
        isc = _num(config, "panel_isc", exclusive=True)
        wiring = str(config.get("panel_wiring", "series")).lower().replace("_", "-")
        if wiring == "series":
            in_series, strings = panel_count, 1
        elif wiring == "parallel":
            in_series, strings = 1, panel_count
        elif wiring == "series-parallel":
            in_series = int(_num(config, "panels_in_series", minimum=1))
            strings = int(_num(config, "parallel_strings", minimum=1))
            if in_series * strings != panel_count:
                raise ValueError("panels_in_series times parallel_strings must "
                                 "equal panel_count.")
        else:
            raise ValueError("panel_wiring must be series, parallel, or series-parallel.")
        cold_factor = _num(config, "voc_cold_factor", 1.1, exclusive=True)
        panel_string_volts = voc * in_series * cold_factor
        panel_string_amps = isc * strings
        solar_max_volts = _num(config, "solar_max_volts")
        solar_max_amps = _num(config, "solar_max_amps")
        solar_max_watts = _num(config, "solar_max_watts")
        if solar_max_volts and panel_string_volts > solar_max_volts:
            panel_check_ok = False
            refusals.append(
                f"REFUSED: the panel string voltage is {panel_string_volts:g} volts "
                f"after the cold weather factor, which is over the solar input "
                f"limit of {solar_max_volts:g} volts. Too much voltage can destroy "
                "the charge controller. Use fewer panels in series.")
        if solar_max_amps and panel_string_amps > solar_max_amps:
            panel_check_ok = False
            refusals.append(
                f"REFUSED: the panel string current is {panel_string_amps:g} amps, "
                f"which is over the solar input limit of {solar_max_amps:g} amps. "
                "Use fewer parallel strings.")
        if solar_max_watts and panel_watts and panel_watts * panel_count > solar_max_watts:
            warnings.append(
                f"The panels can make {panel_watts * panel_count:g} watts, which is "
                f"over the solar input limit of {solar_max_watts:g} watts. The station "
                "will likely clip the extra power. Check the manual before you buy.")
        if panels_needed and panel_count < panels_needed:
            warnings.append(
                f"You chose {panel_count} panels, but replacing the daily use needs "
                f"about {panels_needed} panels at {sun_hours:g} sun hours a day.")

    # Battery discharge and cable checks. Current equals watts divided by volts.
    battery_current = peak_watts / system_voltage
    max_discharge = _num(config, "battery_max_discharge_amps")
    if max_discharge:
        per_battery = battery_current / max(expansion_count, 1)
        if per_battery > max_discharge:
            refusals.append(
                f"REFUSED: each battery must give {per_battery:.1f} amps, which is "
                f"over the battery discharge limit of {max_discharge:g} amps. "
                "Add a matching battery in parallel if the maker allows it, "
                "or run a smaller load.")

    cable = choose_cable(battery_current, cable_length, system_voltage)
    chosen_mm2 = _num(config, "cable_mm2")
    if chosen_mm2:
        match = [c for c in CABLES if c[0] == chosen_mm2]
        if not match:
            raise ValueError("cable_mm2 must be a size in the table: "
                             + ", ".join(str(c[0]) for c in CABLES) + ".")
        drop = 2 * cable_length * battery_current * match[0][1] / 1000
        if match[0][2] < cable["fuse_amps"] or drop / system_voltage * 100 > 3.0:
            refusals.append(
                f"REFUSED: the chosen cable is too thin. A {chosen_mm2:g} square "
                f"millimetre cable is rated at {match[0][2]:g} amps here, and this "
                f"setup needs a {cable['fuse_amps']:g} amp fuse with a voltage drop "
                f"at or below 3 percent. Use {cable['mm2']:g} square millimetre "
                "cable or thicker.")

    runtime = {
        "station_alone": station_wh / peak_watts,
        "with_one_expansion": (station_wh + expansion_wh) / peak_watts,
        "with_two_expansion": (station_wh + 2 * expansion_wh) / peak_watts,
    }

    shopping = []
    if not refusals:
        if expansion_count:
            shopping.append(f"Expansion battery, {expansion_wh:g} watt hours each: "
                            f"{expansion_count}")
        if panel_count:
            shopping.append(f"Solar panel, {panel_watts:g} watts each: {panel_count}")
            shopping.append(f"MC4 connector pairs: {panel_count + 1}")
        cable_metres = math.ceil(cable_length * 2 * 1.1)
        shopping.append(f"Copper cable, {cable['mm2']:g} square millimetres: "
                        f"{cable_metres} metres (both cores, with spare)")
        shopping.append(f"Fuse, {cable['fuse_amps']:g} amps, with a fuse holder: 1")
        shopping.append("Cable lugs to fit the cable and terminals: 4")
        shopping.append("Multimeter that reads direct current volts and amps: 1")
        shopping.append("Heat shrink tubing and cable ties: 1 pack")

    return {
        "daily_wh": daily_wh, "peak_watts": peak_watts, "surge_watts": surge_watts,
        "runtime_hours": runtime, "panels_needed": panels_needed,
        "panel_string_volts": panel_string_volts,
        "panel_string_amps": panel_string_amps, "panel_check_ok": panel_check_ok,
        "battery_current_amps": round(battery_current, 2), "cable": cable,
        "fuse_amps": cable["fuse_amps"], "warnings": warnings,
        "refusals": refusals, "shopping_list": shopping,
    }


def format_report(result):
    """Write the result as plain sentences a beginner can follow."""
    lines = [
        f"Your appliances use {result['daily_wh']:g} watt hours a day.",
        f"If everything runs at once, the peak load is {result['peak_watts']:g} watts "
        f"and the surge load is {result['surge_watts']:g} watts.",
        f"Runtime with everything on: the station alone runs about "
        f"{result['runtime_hours']['station_alone']:.1f} hours, with one expansion "
        f"battery about {result['runtime_hours']['with_one_expansion']:.1f} hours, "
        f"and with two expansion batteries about "
        f"{result['runtime_hours']['with_two_expansion']:.1f} hours.",
    ]
    if result["panels_needed"] is not None:
        lines.append(f"Panels needed to replace the daily use: {result['panels_needed']}.")
    if result["panel_string_volts"] is not None:
        lines.append(
            f"The panel string check gives {result['panel_string_volts']:g} volts and "
            f"{result['panel_string_amps']:g} amps, and the check "
            f"{'passed' if result['panel_check_ok'] else 'failed'}.")
    cable = result["cable"]
    lines.append(
        f"The battery current is about {result['battery_current_amps']:g} amps. "
        f"Use copper cable of {cable['mm2']:g} square millimetres or thicker. "
        f"The voltage drop is about {cable['voltage_drop_volts']:g} volts, which is "
        f"{cable['voltage_drop_percent']:g} percent. Fit a {result['fuse_amps']:g} amp "
        "fuse close to the battery.")
    for warning in result["warnings"]:
        lines.append("Warning: " + warning)
    for refusal in result["refusals"]:
        lines.append(refusal)
    if result["refusals"]:
        lines.append("No shopping list is given for a refused setup. Fix the problem "
                     "above, then run the calculator again.")
    else:
        lines.append("Shopping list:")
        lines += [f"- {item}" for item in result["shopping_list"]]
    lines.append("These numbers use the values you gave. Check every limit in the "
                 "maker manual, and measure voltage and polarity with a multimeter "
                 "before you connect anything.")
    return "\n".join(lines) + "\n"


def build_parser():
    parser = argparse.ArgumentParser(
        description="Size a power station expansion and refuse unsafe combinations.")
    parser.add_argument("--config", help="Path to a JSON file with all the inputs.")
    parser.add_argument("--appliance", action="append", default=[],
                        help="One appliance as name:watts:surge:hours:quantity. "
                             "Repeat the flag for each appliance.")
    parser.add_argument("--json", action="store_true", help="Print the result as JSON.")
    parser.add_argument("--report", help="Also write the plain text report to this path.")
    numeric = [
        "station-usable-wh", "inverter-watts", "inverter-surge-watts",
        "expansion-battery-wh", "expansion-battery-count",
        "expansion-battery-voltage", "station-input-min-volts",
        "station-input-max-volts", "solar-max-volts", "solar-max-amps",
        "solar-max-watts", "panel-watts", "panel-voc", "panel-isc",
        "panel-count", "panels-in-series", "parallel-strings",
        "voc-cold-factor", "battery-voltage", "battery-max-discharge-amps",
        "cable-length-m", "cable-mm2", "system-voltage", "sun-hours",
        "solar-efficiency",
    ]
    for flag in numeric:
        parser.add_argument("--" + flag, type=float, default=None)
    parser.add_argument("--panel-wiring", choices=["series", "parallel", "series-parallel"])
    parser.add_argument("--battery-voltages",
                        help="Comma separated battery voltages, for example 48,48.")
    return parser


def main(argv=None):
    args = build_parser().parse_args(argv)
    config = {}
    if args.config:
        with open(args.config, encoding="utf-8") as handle:
            config = json.load(handle)
    for key, value in vars(args).items():
        if key in ("config", "appliance", "json", "report") or value is None:
            continue
        config[key] = value
    if args.appliance:
        config["appliances"] = [parse_appliance(item) for item in args.appliance]
    if args.battery_voltages:
        config["battery_voltages"] = [float(v) for v in args.battery_voltages.split(",")]
    try:
        result = calculate(config)
    except (ValueError, KeyError) as error:
        print(f"Input error: {error}", file=sys.stderr)
        return 2
    report = format_report(result)
    print(json.dumps(result, indent=2) if args.json else report, end="" if args.json else "")
    if args.json:
        print()
    if args.report:
        with open(args.report, "w", encoding="utf-8") as handle:
            handle.write(report)
    return 3 if result["refusals"] else 0


if __name__ == "__main__":
    sys.exit(main())
