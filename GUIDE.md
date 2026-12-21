# Power Station Expansion DIY

A plain language guide to help a homeowner add batteries and solar panels to a portable power station, so essential appliances run longer for less money than buying a bigger unit.

This guide is for beginners first. Sections marked **Advanced note** are extra detail for readers who already know the basics. You can skip every advanced note and still follow the main steps safely. Nothing in an advanced note replaces a safety rule in the main text.

Read the safety gate below before you buy anything. Then use the five minute decision check in section 1. If the check says stop, stop. A bigger power station, an official expansion battery, or a hybrid inverter system may be the right answer instead, and section 5 and section 12 explain how to compare them.

One honest warning about numbers in this guide. Device limits come from maker pages, manuals, and datasheets checked on 21 December 2026. Prices were checked on 21 December 2026, West Africa Time, and each price names its seller and stock state. Prices and stock move, so recheck every price before you pay. Where a fact could not be proved, this guide says not publicly available or not verified instead of guessing. Sample numbers are labelled as samples. Sample numbers teach the maths. They are not a promise about your home. Full research notes with sources sit in the docs folder of this repo.

## Safety gate: read this first, before you buy or connect anything

Connecting batteries, panels, and a power station can start a fire, damage equipment, void a warranty, or hurt you if it is done wrong. This gate comes first on purpose. Work through every point. If any point fails, do not connect anything until you have fixed it or a licensed electrician has taken over that part.

### 1. Compatibility comes before everything else

Expansion is specific to each model. There is no universal trick that fits every power station.

- Some power stations accept an official expansion battery made by the same maker. That is the safest path, because the maker designed the two units to work together.
- Some power stations have an expansion battery port. A third party cable can join a separate 51.2 volt battery to that port, as the two video examples in this guide show. That is not the same as maker approval. Neither BLUETTI nor EcoFlow approves that method in the documents checked for this guide, and the cable maker itself warns that warranty may be void. DC means direct current, the kind of electricity a battery gives out. Your wall sockets give AC, which means alternating current.
- Never feed an external battery into a solar input. A solar input expects a panel, which limits its own current. A battery can push very high current into a fault. No maker document checked for this guide approves a battery on a solar input, for any model named here. This guide does not teach that method.
- Some power stations accept neither. For those units, the honest answer is that expansion is not supported. Buy a bigger unit or move to a hybrid inverter system instead. Section 5 explains all three paths.

Never open a sealed power station. Never bypass its battery management system. The battery management system, often shortened to BMS, is the small computer inside a battery that watches voltage, current, and temperature and shuts the battery down before it is harmed. Bypassing it removes the main protection the battery has. Never wire a raw battery straight into a power station except through the expansion port with a fused cable made for that port, same chemistry, same nominal voltage, and voltage matched within 1 volt. Even then, the station maker does not approve the third party method in this guide, and warranty may be void. If that risk is not acceptable, choose the official battery or the hybrid path.

### 2. Check voltage, current, and polarity before every connection

Voltage is electrical pressure, measured in volts, shortened to V. Current is electrical flow, measured in amps, shortened to A. Polarity means which wire is positive and which wire is negative. Connecting positive to negative by mistake can destroy equipment in a second and can start a fire.

Before any connection, do these checks with a multimeter. A multimeter is a handheld meter that measures voltage, current, and whether a circuit is complete. A basic one is enough for the voltage checks in this guide.

1. Read the limit in the manual first. Write down the highest voltage the input accepts and the highest current it accepts. For the two worked examples in this guide, those limits are Apex 200 low voltage solar input 12 to 60 V, 25 A, 1,000 W, and high voltage solar input 60 to 280 V on the United States version, 16 A, 2,000 W and DELTA 3 Plus each solar port 11 to 60 V, 15 A, 500 W, 1,000 W total.
2. Set the multimeter to measure DC voltage, on a range higher than the voltage you expect. If the meter chooses its range by itself, that is fine.
3. Touch the red probe to the positive terminal and the black probe to the negative terminal. A positive reading means the polarity is as labelled. A negative reading means the wires are the other way round from what you thought. Stop and find out why before you connect anything.
4. Compare the measured voltage with the manual limit. The measured voltage must be inside the limit, with room to spare. For solar panels, the voltage rises on cold mornings, so section 8 and the cold morning visual explain why you must check the coldest expected morning and not just a sunny noon.
5. Only then make the connection, with the equipment switched off where the manual says to switch it off, and with no load running.

**Advanced note:** A battery voltage reading alone does not tell you the exact state of charge for every chemistry. State of charge means how full the battery is, shown as a percentage. Lithium iron phosphate batteries, shortened to LiFePO4, hold a fairly flat voltage through the middle of their range, so a small voltage difference there can still mean a large difference in fullness. Use the battery display or the maker app where one exists, and use voltage as a cross-check, not as the only measure.

### 3. Put a fuse or breaker on every battery lead

A fuse is a small part that melts and breaks the circuit if current goes too high. A breaker does the same job and can be reset after it trips. Every battery lead needs one, sized to protect the cable, and placed close to the battery terminal, so that almost the whole cable run is protected if the cable is damaged or shorted. A short circuit means positive and negative touch directly, which lets a very large current flow at once.

Size the fuse to the cable, not to your hopes. The fuse must trip before the cable overheats. Section 9 gives the method and a worked example. Never fit a bigger fuse to stop a fuse from blowing. A blowing fuse is a message that something is wrong. Find the fault.

### 4. Match battery chemistry and state of charge before paralleling

Paralleling means connecting two batteries so they work as one bigger battery. Only parallel batteries that the maker allows to be paralleled, of the same chemistry, the same nominal voltage, and close to the same state of charge. Nominal voltage means the headline voltage the battery is sold as, for example a battery sold as 48 V even though its real voltage moves a little above and below that as it charges and discharges.

If two batteries at very different states of charge are connected together, the fuller battery will try to charge the emptier one very fast. That rush of current can trip protection, damage connectors, or overheat cables. Charge or discharge each battery separately until their states of charge are close, within the gap the maker allows: For the WattLINK method, WattCycle directs a voltage gap of 1 V or less before connection, with both sides the same chemistry and nominal voltage. Charge both sides to full separately, let them rest, then measure with a multimeter. If the maker gives no allowed gap, ask the maker or a licensed electrician. Do not guess.

Never mix a damaged battery with a healthy one. Never mix batteries where the maker forbids mixing ages, models, or brands. If a battery is swollen, hot to the touch at rest, leaking, cracked, or smells sweet or chemical, stop. Move it away from anything that can burn if you can do so safely, do not charge it, do not connect it, and follow local guidance for damaged battery disposal. Call your local fire service if it is smoking, hissing, or getting hotter.

### 5. Check panel string voltage on the coldest expected morning

A panel string means panels wired in series, meaning the positive of one panel connects to the negative of the next, so their voltages add up. The input that panels connect to is usually controlled by an MPPT. MPPT means maximum power point tracking. It is the part of the power station or inverter that adjusts how it draws power from the panels to get the most energy from them, within its voltage and current limits.

Panel voltage rises when panels are cold. A string that is safely inside the MPPT limit on a warm afternoon can go over the limit on a cold, bright morning, before any load starts. Going over the voltage limit can destroy the MPPT. Section 8 shows the maths. Always check the coldest morning your location realistically gets, using the temperature figure on the panel datasheet: Jinko classes checked run from minus 0.24 to minus 0.28 percent per degree Celsius. Renogy 400 W is about minus 0.26 percent per degree Celsius. Your panel datasheet figure wins.

### 6. Place, ventilate, mount, and earth equipment properly

- Put batteries and the power station in a dry, shaded, ventilated place, off the floor where water could pool, away from cooking heat, and away from anything that can burn easily. Leave the air gaps the manual asks for: No single clearance figure covers every model here, so follow the manual for your exact unit, keep vents and fans unblocked, and place IP20 rack batteries indoors in a dry ventilated space on a non combustible surface, away from bedrooms and escape routes where possible, with a smoke alarm in the room.
- Keep water away from every terminal, connector, and cable joint. Outdoor connectors must be the weatherproof type the maker specifies, fully clicked together, and not lying in puddles.
- Mount panels so wind cannot lift them, using rails and fixings rated for the panel size and your roof or ground frame. Roof work is a stop point for most beginners. See point 7 below.
- Earthing means connecting metal frames and equipment to the earth so a fault current has a safe path instead of passing through a person. Follow the maker instructions and your local electrical code for earthing panel frames and any metal rack. If you are not sure, that is electrician work.
- Surge protection guards against a sudden voltage spike, for example from lightning nearby or a grid fault. Fit the surge protection the maker and local code call for on panel cables and on any grid charging connection: Bond panel frames, rails, and metal rack parts together and earth them as one system with the house earth, never a separate isolated rod. Fit a DC surge device sized above string cold voltage with short leads, and an AC surge device at the distribution board where grid surges are common. Device type selection belongs to a licensed electrician.

### 7. Know the stop points where a licensed electrician takes over

Stop and call a licensed electrician for any of these:

- Any work on house wiring, including a changeover switch. A changeover switch is the switch that moves your house circuits between grid power and backup power. It must be fitted so backup power can never feed back into the grid, where it could kill a line worker who thinks the line is dead.
- Any mains connection, meaning any connection to the fixed wiring of the house, a consumer unit, or a distribution board.
- Roof work you cannot do safely from a proper platform, and any panel mounting that changes the roof structure.
- Any swollen, hot, damaged, or unknown-history battery.
- Any fault you cannot explain, any repeated fuse blowing, any hot cable, and any burning smell.
- Anything your local electrical code reserves for a licensed person. Codes differ by country and sometimes by state or city. The Nigeria section in section 14 names the Nigerian position: Fixed systems, house wiring, earthing, and changeover switches belong to a licensed electrician. Check current Nigerian Electricity Management Services Agency rules and your distribution company requirements before a fixed install. Exact code text was not verified for this guide, so no code clause is quoted.

### 8. Warranty and insurance, in plain words

Connecting equipment in a way the manual does not allow can void the warranty, meaning the maker can refuse free repair or replacement. It can also affect home insurance if a fire starts from an unapproved setup. Read the warranty terms before you connect anything: EcoFlow warranty words exclude damage from third party accessories. BLUETTI warranty words exclude unauthorised modification and use outside the manual, and the Nigeria page limits warranty to the country of purchase. WattCycle warns its kit may void the station warranty. Official expansion keeps the warranty path clean. Keep receipts, manuals, and photos of your setup. If the maker offers an official expansion battery, weigh its price against the warranty risk of an unofficial path. Section 5 makes that comparison honestly.

### The safety gate in one list

Before you connect anything, you should be able to say yes to every line:

- My exact model allows this exact connection, and I have read that in the manual.
- I have measured voltage and polarity with a multimeter, and both are inside the manual limits.
- Every battery lead has a fuse or breaker sized to its cable, close to the battery.
- Batteries I will parallel match in chemistry, nominal voltage, and state of charge, and the maker allows them to be paralleled.
- My panel string voltage is inside the MPPT limit on the coldest expected morning, not just at noon.
- Equipment sits dry, ventilated, and away from heat and anything that burns easily.
- Nothing in my plan needs house wiring, mains work, or unsafe roof work by me.
- I understand the warranty and insurance position, and I accept it with open eyes.

If any line is a no, fix that line first. The rest of this guide assumes this gate is passed.

![Decision check flowchart](visuals/09-decision-check-flowchart.svg)

Caption: The five minute decision check as a flowchart. Start at the top and stop at the first no.
Text version: The same check is written out in section 1, and the safety gate above is the written version of the stop points.

## 1. Start here: is expansion right for you

This section is a five minute decision check. Answer honestly. Each question tells you what to do with your answer.

**Question 1: Does your power station support any expansion path at all?** Check the manual for an official expansion battery, check whether a third party expansion port cable exists for your exact model, and decide whether you accept the warranty risk. If it supports neither, expansion is not right for you. Read section 12 and compare buying a bigger unit with moving to a hybrid inverter system. A hybrid inverter is a box that can charge batteries from panels and from the grid, and turn battery power into AC power for your home. It is the usual heart of a fixed home solar system.

**Question 2: Is your problem run time, or is it power?** Run time means how long your appliances run before the battery is empty. Power means how much your appliances draw at one moment, measured in watts. Adding a battery mainly adds run time. It does not raise the highest watts your power station can deliver at once, unless the maker says the official expansion battery does that for your model: Apex 200 rises from 3,200 W to 3,600 W only with a compatible official expansion battery or supported input condition. Third party batteries did not unlock 3,600 W in video one. DELTA 3 Plus output stays at 1,800 W continuous. Example: if your power station trips when the fridge and the washing machine start together, a bigger battery will not fix that trip. You need a unit with a higher output rating, or you need to run those appliances at different times. Section 3 explains watts and surge so you can tell the two problems apart.

**Question 3: Can you charge the extra battery back up each day?** A bigger battery that you cannot refill is just a heavier empty box after the first day. Add up your daily energy use in section 3, then check in section 4 and section 8 whether your panels and charging hours can replace that energy on a normal day, and on a cloudy day. If they cannot, plan more panels, more grid charging, or smaller loads before you plan a second battery.

**Question 4: Is the total cost actually lower than the alternatives?** Price the whole path, not just the battery. Cables, fuses, connectors, mounting, delivery, and possible electrician time all count. Section 11 and section 12 show payback maths and a five year comparison against buying bigger, a hybrid inverter system, a generator, and doing nothing.

**Question 5: Are you willing to do the checks every time?** Expansion done safely means measuring before connecting, keeping terminals clean and tight, and checking cables and temperatures after the first runs. If that sounds like more than you want, choose the official expansion battery path or a professionally installed hybrid system. There is no shame in that choice. It is often the wise one.

### When not to do it

Do not expand, or pause until you have help, if any of these is true:

- Your manual forbids the connection you are planning, or says nothing about it and the maker will not confirm it in writing.
- Your loads need more watts at once than your power station can deliver, even with a full battery.
- You cannot refill the bigger battery on a normal day, and you have no plan to add panels or charging.
- The only place for the battery is hot, wet, cramped, or next to cooking fuel or other fire risks.
- The battery you are offered has no datasheet, no maker name, no warranty, or a price far below every other seller. Section 15 explains how to spot a fake or unsafe battery.
- The plan needs house wiring changes and you have no licensed electrician booked.
- Your existing power station battery is already weak, swollen, or shutting down early. Expanding a failing unit wastes money. Replace or repair first.

### The two worked examples in this guide

This guide teaches the method through two worked examples, then gives you the formulas to run your own numbers.

Example 1 is a BLUETTI Apex 200 power station expanded with a WattCycle cable and two rack batteries, each sold as 5.12 kilowatt hours. A kilowatt hour, shortened to kWh, is 1,000 watt hours. Watt hours are explained in section 3. The exact model names, limits, and steps for this example are proven from the maker manuals at integration: BLUETTI Apex 200, 2,560 Wh, 3,200 W continuous on its own, 5,400 W lifting power, solar inputs as stated in section 6. Apex 300 is a different model with different limits, and the video uses it only as a comparison and Two WattCycle 51.2 V, 100 Ah, 5,120 Wh rack batteries joined in parallel, one WattLINK P090D cable to the Apex 200 expansion port, 8 AWG, about 1 metre, 50 A both ways, 80 A fuse. Exact rack battery version in the video is not verified from captions. This example came from a video credited in section 18: Power Stations Are RIPPING You Off. That ENDS Right Now! Bluetti Apex 200 Hack, by There's A Trick For That. Steps credited at 3:50, 6:22, 7:02, and 8:51 in this guide.

Example 2 is an EcoFlow Delta 3 Plus power station expanded with a WattCycle battery and cable kit, with Renogy solar panels. The exact model names, limits, and steps are proven from the maker manuals at integration: EcoFlow DELTA 3 Plus, 1,024 Wh, 1,800 W continuous, 3,600 W surge, two solar ports each 11 to 60 V, 15 A, 500 W, WattCycle 51.2 V, 100 Ah, 5,120 Wh lithium iron phosphate battery with WattLINK XT150 style cable, 8 AWG, about 1 metre, 50 A both ways, 80 A fuse in the current version. Check the fuse printed on the cable you receive, and Renogy 400 W rigid panel, model family RSP400DCT, label Voc 39.4 V and Isc 13.06 A, two panels, one per solar port. This example also came from a video credited in section 18: EcoFlow Hates Me For Showing You This, by Footprint Hero with Alex Beale. Steps credited at 6:29, 8:17, 9:11, and 11:13 in this guide.

A side by side comparison of the two examples sits in section 6, after you know how to read the numbers. One example suits a smaller load set and the other suits a bigger load set, and the table shows why, using proven figures only: Example 1 is the larger build: 3,200 W output, 12,800 Wh nameplate with two rack batteries, 3,000 W solar input. Example 2 is the smaller build: 1,800 W output, 6,144 Wh nameplate with one external battery, 1,000 W solar input, and two rigid panels shown working. Load size decides which fits, not battery size alone.

## 2. The idea in one picture

![System overview](visuals/01-system-overview.svg)

Caption: The whole system in one picture. Panels and grid charge the batteries. The power station turns battery power into AC power for your appliances. Fuses protect every battery lead.
Text version: Solar panels feed the power station solar input, or a charge controller where the design uses one. The grid can also charge through the power station AC input where the manual allows it. The power station holds its own battery and the inverter, which is the part that turns DC battery power into AC power for appliances. An official expansion battery connects to its dedicated port. A third party 51.2 volt battery joins the expansion port through a fused cable, at warranty risk, never through a solar input. Appliances plug into the power station AC outlets, or into house circuits only through electrician fitted wiring. Every battery lead carries a fuse or breaker close to the battery.

Here is what each part does, in plain words.

- **Solar panels** turn sunlight into DC electricity. Their rating in watts is the power they make under strong standard sunlight in a test lab. Real output is lower when the sun is weak, the panel is hot, dusty, shaded, or facing away from the sun.
- **The power station** is a box that holds a battery, an inverter, charging electronics including an MPPT for panels, outlets, and protection. Portable means you can carry it and plug appliances straight into it.
- **The inverter** turns DC from the battery into AC for appliances. It has a continuous rating, the watts it can deliver all the time, and a surge rating, the higher watts it can deliver for a short moment when a motor starts. Section 3 explains surge with a fridge example.
- **An official expansion battery** is an extra battery from the same maker, made to connect to a dedicated port. The power station knows it is there and manages charging and discharging as one system.
- **An external battery** is a separate battery, often a rack battery, meaning a flat rectangular battery made to slide into a rack or stack neatly. In the two video examples, a WattCycle cable links the external battery to the power station. Whether that link is allowed, and how fast it can charge or discharge, depends on the input limits in the manual. That cap is the single most important number in this kind of expansion, and section 5 explains it with maths.
- **Cables and connectors** carry current between parts. A cable that is too thin for the current gets hot and wastes energy as heat. MC4 connectors are the common weatherproof plug pair used on solar panels. Section 9 covers sizing and the full shopping list.
- **Fuses and breakers** break the circuit when current goes too high, before cables overheat. They are cheap. Fires are not.
- **Loads** are everything you plug in: lights, fans, a television, a router, a fridge, and so on. Section 3 turns your loads into numbers.

Energy flows in a loop each day. Panels and possibly the grid put energy in. The battery stores it. The inverter takes it out as AC power for loads. Expansion adds storage, and usually adds panels too, so the loop can carry more hours of loads each day. If energy out each day is bigger than energy in each day, the battery slowly empties no matter how big it is. That one sentence decides most expansion plans.

## 3. Know your loads: watts, watt hours, and surge

![Watts against watt hours](visuals/02-watts-vs-watt-hours.svg)

Caption: Watts are speed. Watt hours are distance. A 100 watt load running for 5 hours uses 500 watt hours.
Text version: Watts measure how fast energy is being used at one moment. Watt hours measure how much energy was used over time. Watt hours equal watts multiplied by hours. A battery capacity in watt hours tells you how much energy it stores. Dividing stored watt hours by load watts gives run time in hours, before losses.

### The two words that decide everything

A **watt**, shortened to W, is a rate. It says how fast energy is flowing right now. A 60 W fan draws energy at a rate of 60 watts while it runs.

A **watt hour**, shortened to Wh, is an amount. It says how much energy was used or stored. That 60 W fan running for 5 hours uses 60 multiplied by 5, which is 300 Wh.

A **kilowatt hour**, shortened to kWh, is 1,000 Wh. Electricity bills usually use kWh. A battery sold as 5.12 kWh stores 5,120 Wh before losses and before any reserve you keep.

Think of water. Watts are how fast water flows from a tap. Watt hours are how much water landed in the bucket. Battery size is bucket size. Run time is bucket size divided by flow rate. A bigger bucket helps only if the tap, meaning your panels and charging, can refill it.

### Surge: the short, hard push when a motor starts

Motors draw extra power for a short moment when they start. This is surge, also called start up draw. A fridge that runs at a sample 120 W may pull several times that for a second or less when its compressor starts. The inverter surge rating must cover the biggest surge that can happen while other loads are already running, or the power station will trip and switch off to protect itself.

Sample numbers, labelled as samples: suppose lights and a television already draw 150 W, and a fridge surges to 900 W at start up. The inverter must handle 150 plus 900, which is 1,050 W for that moment, even though the steady load after start up is only 150 plus 120, which is 270 W. Check your fridge label or manual for its start up figure where one is given, and check your power station surge rating and how long it can hold that surge: Apex 200 lifting power is 5,400 W on the maker page, with timed surge bands not verified. DELTA 3 Plus surge is 3,600 W. itel surge claims conflict across sellers, so plan on continuous watts only for itel models.

### The appliance table: sample numbers to start from

The table below uses sample numbers so you can learn the method. Your appliances will differ. Read the watts on each appliance label, or measure with a plug in power meter where you can. A plug in power meter sits between the wall socket and the appliance and shows watts now and watt hours over time. It is the most honest way to size a fridge, because a fridge cycles on and off.

| Appliance | Sample running watts | Sample surge watts | Sample hours a day | Sample watt hours a day |
| --- | ---: | ---: | ---: | ---: |
| LED light bulb, each | 10 | 10 | 6 | 60 |
| Ceiling or standing fan | 60 | 90 | 8 | 480 |
| Television | 80 | 80 | 5 | 400 |
| Wi-Fi router | 10 | 10 | 24 | 240 |
| Laptop, while charging and in use | 60 | 60 | 6 | 360 |
| Fridge, average over the day | 60 average | 900 at start | 24 | 1,440 |
| Freezer, average over the day | 80 average | 1,000 at start | 24 | 1,920 |
| Washing machine, per load | 500 average while running | 1,200 at motor start | 1 | 500 |
| Water pump | 750 | 2,000 at start | 0.5 | 375 |
| Air conditioner, small inverter type | 900 | 1,200 | 6 | 5,400 |
| Phone charging, each | 10 | 10 | 3 | 30 |

How to read the fridge row: a fridge compressor does not run all day. It runs, rests, and runs again. The average watts over 24 hours is what decides energy use, while the surge watts decide whether the inverter trips at start up. Sample: if the compressor draws 120 W while running and runs about half the time, the average is about 60 W, and 60 multiplied by 24 is 1,440 Wh a day. Your fridge, your room temperature, and how often the door opens will move that number a lot. Measure yours over at least one full day if the fridge matters to your plan.

### A worked home example with sample numbers

Sample home, labelled as a sample: four LED bulbs, two fans, one television, one router, one laptop, and one fridge. No air conditioner, no water pump, no washing machine on backup power.

- Four bulbs: 4 multiplied by 60 Wh is 240 Wh a day.
- Two fans: 2 multiplied by 480 Wh is 960 Wh a day.
- Television: 400 Wh a day.
- Router: 240 Wh a day.
- Laptop: 360 Wh a day.
- Fridge: 1,440 Wh a day.
- Total: 240 plus 960 plus 400 plus 240 plus 360 plus 1,440 is 3,640 Wh a day, which is 3.64 kWh a day.

Peak steady watts in the evening sample: bulbs 40 W, fans 120 W, television 80 W, router 10 W, laptop 60 W, fridge running 120 W. Total 430 W. Add fridge surge at start up instead of its running watts: 430 minus 120 plus 900 is 1,210 W for that moment. So this sample home needs an inverter that can run about 430 W steadily and surge past about 1,210 W, and storage and daily charging that can cover about 3,640 Wh a day. Section 4 turns that into one battery and two battery run times.

Write your own table the same way. Be honest about hours. The most common sizing mistake is counting the fridge and forgetting the router that never sleeps, the fans that run all night, and the television hours that grow when power is reliable.

**Advanced note:** Some loads draw a small standby power even when they look off, for example a television waiting for its remote or a charger left plugged in. Each one is small. Ten of them all day can add up to a few hundred watt hours. A plug in power meter finds them in an evening of checking.


## 4. Duration coverage: how long one battery and two batteries run your loads

![Runtime with one and two batteries](visuals/03-runtime-one-two-batteries.svg)

Caption: Sample run times at a steady 430 watt load. One sample battery, then two, after reserve and inverter loss. Your numbers will differ. The formula below is what matters.
Text version: Usable energy equals stored energy multiplied by the usable fraction, multiplied by inverter efficiency. Run time in hours equals usable energy in watt hours divided by load in watts. Doubling stored energy doubles run time at the same load, if charging and discharge limits allow it.

### The three discounts between the label and your appliances

A battery label gives stored energy. Three discounts apply before that energy reaches your appliances.

1. **Depth of discharge** means how much of the battery you plan to use before recharging. Using 90 percent and keeping 10 percent in reserve is gentler on many batteries and leaves a safety margin. The maker may set a limit in the battery management system, and the manual may recommend a working range: Pylontech usable energy is stated at 95 percent depth of discharge in datasheet material. For the worked examples no maker reserve figure was verified, so sample maths keeps 10 percent in reserve and labels it a sample. Sample maths below uses 90 percent usable. Replace it with your manual figure.
2. **Inverter loss** means the inverter wastes some energy as heat while turning DC into AC. Sample maths below uses 88 percent efficiency, meaning 88 Wh reaches appliances for every 100 Wh taken from the battery. Your manual may state an efficiency figure: No maker inverter efficiency figure was verified for the worked examples, so sample maths uses 88 percent and labels it a sample. Measure your own unit with a steady load if run time planning is critical. Small loads often run at lower efficiency than large loads, because the inverter uses some power just being awake.
3. **Self consumption** means the power station itself uses energy while it is on, even with nothing plugged in, for its screen, fans, and electronics. Over a long night at a small load, this can matter. Where the maker states it, the figure is: Not publicly available for the worked examples in the material checked. Measure your unit overnight with no loads if small load run time matters to you.

### The formula

Usable watt hours equals stored watt hours multiplied by usable fraction multiplied by inverter efficiency.

Run time in hours equals usable watt hours divided by load watts.

Daily energy check: if your loads use more watt hours a day than your panels and grid charging put back a day, run time maths for one day will look fine and the system will still empty over several days. Always run both checks: run time from full, and daily energy in against daily energy out.

### Worked example with labelled sample numbers

Sample numbers, labelled as samples. Sample battery: 5,120 Wh stored, which is the 5.12 kWh size used in example 1, used here only as a sample size. Sample usable fraction: 90 percent. Sample inverter efficiency: 88 percent. Sample steady load: 430 W, the evening load from section 3.

One sample battery: 5,120 multiplied by 0.90 is 4,608 Wh. Then 4,608 multiplied by 0.88 is about 4,055 Wh usable at the outlets. Run time at 430 W is 4,055 divided by 430, which is about 9.4 hours.

Two sample batteries: stored energy doubles to 10,240 Wh. Usable energy doubles to about 8,110 Wh. Run time at 430 W is about 18.9 hours. Doubling storage doubles run time at the same load. That is the good news. The catch is charging: refilling two batteries takes about twice the energy, so panels or grid charging must also roughly double, or refill time doubles.

Now check against daily use. The sample home uses 3,640 Wh a day at the outlets. To supply that from batteries, the batteries must give up 3,640 divided by 0.88, which is about 4,136 Wh of stored energy a day. One sample battery with 4,608 Wh in its usable range covers about one day of that home with a small margin, if it starts full. Two sample batteries cover about two days, which is real protection against one cloudy day, but only if charging on good days can refill them.

Smaller load example, sample numbers: lights, router, and one fan at night draw 10 plus 10 plus 60, which is 80 W, plus a second fan makes 140 W. One sample battery usable 4,055 Wh divided by 140 W is about 29 hours of that night load alone. This is why cutting load is so powerful. Halving the load doubles run time without buying anything.

Bigger load warning, sample numbers: add a small air conditioner at 900 W to the 430 W evening load and the total is 1,330 W. One sample battery run time falls to 4,055 divided by 1,330, which is about 3 hours. Two sample batteries give about 6 hours. Air conditioning is usually the load that decides whether a system is small or large. Price it honestly before you promise anyone a cool night.

### Charge time maths, the other half of duration

Charge time in hours is roughly stored watt hours to replace, divided by charging watts actually reaching the battery. Charging watts are capped by the lowest of three limits: what the panels can give at that hour, what the input accepts, and what the battery accepts.

Sample numbers: replacing 4,608 Wh at a steady 800 W charging rate takes 4,608 divided by 800, which is about 5.8 hours of charging at that rate. Real panel output rises and falls through the day, so clock time will be longer. If the input limit caps charging at a sample 500 W, the same refill takes about 9.2 hours at that rate, however big your panels are. This cap is why the manual input limit matters more than panel size once panels are big enough. For the worked examples, the proven caps are: Apex 200 solar charging caps at 3,000 W total across its two inputs and DELTA 3 Plus solar charging caps at 1,000 W total, 500 W per port, and AC charging caps at 1,500 W.

**Advanced note:** Batteries usually charge slower near full. The last part of charging often takes longer than the same amount in the middle. Plan refill time with a margin, and do not plan a daily cycle that needs a perfect full charge every single day.

## 5. The three expansion paths, compared

![Three expansion paths](visuals/04-three-expansion-paths.svg)

Caption: The three paths. Official expansion battery, third party battery on the expansion port at warranty risk, and hybrid inverter with a rack battery. Cost, risk, and skill rise as you move right, and so does capacity.
Text version: Path one uses the maker expansion battery on its dedicated port. Path two joins a third party 51.2 volt battery to the expansion port with a fused cable. The station maker does not approve it, warranty is at risk, and current is capped by the cable rating. Path three replaces the power station role with a hybrid inverter and rack batteries, usually fitted with electrician help for house circuits.

### Path 1: official expansion battery

You buy the expansion battery the maker sells for your exact model and connect it to its dedicated port, following the manual.

- Cost: often the highest price per kilowatt hour of the three paths. Proven prices: Official expansion prices checked 21 December 2026 are incomplete: BLUETTI AC200PL plus B230 combo at BLUETTI Nigeria was 1,819,311 naira in stock, while Apex 200 official battery and DELTA 3 Plus official extra battery Nigerian prices were not verified. Video price claims for official batteries are dated and must not be copied as current prices.
- Risk: lowest. The maker designed the pair to work together, manages both batteries as one system, and the warranty position is clear.
- Skill: lowest. Usually a cable, a setting, and a check.
- Limits: you can only expand as far as the maker allows, in the sizes the maker sells, while the maker keeps selling them: Apex 200 takes up to 6 official B300K or B500K batteries. DELTA 3 Plus takes one official extra battery, up to 5,120 Wh total. itel Power Tank models have no official expansion battery found.
- Best for: beginners, renters, anyone who values warranty and simplicity over price per kilowatt hour, and smaller expansions.

### Path 2: third party battery on the expansion port, at your own warranty risk

You join a separate 51.2 volt lithium iron phosphate battery to the expansion battery port of the power station with a fused third party cable. The two video examples use this idea with a WattCycle WattLINK cable. Credit for the method steps: video one at 3:50 for adding two rack batteries and video two at 9:11 for connecting one battery, with charge matching at 11:13 in video two. The exact connection and limits are: Apex 200 third party method is a WattLINK P090D cable from a 51.2 V lithium iron phosphate battery to the expansion port, 50 A cap, voltage gap 1 V or less before connection. WattCycle claims support. BLUETTI does not approve it in documents checked, warranty is at risk, and whether an official battery must sit in the system first is not verified, so confirm with WattCycle in writing before buying and DELTA 3 Plus third party method is a WattLINK XT150 style cable from a 51.2 V lithium iron phosphate battery to the extra battery port, 50 A cap, voltage gap 1 V or less before connection. WattCycle claims support. EcoFlow does not approve it, and its warranty words name third party accessories directly.

Read the approval position plainly. WattCycle claims its cable fits the named models. BLUETTI and EcoFlow do not approve a third party battery on the expansion port in the documents checked, and WattCycle warns that warranty may be void. EcoFlow warranty words name third party accessories directly. So path 2 is a money saving choice with a real warranty risk, not an approved upgrade. If warranty matters more than price per kilowatt hour, choose path 1 or path 3.

Understand the cap before you spend money. The WattLINK cable is rated at 50 amps both ways. At 51.2 volts that is about 2,560 watts of DC power before losses, and less as battery voltage falls. The external battery adds stored energy and run time. It does not raise the inverter output limit. In video one, output still tripped past about 3,200 watts and did not unlock 3,600 watts. There is also no clean data link between the two batteries, so charge readings on the station screen and app can drift away from the truth. Trust a multimeter and the battery own display over the app estimate.

Charging works both ways through the cable in both videos, so grid or solar charging into the station also charges the external battery, within the station charging limits: In both videos, charging into the station also charges the external battery through the WattLINK cable, within station charging limits. No separate charger is needed for the basic build. An external solar charge controller straight to the rack battery is an advanced option from video one, with brand and model not verified. A separate solar charge controller wired straight to the rack battery is an advanced option shown in video one. It adds a second charger fighting for control of the same battery, so beginners should skip it until the basic system is proven.

- Cost: usually lower price per kilowatt hour than path 1, plus cable, fuse, and possibly a separate charger. Proven prices: WattCycle bundle of battery and cable at 869.99 dollars, cable alone at 39.99 dollars, checked 21 December 2026 on the maker store, shipping and customs unknown. No separate charger is needed for the basic build in either video.
- Risk: medium to high. Voltage fit, polarity, fuse sizing, and state of charge matching all need care, and the station warranty may be void. The safety gate is written for this path.
- Skill: medium. Multimeter checks, cable and fuse sizing, and honest charge cap maths.
- Limits: current capped at 50 amps by the cable. Output watts at the outlets stay at the power station rating. No clean data link, so charge readings can mislead.
- Best for: owners who want much more storage for the money, accept the warranty risk with open eyes, and will do every check in the safety gate.

### Path 3: hybrid inverter with a rack battery

You move the main job to a hybrid inverter wired to rack batteries, often 48 V nominal, with panels on the inverter MPPT inputs. The power station becomes a portable backup for specific appliances, or is sold or kept for trips and outages away from home. House circuits connect through electrician fitted wiring and a changeover switch.

- Cost: highest starting cost, often lowest price per kilowatt hour at larger sizes, and the widest choice of batteries and panels. Proven prices: Fouani Nigeria, checked 21 December 2026: Deye 6.6 kW off grid inverter 521,000 naira in stock, Growatt SPH 5 kW hybrid inverter 650,000 naira with stock not verified, Pylontech UF5000 1,098,900 naira in stock. Installation is extra and needs a licensed electrician quote.
- Risk: lowest per kilowatt hour once professionally installed, highest if a beginner tries house wiring alone. This path includes stop points where a licensed electrician takes over.
- Skill: highest for design, even when an electrician does the wiring. You still choose sizes, so sections 3 and 4 still apply.
- Limits: fixed in place, needs wall space, ventilation, and proper earthing and protection. Not portable.
- Best for: whole home backup, air conditioning loads, long daily outages, and anyone already planning a second or third battery.

### Voltage fit: the trap inside path 2 and path 3

Many rack batteries, including many Pylontech models, are 48 V nominal units made for hybrid inverters. Many portable power stations run at a lower internal battery voltage and accept a limited input voltage range. A 48 V rack battery does not automatically fit a portable power station input. It fits only if the measured battery voltage range, from empty to full, sits inside the input voltage range in the manual, and the current limit and connection method are also allowed.

That is why this guide prices Pylontech only on the hybrid inverter path. No Pylontech model is approved for path 2 on any station in this guide: US3000C and US5000 are 48 V class with charge voltage up to 53.5 V, which clashes with 51.2 V station batteries that charge toward about 58 V. UF5000 is 51.2 V with charge voltage 56 to 56.8 V, close in voltage but still not approved for direct connection. Every Pylontech model here fits path 3 only. If a seller tells you a 48 V rack battery fits every power station, walk away from that seller.

### Choosing between the paths

Ask four questions. How much run time do I need, from section 4? What is my biggest steady load and surge, from section 3? Do I accept that path 2 is not maker approved and may void the warranty? What is the full price of each path that meets the first two answers, from section 12? The cheapest path that safely meets your load and run time, with a refill plan, is usually the right path. The most expandable path is only better if you truly will expand.

## 6. Power station options and upgrade recommendations

Choose a power station by five numbers, in this order: continuous output watts, surge watts and surge duration, stored watt hours, solar and DC input limits, and expansion support. Brand, screen, and app come after those five. A beautiful app on an undersized inverter still trips when the fridge starts.

### Size classes, in plain terms

- **Small class:** lights, fans, router, television, laptops, phone charging. Sample steady load under about 500 W, sample daily energy under about 2 kWh. A fridge may fit if surge allows. Air conditioning does not fit for long.
- **Medium class:** the small class plus a fridge and freezer all day, washing machine by day, water pump for short runs. Sample steady load about 500 W to 1,500 W, sample daily energy about 2 kWh to 6 kWh.
- **Large class:** the medium class plus air conditioning for hours, or several heavy loads at once. Sample steady load above about 1,500 W, sample daily energy above about 6 kWh. At this size, compare path 3 seriously before buying a bigger portable unit.

These class boundaries are sample guidance to start the conversation. Your section 3 table is the real boundary.

### The two worked examples side by side

| Item | Example 1: BLUETTI Apex 200 build | Example 2: EcoFlow Delta 3 Plus build |
| --- | --- | --- |
| Power station exact model | BLUETTI Apex 200, regional version matters, United States version is 120 V | EcoFlow DELTA 3 Plus |
| Stored energy in the power station | 2,560 Wh | 1,024 Wh |
| Continuous output watts | 3,200 W on its own, up to 3,600 W only with a compatible official expansion battery or supported input condition | 1,800 W, with X-Boost up to 2,400 W in 230 V regions for some resistive loads only |
| Surge watts and duration | 5,400 W lifting power on the maker page. Timed surge bands are not verified from a maker manual in this research | 3,600 W surge |
| Solar input voltage and current limits | Low voltage XT60 input 12 to 60 V, 25 A, 1,000 W. High voltage MC4 input 60 to 280 V on the United States version, 16 A, 2,000 W. An Australian listing gives 60 to 450 V, so check your exact unit label and manual | Two ports, each 11 to 60 V, 15 A, 500 W |
| Maximum solar charging watts | 3,000 W total, 1,000 W low voltage input plus 2,000 W high voltage input | 1,000 W total, 500 W per port |
| Official expansion support | Yes, up to 6 B300K or B500K official batteries | Yes, one official extra battery, up to 5,120 Wh total with the 4,096 Wh DELTA Pro 3 Extra Battery |
| External battery in the example | WattCycle rack battery, 51.2 V, 100 Ah, 5,120 Wh each, exact version in the video not verified | WattCycle battery, 51.2 V, 100 Ah, 5,120 Wh, exact case style in the video not verified |
| Number of external batteries in the example | Two rack batteries, each sold as 5.12 kWh, to prove: Two rack batteries in parallel, 10,240 Wh added, 12,800 Wh total nameplate with the station | One external battery, 5,120 Wh added, 6,144 Wh total nameplate with the station |
| Panels in the example | No panel make or count is proved in video one. Panel sizing for Apex 200 is covered in section 8, including series strings on the high voltage input | Renogy panels, to prove: Two Renogy 400 W rigid panels, one per solar port, never joined to each other |
| Run time, one external battery, sample 430 W load | About 14.1 hours at the sample 430 W load, using 90 percent usable and 88 percent inverter efficiency on 7,680 Wh nameplate. Sample factors, not a promise | About 11.3 hours at the sample 430 W load on 6,144 Wh nameplate with 90 percent usable and 88 percent inverter efficiency. This is the build shown in the video |
| Run time, two external batteries, sample 430 W load | About 23.6 hours at the sample 430 W load on 12,800 Wh nameplate with the same sample factors. This is the build shown in the video | About 20.8 hours at the sample 430 W load on 11,264 Wh nameplate with the same sample factors. A second battery needs its own fused parallel lead and the same 50 A cable cap still applies |
| Full build cost, dated | Global shelf prices checked 21 December 2026: Apex 200 at 1,399 dollars pre order on the BLUETTI United States store, two WattCycle rack batteries at 829.99 dollars each for the older version, and WattLINK cable at 39.99 dollars, giving 3,098.97 dollars before shipping, tax, parallel cables, and fuses. A Nigerian price for Apex 200 is not publicly available, and the United States unit is 120 V | Global shelf prices checked 21 December 2026: DELTA 3 Plus at 719 dollars on the EcoFlow United States store and out of stock in tracker reads that day, WattCycle battery and cable bundle at 869.99 dollars, and two Renogy 400 W panels at 659.99 dollars, giving 2,248.98 dollars before shipping and tax. A DELTA 3 Plus Nigerian price is not verified |
| Video credit | There's A Trick For That, Apex 200 hack video, link in section 18 | Footprint Hero, DELTA 3 Plus expansion video, link in section 18 |

Reading the table: the better example for you is the one whose output watts cover your peak and surge, whose input cap covers your refill need, and whose full cost fits your budget. Storage alone does not decide it.

### Pass through charging, and why it matters

Pass through charging means the power station can charge its battery while also powering loads from its outlets. Some units do this well. Some limit output while charging. Some should not be used this way all day, every day, because heat builds up. Check the manual: Both worked examples support pass through or bypass charging. Apex 200 UPS transfer is 15 milliseconds or less in app UPS mode. DELTA 3 Plus UPS transfer is about 10 milliseconds. Exact bypass watt limits were not verified from maker manuals, so check your manual before leaving heavy loads running through the unit all day. Example: if you plan to leave the fridge plugged into the power station all day while panels charge it, pass through behaviour is part of your design, not a detail.

### The itel Power Tank verdict, model by model

Readers in Nigeria often ask about the itel Power Tank range, because it is sold locally and priced for the local market. This guide answers model by model, from maker documents, not from seller claims. For each model, the verdict covers: stored energy, output watts and surge, solar input voltage and current limits, official expansion support, whether an external battery connection is allowed by the manual, and which of the three paths in section 5 fits, if any.

- Power Tank 500, model IESS-05K10N, 1,000 Wh, 500 W output, solar input 11 to 60 V, 13.5 A operating, 400 W operating ceiling. Power Tank 1000, model IESS-1K20N, 2,000 Wh, 1,000 W output, solar input 11 to 60 V, 30 A, 1,200 W. Checked 21 December 2026 from distributor pages quoting manual figures and agreeing seller listings. A full maker manual was not opened, so confirm figures on the unit label
- Verdict for both models: no. Neither model has an expansion battery port in the documents found, and internal pack voltage is not publicly available in a clear maker document, so the WattCycle method cannot be used and a Pylontech battery cannot be joined directly. Feeding an external battery into the solar input is not approved and this guide does not teach it. The proved ways to add energy are grid charging and solar charging inside the stated limits. For Power Tank 1000, two 550 W or two 580 W Jinko panels in parallel fit the limits. Two 625 W panels do not, whatever a seller pairing claims
- Distributor figures checked again 21 December 2026: Power Tank 500 from 290,000 naira, Power Tank 1000 from 610,000 naira, November 2026 distributor figures. CDcare advertised a Tank 1000 total of 605,618 naira on instalments on 27 October 2026. Jumia third party prices run far higher and are a warning range, not a market price

Until those slots are filled with proof, the safe statement is this: do not assume any Power Tank model accepts an external battery. Check the manual for your exact model number, printed on the unit label, and follow the safety gate. A prior unverified note about one model is not proof and is not repeated here as fact.

### Upgrade recommendations by situation

- **You own a power station with a third party expansion cable available, you accept the warranty risk, and your loads fit its output.** Expand storage first, add panels to refill it, and keep the unit you own. This is usually the lowest cost per added hour.
- **You own a power station with no expansion support, and loads are small.** Compare selling it and buying a supported model against keeping it as a portable backup beside a path 3 system. Do not force an unsupported connection.
- **Air conditioning or whole home circuits are the goal.** Price path 3 before buying the largest portable unit. Fixed systems usually win on cost per kilowatt hour and on surge at that size.
- **You rent, or you may move soon.** Favour path 1 or path 2 with equipment you can take with you, and panels on a ground frame or balcony arrangement that your landlord and local rules allow. Avoid fixed wiring you cannot take.
- **Outages are short and rare.** Doing nothing, or a small unit for lights and router, may beat every expansion path. Section 12 prices doing nothing honestly, including spoiled food and lost work where those apply to you.

## 7. Battery options

A battery choice is five numbers and a promise: nominal voltage, stored watt hours, maximum continuous current, cycle life, warranty, and the promise that the maker will honour that warranty where you live. Cycle life means how many full charge and discharge cycles the battery is rated for before its capacity falls to a stated level, often 80 percent of new. Read the condition beside the number, because cycle life at gentle use and cycle life at hard use are different claims: Read the condition beside every cycle life claim, including depth of discharge and temperature. Where the maker page checked gave no condition, treat the number as marketing, not engineering.

Price per usable kilowatt hour is the fair comparison. Divide the full landed price by usable kilowatt hours, meaning stored kilowatt hours multiplied by the usable fraction you plan to use. Sample numbers: a sample battery at a sample price of 1,000 currency units, storing 5.12 kWh with 90 percent usable, gives 4.608 usable kWh. Price per usable kWh is 1,000 divided by 4.608, which is about 217 currency units. Run the same maths for every option, in your own currency, with dated prices. The cheapest battery on the shelf is often not the cheapest per usable kilowatt hour once delivery, warranty, and usable fraction are counted.

### Pylontech options, mainly for the hybrid path

Pylontech rack batteries are a common choice for hybrid inverter systems, including in Nigeria. Models, capacities, voltages, current limits, parallel limits, cycle life, and warranty terms are proven from maker datasheets at integration:

- US3000C 48 V, 3,552 Wh, 37 A. US5000 48 V, 4,800 Wh, 80 A recommended and 100 A maximum. UF5000 51.2 V, 5,120 Wh, 100 A. Parallel limits and warranty terms are in the device research notes, and UF5000 warranty term for Nigeria is not verified, so confirm it in writing with an authorised seller
- Fouani Nigeria, checked 21 December 2026: Pylontech UF5000 5.12 kWh at 1,098,900 naira, in stock, 5 year warranty stated on the page. Betapawa listed UF5000 at 1,208,000 naira excluding value added tax, delivery, and installation, updated 21 December 2026, and US3000C at 1,050,000 naira on the same terms. Delivery and warranty handling must be confirmed in writing
- Plain statement: none do. No Pylontech model is approved for direct connection to Apex 200, Apex 300, DELTA 3 Plus, or either itel Power Tank. Pylontech fits path 3, the hybrid inverter system, as a separate main system

Check communication fit on path 3. Many hybrid inverters talk to the battery management system over a data cable to set charge limits correctly. The inverter and battery must support a shared communication method, or be set up in a maker approved voltage based mode: Choose a hybrid inverter that lists Pylontech communication support, or a maker approved voltage based mode with correct charge voltage. Confirm the pairing in writing with the seller before paying, because inverter and battery firmware both matter.

### WattCycle options, from the two worked examples

The two video examples use WattCycle batteries and cables. Exact models and limits: WattCycle V2.5 rack battery, 51.2 V, 100 Ah, 5,120 Wh, battery management system 100 A continuous with lower recommended currents, up to 20 in parallel, never in series, battery warranty 5 years rising to 7 after registration in regions checked, cable warranty 1 year. WattLINK cables are 8 AWG, about 1 metre, 50 A both ways, with an 80 A fuse in the current version. Prices with landed cost: WattCycle maker store, checked 21 December 2026: 5.12 kWh rack battery 829.99 dollars for the older version and 999.99 dollars pre order for V2.5, WattLINK cable 39.99 dollars, battery and cable bundle 869.99 dollars. Shipping and customs to Nigeria are unknown, so these are shelf prices, not landed cost. Section 15 explains how to check a seller before paying, because battery listings are a common place for false capacity claims.

### Global equivalents

Outside Nigeria, the same method applies with local brands. Look for: a published datasheet, a named maker with a real warranty route in your country, LiFePO4 chemistry for home storage unless you have a specific reason and expert advice for another chemistry, a battery management system with stated current and temperature limits, and parallel rules in writing. Candidate models with proof: ECO-WORTHY Cubix 100, 51.2 V, 100 Ah, 5,120 Wh, named in video one as an alternative rack battery, checked 21 December 2026. Safety listing scope must be checked on the certificate, not taken from the video. Prices: WattCycle rack battery at 829.99 dollars older version and 999.99 dollars V2.5 pre order, checked 21 December 2026. ECO-WORTHY Cubix 100 was named near 889 dollars in video one at recording time, a dated claim, not a current price.

**Advanced note:** Two batteries with the same stored watt hours can behave very differently under load if their continuous current limits differ. Current limit in amps multiplied by voltage gives a rough watt limit. Sample numbers: a sample 48 V battery limited to 50 A can deliver about 48 multiplied by 50, which is 2,400 W before its protection objects. Check that this watt limit covers your inverter or input need, with margin, and check the separate charge current limit for refilling.

## 8. Panel options

A panel choice is watts, voltage, current, size, and weight, plus how many panels fit your input without breaking its limits. The panel label and datasheet give: rated watts, open circuit voltage shortened to Voc, short circuit current shortened to Isc, voltage at maximum power shortened to Vmp, and current at maximum power shortened to Imp. Voc is the voltage with nothing connected, and it is the number that must stay inside the MPPT limit. Isc is the highest current the panel can push into a short, and it guides fuse and cable checks. Vmp and Imp describe normal working output in strong sun.

![Panel series against parallel](visuals/05-panel-series-parallel.svg)

Caption: Series wiring adds voltage. Parallel wiring adds current. Both add watts. The MPPT limit decides which mix is allowed.
Text version: Panels in series add their voltages and keep current near one panel current. Panels in parallel keep voltage near one panel voltage and add their currents. A series string that goes over the MPPT voltage limit can destroy the input. A parallel set that goes over the MPPT current limit wastes panel capacity and may break maker rules. Check both limits in the manual.

### Series, parallel, and mixed strings

Series example with sample numbers: two sample panels, each Voc 40 V and Isc 13 A, wired in series give Voc about 80 V and Isc about 13 A. The same two panels in parallel give Voc about 40 V and Isc about 26 A. Rated watts add either way. Which wiring is right depends on your MPPT voltage limit, current limit, cable length, and shade pattern. Longer cable runs favour higher voltage and lower current, because cable loss grows with current. Shade on one panel in a series string can drag down the whole string more than shade on one panel in a parallel set, unless the panels have working bypass diodes, which most modern panels do: Most modern panels carry bypass diodes. The exact diode count for your panel sits on its datasheet, so check there before designing a shaded string.

Never mix panel models in one string unless you understand the voltage and current mismatch and the maker allows it. The string current is limited by the weakest panel in series. Keep strings matched.

### Cold morning voltage rise

![Cold morning voltage rise](visuals/06-cold-morning-voltage.svg)

Caption: Panel voltage rises as temperature falls. Check string Voc at the coldest expected morning, not at noon.
Text version: Voc at a colder temperature equals Voc on the label multiplied by one plus the temperature coefficient multiplied by the temperature drop, using the coefficient from the datasheet. Sample numbers in the guide text show a string that fits at noon and fails on a cold morning.

Worked sample, labelled as a sample: sample panel Voc 40 V at the standard test temperature of 25 degrees Celsius. Sample temperature coefficient: voltage rises 0.28 percent for each degree colder. Sample coldest morning: 5 degrees Celsius, which is 20 degrees colder than test temperature. Rise is 20 multiplied by 0.28 percent, which is 5.6 percent. Cold Voc per panel is 40 multiplied by 1.056, which is about 42.2 V. A string of two gives about 84.5 V cold, against 80 V on the label. If the MPPT limit were a sample 84 V, the label maths would pass and the cold morning would break the limit. Use your real coefficient and your real coldest morning: Worked cold figures for every Jinko class at 15, 0, and minus 10 degrees Celsius sit in the device research notes. Headline result: one large panel stays under a 60 V limit in all three cases, and two in series break it in all three cases.

In hot climates the cold rise is smaller, but it is not zero on a clear early morning, and highland or harmattan mornings can be colder than people expect. Run the maths with your local coldest realistic morning. It takes two minutes and protects the most expensive electronics in the system.

### How many panels do you need

Daily panel energy is roughly panel rated watts multiplied by peak sun hours multiplied by a system factor. Peak sun hours means the day sunlight expressed as hours of full strength sun. It varies by place and season: Use a local solar resource map or your charge controller history for your town and season, then test with 4, 5, and 6 peak sun hours to see how sensitive the answer is. This guide does not print one sun figure for a whole country, because coast, highland, and dry north differ. The system factor covers heat, dust, cable loss, charging loss, and panels not facing the sun perfectly. Sample factor: 0.75. Replace it with local guidance where you have it.

Sample numbers: sample home needs about 4,136 Wh of stored energy a day, from section 4. Sample peak sun hours: 4.5. Sample system factor: 0.75. Panel watts needed is 4,136 divided by 4.5 divided by 0.75, which is about 1,226 W of panels. With sample 550 W panels, that is three panels, giving 1,650 W rated, which also gives margin for cloudy days and faster morning refill. Then check the input limits: three panels must be wired in a series or parallel mix that keeps cold Voc and Isc inside the MPPT limits. If no mix fits, the input cap, not the roof, decides your panel count, and extra panels need a second input, a separate charge controller charging an external battery, or a path 3 inverter with bigger MPPT inputs.

### Jinko options for Nigeria, and global equivalents

Jinko panels are a common choice in Nigeria. Models, watts, Voc, Isc, size, weight, and warranty are proven from maker datasheets at integration:

- See the panel table in the device research notes in docs/research. Headline figures: 550 W model Voc 49.62 V and Isc 14.03 A, 580 W model Voc 52.31 V and Isc 14.01 A, 625 W model Voc 49.28 V and Isc 16.14 A, 650 W model Voc 50.26 V and Isc 15.98 A. The exact model code on the panel label always wins
- Fouani Nigeria, checked 21 December 2026: Jinko 725 W bifacial panel 173,600 naira per panel, in stock, panel delivery within 14 working days stated. Jinko 650 W Tiger Neo 3.0 at 156,800 naira on the search page, stock not shown. Smaller Jinko panels at 585 W to 625 W were 133,900 to 142,300 naira and out of stock. Recheck before paying
- One large Jinko panel fits one 60 V input on DELTA 3 Plus, Apex 300, and itel Power Tank, subject to current. Two in series break every 60 V input. Two in parallel break most current limits, except itel Power Tank 1000 with two 550 W or two 580 W panels in parallel. DELTA 3 Plus must not use 625 W or 650 W class Jinko panels, because short circuit current breaks its 15 A limit. Apex 200 high voltage input takes series strings, capped at four panels for general use and three where no clipping is wanted, only after the regional manual check, and not with 625 W or 650 W class panels. Full tables and cold voltage maths sit in the device research notes

Renogy panels appear in example 2: Renogy 400 W N type bifacial rigid panel, Voc 39.4 V, Isc 13.06 A, voltage temperature coefficient about minus 0.26 percent per degree Celsius. One panel per DELTA 3 Plus port stays inside the 60 V and 15 A limits, even on a cold morning. Size and weight must be read from the exact datasheet before mounting. Global equivalents follow the same datasheet checks: Renogy 400 W rigid panel is the worked global example, checked 21 December 2026. Any other panel must pass the same Voc, Isc, size, and warranty checks from its own datasheet. Prices: Renogy 400 W panels at 659.99 dollars for two panels on the maker store, sold out when checked 21 December 2026, restock expected early January. Shipping and customs to Nigeria are not included.

Panel size and weight decide mounting and delivery. A large panel is awkward and fragile. Measure your roof space, gate, and stairway before paying, and plan two people for handling. Never step on a panel. Never carry a panel by its cables or junction box.

## 9. Cables and accessories

![Cable and fuse sizing](visuals/07-cable-fuse-sizing.svg)

Caption: Size the cable for the current and length. Size the fuse to protect the cable. Put the fuse close to the battery.
Text version: Current in amps equals watts divided by volts. Choose a cable whose rated current, for its length and installation method, is above the working current with margin, and whose voltage drop over the run is small. Choose a fuse rated below the cable limit and above normal working current. Place the fuse close to the battery terminal so the cable run is protected.

### Current first, then cable, then fuse

Current in amps equals watts divided by volts. Sample numbers: a sample 1,000 W load from a sample 48 V battery draws 1,000 divided by 48, which is about 21 A before losses. The same 1,000 W from a sample 12 V battery draws about 83 A. That is why higher voltage systems use thinner cables for the same watts, and why low voltage, high watt setups need very thick cables and careful joints. Heat at a poor joint grows with the square of current, so a slightly loose terminal that is fine at 20 A can be a fire risk at 80 A.

Cable sizing method:

1. Work out the highest continuous current the cable will carry, using watts divided by the lowest battery voltage in normal use, then add margin for losses. Lowest voltage gives highest current for the same watts.
2. Measure the full cable run length, there and back. Voltage drop happens on both legs.
3. Choose a cable size from the cable maker table for your installation method, so its rated current is above your working current, and voltage drop over your run is small, commonly aimed under 3 percent for battery and panel runs. The proven table used in this guide is: Copper battery cable guide at about 51 V, ampacity from North American tables at 75 degrees Celsius for common building wire, with the cable maker rating for your exact cable and installation always winning. 8 AWG, 8.37 square millimetres, about 50 A, drops about 0.21 V at 50 A over 1 metre one way. 6 AWG, 13.3 square millimetres, about 65 A. 4 AWG, 21.2 square millimetres, about 85 A. 2 AWG, 33.6 square millimetres, about 115 A, drops about 0.10 V at 100 A over 1 metre. 1/0 AWG, 53.5 square millimetres, about 150 A. Full voltage drop table sits in the device research notes. Keep battery leads short, and never copy an 80 A fuse figure onto generic cable.
4. Size the fuse or breaker above normal working current and below the cable rated current. If no fuse size fits between those two numbers, the cable is too thin. Go thicker.
5. Place the fuse close to the battery terminal, in a holder rated for the voltage and current, where you can reach it safely.
6. Use lugs and connectors rated for the cable size and current. A lug is the metal ring crimped onto a cable end to bolt it to a terminal. Crimp with the correct tool and die for that lug. A hammered or plier squeezed lug is a future hot joint.
7. Tighten terminals to the maker torque where one is given: No terminal torque figure was verified for the worked example batteries, so this guide prints none. Use the torque in the manual supplied with your battery, with a torque wrench where one is given, and recheck after the first week. Recheck tightness after the first heavy runs, with power off.

Indicative sample only, to teach the scale, not to replace the proven table above: sample copper cable of 6 square millimetres might carry roughly 40 A in favourable conditions, 16 square millimetres roughly 70 A, and 35 square millimetres roughly 120 A, with length and heat changing every figure. Square millimetres, written mm2 in plain text here, means the cross section area of the copper. Thicker copper, bigger number, more current, less drop. Always confirm against the cable maker table for the exact cable you buy, because insulation type and bundling change the rating.

**Advanced note:** Voltage drop maths: drop in volts equals current multiplied by cable resistance per metre multiplied by total run length in metres, there and back. Resistance per metre comes from the cable datasheet. Sample numbers: sample resistance 0.001 ohm per metre, sample current 50 A, sample total run 4 metres. Drop is 50 multiplied by 0.001 multiplied by 4, which is 0.2 V. On a sample 48 V system that is about 0.4 percent, which is fine. The same drop on a sample 12 V system is about 1.7 percent, and the heat wasted is current multiplied by drop, which is 10 W in the cable. Short, thick battery cables are cheap insurance.

### Connectors, busbars, and tools

- **MC4 connectors** join panel cables. Use matched pairs from a named maker where you can, crimped with the correct tool, fully clicked together. Mixing lookalike connectors from different makers can give a poor seal and a hot joint: Use matched MC4 pairs from one maker family, crimped with the correct tool. Mixed lookalike connectors are a known fire cause because contact shapes differ in small ways.
- **Busbars** are solid metal bars that join several cables at one point, so two batteries and a charger can meet neatly instead of stacking lugs on one terminal. Rate the busbar above the highest total current, cover it so tools cannot short it, and label positive and negative clearly.
- **Battery cable kits**, including the WattCycle cable in the examples, must be checked like any cable: copper size, length, connector type, fuse included or not, and current rating in writing: 8 AWG copper, about 8.37 square millimetres, about 1 metre long, rated 50 A continuous both ways, 80 A built in fuse in the current version, M8 ring terminals at the battery end. Warning: an 80 A fuse on a 50 A cable guards against short circuit, not against steady overload between 50 A and 80 A. Keep normal current at or under 50 A, and never extend the cable with thin wire.
- **Crimp tool** sized for your lugs, plus heat shrink tubing to insulate and support the joint. Heat shrink is tubing that shrinks tight when warmed, sealing the lug barrel.
- **Multimeter** for voltage and polarity checks, as in the safety gate.
- **Insulated tools** where you can, and no metal jewellery or loose sleeves near battery terminals. A spanner across battery terminals can weld itself in place and burn you. Work on one terminal at a time and cover the other.
- **Surge protection, earthing parts, mounting rails, roof hooks or ground frame, cable clips, and weatherproof glands** where cables pass through walls. A gland is a fitting that seals around a cable where it enters a box or wall.

### Full shopping list template

Copy this list and fill in your sizes and quantities. Prices go beside each line with a date and seller, using section 14 and section 15.

| Item | Size or model to fill in | Quantity | Notes |
| --- | --- | ---: | --- |
| Power station | Fill in your exact power station model and regional version here | 1 | Manual read before buying |
| External or expansion battery | Fill in your exact battery model, voltage, and watt hours here | 1, then 2 | Same model for paralleling |
| Battery cable kit or cable by the metre | Copper size from section 9 method | 1 set | Fuse position checked |
| Fuse or breaker and holder | Rating from section 9 method | 1 per battery lead, plus spare fuses | Sized to cable |
| Solar panels | Fill in your exact panel model code from the label here | Count from section 8 | Cold Voc checked |
| Panel cable and MC4 pairs | Size from section 9 method | As measured | Matched connector pairs |
| Mounting rails and fixings | Rated for panel size and roof type | 1 set | Roof work stop point applies |
| Busbar set, if joining batteries | Rated above total current | 1 set | Covered and labelled |
| Lugs, heat shrink, cable clips | Matched to cable sizes | As counted, plus spares | Correct crimp tool |
| Multimeter | DC voltage range above system voltage | 1 | Borrow or buy |
| Crimp tool | Die sizes for your lugs | 1 | Borrow or buy |
| Surge protection | Per maker and local code | As required | Electrician where code requires |
| Separate charger or charge controller, if path 2 needs one | Fill in only if your path needs a separate charger, with exact model and charge voltage | 1 | Do not forget this line |
| Labels and marker | Weatherproof where outdoors | 1 set | Label every cable both ends |


## 10. Step by step build: one battery first, test, then grow

Build in stages. One battery first. Test it. Then the second battery. Then more panels. Staging means a fault shows up while the system is small, and you learn your real loads before spending on stage two. The video examples show builds of this kind, and steps taken from them are credited at the point of use: Video one credit points: 3:27 heater test on the internal battery, 3:50 adding two rack batteries, 6:22 charging together, 7:02 generator assist, 8:51 output limit test and Video two credit points: 6:29 panel voltage and current checks, 8:17 Renogy panel choice, 9:11 battery connection, 9:57 panel cables, 11:13 charge matching. Where a video step and a manual disagree, follow the manual.

### Before you start

- Pass the safety gate at the front of this guide. Every line yes.
- Lay out every part from the section 9 shopping list. Check labels against what you ordered. Photograph labels and serial numbers for warranty records.
- Charge the power station and the external battery separately, following each manual, to the starting state of charge the manual or this guide specifies for connection: Charge station and external battery separately to full, let them rest, then confirm voltage gap of 1 V or less with a multimeter. Matching by percent alone is weaker, because percent readings drift.
- Switch everything off. Unplug loads. Keep the multimeter, insulated tools, and this guide within reach. Work in daylight, unhurried, with another adult nearby for the first connection.

### Stage 1: one battery

1. Place the battery and power station in their final ventilated positions, with manual clearances. Check: air can move around both units, nothing flammable touches them, cables will reach without strain or sharp bends.
2. Fit the fuse holder close to the battery terminal, with the fuse removed for now where the design allows that. Check: fuse rating matches your section 9 maths, holder rating covers system voltage and current.
3. Connect cables in the order the manual specifies. Where the manual gives no order for an allowed external battery connection, connect negative first and positive last is a common practice, but the manual wins over common practice every time: Secure the M8 ring terminals on the battery first, positive to positive and negative to negative, one terminal at a time with the other covered, then plug the power station end in last. To disconnect, turn loads off and unplug the power station end first. Check after each connection: correct terminal, lug flat and tight, no stray wire strands, insulation not trapped under the lug.
4. Before inserting the fuse or switching on, measure voltage and polarity at the power station end of the cable with the multimeter, as in the safety gate. Check: voltage inside the input limit, polarity correct, reading steady.
5. Insert the fuse or close the breaker. Switch on following the manual start sequence: Turn the external battery on, confirm voltage and state of charge on its display, plug the station end in last, then run a small load and watch current and terminal temperature for 15 minutes before normal loads. Check: no sparks beyond any small inrush the manual describes, no smell, no heat at joints, displays show expected voltage and state of charge. Inrush means a brief rush of current when equipment first connects and its internal capacitors charge.
6. Run a small load first, for example lights and router, for 30 minutes. Check: cables and joints stay near room temperature, charging or supporting behaviour matches the manual description, no error codes. A joint that is warm at a small load will be hot at a big load. Switch off and remake that joint.
7. Run your normal evening load. Check run time against your section 4 maths. Write down start and end state of charge, load watts, and hours. Real numbers from your home beat every sample in this guide.
8. Charge back up the next day from panels or grid, as planned. Check: refill finishes in the time your section 4 charge maths predicted, within a fair margin for weather. If refill falls short every day, fix charging or loads before adding a second battery.

### Stage 2: second battery

![State of charge matching](visuals/08-state-of-charge-matching.svg)

Caption: Match state of charge before paralleling. A full battery connected to an empty one pushes a damaging rush of current into it.
Text version: Charge or discharge each battery separately until states of charge are close, within the maker allowed gap. Then connect through fused leads to a busbar or the maker parallel points, measure voltage and polarity, and test with a small load before normal use.

1. Confirm the maker allows these exact batteries in parallel, and the maximum number: WattCycle rack battery up to 20 in parallel, never in series. Pylontech limits run from 16 to 20 in one group by model, following the manual supplied with the unit. Never mix battery types in one bank.
2. Bring both batteries to close states of charge, separately, within the allowed gap from the safety gate. Check with displays or app, cross-checked by voltage.
3. Switch off, remove fuses where the design allows, and connect the second battery through its own fused lead to the busbar or maker parallel points. Equal length cables to a busbar help batteries share current fairly. Check: polarity, tightness, labels on every cable.
4. Measure voltage and polarity again before fusing or switching on. Check: reading matches expectation for two matched batteries.
5. Fuse, switch on, small load test, then normal load test, exactly as stage 1. Check: both batteries share charge and discharge fairly evenly over a day. One battery doing all the work means a connection or setting problem. Section 16 covers imbalance.
6. Recheck refill. Two batteries need about twice the refill energy. Add panels or charging hours now if the daily energy check fails.

### Stage 3: more panels

1. Recheck MPPT voltage and current limits with cold Voc maths from section 8 for the new string layout. Check on paper before touching the roof or frame.
2. Mount panels with rated rails and fixings. Roof work stop point applies. Check: panels cannot lift in wind, cables cannot rub on sharp edges, connectors sit where water cannot pool in them.
3. Wire strings as planned, matched panels per string, MC4 pairs fully clicked. Check: string voltage and polarity at the input end with the multimeter, in daylight, before connecting. Panel cables are live whenever light falls on panels. Cover panels or work at low light where the manual advises it, and never short panel cables together to test them.
4. Connect, switch on, and watch charging watts through the middle of the day. Check: charging rises with sun, caps at the input limit rather than tripping, and no connector heats up.
5. Record a week of daily energy in and out where your equipment reports it. Tune load timing using section 11 before buying anything else.

### Worked example builds

Example 1 build, BLUETTI Apex 200 with WattCycle cable and two 5.12 kWh rack batteries, step by step with proven settings: Place two matched rack batteries beside the Apex 200. Join them in parallel with fused leads of equal length, one fuse close to each battery, because the video does not specify its parallel cables and this guide will not copy an unspecified layout. Match voltage within 1 V, connect the WattLINK P090D cable battery end first and station end last, then test with a small load. In the video a heater near 1,400 W drew about 10.1 A from each rack battery, wall charging near 1,200 W charged both rack batteries at about 6.2 to 6.5 A each, generator assist held input near 1,400 W while output rose near 3,000 W, and output tripped past about 3,200 W with no unlock to 3,600 W. The only setting proved is maximum AC input current set to 12 A in the app for the small generator test. Video credit for steps taken from the video: 3:50 adding two rack batteries, 6:22 charging together, 8:51 output limit test, 13:11 battery comparison and balancing fault, 17:39 build costs.

Example 2 build, EcoFlow Delta 3 Plus with WattCycle battery and cable kit and Renogy panels, step by step with proven settings: Fit the WattLINK cable to the battery terminals, fit terminal covers, match charge within 1 V by multimeter rather than by percent alone, then plug the XT150 style end into the expansion port. Wire each Renogy 400 W panel through its own extension cable and MC4 to XT60i adapter into its own solar port. In the video one panel gave close to 400 W, both panels gave about 750 to 776 W before cloud, solar charging fed both batteries, and a heater test drew about 20 A, near 1,000 W, from the external battery. No app setting change is proved. Do not copy the 425 W panel test at the end of the video. Those panels read 17.5 A short circuit current, over the 15 A port limit, and EcoFlow told the creator not to use them. One hour without a fault proves nothing about safety. Video credit for steps taken from the video: 6:29 panel checks, 7:05 wrong listing caught by label, 8:17 Renogy choice, 9:11 battery connection, 11:13 charge matching, 14:02 heater test, 14:42 over current panel risk.

## 11. Charging hacks and cost benefits, honestly

A hack here means a smart habit or setting, not a way around safety or maker limits. Every idea below keeps the safety gate intact.

- **Charge when energy is cheapest.** Where grid prices change by time of day, charge batteries in cheap hours and run loads from batteries in expensive hours. Where prices do not change, this hack saves nothing. Check your tariff first: Nigeria band tariffs checked 21 December 2026 are priced by supply band, not by time of day, in the orders read, so cheap hour charging may save nothing. Check your current tariff sheet before counting this hack. Global readers should read the tariff sheet from their own supplier.
- **Top up from panels by day, even if the battery is not empty.** Solar energy you do not capture is gone. If panels can cover daytime loads and still charge, let them.
- **Shift heavy loads into solar hours.** Run the washing machine, water pump, and iron while panels are strong, so energy goes panel to load without a round trip through the battery. Every round trip loses some energy to charging and inverter losses.
- **Precool the fridge and freezer by day.** Run them a little colder while solar is strong, then let them coast through the evening peak, staying inside safe food temperatures. Never trade food safety for battery savings. Keep a fridge thermometer and follow food storage guidance for your country.
- **Cut the always on loads.** Router, standby draws, and a second fridge in the garage run all night. Section 3 measurement finds them. Switching off one always on load can add hours of run time for free.
- **Use the reserve setting wisely.** A deeper discharge gives more run time tonight and may shorten battery life over years. Follow the maker recommended working range from section 4, and treat emergency deep discharge as an emergency tool, not a daily habit.
- **Keep panels clean and unshaded.** Dust and a new shadow from a growing tree or a neighbour extension can cut output more than owners expect. Clean panels safely from the ground or a proper platform, with water and a soft brush where the maker allows it, never by walking on them.

### Payback maths

Payback time equals total system cost divided by saving per month. Saving per month equals energy the system supplies each month, in kilowatt hours, multiplied by the cost per kilowatt hour it replaces, minus any running costs. The replaced cost may be grid price, generator fuel cost per kilowatt hour, or a blend. Generator cost per kilowatt hour is usually far higher than grid price once fuel, oil, and repairs are counted. Work it out from your own fuel receipts: litres used divided by kilowatt hours generated over the same period, multiplied by fuel price per litre, plus a repair allowance.

Sample numbers, labelled as samples: sample system cost 2,000 currency units. Sample energy supplied 100 kWh a month. Sample replaced cost 0.40 currency units per kWh. Saving is 100 multiplied by 0.40, which is 40 currency units a month. Payback is 2,000 divided by 40, which is 50 months, a little over four years. Change any sample number and the answer moves. That is the point. Run your numbers, with dated prices: Example 1 global shelf total 3,098.97 dollars and example 2 global shelf total 2,248.98 dollars, both checked 21 December 2026 before shipping and tax, with Nigeria tier totals in section 14 for local comparison and Checked 21 December 2026: Band A grid tariff 209.50 naira per kWh before value added tax, 225.21 naira with it, under December 2026 regulator orders. NNPC pump petrol 1,149 naira per litre in Lagos and 1,190 naira in Abuja on the 14 December 2026 list. Your band and your fuel receipts decide your payback, not these headline figures.

Be honest about what payback leaves out. Comfort, quiet, food not spoiling, work not stopping, and sleep on hot nights have real value that payback maths does not count. Count them openly as comfort value, not as fake savings. Equally, count battery replacement at end of life as a future cost, using cycle life from section 7.

## 12. Comparisons: expand, buy bigger, hybrid system, generator, or do nothing

Compare total cost over five years, not shelf price on day one. Include purchase, delivery, installation, fuel, maintenance, likely repairs, and battery replacement where cycle life says it falls inside five years. Include noise, effort, and risk in words beside the money, because they decide real satisfaction.

| Option | Five year cost shape | Noise and fuel | Maintenance and effort | Main risk |
| --- | --- | --- | --- | --- |
| Expand what you own, path 1 or 2 | Battery, cables, protection, maybe panels and charger. No fuel. | Silent, no fuel | Checks, cleaning, cable and terminal inspection | Cable current caps gain on path 2, warranty may be void because the maker does not approve it |
| Buy a bigger power station | New unit price, minus resale of old unit. No fuel. | Silent, no fuel | Lowest effort | Paying again for inverter and electronics you already own |
| Hybrid inverter system, path 3 | Inverter, rack batteries, panels, mounting, electrician. No fuel. | Silent, no fuel | Professional install, then checks and cleaning | Highest starting cost, fixed in place |
| Generator | Generator price plus fuel, oil, servicing, repairs over five years | Loud, fuel every run | Fuel buying, oil, servicing, storage safety | Fuel price rises, fumes, fire and carbon monoxide risk |
| Do nothing | No purchase. Grid bills, spoiled food, lost work, discomfort as they fall | Silent, no fuel | None | Outages decide your day |

Dated five year figures for the worked examples and Nigeria tiers: No single five year total is printed, because fuel price, grid band, daily energy, and battery replacement timing differ by home. Use the Nigeria tier totals in section 14, the dated petrol and tariff figures in section 11, and your own receipts. Any guide that prints one five year number for every home is guessing.

Generator safety belongs in any honest comparison. Never run a generator indoors or in a garage, even with the door open. Carbon monoxide is a colourless, odourless gas in exhaust that can kill without warning. Keep generators outside, away from windows and doors, following maker and local fire guidance. Fuel storage has its own fire rules. A battery system removes those daily risks, which is part of its value.

Doing nothing deserves respect in this table. If outages are short, your loads are small, and food and work survive them, the best system may be a torch, a power bank for phones, and money kept for other needs. Expansion is a tool, not a duty.

## 13. Future expansion: buy now so nothing is wasted later

Plan the second step while buying the first. These habits keep future options open.

- **Buy batteries you can parallel later.** Same model, maker parallel support, and a seller who will still stock the model. Record model and serial numbers. A bargain battery that cannot be paralleled blocks stage 2.
- **Size cables and busbars for the final current, not stage 1.** Copper bought once is cheaper than copper bought twice, and thicker cable also drops less voltage today. Fuses still match the cable and the present design, and are rechecked at each stage.
- **Leave panel space and input headroom.** If the roof and budget allow, mount rails with room for one more panel, and choose string layouts that can grow without breaking MPPT limits. Where the input cap is already full, plan the second input, separate controller, or path 3 move honestly instead of stacking panels the input cannot use.
- **Keep the hybrid door open.** Rack batteries bought for path 2 may later serve on path 3 if voltage, current, and communication fit the future inverter. Check that fit before buying, using section 7: WattCycle and Pylontech 51.2 V and 48 V class rack batteries can serve a 48 V hybrid inverter later, subject to inverter battery voltage range, charge voltage settings, current limits, and communication support over CAN or RS485 where the inverter requires it. Confirm the exact pairing before buying for that future move. Panels, mounting, and much of the cable usually move across. The power station becomes portable backup. Nothing is wasted if you chose with this in mind.
- **Add a third and fourth battery only with refill to match.** Storage without charging is a bigger bucket under the same tap. Each added battery needs its daily refill energy from panels or grid, and parallel limits and cable and busbar ratings must cover the new total current.
- **Write everything down.** Settings, cable sizes, fuse ratings, dates, prices, and test results. Future you, or an electrician helping future you, will thank present you. Labels on cables are part of the system, not decoration.

**Advanced note:** When batteries of different ages are paralleled under maker rules, the older battery may limit the pair. Capacity testing each battery separately before adding a new one tells you whether expansion or replacement is the better spend. Follow maker capacity test guidance where it exists: No maker capacity test procedure was verified for the batteries named here. A safe home check is a timed run at a steady known load, compared with section 4 maths, recorded with start and end state of charge.

## 14. Nigeria section: materials, sellers, and prices

This section is for readers in Nigeria. Readers elsewhere should use section 15 and their local sellers, with the same checks. Prices here are dated and named by seller, because naira prices move and stock changes. Recheck every price before paying. A price in this guide is a record of what was found on its date, not a promise.

### The Nigeria shopping map

![Nigeria shopping map](visuals/10-nigeria-shopping-map.svg)

Caption: Nigeria shopping map in brief. The table below is the full version.
Text version: Pylontech batteries mainly for the hybrid path, Jinko panels, Fouani Nigeria and other sellers to check, imported landed cost comparison, and datasheet, warranty, and dated price before paying.

| Need | Nigeria option named in this guide | What to prove before paying |
| --- | --- | --- |
| Rack battery for hybrid path | Pylontech models: US2000C, US3000C, US5000, and UF5000 in Nigerian listings checked in December 2026, with UF5000 and US5000 the first choices to price | Datasheet, voltage fit, warranty in Nigeria, parallel limit |
| Panels | Jinko models: Jinko 550 W and 580 W class from Nigerian sellers, and 585 W, 615 W, 620 W, 625 W, 635 W, 650 W, 715 W, and 725 W listings at Fouani checked in December 2026, with smaller sizes out of stock on 21 December 2026 | Datasheet, cold Voc fit, size and weight, warranty |
| Power station | BLUETTI AC200PL at BLUETTI Nigeria, EcoFlow DELTA 3 listed at EcoFlow Nigeria and out of stock with a discontinued note on 21 December 2026, and itel Power Tank 500 and 1000. A DELTA 3 Plus Nigerian price and an Apex 200 Nigerian price were not verified, and United States models are 120 V, so voltage fit must be proved before any import | Manual input limits, expansion support, warranty route |
| itel Power Tank | Models and verdict in section 6: Power Tank 500 model IESS-05K10N and Power Tank 1000 model IESS-1K20N, checked 21 December 2026 | Exact model number on unit label, manual proof |
| Seller | Fouani Nigeria, spelling and store details to confirm: Fouani Nigeria store at fouanistore.com, spelling Fouani, pages opened and read on 21 December 2026. Confirm the physical pickup point and warranty route on the store page or receipt before paying | Physical store or verified channel, receipt, warranty handling |
| Other Nigerian sellers | Betapawa, CDCare, Jumia Nigeria third party sellers, BLUETTI Nigeria, EcoFlow Nigeria, and named solar distributors, checked 21 December 2026. Konga prices could not be proven from a public page and are not stated | Same checks as section 15 |
| Cables, fuses, MC4, mounting, tools | Accessory prices for cables, fuses, breakers, busbars, lugs, crimp tools, multimeters, surge devices, and mounting parts, Nigeria and global side by side, checked 21 December 2026, sit in the pricing research notes in docs/research. Confirm cable length and pack quantity in writing, because some seller pages leave the unit unclear | Copper size in writing, ratings in writing |
| Electrician for house wiring | Licensed electrician, local code note: Licensed electrician for house wiring, earthing, and changeover work, with current agency and distribution company rules checked before a fixed install | Licence, written quote, changeover switch included |

### Nigeria worked tiers

Three tiers price the full ladder, so a reader sees one battery, two batteries, and the hybrid upgrade side by side.

- **Tier 1, one battery:** Tier 1, one battery expansion parts total 1,749,290 naira, checked 21 December 2026, station and labour excluded, with missing items listed in the pricing research notes
- **Tier 2, two batteries:** Tier 2, two battery expansion parts total 3,347,690 naira, checked 21 December 2026, station, rack, and labour excluded
- **Tier 3, hybrid inverter upgrade:** Tier 3, hybrid inverter plus Pylontech with six panels, parts total 3,337,690 naira with one battery and 4,436,590 naira with a second battery, checked 21 December 2026, installation and labour excluded, so add a licensed electrician quote before comparing

Each tier states loads covered, run time at the section 3 sample load and at a stated Nigeria sample load, panels included, and what is not included. Assumptions are printed beside figures, never hidden under them: Tier totals are parts only, checked 21 December 2026. They exclude labour, transport, earthing, AC wiring, and in tiers 1 and 2 the power station itself. Full line by line maths sits in the pricing research notes in docs/research.

### Buying in Nigeria: delivery, warranty, and pickup inspection

- Confirm warranty handling in Nigeria before paying. Who repairs or replaces, where, in what time, and who pays transport? Get it on the receipt or in writing: Fouani lists a 5 year warranty on the Pylontech UF5000 page checked 21 December 2026, while other Pylontech warranty claims conflict by country. BLUETTI Nigeria gives 24 to 36 months for power stations and limits warranty to the country of purchase. itel listings give 2 years. Get the claim route, repair place, and transport cost in writing on your receipt.
- Confirm delivery cost and who carries damage risk in transit, especially for panels, which crack if handled badly.
- Inspect on pickup or delivery before signing. Panel glass unbroken, frame straight, junction box and cables undamaged, label model matches invoice. Battery case undamaged, terminals clean, label model and serial match invoice, display or indicator works where fitted. Power station label model matches invoice, accessories in the box match the manual list.
- Photograph labels, serial numbers, and the receipt. Keep them with the manual.
- Test within the return window. Charge, run a known load, and compare run time with section 4 maths. Report faults at once, in writing.

### Import prices beside Nigeria prices: AliExpress, Amazon, and eBay

Imported parts can be cheaper on the shelf and dearer by the door. Compare landed cost, meaning shelf price plus shipping, customs and taxes where they apply, and any clearing or delivery fees, in naira at the rate you will actually pay. Also compare plug and voltage fit, warranty, returns, and counterfeit risk. A cheap imported battery with no local warranty is a different product from a local battery with a walk in warranty, even if the labels look alike.

- AliExpress: No AliExpress price is stated in this guide, because a landed cost to Nigeria with shipping and customs could not be proven from public pages on 21 December 2026. Treat any shelf price there as incomplete until shipping, customs, warranty, and returns are written down. Accessory comparison tables sit in the pricing research notes
- Amazon: Amazon prices in the videos are dated creator claims, not current prices. No Amazon landed cost to Nigeria is stated, because shipping and import fees could not be proven on 21 December 2026. Remember voltage fit: United States units are 120 V, Nigeria is 230 V
- eBay: No eBay price is stated in this guide, because condition, shipping, and import fees for a safe battery purchase could not be proven on 21 December 2026. Used lithium batteries carry unknown history, so treat eBay battery listings as high risk unless the seller proves age, cycle count, and a returns route

Check voltage and plug fit on anything that plugs into the wall. Nigeria mains voltage and plug type must match the charger or power station input rating on its label: Nigeria is 230 V, 50 hertz, Type D and Type G plugs. United States power stations are 120 V models and are the wrong tool for Nigerian appliances, however good the battery size looks. Never use a plug adapter to force a wrong voltage device onto the mains. An adapter changes shape, not voltage.

Customs and tax rules change. The landed cost figures above state the assumptions used and the date: Public sources disagreed on duty and value added tax treatment for solar equipment when checked on 21 December 2026, so no single rate is stated here. Get a written clearing quote before ordering, and never under declare value. Recheck before ordering, and never under declare value to dodge duty. That is unlawful and can void insurance and warranty.

## 15. Global sourcing: check a seller, spot a fake, read a datasheet

These checks apply in every country, including Nigeria.

### Check the seller

- A real business name, address, and contact route that answers. A chat only seller with no address is a risk you price in, or walk away from.
- Written invoice with exact model numbers, serial numbers for batteries and power stations, warranty terms, and return terms.
- Payment route with buyer protection where available. Be wary of pressure to pay fast, pay by untraceable means, or pay a personal account for a business sale.
- Reviews that mention warranty handling and faults, not only fast delivery. A seller who fixes problems is worth more than a seller who is cheap until something breaks.

### Spot a fake or unsafe battery or panel

- Capacity claims with no datasheet, or a datasheet copied from another brand with numbers changed.
- Weight far below similar models. Stored energy has mass. A battery claiming double the watt hours at half the weight of known models is lying about something.
- No maker name, no model number, no serial number, or labels that peel, blur, or disagree with the invoice.
- Price far below every other seller for the same claimed specification. Section 7 price per usable kilowatt hour exposes this fast.
- Panel label watts that do not match the size. Sample guidance: a full size panel around 1.7 square metres in area commonly rates in the mid hundreds of watts. A small panel claiming very high watts needs proof from a named maker datasheet: The Jinko panels checked give about 550 W to 650 W from about 2.6 to 2.7 square metres, near 210 W to 240 W per square metre. A panel claiming far more watts from far less area needs proof from a named maker datasheet.
- Swollen case, damaged terminals, repaired seals, or a seller who will not let you inspect. Walk away.

### Read a datasheet before paying

For a battery, find: nominal voltage, voltage range, stored watt hours, continuous charge and discharge current, parallel limit, cycle life with its condition, operating temperature range, and warranty years. For a panel, find: rated watts, Voc, Isc, Vmp, Imp, temperature coefficient, size, weight, and warranty. For a power station, find: stored watt hours, continuous and surge output watts, solar input voltage and current limits, maximum charging watts, expansion support, and pass through limits. If a seller cannot produce the datasheet, the product is not ready for your money.

Keep the datasheet file with your receipts. Settings in section 10 come from those pages, not from memory or a sales chat.

## 16. Troubleshooting: safe fixes for common faults

Work from the outside in: loads, settings, connections, then equipment. Switch off before touching connections. If a fault involves heat, smell, swelling, or repeated fuse blowing, stop and get expert help. Do not keep resetting protection to see if it holds this time.

### It will not charge

- Check the obvious: charger or panels connected, input switched on where a switch exists, cable fully seated, fuse intact. Test the fuse with the multimeter continuity setting where you know how, with power off. Continuity means the meter checks whether a path is complete.
- Measure input voltage at the power station end. Panels in shade, a covered panel, or a battery below the input minimum voltage can all give a reading outside the allowed range: DELTA 3 Plus and itel Power Tank solar inputs start at 11 V. Apex 200 low voltage input starts at 12 V and its high voltage input needs a string well above 60 V working voltage, so one large panel alone will not run it.
- Check settings: charge limit, input type setting where the unit has one, and any schedule that pauses charging.
- Check temperature. Many batteries refuse charging when too cold or too hot, to protect themselves. Move equipment into the manual temperature range and retry.

### It charges slowly

- Compare charging watts with the input cap from section 5. Slow may be the cap working as designed.
- Check panel shade, dust, angle, and time of day. Morning and evening output is naturally low.
- Check cable size and joint heat. A hot joint is wasting energy and needs remaking, power off.
- Near full, charging slows by design. Judge speed in the middle of the range.

### It trips under load

- Add up running watts and surge from section 3. A fridge or pump starting while other loads run is the classic trip.
- Stagger heavy loads. Start the fridge or pump first, then add smaller loads.
- Check battery state of charge and cable voltage drop. A nearly empty battery and thin cables both sag voltage under load, and protection trips sooner.
- If trips happen well below rated watts with a full battery and short thick cables, record error codes and contact the maker or seller under warranty: Look the exact code up in the manual for your exact model and region, then contact the seller or maker with the code, load, state of charge, and photos of labels. No single error table covers every model in this guide.

### Batteries are imbalanced

Imbalance means paralleled batteries show different states of charge, or one does most of the work.

- Check cable lengths and joint tightness, power off. Unequal cables share current unequally.
- Check each battery separately: charge fully on its own, rest it, measure voltage, and compare. Follow maker balancing guidance where it exists: Charge each battery fully on its own, rest it, and compare voltage. Video one turned active balancing off on WattCycle batteries as a temporary work around for a capacity fault. Do not copy that as a permanent fix. Ask WattCycle whether current stock carries the fix.
- Check settings on each battery management system where settings exist, and communication cables on path 3.
- If one battery repeatedly falls behind, remove it from the set and have it tested. A weak battery drags the set down and can be overworked by the healthy ones.

### A cable or joint is hot

Switch off. Let it cool. Do not touch a hot joint to test it twice. Causes: cable too thin, lug poorly crimped, terminal loose, connector mismatched or not fully clicked, current higher than planned. Remake the joint properly or replace the cable with the correct size from section 9. Check the fuse rating while you are there. Heat is the system telling the truth. Believe it.

### Error codes

Write down the exact code, what was running, state of charge, and weather at the time. Look the code up in the manual table: Use the manual table for your exact model and region. Error codes differ by model and firmware, so this guide does not print a merged table that could mislead. Follow the manual action for that code. If the manual says contact support, contact support with your notes and photos. Guessing at codes wastes the warranty window.

## 17. Out of scope: what this guide does not cover

This guide does not cover, and you should not improvise from it:

- House rewiring, consumer unit or distribution board work, and changeover switch fitting. Licensed electrician work.
- Grid export, meaning feeding power back into the public grid. That needs utility approval, certified equipment, and licensed installation in most places.
- Opening sealed power stations or batteries, replacing internal cells, or bypassing a battery management system.
- Building a battery from loose cells. Cell level building needs spot welding, cell matching, and protection design skills outside this guide.
- Roof structural work, and panel mounting that alters the roof.
- Vehicle, boat, and caravan electrical systems, which have their own rules for vibration, earthing, and charging.
- Medical or life support loads. Backup for life critical equipment needs a professionally designed system with redundancy, not a DIY expansion.
- Anything your local electrical code reserves for a licensed person, whether or not it appears in this list.

Advanced notes in this guide explain background. They never expand the scope above. If your plan needs out of scope work, hire it done or change the plan.

## 18. Sources note: honest credit

This guide was inspired by two videos. The method was studied, rewritten in our own words, checked against maker manuals, and extended with safety, sizing, and sourcing material. No video text, frames, or diagrams are copied here. All visuals are original drawings made for this guide.

- Example 1 source video, BLUETTI Apex 200 with WattCycle cable and two 5.12 kWh rack batteries: https://www.youtube.com/watch?v=p96IAVfhJd8 . Full credit line with title, channel, and date accessed: Power Stations Are RIPPING You Off. That ENDS Right Now! Bluetti Apex 200 Hack, by the channel There's A Trick For That, published 6 November 2026, accessed 21 December 2026. Steps in this guide taken from this video are credited at the point of use with timestamps: 1:25 solar inputs, 3:27 heater test, 3:50 two rack batteries, 6:22 charging together, 7:02 generator assist, 8:51 output limit, 10:27 Apex 300 comparison, 11:54 external controller option, 13:11 battery fault, 15:38 bigger battery option, 17:39 costs.
- Example 2 source video, EcoFlow Delta 3 Plus with WattCycle battery and cable kit and Renogy panels: https://www.youtube.com/watch?v=eXWVk55sZB4 . Full credit line with title, channel, and date accessed: EcoFlow Hates Me For Showing You This, by Footprint Hero with Alex Beale, published 28 August 2026 by the creator video list, accessed 21 December 2026. Steps in this guide taken from this video are credited at the point of use with timestamps: 0:14 cheaper panels, 2:23 official battery price, 2:55 three hack routes, 3:58 WattCycle kit, 6:29 panel checks, 7:05 wrong listing, 8:17 Renogy choice, 9:11 connection, 11:13 charge matching, 12:42 weak communication, 14:02 heater test, 14:42 panel risk, 17:05 downsides.

Maker manuals and datasheets used for every device fact, with dates accessed: Maker pages, manuals, and datasheets for BLUETTI, EcoFlow, WattCycle, itel distributors, Pylontech, and Jinko, all accessed 21 December 2026, listed in full in the device research notes in docs/research. Seller listings used for every price, with dates: Fouani Nigeria, Betapawa, CDCare, BLUETTI Nigeria, EcoFlow Nigeria, WattCycle, Renogy, BLUETTI United States, and EcoFlow United States listings, every price dated 21 December 2026 with stock state, listed in full in the pricing research notes in docs/research. Where a manual and a video or listing disagree, this guide follows the manual and says so.

If you make a video or guide building on this one, credit your sources the same way. It costs nothing and it keeps the chain of knowledge honest.

## 19. Skill and calculator script

This repo includes a skill that walks a user through sizing and shopping, and a calculator script that does the maths in sections 3, 4, 8, and 9. Inputs: appliance list with watts and hours, battery stored watt hours, usable fraction, inverter efficiency, panel watts and count, peak sun hours, cable length, and system voltage. Outputs: watt hours a day, peak steady watts, surge check against a stated inverter rating, run time for one and two batteries, panels needed, daily energy in against out, cable current, and a shopping list in the section 9 format.

The calculator is read only and local. It uses no network and sends no telemetry, meaning it reports nothing about you or your inputs to anyone. It must refuse unsafe combinations and say why in plain words. Refusals include: panel string cold voltage over a stated MPPT limit, cable current over a stated cable rating, fuse rating over cable rating, paralleling batteries with mismatched nominal voltage or chemistry, and state of charge gap over a stated allowed limit. A refusal is a safety answer, not an error. The script details, install steps, and test results live with the script in this repo: calculator.py in this repo root, examples in the examples folder, plain language instructions in docs/calculator.md, and 25 automated tests in the tests folder, all passing at publication. Run python3 calculator.py with the example file for your station first, then change the numbers to your own loads.

Use the calculator to run your own numbers, then sanity check the answer against the worked examples in this guide. If the two disagree, find out why before buying. Maths you understand protects you better than maths you merely ran.

---

End of guide. Start again at the safety gate before your first connection, and keep your notes, manuals, and receipts together. A system you understand, measured, and checked will serve you quietly for years.
