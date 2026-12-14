import { Vehicle } from '../src/vehicle.js';
import { defaultParams } from '../src/params.js';
export const DT = 1 / 120;
export const flat = (wet = 0, type = 0) => ({ y: () => 0, base: () => 0, slopeZ: () => 0, type: () => type, puddle: () => 0, wet: () => wet });
export const mk = (wet = 0, over = {}, type = 0) => new Vehicle({ ...defaultParams(), ...over }, flat(wet, type));
export const run = (v, secs, fn) => { const n = Math.round(secs / DT); for (let i = 0; i < n; i++) { if (fn && fn(i * DT, v) === false) return i * DT; v.step(DT); } return secs; };
export const f = (x, n = 2) => Number(x).toFixed(n);
// simple cruise control: holds target speed (m/s) with throttle only
export function cruise(v, target, st) { st.i = (st.i || 0) + (target - v.speed) * DT * 0.25; st.i = Math.max(0, Math.min(1, st.i)); v.ctl.throttle = Math.max(0, Math.min(1, (target - v.speed) * 0.6 + st.i)); v.ctl.brake = 0; }
