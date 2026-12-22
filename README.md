# Power Station Expansion DIY

Power Station Expansion DIY is a plain language guide and sizing calculator to help a homeowner add batteries and solar panels to a portable power station, so essential appliances run longer for less money than buying a bigger unit.

Read the safety gate in [GUIDE.md](GUIDE.md) before you buy or connect anything. The short version matters. The method in the two source videos joins a third party 51.2 volt battery to the expansion port of a power station with a fused cable. Neither station maker approves that method in the documents checked, and warranty may be void. Never feed a battery into a solar input. Never open a sealed unit. House wiring, earthing, changeover switches, and roof work belong to a licensed electrician.

## The two worked examples

Example 1 is the BLUETTI Apex 200 with two WattCycle 5.12 kWh rack batteries on one WattLINK cable, 12,800 Wh nameplate in total, 3,200 W output that does not unlock to 3,600 W with third party batteries. Example 2 is the EcoFlow DELTA 3 Plus with one WattCycle 5,120 Wh battery and two Renogy 400 W rigid panels, one panel per solar port, 6,144 Wh nameplate in total, 1,800 W output. Both examples are credited to their source videos in the guide, with timestamps, and every limit is checked against maker documents.

Two plain verdicts save readers money. The itel Power Tank 500 and Power Tank 1000 cannot use this expansion method, because neither has an expansion port in the documents found. Solar charging inside stated limits is their proved path. Pylontech batteries do not connect directly to any power station in this guide. Pylontech fits a hybrid inverter system as a separate main system.

## What is in this repo

- [GUIDE.md](GUIDE.md): the full beginner first guide, safety gate first, advanced notes marked, appliance and duration tables, one and two battery coverage, three expansion paths compared, Nigeria section with Pylontech, Jinko, and Fouani, global sourcing with landed cost thinking, troubleshooting, and out of scope items.
- [calculator.py](calculator.py): a test first Python sizing calculator, standard library only, local and read only, no network and no telemetry. It refuses unsafe combinations in plain words and gives no shopping list for a refused setup. Instructions and worked examples sit in [docs/calculator.md](docs/calculator.md), with ready to run inputs in [examples](examples).
- [skill/SKILL.md](skill/SKILL.md): an agent skill that walks any reader through sizing, compatibility checks, shopping, and safety stops, running the calculator instead of guessing.
- [visuals](visuals): ten original vector visuals, one per concept, each with alt text, caption, and a text version in [docs/visuals.md](docs/visuals.md).
- [docs/research](docs/research): dated research notes behind the guide, covering both videos, device limits and safety, and Nigeria and global pricing checked 21 December 2026. Prices move, so recheck every price before paying.
- [website](website): picture first website source, safety gate first, interactive picker and calculator mirroring calculator.py. Run it from the repo root with `python3 -m http.server 8000`, then open `http://localhost:8000/website/`.
- [tests](tests): automated tests for the calculator. Run them with `python3 -m unittest discover -s tests -v`. Browser calculator parity tests run with `node --test tests/test_website_calculator.mjs`.

## Nigeria price highlights, checked 21 December 2026

Pylontech UF5000 5.12 kWh at Fouani Nigeria was 1,098,900 naira and in stock. Jinko 725 W bifacial panel at Fouani was 173,600 naira per panel and in stock, while smaller Jinko panels were out of stock. Deye 6.6 kW inverter at Fouani was 521,000 naira and in stock. itel Power Tank 500 was from 290,000 naira and Power Tank 1000 from 610,000 naira in distributor figures. Three Nigeria parts tiers, station and labour excluded, came to 1,749,290 naira for one battery expansion, 3,347,690 naira for two batteries, and 3,337,690 naira for a hybrid inverter plus Pylontech system with six panels and one battery. Full tables, sellers, stock states, and honest limits sit in the pricing research notes.

## Sources and credit

This guide was inspired by two videos, credited in full in section 18 of the guide and at intervals where steps came from them. No video text, frames, or diagrams are copied. All visuals are original drawings. Device facts come from maker pages, manuals, and datasheets checked 21 December 2026. Where a fact could not be proved, the guide says not publicly available or not verified.

## Licence and maintainer

MIT licence, see [LICENSE](LICENSE). Maintainer: Peter Archibong (ArchibongHQ).

The website is live at https://power-station-expansion-diy.pages.dev/ on Cloudflare Pages, deployed by direct upload of the exact merged website source in this repo. This repo stays the source of truth, and GitHub holds code only. Future website corrections land in this repo first through a pull request, then the merged source is redeployed to Cloudflare Pages, because the Pages project uses direct upload and does not build from GitHub. Nothing here replaces your maker manual, your local electrical code, or a licensed electrician.
