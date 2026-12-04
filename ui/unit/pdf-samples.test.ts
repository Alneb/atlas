// Unit tests for the pen-sample codec (ui/src/lib/pdf-samples.ts): quantized zigzag varints, URL-safe base64, which
// MUST match the core's encoding (crates/atlas-core/src/pdf_marks.rs) byte-for-byte, or a stroke written on one device
// decodes wrong on another. The golden string below is shared with the core's test and the Playwright spec
// (ui/tests/pdf-marks.spec.ts); this suite runs the same check in the fast ui stage.
import { test } from "node:test";
import assert from "node:assert/strict";
import { decodeSamples, encodeSamples } from "../src/lib/pdf-samples.ts";

const SAMPLES = [
  { x: 100, y: 500, pressure: 0.8, tilt_x: 0.25, tilt_y: -0.125, t: 0 },
  { x: 100.37, y: 499.89, pressure: 0.81, tilt_x: 0.25, tilt_y: -0.125, t: 8 },
  { x: 99.5, y: 501.25, pressure: 0, tilt_x: -1, tilt_y: 1, t: 17 },
];
const GOLDEN = "oJwBoI0GwAz0A_kBAEoVFAAAEK0BkALTDMMTyhES";

test("encodeSamples produces the core's exact bytes (golden string)", () => {
  assert.equal(encodeSamples(SAMPLES), GOLDEN);
});

test("decodeSamples reads the core's bytes back to the samples", () => {
  assert.deepEqual(decodeSamples(GOLDEN), SAMPLES);
});

test("the output is URL-safe base64 with no padding", () => {
  assert.equal(/[+/=]/.test(GOLDEN), false);
  assert.equal(/[+/=]/.test(encodeSamples(SAMPLES)), false);
});

test("a long stroke roundtrips to the codec's precision", () => {
  const long = Array.from({ length: 500 }, (_, i) => ({ x: 72 + i * 0.37, y: 700 - i * 0.11, pressure: (i % 100) / 100, tilt_x: 0, tilt_y: 0, t: i * 4 }));
  const back = decodeSamples(encodeSamples(long));
  assert.equal(back.length, long.length);
  back.forEach((s, i) => {
    assert.ok(Math.abs(s.x - long[i].x) < 0.006, `x drift at ${i}`);
    assert.ok(Math.abs(s.pressure - long[i].pressure) < 0.0006, `pressure drift at ${i}`);
    assert.equal(s.t, long[i].t);
  });
});

test("an empty stroke encodes to the empty string and back", () => {
  assert.equal(encodeSamples([]), "");
  assert.deepEqual(decodeSamples(""), []);
});
