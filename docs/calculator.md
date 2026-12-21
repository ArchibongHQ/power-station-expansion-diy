# Calculator

This calculator sizes a power station expansion before you spend money. You give it your appliances, your power station limits, your expansion battery, and your solar panels. It works out how much energy you use each day, how long the batteries run, how many panels replace the daily use, which cable and fuse fit, and what to buy. If a combination is unsafe, it refuses it, says why in plain words, and gives no shopping list.

The calculator is one Python file. It needs Python 3 and nothing else. It runs on your own computer, makes no network calls, sends no telemetry, and writes no files unless you ask for a report with the report flag.

## Safety first

Read this part before you connect anything. Expansion is model specific. Some power stations accept an official expansion battery. Some have an expansion port where a third party cable can join a separate battery, at warranty risk, because the station maker does not approve it. Some accept neither. Never feed a battery into a solar input. Never open a sealed power station. Never bypass its battery management system.

The calculator checks the numbers you type. It cannot see your real wiring. Check every limit in the maker manual for every device. Measure voltage and polarity with a multimeter before each connection. Put a fuse close to the battery on every battery lead. Stop and call a licensed electrician for house wiring, changeover switches, roof work, any mains connection, and any swollen, hot, or damaged battery.

## Words you need

A watt is how fast an appliance uses energy right now. A watt hour is one watt used for one hour. A fridge that uses 100 watts for 10 hours uses 1000 watt hours. Surge watts are the short burst a motor needs when it starts. Open circuit voltage, written as Voc on a panel label, is the panel voltage with nothing connected. Short circuit current, written as Isc, is the highest current the panel can give. Panels in series add their voltages. Panels in parallel add their currents.

## Run it

With a JSON file that holds all the inputs:

```bash
python3 calculator.py --config examples/example-delta-3-plus.json
```

With flags, one flag for each appliance, in the form name, watts, surge watts, hours a day, and quantity, joined with colons:

```bash
python3 calculator.py --appliance "Lights:10:10:5:4" --appliance "Fridge:100:600:10:1" --station-usable-wh 1000 --inverter-watts 1000 --inverter-surge-watts 2000
```

Add the json flag to get the result as JSON for another tool. Add the report flag with a path to also save the plain text report to that path. That report is the only file the calculator ever writes, and only when you ask.

The exit code is 0 when the setup passes. The exit code is 3 when the calculator refuses the setup. The exit code is 2 when an input is wrong or missing.

## Inputs

The JSON file and the flags use the same names. In the JSON file the names use underscores, for example station_usable_wh. On the command line the same name uses hyphens, for example station-usable-wh.

- appliances: a list of appliances. Each one has a name, watts, surge_watts, hours_per_day, and quantity.
- station_usable_wh: the usable watt hours inside the power station. Use the usable figure from the manual, not the headline figure, when the manual gives both.
- inverter_watts and inverter_surge_watts: the steady and surge ratings of the inverter.
- expansion_battery_wh and expansion_battery_count: the watt hours in one expansion battery, and how many you plan to add.
- expansion_battery_voltage and battery_voltages: the voltage of the expansion battery, and the voltage of every battery you plan to wire together. The calculator refuses mixed voltages.
- station_input_min_volts and station_input_max_volts: the input voltage range the station accepts for an expansion battery, from the manual.
- solar_max_volts, solar_max_amps, and solar_max_watts: the solar input limits of the station, from the manual.
- panel_watts, panel_voc, panel_isc, and panel_count: the panel label values and how many panels you plan to fit.
- panel_wiring: series, parallel, or series-parallel. For series-parallel, also give panels_in_series and parallel_strings. The two numbers multiplied must equal panel_count.
- voc_cold_factor: panel voltage rises on a cold morning. The default factor is 1.1, which adds ten percent. Use the factor from the panel datasheet for the coldest morning you expect.
- battery_voltage and battery_max_discharge_amps: the battery voltage and the highest steady discharge current the battery maker allows.
- cable_length_m: the one way cable length in metres, from the battery to the station. The calculator doubles it, because current travels out and back.
- cable_mm2: the cable size you already own or plan to buy, if you want it checked. The calculator refuses a cable that is too thin.
- system_voltage: the voltage of the battery side of the system.
- sun_hours: the useful sun hours a day where you live. Five is a fair starting guess in a sunny place. Use a local figure when you can.
- solar_efficiency: the share of panel energy that reaches your appliances after heat, dust, cable, and charging losses. The default is 0.75, which means three quarters gets through.

## Outputs

The report gives watt hours a day, peak watts, and surge watts. It gives runtime in hours for the station alone, with one expansion battery, and with two expansion batteries. Runtime here means every appliance runs at once at its steady watts, so real runtime is usually longer, because a fridge cycles on and off and you rarely run everything together. The report gives the panels needed to replace the daily use at your sun hours, the panel string voltage and current check, the cable gauge by current and length with the voltage drop, the fuse size, and a shopping list.

The fuse is at least 125 percent of the steady battery current, because a fuse that runs at its full rating all day can open for no fault. The cable must carry the fuse rating, and the voltage lost in the cable must stay at or below 3 percent of the system voltage. Cable sizes are in square millimetres of copper. If your shop sells cable by American wire gauge, convert with a chart from the cable maker and pick the thicker option when you land between sizes.

## Refusals

The calculator refuses, with a plain reason and no shopping list, when the panel string voltage is over the solar input limit, when the panel current is over the solar input limit, when the peak load is over the inverter rating, when the surge load is over the inverter surge rating, when the battery discharge current is over the battery limit, when the chosen cable is too thin for the current, when battery voltages are mixed, and when the expansion battery voltage is outside the station input range. Fix the named problem and run it again. Never work around a refusal by typing friendlier numbers.

## Example 1, EcoFlow DELTA 3 Plus build

Device limits are real, checked 21 December 2026. Loads, sun hours, and usable factors are labelled samples. Usable watt hours here are nameplate watt hours multiplied by 0.90 reserve and 0.88 inverter efficiency, a sample factor of 0.792. That gives 811 usable watt hours for the 1,024 watt hour station and 4,055 usable watt hours for one 5,120 watt hour external battery.

Run it with the first command above. The sample home uses 2,740 watt hours a day, peak 350 watts, surge 850 watts, inside the 1,800 watt inverter and 3,600 watt surge rating. Runtime with everything on is about 2.3 hours for the station alone, about 13.9 hours with one external battery, and about 25.5 hours with two. Two 400 watt panels replace the daily use at 5 sun hours and 0.75 efficiency. The example file checks one Renogy 400 watt panel on one solar port, Voc 39.4 volts and Isc 13.06 amps, inside the 60 volt, 15 amp, 500 watt port limit. Fit the second panel on the second port, never joined to the first. The battery discharge limit in the file is 50 amps, the WattLINK cable cap, not the battery limit.

## Example 2, BLUETTI Apex 200 build

Device limits are real, checked 21 December 2026, for the United States version. Loads, sun hours, and usable factors are labelled samples, with the same 0.792 sample factor. That gives 2,028 usable watt hours for the 2,560 watt hour station and 4,055 usable watt hours per external battery, with two external batteries in the plan.

Run it with this command:

```bash
python3 calculator.py --config examples/example-apex-200.json
```

The sample home uses 6,360 watt hours a day, peak 640 watts, surge 1,990 watts, inside the 3,200 watt inverter rating. Runtime with everything on is about 3.2 hours for the station alone, about 9.5 hours with one external battery, and about 15.8 hours with two. Three 580 watt panels replace the daily use at the sample sun and efficiency figures. The example wires three Jinko 580 watt class panels in series on the Apex 200 high voltage input, cold voltage about 173 volts and current 14.01 amps, inside the 280 volt, 16 amp, 2,000 watt United States input limit. Regional versions differ, so check your exact unit label and manual. The battery discharge limit in the file is 50 amps, the WattLINK cable cap.

In both examples the calculator cable size is a planning floor from load current. In a real build you still use the maker cable, 8 AWG WattLINK in the worked examples, and any thicker cable the battery or station maker demands. Terminals and maker rules matter as much as current.

## Tests

Run the full test suite from this folder:

```bash
python3 -m unittest discover -s tests -v
```

The tests cover runtime maths, panel checks, cable sizing, every refusal, the shopping list, the command line, and the report file.

## Limits

The calculator is a planning tool. It does not know your local electrical code, your cable insulation rating, your roof, or your weather. Its cable current values are conservative planning values, and your local code and the cable maker sheet win over them. It assumes every appliance runs at once for runtime, and it assumes your sun hours and efficiency guesses are honest. A passing result means the numbers fit each other. It does not mean the build is approved, safe in your home, or covered by any warranty.
