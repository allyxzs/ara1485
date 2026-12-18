import { test } from "node:test";
import assert from "node:assert/strict";
import { analyzeSites, chartSvg, demo } from "../src/core.ts";
test("equator gets the full 465 m/s bonus", () => {
  const r = analyzeSites([{ name: "Eq", country: "X", lat: 0, lon: 0 }]);
  assert.equal(r.sites[0].bonusMs, 465); assert.equal(r.sites[0].score, 100);
});
test("pole gets no bonus and 90 degree min inclination", () => {
  const r = analyzeSites([{ name: "Pole", country: "X", lat: 90, lon: 0 }]);
  assert.equal(r.sites[0].bonusMs, 0); assert.equal(r.sites[0].minInclinationDeg, 90);
});
test("demo is ranked, Alcântara first, deterministic chart", () => {
  const d = demo(); assert.equal(d.summary.count, 8);
  assert.match(d.summary.bestSite, /Alcântara/); assert.equal(d.summary.nearEquatorial, 2);
  assert.equal(chartSvg(), chartSvg()); assert.match(chartSvg(), /rotational bonus/);
});
test("invalid latitude is rejected", () => {
  assert.throws(() => analyzeSites([{ name: "A", country: "B", lat: 91, lon: 0 }]), /lat/);
  assert.throws(() => analyzeSites([]), /non-empty/);
});
