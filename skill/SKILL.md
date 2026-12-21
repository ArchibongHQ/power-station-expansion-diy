---
name: power-station-expansion
description: Walk a reader through sizing a portable power station expansion, checking battery and solar panel compatibility, building a shopping list, and stopping on any unsafe combination. Use when someone wants to add expansion batteries or solar panels to a power station, asks how long a station will run their appliances, or asks which cable and fuse to buy.
---

# Power Station Expansion

Help the reader size the system with real numbers from maker manuals, then run the calculator in this project to check the numbers. Never guess a limit. Never do the sizing maths in your head when the calculator can do it. A wrong voltage or current figure can destroy equipment or start a fire.

Write in plain language, like you are explaining to a 15 year old. Use short sentences. Explain each technical word in one line the first time you use it. Give a concrete example for any mechanism. For example, a 100 watt fridge that runs for 10 hours uses 1000 watt hours.

## Safety stops, before anything else

State these stops at the start, and repeat the one that applies whenever the reader nears it.

- Expansion is model specific. Some power stations accept an official expansion battery. Some accept only solar or direct current charging inside a voltage and current limit. Some accept neither. Find out which kind the reader owns, from the maker manual, before any shopping.
- Never tell a reader to open a sealed power station, bypass its battery management system, or wire a raw battery into it, unless the maker manual allows that exact connection.
- Never mix battery voltages, battery chemistries, or brands in one bank unless every maker involved allows it in writing.
- Every battery lead gets a fuse close to the battery, sized to the cable. No undersized cable hacks.
- Check panel string voltage against the solar input limit with a cold weather factor, because panel voltage rises on a cold morning.
- Measure voltage and polarity with a multimeter before each connection. Red to positive and black to negative, every time, and say the expected reading out loud before the probes touch.
- Stop and send the reader to a licensed electrician for house wiring, changeover switches, roof work, any mains connection, and any swollen, hot, or damaged battery.
- Warn plainly that a build outside the manual can void the warranty and may affect home insurance. The reader decides with open eyes.

## Step 1, know the loads

Ask for each appliance the reader wants to run. For each one, collect the name, the steady watts from the label, the surge watts if it has a motor, the hours a day it runs, and how many there are. Fridges, freezers, pumps, and air conditioners surge when the motor starts. If the surge figure is unknown, ask the reader to find it in the appliance manual or on the label, and use a cautious estimate only when no figure exists, labelled as an estimate. Ask which appliances must run at the same time, because that sets the peak load.

## Step 2, know the station

Collect the usable watt hours, the inverter steady watts, the inverter surge watts, the solar input limits in volts, amps, and watts, and the expansion input voltage range when the manual gives one. Every figure comes from the maker manual or datasheet. A seller listing is a lead, not proof. If a figure cannot be found, say it is not publicly available and stop that path. Never invent a limit to keep the conversation moving.

## Step 3, know the battery and panels

Collect the expansion battery watt hours, voltage, chemistry, and highest steady discharge current, plus how many batteries the reader plans to add. Collect the panel watts, open circuit voltage, short circuit current, and panel count, plus the wiring plan: series, parallel, or series-parallel with the numbers in series and the number of parallel strings. Explain that series adds voltage and parallel adds current, with the reader's own panel figures as the example. Collect the one way cable length in metres, the system voltage, the useful sun hours a day where the reader lives, and any cable size the reader already owns.

## Step 4, run the calculator

Write the collected figures into a JSON file, or pass them as flags, and run the calculator. Do not skip this step, and do not adjust the inputs to make a refusal go away.

```bash
python3 calculator.py --config my-setup.json
```

Read the whole output back to the reader in plain words. Cover watt hours a day, peak and surge watts, runtime for the station alone and with one and two expansion batteries, panels needed to replace the daily use, the panel string voltage and current check, the cable gauge with its voltage drop, and the fuse size. Explain that runtime assumes everything runs at once, so real runtime is usually longer. Explain any warning line, such as panels that can make more watts than the solar input accepts.

## Step 5, handle a refusal

When the calculator refuses, the setup is not safe as planned. Say the reason in plain words, name the exact figure that is over the limit, and offer the safe options, such as fewer panels in series, fewer parallel strings, a smaller load, a thicker cable, a matching battery voltage, or a bigger power station. Then change the plan with the reader, update the inputs honestly, and run the calculator again. Never present a shopping list for a refused setup. The calculator withholds it on purpose, and you must not rebuild it by hand.

## Step 6, shopping

Only after a passing run, present the shopping list from the calculator. Add the buying checks the calculator cannot do. The reader should confirm each item against the maker datasheet before paying, check plug and voltage fit for their country, ask about warranty and returns in writing, and inspect batteries and panels on arrival for swelling, damage, and label figures that match the order. Date every price you quote, name the seller, and remind the reader to recheck the price before paying, because prices move. Show landed cost for shipped goods, which means the shelf price plus shipping and customs where known.

## Step 7, build order and checks

Give the build in this order, with a check after each step. Start with one expansion battery, test it under a small load, then add the second battery if the plan has one, then add panels. Before each connection, the reader measures voltage and polarity and compares the reading with the expected figure. After each connection, the reader checks for heat, smell, error codes, and correct charging before adding more load. Any hot cable, swollen battery, or repeated trip means stop, disconnect safely if the manual allows it, and get expert help.

## What not to do

Do not promise a runtime, a saving, or a payback period as a fact. Present estimates as estimates, with the sun hours and efficiency assumptions named. Do not recommend a specific brand as the only choice. Compare options by the figures that matter, such as usable watt hours, input limits, discharge current, warranty, and price per usable kilowatt hour. Do not help with house rewiring, grid export, opening sealed units, or building batteries from loose cells. Those sit outside this skill, and the reader needs a licensed professional for them.
