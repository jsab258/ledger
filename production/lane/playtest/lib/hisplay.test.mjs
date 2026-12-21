import test from 'node:test';
import assert from 'node:assert/strict';
import { peakTurn, coast, ranOn, BOUNDS } from './hisplay.mjs';
const steps = (s, f) => Array.from({ length: Math.round(s * 60) + 1 }, (_, i) => f(i / 60));
test('a steady turn is read at its rate, also across the half-turn seam', () => {
  assert.ok(Math.abs(peakTurn(steps(2, (t) => (74 * Math.PI / 180) * t)) - 74) < 0.5);
  assert.ok(Math.abs(peakTurn(steps(2, (t) => { let a = Math.PI - 0.2 + (50 * Math.PI / 180) * t; if (a > Math.PI) a -= 2 * Math.PI; return a; })) - 50) < 0.5);
});
test('the car he turned down fails, a calm one passes', () => {
  assert.ok(peakTurn(steps(1, (t) => (74 * Math.PI / 180) * t)) > BOUNDS.turn_dps['15']);
  assert.ok(peakTurn(steps(1, (t) => (25 * Math.PI / 180) * t)) < BOUNDS.turn_dps['15']);
});
test('coasting: stops are timed, a car that never stops says so', () => {
  const x = [0]; let v = 9; for (let i = 0; i < 900; i++) { v = Math.max(0, v - 1.5 / 60); x.push(x[x.length - 1] + v / 60); }
  const c = coast(x, x.map(() => 0)); assert.ok(c.stopped && Math.abs(c.s - 5.67) < 0.1);
  assert.equal(coast(steps(5, (t) => 9 * t), steps(5, () => 0)).stopped, false);
});
test('running on after the button is let go', () => { assert.equal(ranOn([false, false]), 0); assert.ok(Math.abs(ranOn(Array(90).fill(true)) - 1.5) < 1e-9); });
