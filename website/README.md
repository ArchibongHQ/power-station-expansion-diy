# Website

Static site source for Power Station Expansion DIY. The repo is the source of truth.

Run it locally from the repo root, so the visuals folder resolves:

    python3 -m http.server 8000
    open http://localhost:8000/website/

Files: index.html holds the page, styles.css holds both themes, calculator.js mirrors calculator.py logic and refusal rules, app.js wires the picker, appliance grid, calculator, gallery, and FAQ. No framework, no network calls, no telemetry, nothing stored beyond theme and motion choice on the device.

Tests: node --test tests/test_website_calculator.mjs checks browser calculator parity with the Python examples and refusal paths.

Hosting: the live review home is a Meta Space deployed from merged main. The suggested public static home after maintainer approval is Cloudflare Pages, for example a clean public guide site people can share, with this repo staying the source of truth. No GitHub Pages and no deploy workflow, because GitHub holds code only.
