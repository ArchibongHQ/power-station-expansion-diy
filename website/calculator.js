// Sizing calculator logic. Mirrors calculator.py in the repo root.
// No network calls. No telemetry. Nothing is stored.
(function (root) {
  "use strict";
  var CABLES = [
    [1.5, 12.1, 15], [2.5, 7.41, 20], [4, 4.61, 28], [6, 3.08, 36],
    [10, 1.83, 50], [16, 1.15, 66], [25, 0.727, 83], [35, 0.524, 103],
    [50, 0.387, 125], [70, 0.268, 160], [95, 0.193, 195], [120, 0.153, 230]
  ];
  var FUSE_SIZES = [5, 7.5, 10, 15, 20, 25, 30, 40, 50, 60, 80, 100, 125, 150, 200, 250];

  function num(config, key, def, exclusive) {
    var value = config[key] === undefined || config[key] === null ? def : config[key];
    if (value === undefined || value === null) return null;
    value = Number(value);
    if (!isFinite(value)) throw new Error(key + " must be a number.");
    if (exclusive && value <= 0) throw new Error(key + " must be more than 0.");
    if (!exclusive && value < 0) throw new Error(key + " must be at least 0.");
    return value;
  }
  function g(value) {
    return String(Math.round(value * 1000000) / 1000000);
  }
  function cleanAppliances(raw) {
    if (!raw || !raw.length) throw new Error("Give at least one appliance.");
    return raw.map(function (item) {
      var watts = num(item, "watts", null, true);
      var surge = num(item, "surge_watts", watts);
      var hours = num(item, "hours_per_day", 1);
      if (hours > 24) throw new Error("hours_per_day cannot be more than 24, because a day has 24 hours.");
      var quantity = Math.trunc(num(item, "quantity", 1));
      if (quantity < 1) throw new Error("quantity must be at least 1.");
      return { name: String(item.name || "Appliance"), watts: watts,
        surge_watts: Math.max(surge, watts), hours_per_day: hours, quantity: quantity };
    });
  }
  function chooseCable(currentAmps, lengthM, systemVoltage) {
    var fuse = null;
    for (var i = 0; i < FUSE_SIZES.length; i++) {
      if (FUSE_SIZES[i] >= currentAmps * 1.25) { fuse = FUSE_SIZES[i]; break; }
    }
    if (fuse === null) throw new Error("The current is too high for the fuse sizes in this tool. Stop and get a licensed electrician to design this.");
    for (var j = 0; j < CABLES.length; j++) {
      var mm2 = CABLES[j][0], resistance = CABLES[j][1], ampacity = CABLES[j][2];
      var drop = 2 * lengthM * currentAmps * resistance / 1000;
      var dropPercent = drop / systemVoltage * 100;
      if (ampacity >= fuse && dropPercent <= 3.0) {
        return { mm2: mm2, ampacity_amps: ampacity, fuse_amps: fuse,
          voltage_drop_volts: Math.round(drop * 1000) / 1000,
          voltage_drop_percent: Math.round(dropPercent * 100) / 100 };
      }
    }
    throw new Error("No cable in the table carries this current over this distance with a safe voltage drop. Shorten the run or raise the system voltage, and get expert help.");
  }

  function calculate(config) {
    var appliances = cleanAppliances(config.appliances);
    var dailyWh = 0, peakWatts = 0, surgeWatts = 0;
    appliances.forEach(function (a) {
      dailyWh += a.watts * a.hours_per_day * a.quantity;
      peakWatts += a.watts * a.quantity;
      surgeWatts += a.surge_watts * a.quantity;
    });
    var stationWh = num(config, "station_usable_wh", null, true);
    var inverterWatts = num(config, "inverter_watts", null, true);
    if (stationWh === null || inverterWatts === null) {
      throw new Error("Station usable watt hours and inverter watts are required.");
    }
    var inverterSurge = num(config, "inverter_surge_watts", inverterWatts);
    var expansionWh = num(config, "expansion_battery_wh", 0);
    var expansionCount = Math.trunc(num(config, "expansion_battery_count", 0));
    var batteryVoltage = num(config, "battery_voltage", null);
    var expansionVoltage = num(config, "expansion_battery_voltage", batteryVoltage);
    var systemVoltage = num(config, "system_voltage", batteryVoltage || expansionVoltage || 48, true);
    var cableLength = num(config, "cable_length_m", 2, true);
    var sunHours = num(config, "sun_hours", 5, true);
    var efficiency = num(config, "solar_efficiency", 0.75, true);
    if (efficiency > 1) throw new Error("solar_efficiency is a share from 0 to 1, for example 0.75.");

    var refusals = [], warnings = [];
    if (peakWatts > inverterWatts) {
      refusals.push("REFUSED: the peak load is " + g(peakWatts) + " watts, which is over the inverter rating of " + g(inverterWatts) + " watts. Run fewer appliances at once or use a bigger power station.");
    }
    if (surgeWatts > inverterSurge) {
      refusals.push("REFUSED: the surge load is " + g(surgeWatts) + " watts, which is over the inverter surge rating of " + g(inverterSurge) + " watts. A motor start can trip or damage the inverter, so remove that load or size up.");
    }
    var voltages = (config.battery_voltages || []).map(Number);
    if (batteryVoltage && expansionVoltage && batteryVoltage !== expansionVoltage) {
      voltages.push(batteryVoltage, expansionVoltage);
    }
    var unique = Array.from(new Set(voltages)).sort(function (a, b) { return a - b; });
    if (unique.length > 1) {
      refusals.push("REFUSED: mixed battery voltages were given (" + unique.map(function (v) { return g(v) + " volts"; }).join(", ") + "). Batteries of different voltages must never be wired together.");
    }
    var inputMin = num(config, "station_input_min_volts", null);
    var inputMax = num(config, "station_input_max_volts", null);
    if (expansionCount && expansionVoltage && (inputMin || inputMax)) {
      if ((inputMin && expansionVoltage < inputMin) || (inputMax && expansionVoltage > inputMax)) {
        refusals.push("REFUSED: the expansion battery is " + g(expansionVoltage) + " volts, which is outside the station input range of " + g(inputMin || 0) + " to " + g(inputMax || 0) + " volts. Use a battery inside the range in the maker manual.");
      }
    }
    var panelWatts = num(config, "panel_watts", null);
    var panelCount = Math.trunc(num(config, "panel_count", 0));
    var panelStringVolts = null, panelStringAmps = null, panelsNeeded = null;
    var panelCheckOk = true;
    if (panelWatts) panelsNeeded = Math.ceil(dailyWh / (panelWatts * sunHours * efficiency));
    if (panelCount) {
      var voc = num(config, "panel_voc", null, true);
      var isc = num(config, "panel_isc", null, true);
      if (voc === null || isc === null) throw new Error("Panel Voc and Isc are required when panels are chosen.");
      var wiring = String(config.panel_wiring || "series").toLowerCase().replace(/_/g, "-");
      var inSeries, strings;
      if (wiring === "series") { inSeries = panelCount; strings = 1; }
      else if (wiring === "parallel") { inSeries = 1; strings = panelCount; }
      else if (wiring === "series-parallel") {
        inSeries = Math.trunc(num(config, "panels_in_series", null));
        strings = Math.trunc(num(config, "parallel_strings", null));
        if (inSeries * strings !== panelCount) throw new Error("panels_in_series times parallel_strings must equal panel_count.");
      } else {
        throw new Error("panel_wiring must be series, parallel, or series-parallel.");
      }
      var coldFactor = num(config, "voc_cold_factor", 1.1, true);
      panelStringVolts = voc * inSeries * coldFactor;
      panelStringAmps = isc * strings;
      var solarMaxVolts = num(config, "solar_max_volts", null);
      var solarMaxAmps = num(config, "solar_max_amps", null);
      var solarMaxWatts = num(config, "solar_max_watts", null);
      if (solarMaxVolts && panelStringVolts > solarMaxVolts) {
        panelCheckOk = false;
        refusals.push("REFUSED: the panel string voltage is " + g(panelStringVolts) + " volts after the cold weather factor, which is over the solar input limit of " + g(solarMaxVolts) + " volts. Too much voltage can destroy the charge controller. Use fewer panels in series.");
      }
      if (solarMaxAmps && panelStringAmps > solarMaxAmps) {
        panelCheckOk = false;
        refusals.push("REFUSED: the panel string current is " + g(panelStringAmps) + " amps, which is over the solar input limit of " + g(solarMaxAmps) + " amps. Use fewer parallel strings.");
      }
      if (solarMaxWatts && panelWatts && panelWatts * panelCount > solarMaxWatts) {
        warnings.push("The panels can make " + g(panelWatts * panelCount) + " watts, which is over the solar input limit of " + g(solarMaxWatts) + " watts. The station will likely clip the extra power. Check the manual before you buy.");
      }
      if (panelsNeeded && panelCount < panelsNeeded) {
        warnings.push("You chose " + panelCount + " panels, but replacing the daily use needs about " + panelsNeeded + " panels at " + g(sunHours) + " sun hours a day.");
      }
    }
    var batteryCurrent = peakWatts / systemVoltage;
    var maxDischarge = num(config, "battery_max_discharge_amps", null);
    if (maxDischarge) {
      var perBattery = batteryCurrent / Math.max(expansionCount, 1);
      if (perBattery > maxDischarge) {
        refusals.push("REFUSED: each battery must give " + perBattery.toFixed(1) + " amps, which is over the battery discharge limit of " + g(maxDischarge) + " amps. Add a matching battery in parallel if the maker allows it, or run a smaller load.");
      }
    }
    var cable = chooseCable(batteryCurrent, cableLength, systemVoltage);
    var chosenMm2 = num(config, "cable_mm2", null);
    if (chosenMm2) {
      var match = CABLES.filter(function (c) { return c[0] === chosenMm2; })[0];
      if (!match) throw new Error("cable_mm2 must be a size in the table.");
      var chosenDrop = 2 * cableLength * batteryCurrent * match[1] / 1000;
      if (match[2] < cable.fuse_amps || chosenDrop / systemVoltage * 100 > 3.0) {
        refusals.push("REFUSED: the chosen cable is too thin. A " + g(chosenMm2) + " square millimetre cable is rated at " + g(match[2]) + " amps here, and this setup needs a " + g(cable.fuse_amps) + " amp fuse with a voltage drop at or below 3 percent. Use " + g(cable.mm2) + " square millimetre cable or thicker.");
      }
    }
    var runtime = {
      station_alone: stationWh / peakWatts,
      with_one_expansion: (stationWh + expansionWh) / peakWatts,
      with_two_expansion: (stationWh + 2 * expansionWh) / peakWatts
    };
    var shopping = [];
    if (!refusals.length) {
      if (expansionCount) shopping.push("Expansion battery, " + g(expansionWh) + " watt hours each: " + expansionCount);
      if (panelCount) {
        shopping.push("Solar panel, " + g(panelWatts) + " watts each: " + panelCount);
        shopping.push("MC4 connector pairs: " + (panelCount + 1));
      }
      var cableMetres = Math.ceil(cableLength * 2 * 1.1);
      shopping.push("Copper cable, " + g(cable.mm2) + " square millimetres: " + cableMetres + " metres (both cores, with spare)");
      shopping.push("Fuse, " + g(cable.fuse_amps) + " amps, with a fuse holder: 1");
      shopping.push("Cable lugs to fit the cable and terminals: 4");
      shopping.push("Multimeter that reads direct current volts and amps: 1");
      shopping.push("Heat shrink tubing and cable ties: 1 pack");
    }
    return {
      daily_wh: dailyWh, peak_watts: peakWatts, surge_watts: surgeWatts,
      runtime_hours: runtime, panels_needed: panelsNeeded,
      panel_string_volts: panelStringVolts, panel_string_amps: panelStringAmps,
      panel_check_ok: panelCheckOk,
      battery_current_amps: Math.round(batteryCurrent * 100) / 100,
      cable: cable, fuse_amps: cable.fuse_amps,
      warnings: warnings, refusals: refusals, shopping_list: shopping
    };
  }

  var api = { calculate: calculate, chooseCable: chooseCable, CABLES: CABLES, FUSE_SIZES: FUSE_SIZES };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.PowerStationCalculator = api;
})(typeof window !== "undefined" ? window : globalThis);
