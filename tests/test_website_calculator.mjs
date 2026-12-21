import test from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { readFileSync } from "node:fs";

const require = createRequire(import.meta.url);
const { calculate } = require("../website/calculator.js");
const apex = JSON.parse(readFileSync(new URL("../examples/example-apex-200.json", import.meta.url)));
const delta = JSON.parse(readFileSync(new URL("../examples/example-delta-3-plus.json", import.meta.url)));

test("Apex 200 example matches the Python calculator", () => {
  const r = calculate(apex);
  assert.equal(r.daily_wh, 6360);
  assert.equal(r.peak_watts, 640);
  assert.equal(r.surge_watts, 1990);
  assert.equal(r.runtime_hours.station_alone.toFixed(1), "3.2");
  assert.equal(r.runtime_hours.with_one_expansion.toFixed(1), "9.5");
  assert.equal(r.runtime_hours.with_two_expansion.toFixed(1), "15.8");
  assert.equal(r.panels_needed, 3);
  assert.ok(Math.abs(r.panel_string_volts - 172.623) < 0.000001);
  assert.equal(r.panel_string_amps, 14.01);
  assert.equal(r.cable.mm2, 2.5);
  assert.equal(r.fuse_amps, 20);
  assert.deepEqual(r.refusals, []);
  assert.deepEqual(r.warnings, []);
});

test("DELTA 3 Plus example matches the Python calculator", () => {
  const r = calculate(delta);
  assert.equal(r.daily_wh, 2740);
  assert.equal(r.peak_watts, 350);
  assert.equal(r.surge_watts, 850);
  assert.equal(r.runtime_hours.station_alone.toFixed(1), "2.3");
  assert.equal(r.runtime_hours.with_one_expansion.toFixed(1), "13.9");
  assert.equal(r.runtime_hours.with_two_expansion.toFixed(1), "25.5");
  assert.equal(r.panels_needed, 2);
  assert.equal(r.panel_string_volts, 43.34);
  assert.equal(r.panel_string_amps, 13.06);
  assert.equal(r.cable.mm2, 1.5);
  assert.equal(r.fuse_amps, 10);
  assert.equal(r.warnings.length, 1);
  assert.deepEqual(r.refusals, []);
});

test("unsafe panel current is refused with no shopping list", () => {
  const bad = structuredClone(delta);
  bad.panel_isc = 17.5;
  const r = calculate(bad);
  assert.equal(r.panel_check_ok, false);
  assert.ok(r.refusals.some((x) => x.includes("17.5 amps")));
  assert.deepEqual(r.shopping_list, []);
});

test("peak load over inverter rating is refused", () => {
  const bad = structuredClone(delta);
  bad.appliances.push({ name: "Air conditioner", watts: 1600, surge_watts: 1600, hours_per_day: 2, quantity: 1 });
  const r = calculate(bad);
  assert.ok(r.refusals.some((x) => x.startsWith("REFUSED: the peak load")));
  assert.deepEqual(r.shopping_list, []);
});

test("mixed battery voltages are refused", () => {
  const bad = structuredClone(delta);
  bad.battery_voltage = 24;
  const r = calculate(bad);
  assert.ok(r.refusals.some((x) => x.includes("mixed battery voltages")));
});

test("thin chosen cable is refused", () => {
  const bad = structuredClone(apex);
  bad.cable_mm2 = 1.5;
  const r = calculate(bad);
  assert.ok(r.refusals.some((x) => x.includes("chosen cable is too thin")));
});
