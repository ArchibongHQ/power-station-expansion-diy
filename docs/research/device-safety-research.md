# Device and safety research: Power Station Expansion DIY

Date: 21 December 2026, West Africa Time.
Scope: maker manuals and maker pages first, seller listings second, reviews third.
Rule used in this file: where a maker manual could not be found, the file says not publicly available or not verified. No limit is invented.

## Plain verdicts first

1. BLUETTI Apex 200 and BLUETTI Apex 300 are two different models. Apex 200 is not a typing error for Apex 300. Apex 200 holds 2,560 watt hours, gives 3,200 watts on its own, and takes up to 3,000 watts of solar through two different inputs. Apex 300 holds 2,764.8 watt hours, gives 3,840 watts, and takes up to 2,400 watts of solar through two inputs of 1,200 watts each. The guide must name the exact model every time, because the solar limits are not the same.
2. EcoFlow DELTA 3 Plus holds 1,024 watt hours and gives 1,800 watts. It takes solar through two inputs. Each input is limited to 11 to 60 volts, 15 amps, and 500 watts. The two inputs together take 1,000 watts at most.
3. The WattCycle method in the videos is not a solar input trick. It is a direct battery to battery link through the power station expansion port. EcoFlow uses an XT150 style extra battery port. BLUETTI uses a round P090D style expansion port, which WattCycle calls P90D. WattCycle sells a cable for each port. The cable is rated at 50 amps both ways. It has an 80 amp fuse in the current version. WattCycle says the two sides must both be 51.2 volt lithium iron phosphate systems, and the voltage gap before connection must be 1 volt or less.
4. That WattCycle link is a third party method. BLUETTI and EcoFlow do not approve it in the documents found. WattCycle itself warns that using its kit may void the power station warranty. The guide must say this in plain words before any shopping list.
5. The WattCycle rack battery claim is proved. It is a 51.2 volt, 100 amp hour, 5,120 watt hour lithium iron phosphate rack battery. Its battery management system allows 100 amps continuous charge and discharge on the maker page, with lower recommended currents. Up to 20 units can sit in parallel. One unit must not sit in series with another to make a higher voltage bank.
6. itel Power Tank verdict: no for the WattCycle direct expansion method, for both the Power Tank 500 and the Power Tank 1000. No expansion battery port was found in the manual details or seller listings checked. The internal battery voltage of the full pack is not publicly available in a clear maker document. The only proved charging paths are grid charging and solar charging through the solar input, inside the stated voltage, current, and watt limits. Feeding an external battery into the solar input is not verified and is not approved in any document found, so the guide must not teach it.
7. Pylontech direct verdict: no as an approved direct add on for Apex 200, Apex 300, DELTA 3 Plus, or either itel Power Tank. Pylontech US5000 and US3000C are 48 volt class batteries with a charge voltage of 52.5 to 53.5 volts for US5000. That does not match a 51.2 volt power station battery that charges toward about 58 volts. Pylontech UF5000 is 51.2 volts and its charge voltage is 56 to 56.8 volts, so the voltage class is close. Close is not approval. No maker document found approves a P090D or XT150 cable, a shared battery management link, or mixing Pylontech with BLUETTI, EcoFlow, or itel batteries. Pylontech fits the hybrid inverter path, where a 48 volt hybrid inverter is built and set up for that battery.
8. Panel verdict: one large Jinko panel fits one 60 volt solar input on Apex 300, DELTA 3 Plus, and itel Power Tank, with limits on current and watts. Two large panels in series break every 60 volt input in this file. Two large panels in parallel break the current limit of most inputs here. The one clear exception is itel Power Tank 1000 with two 550 watt or two 580 watt panels in parallel, inside its 30 amp and 1,200 watt limits. Apex 200 is different again, because its high voltage solar input takes panels in series.

## Words used in this file

Watt hour, written Wh, is stored energy. A 1,000 Wh battery can in theory run a 100 watt load for 10 hours, before losses.
Watt, written W, is power at one moment. It says how much the inverter can carry at once.
Volt, written V, is electrical pressure. Amp, written A, is electrical flow.
Voc is open circuit voltage. It is the highest voltage a panel shows when it is not supplying a load. The solar input limit must be checked against Voc, not against the lower working voltage.
Isc is short circuit current. It is the highest current a panel can push into a short. The solar input current limit must be checked against Isc.
Vmp and Imp are the voltage and current where a panel makes its rated power in standard test conditions.
MPPT means maximum power point tracking. It is the solar charger inside the unit. It finds the panel voltage that gives the most power, inside its allowed range.
BMS means battery management system. It is the guard circuit inside a battery. It watches cell voltage, current, and temperature, and it can cut the battery off to protect it.
LiFePO4 means lithium iron phosphate. It is the battery chemistry used by every main device in this file.
State of charge means how full a battery is, usually shown as a percent.

## 1. BLUETTI Apex 200 and Apex 300

### Naming question, settled

BLUETTI sells both models at the same time and publishes a direct comparison page for Apex 200 against Apex 300. Apex 200 launched in November 2026 in the United States and Australia, from maker and launch reports checked. Apex 300 is the older and larger split phase model. A video that says Apex 200 must be treated as Apex 200 until the video review proves the badge on the unit. The guide must not copy Apex 300 limits onto Apex 200, or the other way round.

Region warning: the United States Apex 200 is a 120 volt model. An Australian listing checked gives a 230 volt version and a wider high voltage solar range of 60 to 450 volts, while the United States maker page gives 60 to 280 volts. The guide must tell the reader to read the rating label and manual for the exact unit in front of them. A reader in Nigeria needs a 230 volt, 50 hertz unit. A 120 volt import is the wrong tool for Nigerian appliances, even if the battery size looks right.

### Apex 200 specification table

| Field | Proved value | Source level |
| --- | --- | --- |
| Capacity | 2,560 Wh, LiFePO4 | Maker page |
| Inverter output | 3,200 W continuous on its own, 120 V in the United States version | Maker page |
| Higher output condition | Up to 3,600 W with a compatible expansion battery, or under supported AC or solar input conditions | Maker page |
| Surge or lifting power | 5,400 W lifting power on the maker page headline. Timed surge bands were reported from the manual by a review site at up to 4,800 W. The exact timed surge table is not verified from a maker manual in this research | Maker page for lifting power, review for surge bands |
| Solar input, low voltage | XT60 input, 12 to 60 V, 25 A maximum, 1,000 W maximum | Seller listing that repeats maker specifications, matched by review sites. Maker page proves the 1,000 W low voltage share |
| Solar input, high voltage | MC4 input, 60 to 280 V in the United States version, 16 A maximum, 2,000 W maximum | Maker page for voltage range and watts, seller listing for 16 A |
| Number of solar inputs | 2, one low voltage and one high voltage | Maker page |
| Total solar input | 3,000 W maximum combined | Maker page |
| Official expansion batteries | Up to 6 compatible B300K or B500K batteries on one unit. Six B500K batteries give 33.28 kWh nominal with the base unit | Maker page |
| Larger official system | Three Apex 200 units with Hub A1 and 18 B500K batteries reach 99.84 kWh and 6,000 W combined, per maker page | Maker page |
| Pass through charging | Yes. A seller specification table lists pass through charging as yes, and the maker page describes UPS backup at 15 milliseconds or less when UPS mode is turned on in the app. The bypass watt limit is not verified from a maker manual in this research | Seller table and maker page |
| AC charging | Exact AC charging watt limit by connection type is not verified from a maker manual in this research. Check the manual for the exact regional unit | Not verified |
| Weight | About 27 kg, or 59.5 pounds | Maker comparison page |
| Warranty | 5 years in the United States, per maker comparison page. Nigerian warranty terms for Apex 200 are not publicly available in this research | Maker comparison page |

### Apex 300 specification table

| Field | Proved value | Source level |
| --- | --- | --- |
| Capacity | 2,764.8 Wh, 51.2 V, 54 Ah, LiFePO4 | Maker flyer and seller tables |
| Inverter output | 3,840 W continuous, 120 V and 240 V split phase in the United States version. A 230 V version exists in some markets | Maker flyer and seller tables |
| Surge or lifting power | 7,680 W lifting power | Maker and seller tables |
| Solar input | 2 XT60 inputs. Each input is 12 to 60 V, 20 A maximum, 1,200 W maximum. Total solar input is 2,400 W | Maker flyer and manual extract |
| Solar current limit by voltage | The manual extract gives lower current limits at low voltage. In one mode, 12 to 16 V is limited to 8.2 A and 30 to 60 V is limited to 20 A. In the other mode shown, 12 to 30 V is limited to 8.2 A and 16 to 60 V is limited to 20 A. The guide must tell the reader to check the mode setting in the app and manual, because a 12 volt source will not give full current | Manual extract |
| Number of solar inputs | 2 | Maker flyer |
| Official expansion batteries | Up to 6 B300K, B300S, or B300 batteries per unit in maker material. Six B300K batteries give 19,353.6 Wh total with the base unit. B500K support is also stated in newer maker comparison material, with one B500K giving 7,884.8 Wh total. Mixing battery models is not recommended in the manual extract | Maker flyer, manual extract, maker comparison page |
| Pass through charging | Yes, as AC bypass. Maker flyer values are 120 V at 50 A for 6,000 W maximum charging plus bypass, and 240 V at 50 A for 12,000 W maximum charging plus bypass, with the correct 50 A connection. A normal 15 A AC input is limited to 1,800 W maximum with bypass in seller tables | Maker flyer and seller tables |
| Weight | About 38 kg, or 83.8 pounds | Maker comparison page |
| Warranty | 5 years in the United States, per maker comparison page and flyer | Maker material |

### BLUETTI warranty terms that matter for third party batteries

The BLUETTI Nigeria warranty page checked gives 24 to 36 months for portable power stations and home backup systems, and 12 months for solar panels and accessories such as cables and chargers. It says the warranty is limited to the country of purchase and becomes invalid when items are taken or shipped to other countries. Exclusions include misuse, unauthorised modification, repair, disassembly, and operation not in accordance with official instructions or manuals. Warranty words differ by country, so the guide must tell the reader to read the warranty for their own country and seller.

Plain meaning for the guide: a WattCycle battery on a BLUETTI expansion port is not an official BLUETTI expansion battery. If the BLUETTI unit fails, BLUETTI may refuse the claim if it finds the third party link caused the fault, or that the unit was used outside its manual. WattCycle warns of the same risk on its own cable page. The reader must choose that risk with open eyes.

## 2. EcoFlow DELTA 3 Plus

| Field | Proved value | Source level |
| --- | --- | --- |
| Capacity | 1,024 Wh, LiFePO4. The manual specification reported by review sites gives 51.2 V and 20 Ah | Maker page and manual reports |
| Inverter output | 1,800 W continuous. Surge is 3,600 W. X-Boost allows some resistive loads up to 2,400 W in 230 V regions and 2,600 W in 120 V regions, per maker pages. X-Boost lowers voltage to keep a heating load running, so it is not the same as a true 2,400 W inverter for every load | Maker pages |
| Solar input per port | 2 XT60i style ports. Each port is 11 to 60 V, 15 A maximum, 500 W maximum | Maker page and manual reports |
| Total solar input | 1,000 W maximum, from 500 W plus 500 W | Maker page |
| Number of solar inputs | 2 | Maker page |
| AC charging | 1,500 W maximum | Maker page |
| Official extra battery support | One extra battery through the XT150 extra battery port. Maker material lists DELTA 3 Extra Battery, DELTA 2 Extra Battery, DELTA 2 Max Extra Battery, and DELTA Pro 3 Extra Battery. Total capacity reaches about 5 kWh with the 4,096 Wh DELTA Pro 3 Extra Battery, for 5,120 Wh total | Maker pages and seller tables |
| Pass through charging | Yes. The manual says bypass mode turns on by itself when the unit charges and discharges through the AC ports at the same time. UPS transfer time is 10 milliseconds, or under 10 milliseconds in specification lists. The exact bypass watt limit was not printed in the material read, so it is not verified in this research | Maker manual extract |
| Weight | Not verified in this research | Not verified |
| Warranty | 5 years, per maker pages. Regional terms still control the claim | Maker pages |

### EcoFlow warranty terms that matter for third party batteries

The EcoFlow United States warranty policy checked says the warranty does not apply to non EcoFlow branded hardware. It also excludes damage from use of the equipment with third party accessories, products, or ancillary peripheral equipment, connection to an improper power supply, and unauthorised modification of circuits and mismatch or misuse of battery and charger. Plain meaning: a WattCycle battery on the XT150 port sits squarely inside the words EcoFlow can use to refuse a claim, if EcoFlow links the fault to that use. WattCycle warns that its kit may void the EcoFlow warranty. The guide must print that warning beside the method, not in small print at the end.

## 3. WattCycle cable kits and rack battery

### Rack battery specification table

| Field | Proved value | Source level |
| --- | --- | --- |
| Product | WattCycle V2.5 5.12 kWh rack mount LiFePO4 battery, 3U size | Maker page |
| Nominal voltage | 51.2 V. The same product is also marketed as a 48 V class battery. 51.2 V is the exact nominal figure | Maker page |
| Capacity | 100 Ah, 5,120 Wh, which is 5.12 kWh | Maker page |
| Chemistry | LiFePO4 | Maker page |
| BMS current limit | 100 A continuous discharge. Maker page also states 100 A maximum continuous discharge, 95 A maximum charge in its sizing notes, recommended 50 A discharge and 20 A charge. The specification table gives maximum charge current 100 A and recommended charge current 20 A. Where the page differs with itself, the guide must use the lower safe figure and tell the reader to confirm with WattCycle for their unit | Maker page |
| Over current protection | 120 A plus or minus 10 A for 10 seconds on discharge, per specification table. A seller summary gives peak protection of 200 A plus or minus 10 A for 2 seconds. The peak figure differs by source, so the guide must not design around a peak figure | Maker page and seller summary |
| Max charge voltage | 58.4 V | Maker page |
| Parallel limit | Up to 20 units in parallel, for 102.4 kWh nominal. Series limit is 1, which means do not stack units in series for a higher voltage | Maker page |
| Communication ports | CAN, RS485, and RS232, plus Bluetooth and an LCD screen on the V2.5 model | Maker page |
| Terminals | M8 stud terminals | Maker page |
| Size and weight | 485 by 450 by 133 millimetres, about 41.7 to 42 kg | Maker page |
| Ingress rating | IP20 in seller and maker material checked. IP20 means indoor, dry, and protected from fingers and large objects. It does not mean water resistant | Maker and seller material |
| Warranty | Battery 5 years, extended to 7 years total after registration, on Australian and United States pages checked. A European page gives 5 plus 5 years with registration. Accessories carry 1 year. Warranty length depends on region, so the guide must name the region | Maker pages |

### Cable kit specification table

| Field | EcoFlow cable | BLUETTI cable |
| --- | --- | --- |
| Maker name | WattLINK cable for EcoFlow DELTA 2 and DELTA 3 series | WattLINK P90D expansion cable for BLUETTI |
| Power station connector | XT150 style plug for the extra battery port | Round P090D style plug for the expansion port. WattCycle shortens the name to P90D |
| Battery connector | M8 ring terminals | M8 ring terminals |
| Cable gauge | 8 AWG. AWG means American Wire Gauge. A lower AWG number means a thicker cable. 8 AWG copper is about 8.37 square millimetres | 8 AWG |
| Length | About 1 metre, listed as 40 inches or 105 centimetres | About 1 metre, listed as 39 inches or 100 centimetres |
| Current rating | 50 A maximum continuous, both ways | 50 A maximum continuous, both ways |
| Fuse | 80 A built in fuse in the current upgraded version. The guide must tell the buyer to confirm the fuse rating printed on the cable they receive | 80 A built in fuse |
| Voltage and chemistry rule | 51.2 V LiFePO4 only, voltage gap 1 V or less before connection | 51.2 V LiFePO4 only, voltage gap 1 V or less before connection |
| Models WattCycle claims | DELTA 2, DELTA 2 Max, DELTA 3, DELTA 3 Plus, and WAVE 3 | Apex 200, Apex 300, AC200L, AC200MAX, AC300, and AC200PL in maker listings. WattCycle notes that AC300 and AC200L need at least one official B300 battery connected first as a guide for the communication handshake. Whether Apex 200 or Apex 300 needs an official battery first is not verified in the material read, so the guide must flag it as a question to confirm with WattCycle in writing before purchase |
| Communication | No battery data link. Each side manages its own BMS and state of charge. The power station display can drift away from the rack battery display, because the station estimates from voltage | Same. No battery data link |
| Warranty | 1 year for accessories | 1 year for accessories |

Fuse warning that the guide must carry: an 80 A fuse on a cable rated at 50 A continuous is a short circuit guard, not an overload guard for the 50 A rating. Current between 50 A and 80 A can run for a long time without blowing that fuse. The system must be sized so normal current stays at or under 50 A through that cable. A reader must never fit a bigger fuse to stop nuisance blowing. A blowing fuse is a message that something is wrong.

Current maths for the cable: at 51.2 V, 50 A is 2,560 W of DC power before losses. A DELTA 3 Plus at full 1,800 W AC output needs about 39 A from a 51.2 V battery at 90 percent inverter efficiency, and about 46 A if battery voltage has fallen to 44 V. That fits inside 50 A with little room to spare. An Apex 200 at 3,200 W needs about 69 A at 51.2 V and about 81 A at 44 V, if the rack battery had to carry the whole load alone. An Apex 300 at 3,840 W needs about 83 A at 51.2 V and about 97 A at 44 V on the same basis. In real use the internal battery and the rack battery share the load, and the expansion port and cable cap the rack share at 50 A. The guide must state the cap plainly: the rack battery adds energy and runtime, but through this cable it cannot add more than about 2,560 W of DC power at nominal voltage, and less as voltage falls. Full inverter output still depends on the internal battery being present and charged.

Two rack batteries on one cable: video one shows with two 5.12 kWh rack batteries and one cable. Two batteries in parallel still feed through the same 50 A cable, so the cable cap does not rise. Each battery needs its own fuse protection on its own lead where batteries sit in parallel, and the parallel link cables between batteries must be sized for the current they carry. The guide shows that layout with a fuse per battery, not one fuse for the whole bank.


## 4. itel Power Tank models in Nigeria

Two Power Tank models are sold in Nigeria in the listings checked. A smaller Power Go Pro at 200 W and 320 Wh also appears in one distributor list. It is not a Power Tank model and it is outside the verdict below, except for the same rule: no expansion port was found for it either, and that point is not verified from a maker manual.

### Power Tank 500, model IESS-05K10N

| Field | Proved value | Source level |
| --- | --- | --- |
| Capacity | 1,000 Wh nominal, LiFePO4. Manual details reported by sellers give 1,004.8 Wh, with a battery rating of 3.2 V and 314 Ah. That rating reads like a cell level rating. The full pack voltage is not publicly available in a clear maker document | Seller listings that quote the May 2025 manual, and a datasheet copy |
| Inverter output | 500 W continuous pure sine wave, 230 V. Maximum apparent power 600 VA. Some seller pages claim 1,000 W surge. The surge claim conflicts across sellers, so the guide must use 500 W continuous and 600 VA as the safe figures, and mark surge as not verified | Datasheet copy and seller listings |
| Solar input | 400 W maximum operating PV input. Maximum PV access power 720 W, which does not raise the 400 W charging ceiling. MPPT range 11 to 60 V. Maximum PV voltage 60 V. Maximum input current 13.5 A. Maximum short circuit current 20 A. One MPPT tracker | Datasheet copy and distributor page that quotes the manual |
| Number of solar inputs | 1 | Datasheet copy |
| Grid input | 90 to 280 V AC operating range | Datasheet copy |
| Transfer time | Up to 20 milliseconds | Seller listings that quote the manual |
| Official expansion battery | None found. One seller specification table states external battery expansion not confirmed | Seller table |
| Warranty | 2 years in Nigerian seller listings | Seller listings |

### Power Tank 1000, model IESS-1K20N

| Field | Proved value | Source level |
| --- | --- | --- |
| Capacity | 2,000 Wh, LiFePO4. Seller listings give a battery rating of 6.4 V and 314 Ah, which again reads like a cell level rating. The full pack voltage is not publicly available in a clear maker document | Seller listings |
| Inverter output | 1,000 W continuous pure sine wave, 230 V. Maximum apparent power 1,200 VA. One comparison page claims 2,000 W peak and a 48 V internal battery, and also claims 600 W solar input. Those claims conflict with every other listing checked and read as invented detail. The guide must not use them | Seller listings, with conflict noted |
| Solar input | 1,200 W maximum PV input. MPPT range 11 to 60 V. Maximum PV voltage 60 V. Maximum PV input current 30 A | Seller listings that agree with each other |
| Number of solar inputs | 1 | Seller listings |
| Grid input | 90 to 280 V AC | Seller listings |
| Transfer time | 20 milliseconds or less | Seller listings |
| Weight | About 19 kg | Seller listings |
| Official expansion battery | None found in any listing checked | Seller listings |
| Warranty | 2 years in Nigerian seller listings | Seller listings |

The prior note is proved in its main figures: Power Tank 1000 model IESS-1K20N, 2,000 Wh LiFePO4, 1,000 W output, solar input up to 1,200 W, MPPT 11 to 60 V. The note also said expandability was unverified. After this research, expandability by the WattCycle method is a plain no, for the reasons below.

### itel verdict, model by model

Power Tank 500 IESS-05K10N: no. It has no expansion battery port in the documents found. Its internal pack voltage is not publicly available, and the cell level rating of 3.2 V gives no basis to parallel a 51.2 V rack battery. The only proved way to add energy is to charge it from grid or from a solar panel inside the 11 to 60 V, 13.5 A, 20 A short circuit, and 400 W operating limits. Runtime can also be extended in the ordinary way, by running fewer loads, or by charging a second separate unit and swapping loads. That is not expansion of the unit itself.

Power Tank 1000 IESS-1K20N: no, on the same grounds. It has no expansion battery port in the documents found. Its internal pack voltage is not publicly available. The only proved way to add energy is grid charging or solar charging inside the 11 to 60 V, 30 A, and 1,200 W limits.

What about feeding a 51.2 V rack battery into the itel solar input, since 51.2 V sits inside 11 to 60 V? That idea fails the proof test. A solar input expects a panel, which is a current limited source. A rack battery is a stiff voltage source that can push 100 A into a fault. No itel document found approves a battery on the PV input, states a reverse current behaviour, or states what the MPPT does when its input voltage stays fixed while the internal battery fills. The same warning applies to feeding any battery into any solar input in this guide, including BLUETTI and EcoFlow solar inputs. The guide must not teach it. If itel later publishes a written approval with limits, the verdict can change. Until then, the answer is no.

Seller claim corrected: some Nigerian seller pages pair Power Tank 1000 with two 625 W panels. Two 625 W Jinko panels in parallel give 1,250 W nameplate, about 30.6 A working current, and about 32.3 A short circuit current. All three figures break the stated 1,200 W and 30 A limits. In series they break the 60 V limit at once. The guide must correct that pairing and recommend two 550 W or two 580 W panels in parallel instead, with the maths shown in the panel section.

## 5. Pylontech models in Nigeria

Nigerian listings checked in December 2026 show Pylontech US2000C, US3000C, US5000, and UF5000 on sale, plus brackets and cable kits, and larger Pylontech systems through Fouani listings. UF5000 is the newer 51.2 V model in listings checked. The guide should treat UF5000 and US5000 as the first choices to price, and US3000C and US2000C as older models that a buyer may still meet in Nigeria. Exact current production status for each model is not verified from a maker page opened in this research.

### Pylontech specification table

| Field | US3000C | US5000 | UF5000 |
| --- | --- | --- | --- |
| Nominal voltage | 48 V | 48 V | 51.2 V |
| Nominal energy | 3,552 Wh | 4,800 Wh | 5,120 Wh |
| Usable energy | 3,374 Wh at 95 percent depth of discharge | 4,560 Wh at 95 percent | 4,864 Wh at 95 percent |
| Capacity in amp hours | 74 Ah class, from energy divided by voltage. Maker tables state energy | 100 Ah | 100 Ah by arithmetic, 5,120 divided by 51.2. The manual states energy in watt hours |
| Charge voltage | Not verified in this research | 52.5 to 53.5 V | 56 to 56.8 V |
| Discharge voltage range | Not verified in this research | 43.5 to 53.5 V | 45.6 to 56.8 V |
| Recommended continuous current | 37 A | 80 A | 100 A |
| Maximum continuous current | 37 A | 100 A, with 101 to 120 A for 15 minutes | 100 A, with about 105 to 119 A for 15 minutes |
| Peak current | 90 to 200 A for 15 seconds | 121 to 200 A for 15 seconds | 121 to 200 A for 15 seconds |
| Parallel limit | Up to 16 in one battery group | Up to 16 in one battery group in the manual checked. A newer datasheet summary gives up to 20 in a single string. The guide must tell the reader to follow the manual supplied with their unit | Up to 20 in one battery group |
| Communication | RS485 and CAN | RS485 and CAN | RS485 and CAN |
| Size and weight | 442 by 420 by 132 millimetres, 32 kg | 442 by 420 by 161 millimetres, 39.7 kg | 442 by 452.6 by 161 millimetres, 42 kg |
| Ingress rating | IP20 | IP20 | IP20 |
| Warranty | Not verified for Nigeria in this research. Confirm term in writing with an authorised seller | Not verified for Nigeria in this research. Confirm term in writing with an authorised seller | Seller claims range from 5 years to 10 years by country. No Pylontech document stating a UF5000 warranty term was opened in this research, so the term is not verified. Design life of 15 years at 25 degrees Celsius is not a warranty |

Mixing rule: Pylontech material states that batteries must not be connected with a different type of battery, and UF5000 modules must not be connected in series because the BMS is built for 51.2 V. UF5000 must not be mixed with US5000, US3000C, or US2000C in one bank, per seller material that repeats the manual. US5000 manual material allows defined mixing inside the US family with master and slave priority rules. None of that mixing material covers BLUETTI, EcoFlow, WattCycle, or itel batteries.

### Pylontech verdict by power station

Apex 200: direct connection, no. The Apex battery is a 51.2 V class system that charges toward about 58 V. US5000 and US3000C charge to 53.5 V at most, so a direct parallel link would either hold the Pylontech at an unsafe voltage for its design, or hold the Apex back from full charge, with two BMS units fighting and no shared data link. UF5000 voltage is close, at 56 to 56.8 V charge, but there is no approved cable, no shared BMS link, and Pylontech mixing rules forbid a different battery type. Hybrid inverter path, yes. A 48 V hybrid inverter set up for Pylontech, with CAN communication, correct charge voltage, DC fuse or breaker, and earthing, is the proved route. At that point the Pylontech and hybrid inverter form the main system, and the Apex becomes a separate portable unit, not a part of the same battery bank.

Apex 300: direct connection, no, for the same reasons. The Apex 300 battery is proved at 51.2 V and 54 Ah. Hybrid inverter path, yes, as a separate main system.

DELTA 3 Plus: direct connection, no, for the same reasons. Its battery is 51.2 V and 20 Ah. A 100 Ah Pylontech beside a 20 Ah internal battery is also a five to one capacity mismatch on a direct link with no shared BMS, which makes state of charge drift and unequal current sharing worse. Hybrid inverter path, yes, as a separate main system.

itel Power Tank 500 and 1000: direct connection, no. There is no expansion port, and the internal pack voltage is not publicly available. Hybrid inverter path, yes, as a separate main system that replaces the Power Tank role for larger loads. The Power Tank can still serve small loads on its own. The two systems must not be wired into one battery bank, and their AC outputs must never be tied together.

Numbers for the hybrid path, so the guide can price it honestly: one UF5000 gives 4,864 Wh usable and 100 A continuous. At 51.2 V that is 5,120 W of DC power before losses, and about 4,600 W of AC power at 90 percent inverter efficiency, falling as voltage falls. A 5 kW hybrid inverter at full load needs about 109 A at 51.2 V and about 126 A at 44 V, so one UF5000 or one US5000 is not enough battery for sustained full 5 kW output. Two modules in parallel give 200 A of battery current capability and about 9.7 kWh usable for UF5000. US3000C at 37 A gives only about 1,776 W of DC power at 48 V per module, so a 5 kW inverter needs at least three US3000C modules by current alone, and four is the sensible count once voltage fall and surge are included. The inverter maker minimum battery capacity rule also controls the design, and it must be checked for the exact inverter model.

## 6. Compatibility matrix

Reading guide for the matrix: Yes means the maker approves it in documents found. Third party means a cable maker claims it and sells a kit, but the power station maker does not approve it and warranty risk sits with the owner. No means do not do it, for the reason stated.

| Power station | Official expansion battery | WattCycle rack battery through expansion port | WattCycle or any battery through solar input | Pylontech direct | Pylontech through hybrid inverter |
| --- | --- | --- | --- | --- | --- |
| BLUETTI Apex 200 | Yes. Up to 6 B300K or B500K | Third party. WattCycle claims Apex 200 support with its P90D cable, 50 A cap, 1 V matching rule. Whether an official battery must sit in the system first is not verified. Warranty risk applies | No. Not approved in any document found | No. Voltage class clash for US models, no approved cable or BMS link for UF5000, mixing rules forbid it | Yes, as a separate main system with a 48 V hybrid inverter set up for Pylontech |
| BLUETTI Apex 300 | Yes. Up to 6 B300K, B300S, or B300, and B500K in newer maker material | Third party. WattCycle claims Apex 300 support with its P90D cable, 50 A cap, 1 V matching rule. Guide battery question not verified. Warranty risk applies | No. Not approved in any document found | No, same reasons as Apex 200 | Yes, as a separate main system |
| EcoFlow DELTA 3 Plus | Yes. One extra battery, DELTA 3, DELTA 2, DELTA 2 Max, or DELTA Pro 3 Extra Battery, up to 5,120 Wh total | Third party. WattCycle claims DELTA 3 Plus support with its XT150 cable, 50 A cap, 1 V matching rule. Warranty risk applies, and EcoFlow warranty words name third party accessories directly | No. Not approved in any document found | No, same reasons, plus five to one capacity mismatch | Yes, as a separate main system |
| itel Power Tank 500 IESS-05K10N | No official expansion battery found | No. No expansion port found | No. Not approved, and pack voltage is not publicly available | No | Yes, as a separate main system |
| itel Power Tank 1000 IESS-1K20N | No official expansion battery found | No. No expansion port found | No. Not approved, and pack voltage is not publicly available | No | Yes, as a separate main system |

One more rule for every row: never tie two AC outputs together, never plug a power station output into a house socket to back feed house wiring, and never open a sealed power station to reach its internal battery. House circuit backup needs proper transfer equipment and a licensed electrician.


## 7. Jinko panels in Nigeria, and panel fit tables

Fouani listings checked in December 2026 show Jinko panels at 585 W, 615 W, 620 W, 625 W, 635 W, 650 W, 715 W, and 725 W. The 625 W Fouani listing gives dimensions of 2,382 by 1,134 by 30 millimetres, weight 32.4 kg, 12 year product warranty, and 25 year linear power warranty. It does not print Voc or Isc on the listing page checked, so the guide must take those figures from the datasheet for the exact model code on the panel label. Other Nigerian sellers list 550 W and 580 W class panels. The 550 W Tiger Pro series is an older P type series. Current buying in Nigeria centres on N type panels from about 580 W upward. The table below uses one proved datasheet model per watt class. A panel with the same watt number but a different model code can have different voltage and current, so the label always wins.

### Panel specification table, standard test conditions

Standard test conditions mean 1,000 watts per square metre of light, cell temperature 25 degrees Celsius. Real panels run hotter and make less power at noon in Nigeria. Voc rises on cold mornings, which is why cold maths matters even in a warm country, and matters a great deal for readers in cold places.

| Panel class and model | Pmax | Vmp | Imp | Voc | Isc | Size in millimetres | Weight | Voc temperature coefficient |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 550 W, JKM550M-72HL4 | 550 W | 40.90 V | 13.45 A | 49.62 V | 14.03 A | 2,278 by 1,134 by 30 to 35, by revision | 27 to 28 kg | Minus 0.28 percent per degree Celsius |
| 580 W, JKM580N-72HL4-(V) | 580 W | 43.35 V | 13.38 A | 52.31 V | 14.01 A | 2,278 by 1,134 by 30 | 27.0 kg | Minus 0.25 percent per degree Celsius |
| 625 W, JKM625N-66HL4M-BDV | 625 W | 40.88 V | 15.29 A | 49.28 V | 16.14 A | 2,382 by 1,134 by 30 | 32.4 kg | Minus 0.25 percent per degree Celsius class figure |
| 650 W, JKM650N-66QL6-BDV, Tiger Neo 3.0 | 650 W | 42.57 V | 15.27 A | 50.26 V | 15.98 A | 2,382 by 1,134 by 30 | 32.5 kg | Minus 0.24 percent per degree Celsius |

Bifacial note: the 625 W and 650 W models above are bifacial, which means the back face also makes power from reflected light. Datasheet bifacial figures give higher current, for example Isc of 17.80 A for the 650 W model under bifacial test conditions. Current limits must be checked with headroom for back face gain where panels sit over bright ground or a light roof. A panel that only just fits a current limit on front face figures does not fit safely in bifacial use.

### Cold morning voltage, worked example

Formula: cold Voc equals Voc at standard test conditions, multiplied by one plus the Voc temperature coefficient multiplied by cell temperature minus 25. The coefficient is negative, so colder cells give higher voltage.

Worked example with the 580 W panel: Voc is 52.31 V and the coefficient is minus 0.25 percent per degree Celsius.
At 15 degrees Celsius, a cool Nigerian morning in highland areas: 52.31 multiplied by 1.025 equals 53.62 V.
At 0 degrees Celsius: 52.31 multiplied by 1.0625 equals 55.58 V.
At minus 10 degrees Celsius: 52.31 multiplied by 1.0875 equals 56.89 V.
One panel stays under a 60 V input limit in all three cases. Two panels in series double the figure, to 107.2 V, 111.2 V, and 113.8 V. Every 60 V input in this file would be destroyed or shut down by that string. Series wiring is therefore forbidden on Apex 300, DELTA 3 Plus, itel Power Tank, and the Apex 200 low voltage input, for every panel class in the table.

Cold Voc for one panel, all classes:

| Panel | Voc at 25 degrees | Voc at 15 degrees | Voc at 0 degrees | Voc at minus 10 degrees |
| --- | --- | --- | --- | --- |
| 550 W | 49.62 V | 51.01 V | 53.09 V | 54.48 V |
| 580 W | 52.31 V | 53.62 V | 55.58 V | 56.89 V |
| 625 W | 49.28 V | 50.51 V | 52.36 V | 53.59 V |
| 650 W | 50.26 V | 51.47 V | 53.28 V | 54.48 V |

Safety margin rule for the guide: keep cold Voc at least 5 percent under the input limit where the maker gives no clearer rule. On a 60 V input that means a design ceiling of 57 V cold Voc. One panel of any class in the table passes, even at minus 10 degrees. The 580 W panel at minus 10 degrees, at 56.89 V, sits close to that ceiling, so a colder site needs a lower Voc panel or a higher voltage input.

### Panel fit by power station

Apex 300, each of two inputs at 12 to 60 V, 20 A, 1,200 W:
One panel of any class in the table fits one input. Voc passes cold checks. Isc of 14.03 A to 16.14 A passes the 20 A limit, with bifacial headroom still inside 20 A for the 650 W model at 17.80 A bifacial Isc. Watts pass, since 650 W is under 1,200 W. Best simple layout is one panel per input, two panels total, for 1,100 W to 1,300 W nameplate. Two panels in parallel on one input fail current, at 28.0 A to 32.3 A Isc against a 20 A limit. Two in series fail voltage. Note the low voltage current mode limit in the manual extract. A single large panel works at about 41 V to 43 V, which sits in the full current band, so that limit does not bite for this layout. It does bite for 12 V sources.

DELTA 3 Plus, each of two inputs at 11 to 60 V, 15 A, 500 W:
One 550 W panel fits one input on voltage and current, with Isc 14.03 A under 15 A. Output is clipped at 500 W, so about 50 W of nameplate is wasted at peak sun. One 580 W panel also fits on voltage and current, with Isc 14.01 A under 15 A, clipped at 500 W. One 625 W panel fails current, with Isc 16.14 A over 15 A, before bifacial gain. One 650 W panel fails current, with Isc 15.98 A over 15 A, and 17.80 A under bifacial conditions. The guide must not recommend 625 W or 650 W class panels for DELTA 3 Plus, even though sellers pair them freely. Two panels in parallel on one input fail current by a wide margin. Two in series fail voltage. Best layout is one 550 W or 580 W panel per input, two panels total, 1,100 W to 1,160 W nameplate clipped to 1,000 W charging at peak.

itel Power Tank 500, one input at 11 to 60 V, 13.5 A operating, 20 A short circuit, 400 W operating, 720 W access:
One 550 W panel fits on voltage, with cold Voc under 60 V. Imp of 13.45 A sits just under the 13.5 A operating limit. Isc of 14.03 A sits under the 20 A short circuit limit. Charging is clipped at 400 W. One 580 W panel fits on the same basis, with Imp 13.38 A, clipped at 400 W. One 625 W or 650 W panel fails the operating current limit, with Imp above 15 A against a 13.5 A limit, even though Isc stays under 20 A. The guide should recommend one 450 W to 580 W panel for this model and state the 400 W clip in plain words, so the buyer does not pay for watts the unit cannot take.

itel Power Tank 1000, one input at 11 to 60 V, 30 A, 1,200 W:
One panel of any class fits. Two 550 W panels in parallel fit, at 1,100 W nameplate, Imp 26.90 A, Isc 28.06 A, all inside limits. Two 580 W panels in parallel fit, at 1,160 W, Imp 26.76 A, Isc 28.02 A. Two 625 W panels in parallel fail, at 1,250 W, Imp 30.58 A, Isc 32.28 A. Two 650 W panels in parallel fail by more. Any two panels in series fail voltage. Best layout is two 580 W panels in parallel for the most energy inside the limits, or two 550 W panels where price per watt is better. Parallel panels need matched model, matched direction, and a proper parallel connector or combiner with fuse protection per string where the design calls for it. The guide must show the fuse rule from the safety section.

Apex 200 low voltage XT60 input, 12 to 60 V, 25 A, 1,000 W:
One panel of any class fits. Two panels in parallel fail current, at 28.0 A to 32.3 A Isc against 25 A. Two in series fail voltage. This input suits one large panel, or smaller portable panels in parallel inside the current limit.

Apex 200 high voltage MC4 input, 60 to 280 V in the United States version, 16 A, 2,000 W:
Panels go in series here. One panel alone fails the 60 V minimum working range, because Vmp of about 41 V to 43 V sits under 60 V, and hot panels give even less voltage. Two panels in series give Vmp of about 82 V to 87 V and cold Voc of about 101 V to 107 V at 15 degrees, which fits well. Three in series give cold Voc of about 152 V to 161 V at 15 degrees, and nameplate of 1,650 W to 1,950 W, inside the 2,000 W cap. Four in series give cold Voc of about 202 V to 214 V at 15 degrees, and nameplate of 2,200 W to 2,600 W, so charging clips at 2,000 W. Five 580 W panels in series give cold Voc of 277.9 V at 0 degrees, just under 280 V, and 281.2 V at minus 5 degrees, which breaks the limit. The guide must cap the string at four panels for general use, and at three panels where the reader wants no clipping. Current check: 550 W and 580 W panels pass the 16 A limit at Isc about 14.0 A. The 625 W panel fails at Isc 16.14 A. The 650 W panel passes front face Isc at 15.98 A with no margin and fails under bifacial conditions at 17.80 A, so the guide must not recommend 625 W or 650 W class panels on this input. Region warning again: an Australian listing gives 60 to 450 V for this input. String length must follow the manual for the exact regional unit. A string built for 450 V will destroy a 280 V unit.

Hot voltage check for series strings: panel voltage falls as cells heat up. At a cell temperature of 65 degrees, Vmp falls by roughly 11 percent for these panels, using a power temperature coefficient near minus 0.29 percent per degree as a guide. Two 580 W panels in series give hot Vmp of about 77 V, still above the 60 V minimum. The string stays in range on hot afternoons. One panel on a 60 V maximum input gives hot Vmp of about 38 V, still above the 11 V or 12 V minimum of those inputs. Heat does not break any layout recommended here. Cold voltage and current are the binding limits.

## 8. Safety engineering

### Fuse and breaker sizing for the battery lead

A fuse protects the cable. It must sit close to the battery positive terminal, so that almost the whole cable run is protected. A fuse at the far end leaves the cable able to short against metal along its whole length with nothing to stop it. The same rule applies to a DC breaker used in place of a fuse. The breaker must be rated for DC at or above system voltage, with a short circuit breaking capacity that suits a lithium battery. An AC only breaker is the wrong part on a battery lead. Direct current does not cross zero like alternating current, so an arc in the wrong breaker can keep burning.

Sizing rule for the guide: design current first, then fuse, then cable. Design current is the highest continuous current the lead must carry, with a 25 percent margin for continuous duty. Fuse rating sits above design current with margin, and at or below the safe current rating of the cable in its installed condition. If no fuse size fits between those two lines, the cable is too thin. Fit a thicker cable. Never fit a bigger fuse to a thin cable.

Worked sizes for this guide:
WattCycle cable at 50 A continuous: design current with margin is 62.5 A. The maker fits an 80 A fuse and rates its silicone cable at 200 degrees Celsius. A generic 8 AWG PVC cable in a wall or conduit has a far lower safe rating, about 50 A at 75 degrees Celsius in North American tables. The guide must warn readers not to copy the 80 A figure onto generic cable, and not to extend the maker cable with thin wire. Keep normal current at or under 50 A through that cable.
One rack battery feeding a hybrid inverter at 100 A continuous: design current with margin is 125 A. Fuse or DC breaker at 125 A, cable rated at 125 A or more in installed condition. In practice that means 2 AWG at the smallest for a short run, and 1/0 AWG where the run is longer or the inverter surge is high. Follow the inverter and battery manuals where they state a larger size.
Two rack batteries in parallel: each battery lead gets its own fuse, sized for that battery current, placed close to that battery. The common lead to the inverter gets protection sized for total current and its cable. One fuse for the whole bank does not protect a fault inside one battery lead.
Panel strings: solar circuit current design uses Isc multiplied by 1.25 for strong sun effects, and by 1.25 again for continuous duty, for a factor of 1.5625 in North American code practice. A single string of 580 W panels at Isc 14.01 A gives a design figure of 21.9 A, so cable and any string fuse must suit at least that figure, and the fuse must stay at or below the panel maximum series fuse rating on the datasheet, which is 25 A to 35 A for the panel classes here. String fuses become essential where three or more strings sit in parallel, because the healthy strings can feed a fault in the weak string. With two strings in parallel, as on itel Power Tank 1000, a fuse per string is still good practice and cheap insurance.

### Cable gauge by current and length

Copper cable table for battery leads at about 51 V. Ampacity means safe continuous current in North American tables at 75 degrees Celsius for common building wire. Silicone and welding cable ratings differ. The cable maker rating for the exact cable and installation method always wins. Voltage drop figures are for the full loop, positive plus negative, at the stated one way length.

| Cable | Copper area | Ampacity guide at 75 degrees | Drop at 50 A, 1 m one way | Drop at 50 A, 3 m one way | Drop at 100 A, 1 m one way | Drop at 100 A, 3 m one way |
| --- | --- | --- | --- | --- | --- | --- |
| 10 AWG | 5.26 square millimetres | 35 A | 0.33 V | 0.98 V | Not for 100 A | Not for 100 A |
| 8 AWG | 8.37 square millimetres | 50 A | 0.21 V | 0.62 V | Not for 100 A continuous | Not for 100 A continuous |
| 6 AWG | 13.3 square millimetres | 65 A | 0.13 V | 0.39 V | Not for 100 A continuous | Not for 100 A continuous |
| 4 AWG | 21.2 square millimetres | 85 A | 0.08 V | 0.24 V | 0.16 V, but ampacity is under 100 A, so not for 100 A continuous | Not for 100 A continuous |
| 2 AWG | 33.6 square millimetres | 115 A | 0.05 V | 0.15 V | 0.10 V | 0.31 V |
| 1/0 AWG | 53.5 square millimetres | 150 A | 0.03 V | 0.10 V | 0.06 V | 0.19 V |

Reading the table with a concrete example: the WattCycle cable is 8 AWG and about 1 metre long. At 50 A it drops about 0.21 V, which is about 0.4 percent of 51.2 V. That is fine. Stretch the same idea to 3 metres one way with generic cable and the drop triples to 0.62 V, heat rises, and the fuse question gets harder. Keep battery leads short. Put the rack battery beside the power station, on a stable rack or floor stand, with the maker cable unmodified. For a hybrid inverter bank at 100 A, keep leads at 2 metres one way or less where possible, use 2 AWG as the floor and 1/0 AWG as the comfortable choice, and crimp lugs with the correct die. A loose lug is a heater. Torque every terminal to the maker figure where one is given, then check again after the first week of use.

Panel cable: use proper solar cable rated for outdoor UV exposure, commonly 4 square millimetres or 6 square millimetres for these panel currents, with MC4 connectors from one maker family, crimped with the correct tool. Mixed MC4 brands are a known fire cause in the solar industry, because the contact shapes differ in small ways. Keep positive and negative runs together to shrink the loop area for lightning induced surges.

### Polarity and multimeter checks, beginner steps

The guide must print these steps before any connection step. A multimeter is not optional kit for this build.
Step 1: set the meter to DC volts, on a range above 60 V, or auto range. Check the meter on a known battery first, so a flat meter battery does not lie to you.
Step 2: measure the rack battery at its terminals. Red probe on the terminal marked positive, black on negative. A healthy 51.2 V battery at rest reads roughly 48 V to 58 V depending on charge. A negative reading means the probes or the markings are reversed. Stop and sort it out on paper before touching cables.
Step 3: measure the power station side where the maker allows a safe measurement, or read its displayed voltage and state of charge. For the WattCycle link, bring both sides to a similar charge level, with voltage gap 1 V or less, as WattCycle directs. Charging both sides to full, then letting them rest, is the simplest matching method for a beginner.
Step 4: for panels, measure Voc in daylight before connection, red on positive. Compare with the cold Voc maths for the string. A reading far above the maths means the string is wired wrong or the panel model is not what the label claims. Cover panels or work in low light when making connections, and treat every panel lead as live whenever light falls on the panel. Panels cannot be switched off.
Step 5: connect in the maker order. For WattCycle cables, secure the M8 ring terminals on the battery first, positive to positive and negative to negative, with insulated tools, one terminal at a time, the other terminal covered. Plug the power station end in last. Reverse the order to disconnect, power station end first, after turning loads off.
Step 6: after connection, run a small load first. Watch current, voltage, and temperature at every terminal for 15 minutes. A terminal too hot to hold, a smell of hot plastic, or a buzzing sound means stop, disconnect in safe order, and find the fault. Heat is the early warning that saves houses.

Never measure resistance or continuity on a live battery or panel circuit. Never use the meter current range across a battery. That is a short circuit through the meter.

### State of charge matching before paralleling

Two batteries at different voltages, joined by a thick cable, act like two water tanks joined by a wide pipe. The fuller one rushes into the emptier one until levels match. With lithium batteries the voltage curve is flat in the middle, so a small voltage gap can hide a large charge gap, and the rush current can be very large because cable and cell resistance are low. That rush can blow fuses, trip BMS units, weld contacts, or heat cable. Rules for the guide: same chemistry, same nominal voltage, same maker family where the maker requires it, voltage gap 1 V or less for the WattCycle link, and similar state of charge by display. For parallel rack batteries of one model, charge each unit to full on its own, let them rest, confirm voltages match closely, then parallel them with fused leads of equal length. Equal length leads share current evenly. One short lead and one long lead make the short path carry more current and age faster. Never parallel a new battery with a damaged, swollen, or deeply discharged battery to revive it.

### Earthing and surge protection

Bonding means joining metal parts with a conductor so they sit at the same voltage. Earthing means connecting that bonded system to an earth electrode. Panel frames, mounting rails, inverter chassis, and battery rack metalwork should be bonded together and earthed as one system, following local code and maker manuals. Do not drive a separate isolated earth rod for the panels and leave it unbonded from the house earth. Two separate earths can sit at very different voltages during a lightning strike or fault, and that difference can kill a person touching both systems, or destroy equipment between them.
Surge protective devices, called SPDs, divert short voltage spikes to earth. A rooftop array needs a DC SPD sized for the string cold Voc, with a maximum continuous voltage above cold Voc with margin, fitted close to the equipment it protects with short leads, ideally under 0.5 metres total. Long SPD leads add voltage during a surge and weaken protection. Where the DC cable run from array to equipment exceeds about 10 metres, guidance from IEC based sources calls for SPDs at both ends. An AC SPD at the distribution board protects against grid surges, which matters in Nigeria where grid voltage swings are wide. SPDs do not replace earthing, fuses, or a lightning protection system where one is required. Type selection depends on whether the building has external lightning protection and on separation distances. That design step belongs to a licensed electrician or lightning specialist.

### Ventilation and fire safe placement

LiFePO4 is the calmer lithium chemistry, but a large battery still stores enough energy to start a serious fire if it is damaged, shorted, overcharged, or cooked. Rules for the guide: place rack batteries and power stations indoors in a dry, ventilated space, on a non combustible surface, away from bedrooms and escape routes where possible, with clear air space around vents and fans as the maker directs. IP20 rack batteries must never sit outdoors, in a damp store, or where water can drip on them. Keep batteries away from fuel, gas cylinders, curtains, paper stores, and direct sun through glass. Fit a smoke alarm in the room. Keep a clear path to disconnect the system without reaching over the battery. Never charge a battery that is swollen, cracked, hissing, smoking, or hot at rest. Move people away, do not carry a burning lithium battery, call the fire service, and use an extinguisher only if trained and safe to do so. Water can cool a lithium fire area in trained hands, but a beginner guide must put evacuation and the fire service first.
Temperature limits matter. Maker temperature limits control charging. Do not charge below freezing unless the maker manual for the exact battery allows it. A battery in a hot roof space or a sealed metal box in Nigerian sun can exceed safe temperature while the room below feels fine. Measure the actual battery space temperature on a hot afternoon before final placement.

### Warranty and insurance warnings

Warranty: official expansion keeps the maker warranty path clean. Third party expansion can void the power station warranty, as WattCycle itself warns, and EcoFlow warranty words name third party accessories directly. BLUETTI warranty words exclude unauthorised modification and use outside the manual, and the Nigeria page limits warranty to the country of purchase. A grey import unit may have no local warranty at all. The guide must tell the reader to confirm warranty country, seller authorisation, and claim route before paying, and to keep invoice, serial numbers, and photos of labels.
Insurance: a home insurer can refuse a fire claim where electrical work broke local code, maker instructions, or policy conditions, or where a large battery system was never disclosed. Rules differ by country and policy. The guide must tell the reader to disclose a fixed battery and solar installation to their insurer in writing, keep the reply, and use licensed installers where the policy or local law requires them. A portable power station used as the maker directs is a different risk class from a fixed hybrid system wired into house circuits. The guide must not blur that line.

### Hard stop points for a licensed electrician

Stop and call a licensed electrician, or the local equivalent qualified person, for any of these: connecting to house wiring, a distribution board, a changeover switch, or a transfer switch. Any grid tied or export system. Roof work where fall risk, roof structure, or waterproofing is in question. Earthing electrode installation and testing. Lightning protection design. A battery bank above the size or voltage the local code allows a householder to install. Any swollen, hot, damaged, or water soaked battery. Any repeated fuse blowing, breaker tripping, hot cable, or burning smell. Any work where the reader cannot explain, in their own words, the voltage, current, fuse size, and cable size of the circuit they are about to connect. That last test is the beginner gate for the whole guide.

Nigeria note: electrical installation work in Nigeria sits under national electrical codes and state rules, and distribution companies have their own connection requirements. The guide Nigeria section must name the need to check current Nigerian Electricity Management Services Agency rules and local distribution company requirements for fixed systems, without printing code text it has not verified. Check it before a fixed install.

## 9. Honest limits of this research

1. No physical unit was tested. Every figure comes from documents and listings. A bench test with a multimeter and a clamp meter would prove current sharing on the WattCycle link, and that test is still owed before runtime claims are treated as bench proven.
2. Maker manuals were read in full where public copies were found, and through manual extracts and specification tables where they were not. Apex 200 timed surge bands, Apex 200 bypass watt limit, and DELTA 3 Plus bypass watt limit are not verified from maker manuals.
3. itel maker documents are thin in public. No official itel manual PDF for IESS-1K20N was opened. Figures rest on a datasheet copy for the 500 model and agreeing seller listings for the 1000 model. Internal pack voltage, expansion port absence, and surge figures need written confirmation from itel or an authorised distributor before a reader relies on it.
4. Pylontech UF5000 warranty term is not verified from a Pylontech document. Seller claims conflict by country.
5. Regional versions differ. Apex 200 solar voltage range and AC voltage differ between the United States and Australia. BLUETTI and WattCycle warranty lengths differ by region. The guide must carry a region check step.
6. Prices were seen during research but are outside this file scope. Prices and stock are dated in the pricing research notes, because several listings checked were out of stock.
7. Nigerian code references need verification against current official text before a reader relies on it. This file states the safety principle and flags the check, rather than quoting code it did not open.

## 10. Sources

All sources accessed 21 December 2026, West Africa Time. Maker sources are listed first in each group.

BLUETTI:
1. BLUETTI Apex 200 product page, maker. https://www.bluettipower.com/products/apex-200-500w
2. BLUETTI Apex 200 against Apex 300 comparison, maker. https://www.bluettipower.com/blogs/buying-guide/apex-200-vs-apex-300
3. BLUETTI Apex 300 flyer, maker PDF. http://s4.bluettipower.com/bluetti/b2b_offline/2026/03/Apex%20300%20flyer%20en%20V1.0%20US-1773282011806-ba1f.pdf
4. Apex 300 user manual copy, seller hosted PDF. https://www.seedcleanenergy.com.au/cdn/shop/files/Apex_300_User_Manual_AU-ZA_EN_1.pdf?v=17213104726870019475
5. BLUETTI Nigeria warranty policy, maker. https://ng.bluettipower.com/pages/warranty-return

EcoFlow:
6. EcoFlow DELTA 3 Series page, maker. https://www.ecoflow.com/us/delta-3-series-portable-power-station
7. EcoFlow DELTA 3 Plus user manual, maker. https://manuals.ecoflow.com/us/product/delta-3-plus?lang
8. EcoFlow warranty policy, maker. https://us.ecoflow.com/pages/warranty-policy

WattCycle:
9. WattCycle rack battery page, maker. https://au.wattcycle.com/products/wattcycle-48v-100ah-server-rack?country=AU&currency=AUD&gad_campaignid=22814908484&gad_source=1&variant=44475836235827
10. WattLINK BLUETTI cable page, maker. https://au.wattcycle.com/products/wattlink-bluetti-ac200max-48v-battery-pps-expansion-cable?variant=45212374237235
11. WattLINK EcoFlow cable page, maker. https://au.wattcycle.com/products/5120w-expansion-pps-kit-for-ecoflow-delta-50a-cable?variant=45327488188467
12. WattCycle link set page, maker, Europe. https://eu.wattcycle.com/products/48v-home-battery-set-with-expansion-cable

itel Power Tank, Nigeria:
13. itel distributor page quoting manual figures, Nigeria. https://mishkaenergy.com/itel-power-tank-price-in-nigeria
14. itel Power Tank 500 specification page, Nigerian distributor. https://itelsolar.com/product/itel-500w-solar-generator-1000wh-lithium-battery-iess-05k10p/
15. IESS-05K10N datasheet PDF result. https://www.cvcenergy.com/wp-content/uploads/2026/09/iess-05k10n-portable-power-tank-datasheet.pdf
16. itel Power Tank 1000 specification page, Nigerian seller. https://boylsenergy.com/itel-power-tank-1000-price-nigeria/
17. itel Power Tank 1000 review and specification summary, Nigeria. https://ngsola.com/itel-power-tank-1000w-review-price-nigeria/

Pylontech:
18. Pylontech US family datasheet PDF. https://be-enegy.de/mediafiles/datasheet/pylontech/pylontech_db_us-serie_en.pdf
19. Pylontech UF5000 datasheet extract page. https://oskran.com/lithium-battery-pylontech-uf-5000-low-voltage-rack-mounted-3234-ar?route=product/catalog&v=1793117726
20. Pylontech Nigeria price and model listing summary. https://www.rayspark.com.ng/guide/pylontech-battery-price-nigeria

Jinko and Fouani:
21. Fouani Jinko 625 W listing, Nigeria. https://fouanistore.com/nigeria-en/product/973
22. Fouani Jinko search listing showing current wattages, Nigeria. https://fouanistore.com/nigeria-en/search?q=JINKOSP725N-66HL5-BD
23. Jinko 550 W datasheet PDF result. https://solarproof.com.au/datasheets/panel_datasheet_JKM550-570M-72HL4-V-F5C1-EN（For-AU-CEC）30.pdf
24. Jinko 580 W datasheet summary. https://manuals.plus/m/0ba81f01e24db27804d2df1e2dd4a1b76ae566e52b97330357e97181043226c3
25. Jinko 625 W to 650 W datasheet PDF. https://jinkosolar.com.au/wp-content/uploads/2026/06/JKM625-650N-66HL4M-BDX-Z1-OC-FF.pdf
26. Jinko 650 W Tiger Neo 3.0 datasheet PDF result. https://greensuncaribe.com/wp-content/uploads/2026/08/JKM650-670N-66QL6-BDV-Preliminary-EN-P2_compressed.pdf

Safety references:
27. NEC solar sizing summary, cold voltage and conductor sizing factors. https://www.sparkyready.com/blog/solar-pv-nec-690
28. Solar earthing and surge guidance summary. https://ufukhijau.com/en/proteksi-petir-plts-atap-spd-grounding
