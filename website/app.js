(function () {
  "use strict";
  document.documentElement.classList.add("js");

  // Theme: system first, then the reader choice on this device.
  var themeBtn = document.getElementById("theme-toggle");
  function setTheme(theme) {
    document.documentElement.dataset.theme = theme;
    themeBtn.textContent = theme === "dark" ? "Light" : "Dark";
    themeBtn.setAttribute("aria-pressed", theme === "dark" ? "true" : "false");
    try { localStorage.setItem("psd-theme", theme); } catch (e) {}
  }
  var savedTheme = null;
  try { savedTheme = localStorage.getItem("psd-theme"); } catch (e) {}
  setTheme(savedTheme || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));
  themeBtn.addEventListener("click", function () {
    setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
  });

  // Motion: default playing, visible pause control, choice remembered.
  var motionBtn = document.getElementById("motion-toggle");
  function setMotion(paused) {
    document.documentElement.dataset.motion = paused ? "paused" : "playing";
    motionBtn.textContent = paused ? "Play motion" : "Pause motion";
    motionBtn.setAttribute("aria-pressed", paused ? "true" : "false");
    try { localStorage.setItem("psd-motion", paused ? "paused" : "playing"); } catch (e) {}
  }
  var savedMotion = null;
  try { savedMotion = localStorage.getItem("psd-motion"); } catch (e) {}
  setMotion(savedMotion === "paused");
  motionBtn.addEventListener("click", function () {
    setMotion(document.documentElement.dataset.motion !== "paused");
  });

  // Reveal once, content visible by default if script or observer fails.
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    revealEls.forEach(function (el) { io.observe(el); });
    setTimeout(function () {
      revealEls.forEach(function (el) { el.classList.add("in"); });
    }, 2500);
  } else {
    revealEls.forEach(function (el) { el.classList.add("in"); });
  }

  // Bars grow once when seen. Final width is the resting state.
  var fills = document.querySelectorAll(".bar-fill[data-width]");
  function showBars() {
    fills.forEach(function (fill) { fill.style.width = fill.dataset.width + "%"; });
  }
  if ("IntersectionObserver" in window) {
    var bio = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.style.width = entry.target.dataset.width + "%";
          bio.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });
    fills.forEach(function (fill) { bio.observe(fill); });
    setTimeout(showBars, 2500);
  } else {
    showBars();
  }

  // Picker.
  var stations = {
    apex: { name: "BLUETTI Apex 200", wh: 12800, out: 3200,
      path: "Path 2 at warranty risk, or official B300K or B500K batteries for a clean warranty path.",
      next: "Read the safety gate, then run the calculator with your loads." },
    delta: { name: "EcoFlow DELTA 3 Plus", wh: 6144, out: 1800,
      path: "Path 2 at warranty risk, or one official extra battery.",
      next: "Keep each panel inside 11 to 60 V and 15 A per port. Then run the calculator." },
    itel: { name: "itel Power Tank", wh: 0, out: 0,
      path: "No expansion path. Neither Tank model has an expansion port in the documents found.",
      next: "Use solar charging inside the stated limits, or compare a bigger station and the hybrid path." },
    other: { name: "Your station", wh: 0, out: 0,
      path: "Unknown until the manual says so. No port named in the manual means no expansion.",
      next: "Find the expansion section in your manual. If there is none, compare buying bigger with the hybrid path." }
  };
  var pickStation = "apex", pickLoad = 430;
  function renderPicker() {
    var s = stations[pickStation];
    var box = document.getElementById("picker-result");
    if (!s.wh) {
      box.innerHTML = "<div class='refusal'>" + s.path + "</div><p><b>Next step:</b> " + s.next + "</p>";
      return;
    }
    var usable = s.wh * 0.9 * 0.88;
    var hours = usable / pickLoad;
    var over = pickLoad > s.out;
    box.innerHTML =
      "<div class='stat-row'><span>Path</span><b>" + s.name + "</b></div>" +
      "<p>" + s.path + "</p>" +
      "<div class='bar-row'><span>Runtime</span><div class='bar-track'><div class='bar-fill teal' style='width:" +
      Math.min(100, hours / 24 * 100) + "%'></div></div><span class='bar-val'>" + hours.toFixed(1) + " hours</span></div>" +
      "<p class='small'>At " + pickLoad.toLocaleString() + " W steady, sample factors 90 percent usable and 88 percent inverter efficiency. Output limit " +
      s.out.toLocaleString() + " W." + (over ? " Your load is over that limit, so this station trips. A battery will not fix that." : "") + "</p>" +
      "<p><b>Next step:</b> " + s.next + "</p>";
  }
  function wirePick(id, attr, set) {
    var group = document.getElementById(id);
    group.addEventListener("click", function (event) {
      var btn = event.target.closest("button[data-" + attr + "]");
      if (!btn) return;
      group.querySelectorAll("button").forEach(function (b) { b.setAttribute("aria-pressed", "false"); });
      btn.setAttribute("aria-pressed", "true");
      set(btn.dataset[attr]);
      renderPicker();
    });
  }
  wirePick("station-pick", "station", function (v) { pickStation = v; });
  wirePick("load-pick", "load", function (v) { pickLoad = Number(v); });
  renderPicker();

  // Appliance grid, sample numbers from the guide.
  var appliances = [
    ["💡", "LED bulb", 10, 10, 6, 60, 4],
    ["🌀", "Fan", 60, 90, 8, 480, 2],
    ["📺", "Television", 80, 80, 5, 400, 1],
    ["📶", "Router", 10, 10, 24, 240, 1],
    ["💻", "Laptop", 60, 60, 6, 360, 1],
    ["🧊", "Fridge", 60, 900, 24, 1440, 1],
    ["❄️", "Freezer", 80, 1000, 24, 1920, 0],
    ["🧺", "Washing machine", 500, 1200, 1, 500, 0],
    ["💧", "Water pump", 750, 2000, 0.5, 375, 0],
    ["🌬️", "Air conditioner", 900, 1200, 6, 5400, 0],
    ["📱", "Phone charging", 10, 10, 3, 30, 0]
  ];
  var grid = document.getElementById("appliance-grid");
  var tableBody = document.getElementById("appliance-table");
  appliances.forEach(function (a, i) {
    var btn = document.createElement("button");
    btn.className = "appliance";
    btn.setAttribute("aria-pressed", a[6] > 0 ? "true" : "false");
    btn.dataset.index = i;
    btn.innerHTML = "<span class='icon' aria-hidden='true'>" + a[0] + "</span><b>" + a[1] +
      "</b><span>" + a[2] + " W sample" + (a[6] > 1 ? ", times " + a[6] : "") + "</span>";
    grid.appendChild(btn);
    var row = document.createElement("tr");
    row.innerHTML = "<td>" + a[1] + "</td><td>" + a[2] + "</td><td>" + a[3] +
      "</td><td>" + a[4] + "</td><td>" + a[5].toLocaleString() + "</td>";
    tableBody.appendChild(row);
  });
  function renderTapped() {
    var peak = 0, wh = 0;
    appliances.forEach(function (a, i) {
      var on = grid.children[i].getAttribute("aria-pressed") === "true";
      if (on) {
        var qty = a[6] > 0 ? a[6] : 1;
        peak += a[2] * qty;
        wh += a[5] * qty;
      }
    });
    document.getElementById("tapped-watts").textContent = peak.toLocaleString() + " W peak";
    document.getElementById("tapped-wh").textContent = wh.toLocaleString() + " Wh a day";
  }
  grid.addEventListener("click", function (event) {
    var btn = event.target.closest("button.appliance");
    if (!btn) return;
    btn.setAttribute("aria-pressed", btn.getAttribute("aria-pressed") === "true" ? "false" : "true");
    renderTapped();
  });
  renderTapped();

  // Calculator UI over the mirrored logic.
  var presets = {
    delta: { station_usable_wh: 811, inverter_watts: 1800, inverter_surge_watts: 3600,
      expansion_battery_wh: 4055, expansion_battery_voltage: 51.2,
      station_input_min_volts: 40, station_input_max_volts: 60,
      solar_max_volts: 60, solar_max_amps: 15, solar_max_watts: 500,
      panel_watts: 400, panel_voc: 39.4, panel_isc: 13.06, panel_wiring: "parallel",
      battery_voltage: 51.2, battery_max_discharge_amps: 50, system_voltage: 51.2,
      load: 350, daily: 2740, surge: 850, batt: 1, panels: 1 },
    apex: { station_usable_wh: 2028, inverter_watts: 3200, inverter_surge_watts: 5400,
      expansion_battery_wh: 4055, expansion_battery_voltage: 51.2,
      station_input_min_volts: 40, station_input_max_volts: 60,
      solar_max_volts: 280, solar_max_amps: 16, solar_max_watts: 2000,
      panel_watts: 580, panel_voc: 52.31, panel_isc: 14.01, panel_wiring: "series",
      battery_voltage: 51.2, battery_max_discharge_amps: 50, system_voltage: 51.2,
      load: 640, daily: 6360, surge: 1990, batt: 2, panels: 3 }
  };
  var els = {};
  ["calc-station", "load-w", "daily-wh", "batt-count", "panel-count", "cable-m", "panel-isc"].forEach(function (id) {
    els[id] = document.getElementById(id);
  });
  function applyPreset() {
    var p = presets[els["calc-station"].value];
    els["load-w"].value = p.load;
    els["daily-wh"].value = p.daily;
    els["batt-count"].value = p.batt;
    els["panel-count"].value = p.panels;
    els["panel-isc"].value = p.panel_isc;
    renderCalc();
  }
  function renderCalc() {
    var p = presets[els["calc-station"].value];
    var load = Number(els["load-w"].value);
    var daily = Number(els["daily-wh"].value);
    var batt = Number(els["batt-count"].value);
    var panels = Number(els["panel-count"].value);
    var cableM = Number(els["cable-m"].value);
    document.getElementById("load-w-out").textContent = load.toLocaleString() + " W";
    document.getElementById("daily-wh-out").textContent = daily.toLocaleString() + " Wh";
    document.getElementById("batt-count-out").textContent = batt;
    document.getElementById("panel-count-out").textContent = panels;
    document.getElementById("cable-m-out").textContent = cableM + " m";
    var hours = Math.max(0.1, daily / Math.max(load, 1));
    var config = Object.assign({}, p, {
      appliances: [{ name: "Your load", watts: load, surge_watts: Math.max(load, p.surge * load / p.load),
        hours_per_day: Math.min(24, hours), quantity: 1 }],
      expansion_battery_count: batt,
      panel_count: panels,
      panel_isc: Number(els["panel-isc"].value),
      cable_length_m: cableM,
      sun_hours: 5, solar_efficiency: 0.75, voc_cold_factor: 1.1
    });
    // Keep daily energy exact by scaling hours inside the appliance maths.
    config.appliances[0].hours_per_day = Math.min(24, daily / load);
    var box = document.getElementById("calc-result");
    try {
      var r = window.PowerStationCalculator.calculate(config);
      var maxRun = Math.max(r.runtime_hours.with_two_expansion, 1);
      function bar(label, value) {
        return "<div class='bar-row'><span>" + label + "</span><div class='bar-track'>" +
          "<div class='bar-fill teal' style='width:" + (value / maxRun * 100) + "%'></div></div>" +
          "<span class='bar-val'>" + value.toFixed(1) + " hours</span></div>";
      }
      var html = bar("Station alone", r.runtime_hours.station_alone) +
        bar("One battery", r.runtime_hours.with_one_expansion) +
        bar("Two batteries", r.runtime_hours.with_two_expansion) +
        "<div class='stat-row'><span>Panels to replace daily use</span><b>" +
        (r.panels_needed === null ? "not set" : r.panels_needed) + "</b></div>" +
        "<div class='stat-row'><span>Cable planning floor</span><b>" + r.cable.mm2 +
        " square mm, " + r.fuse_amps + " A fuse</b></div>";
      r.warnings.forEach(function (w) { html += "<p class='warning'>" + w + "</p>"; });
      r.refusals.forEach(function (x) { html += "<p class='refusal'>" + x + "</p>"; });
      if (r.refusals.length) {
        html += "<p><b>No shopping list for a refused setup.</b> Fix the problem, then slide again.</p>";
      } else if (r.shopping_list.length) {
        html += "<h3>Shopping list</h3><ul class='tight'>" +
          r.shopping_list.map(function (item) { return "<li>" + item + "</li>"; }).join("") + "</ul>";
      }
      box.innerHTML = html;
    } catch (error) {
      box.innerHTML = "<p class='refusal'>" + error.message + "</p>";
    }
    box.classList.remove("result-flash");
    void box.offsetWidth;
    box.classList.add("result-flash");
  }
  els["calc-station"].addEventListener("change", applyPreset);
  ["load-w", "daily-wh", "batt-count", "panel-count", "cable-m", "panel-isc"].forEach(function (id) {
    els[id].addEventListener("input", renderCalc);
  });
  renderCalc();

  // Gallery: the ten original repo visuals.
  var visuals = [
    ["01-system-overview", "System overview", "Panels and grid charge the station. A third party battery joins the expansion port with a fused cable, at warranty risk."],
    ["02-watts-vs-watt-hours", "Watts against watt hours", "Watts are speed. Watt hours are distance."],
    ["03-runtime-one-two-batteries", "Runtime, one and two batteries", "Sample runtimes at 430 W after reserve and inverter loss."],
    ["04-three-expansion-paths", "Three expansion paths", "Official, third party at warranty risk, and hybrid inverter."],
    ["05-panel-series-parallel", "Panel series and parallel", "Series adds volts. Parallel adds amps. Both must stay inside input limits."],
    ["06-cold-morning-voltage", "Cold morning voltage", "Panel voltage rises when cold. Check the coldest morning."],
    ["07-cable-fuse-sizing", "Cable and fuse sizing", "Fuse protects the cable, close to the battery."],
    ["08-state-of-charge-matching", "State of charge matching", "Charge both sides full, rest, measure, gap 1 V or less."],
    ["09-decision-check-flowchart", "Decision check flowchart", "Five questions. Stop at the first no."],
    ["10-nigeria-shopping-map", "Nigeria shopping map", "Where each part comes from, and what to inspect."]
  ];
  var gallery = document.getElementById("visual-gallery");
  visuals.forEach(function (v) {
    var fig = document.createElement("figure");
    fig.innerHTML = "<img loading='lazy' src='../visuals/" + v[0] + ".svg' alt='" + v[1] + " diagram'>" +
      "<figcaption><b>" + v[1] + ".</b> " + v[2] + "</figcaption>";
    gallery.appendChild(fig);
  });

  // FAQ, answers hidden until clicked.
  var faqs = [
    ["Can I feed a battery into the solar input?", "No. Never. A solar input expects a panel, which limits its own current. A battery can push very high current into a fault. No maker document checked approves it."],
    ["Does a bigger battery raise output watts?", "No. It adds runtime. Apex 200 stays at 3,200 W with third party batteries. DELTA 3 Plus stays at 1,800 W."],
    ["Can I use an itel Power Tank?", "No, not for this method. Tank 500 and Tank 1000 have no expansion port in the documents found. Solar charging inside the limits is the proved path."],
    ["Can I connect a Pylontech battery straight to my station?", "No. Close voltage is not approval. Pylontech fits a hybrid inverter system."],
    ["Will this void my warranty?", "It may. Neither maker approves third party batteries on the expansion port in the documents checked, and the cable maker warns warranty may be void."],
    ["How long will one battery run my home?", "Sample answer: about 9.4 hours at a steady 430 W load, after reserve and inverter loss. Run the calculator with your loads."],
    ["Why did the guide reject the 425 W panels?", "They read 17.5 A short circuit current against a 15 A port limit, and EcoFlow told the creator not to use them."],
    ["What cable do the builds use?", "A fused 8 AWG WattLINK cable, 50 A both ways, about 1 metre. Check the fuse printed on the cable you receive."],
    ["Do I need an electrician?", "For house wiring, earthing, changeover switches, mains work, and unsafe roof work, yes. Those are stop points."],
    ["Are the Nigeria prices current?", "They were checked 21 December 2026 with seller and stock state. Prices move. Recheck before you pay."]
  ];
  var faqList = document.getElementById("faq-list");
  faqs.forEach(function (f) {
    var details = document.createElement("details");
    details.innerHTML = "<summary>" + f[0] + "</summary><p>" + f[1] + "</p>";
    faqList.appendChild(details);
  });
})();
