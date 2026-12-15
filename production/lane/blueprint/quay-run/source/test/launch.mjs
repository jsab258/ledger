// Standing start with the throttle floored, as a key press gives it: how much wheelspin, for how long?
import { mk, DT } from './lib.mjs';
import { MPH } from '../src/util.js';
for (const [wet, auto, assists] of [[0, 0, 0], [1, 0, 0], [2, 0, 0], [1, 1, 0], [1, 0, 1]]) {
  const v = mk(wet); v.auto = !!auto; v.assists = assists; v.reset(0, 0, 0); let thr = 0, t30 = 0, spinT = 0, maxK = 0, out = [];
  for (let k = 0; k < 9 / DT; k++) { const t = k * DT; thr = Math.min(1, thr + DT * 6.5); v.ctl.throttle = thr; if (!v.auto && v.rpm > 6100 && v.gearSel < 5 && v.shiftT <= 0) v.ctl.shiftUp = true; v.step(DT);
    const kap = Math.max(v.wheels[0].slipRatio, v.wheels[1].slipRatio); if (kap > 0.25) spinT += DT; maxK = Math.max(maxK, kap); if (!t30 && v.speed * MPH >= 30) t30 = t;
    if (k % 60 === 0 && t <= 5) out.push(`${t.toFixed(1)}s ${(v.speed * MPH).toFixed(0)}mph g${v.gearSel} ${v.rpm.toFixed(0)}rpm slip ${kap.toFixed(2)} ax ${(v.accLong / 9.81).toFixed(2)}g`); }
  console.log(`wet ${wet} ${auto ? 'auto' : 'manual'} ${assists ? 'aids' : 'no aids'}: 0-30 in ${t30.toFixed(2)} s, wheelspin (slip>0.25) for ${spinT.toFixed(2)} s, peak slip ${maxK.toFixed(2)}\n   ` + out.join('\n   '));
}
