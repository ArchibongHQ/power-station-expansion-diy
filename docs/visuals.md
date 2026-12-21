# Visuals

Original vector drawings made for this guide. No external fonts or images. Each file carries a solid white card background, so text stays readable on light and dark page backgrounds. Text is sized to stay readable on a phone. Each SVG also carries a title and description inside the file for screen readers.

## 01-system-overview.svg

Alt text: System overview. Panels and grid charge the power station. An official expansion battery uses its dedicated port. A third party battery joins the expansion port with a fused cable, at warranty risk. The inverter feeds appliances. Every battery lead has a fuse.
Caption: The whole system in one picture. Panels and grid charge the batteries. The power station turns battery power into AC power for your appliances. Fuses protect every battery lead.
Text version: Solar panels feed the power station solar input, or a charge controller where the design uses one. The grid can also charge through the power station AC input where the manual allows it. The power station holds its own battery and the inverter. An official expansion battery connects to its dedicated port. A third party 51.2 volt battery joins the expansion port through a fused cable, at warranty risk, never through a solar input. Appliances plug into the power station AC outlets. Every battery lead carries a fuse or breaker close to the battery. Energy in each day must cover energy out each day, or the battery slowly empties.

## 02-watts-vs-watt-hours.svg

Alt text: Watts measure speed of energy use. Watt hours measure total energy. Sixty watts for five hours is three hundred watt hours.
Caption: Watts are speed. Watt hours are distance. A 100 watt load running for 5 hours uses 500 watt hours.
Text version: Watts measure how fast energy is being used at one moment. Watt hours measure how much energy was used over time. Watt hours equal watts multiplied by hours. Run time in hours equals usable watt hours divided by load watts.

## 03-runtime-one-two-batteries.svg

Alt text: Sample run time at 430 watts is about 9.4 hours with one sample battery and about 18.9 hours with two, after reserve and inverter loss.
Caption: Sample run times at a steady 430 watt load. One sample battery, then two, after reserve and inverter loss.
Text version: Sample battery 5,120 watt hours, 90 percent usable, 88 percent inverter efficiency, 430 watt load. One battery gives about 4,055 usable watt hours and about 9.4 hours. Two batteries give about 8,110 usable watt hours and about 18.9 hours. Refill energy also doubles.

## 04-three-expansion-paths.svg

Alt text: Path one official expansion battery, lowest risk. Path two third party battery on the expansion port, capped by cable current, warranty at risk. Path three hybrid inverter with rack battery, most capacity, electrician for house wiring.
Caption: The three paths. Official expansion battery, third party battery on the expansion port at warranty risk, and hybrid inverter with a rack battery.
Text version: Path one uses the maker expansion battery on its dedicated port, lowest risk and usually highest cost per kilowatt hour. Path two joins a third party battery to the expansion port with a fused cable, capped by cable current, with warranty at risk. Path three uses a hybrid inverter and rack batteries, with electrician help for house circuits. Cost, risk, and skill rise from path one to path three, and so does capacity.

## 05-panel-series-parallel.svg

Alt text: Series wiring adds voltage, sample 80 volts at 13 amps. Parallel wiring adds current, sample 40 volts at 26 amps. Check both MPPT limits.
Caption: Series wiring adds voltage. Parallel wiring adds current. Both add watts. The MPPT limit decides which mix is allowed.
Text version: Two sample panels, each 40 volts open circuit and 13 amps short circuit. In series they give about 80 volts and 13 amps. In parallel they give about 40 volts and 26 amps. A series string over the MPPT voltage limit can destroy the input. A parallel set over the MPPT current limit wastes capacity and may break maker rules.

## 06-cold-morning-voltage.svg

Alt text: Sample string voltage is 80 volts warm and about 84.5 volts on a cold morning, over a sample 84 volt MPPT limit. Check the coldest morning.
Caption: Panel voltage rises as temperature falls. Check string open circuit voltage at the coldest expected morning, not at noon.
Text version: Sample panel open circuit voltage 40 volts at 25 degrees Celsius, rising 0.28 percent per degree colder. At 5 degrees Celsius each panel gives about 42.2 volts, so two in series give about 84.5 volts, over a sample 84 volt limit. Label maths passes and the cold morning fails. Use the datasheet coefficient and your coldest realistic morning.

## 07-cable-fuse-sizing.svg

Alt text: Work out amps from watts divided by volts. Choose cable rated above working current. Choose fuse above normal current and below cable rating, placed close to the battery.
Caption: Size the cable for the current and length. Size the fuse to protect the cable. Put the fuse close to the battery.
Text version: Current in amps equals watts divided by volts, worked out at the lowest battery voltage in normal use. Choose a cable whose rated current is above working current with margin and whose voltage drop over the full run is small. Choose a fuse rated above normal working current and below the cable rating. If no fuse fits between those numbers, the cable is too thin. Place the fuse close to the battery terminal.

## 08-state-of-charge-matching.svg

Alt text: Charge or discharge batteries separately until states of charge are close within the maker allowed gap before paralleling. A full battery connected to an empty one pushes a damaging rush of current.
Caption: Match state of charge before paralleling. A full battery connected to an empty one pushes a damaging rush of current into it.
Text version: Sample batteries at 90 percent and 88 percent full are close. Bring both batteries to close states of charge separately, within the maker allowed gap, then connect through fused leads, measure voltage and polarity, and test with a small load before normal use.

## 09-decision-check-flowchart.svg

Alt text: Check the expansion path fits and warranty risk is accepted, output and surge cover loads, daily refill works, and the safety gate passes. Stop at the first no. If all yes, build one battery first and test.
Caption: The five minute decision check as a flowchart. Start at the top and stop at the first no.
Text version: Question one, does the manual allow this exact connection. If no, stop and choose another path. Question two, do output watts and surge cover your loads. If no, choose a bigger unit or stagger loads. Question three, can panels or grid refill the battery each day. If no, add charging or cut loads. Question four, does the safety gate pass on every line. If no, fix that line first. If all answers are yes, build stage one with one battery, then test.

## 10-nigeria-shopping-map.svg

Alt text: Nigeria shopping map. Pylontech batteries mainly for the hybrid path, Jinko panels, Fouani Nigeria and other sellers to check, imported landed cost comparison, and datasheet, warranty, and dated price before paying.
Caption: Nigeria shopping map in brief. The table in section 14 is the full version.
Text version: Battery need maps to Pylontech models, mainly for the hybrid path. Panel need maps to Jinko models. Seller to check includes Fouani Nigeria and other Nigerian sellers. Compare AliExpress, Amazon, and eBay by landed cost. Before paying, prove the datasheet, the warranty in Nigeria, and a dated price.
