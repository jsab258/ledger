// Tuning the keyboard throttle foot and the mild traction control against standing starts.
import { mk, DT } from './lib.mjs';
import { MPH, clamp } from '../src/util.js';
const A = Number(process.argv[2] ?? 0.18), W = Number(process.argv[3] ?? 0.5), CUT = Number(process.argv[4] ?? 0.5), ATT = Number(process.argv[5] ?? 9), REL = Number(process.argv[6] ?? 3), BRIEF = process.argv[7] === 'brief';
for (const [wet, assists, foot, type] of [[0, 0, 1, 0], [1, 0, 1, 0], [2, 0, 1, 0], [1, 0, 1, 2], [1, 1, 0, 0], [2, 1, 0, 0], [0, 1, 0, 0]]) {
  const v = mk(wet, {}, type); v.assists = assists; v.reset(0, 0, 0); let thr = 0, ease = 0, t30 = 0, spinT = 0, maxK = 0, out = [], lim = 0;
  for (let k = 0; k < 9 / DT; k++) { const t = k * DT; const spin = Math.max(v.wheels[0].slipRatio, v.wheels[1].slipRatio);
    let tgt = 1; if (foot) { const e = clamp((spin - A) / W, 0, 1); ease += (e - ease) * Math.min(1, DT * (e > ease ? ATT : REL)); tgt = 1 - CUT * ease; }
    thr = thr < tgt ? Math.min(tgt, thr + DT * 6.5) : Math.max(tgt, thr - DT * 11); v.ctl.throttle = thr; if (v.rpm > 6100 && v.gearSel < 5 && v.shiftT <= 0) v.ctl.shiftUp = true; if (v.limiterEvent) { lim++; v.limiterEvent = 0; } v.step(DT);
    if (spin > 0.25) spinT += DT; maxK = Math.max(maxK, spin); if (!t30 && v.speed * MPH >= 30) t30 = t;
    if (k % 60 === 0 && t <= 4.5) out.push(`${t.toFixed(1)}s ${(v.speed * MPH).toFixed(0)}mph g${v.gearSel} ${v.rpm.toFixed(0)}rpm slip ${spin.toFixed(2)} thr ${thr.toFixed(2)} tc ${v.tc.toFixed(2)} ax ${(v.accLong / 9.81).toFixed(2)}g`); }
  console.log(`wet ${wet} ${assists ? 'mild aids' : 'no aids, keyboard foot'}${type ? ' cobbles' : ''}: 0-30 in ${t30.toFixed(2)} s, slip>0.25 for ${spinT.toFixed(2)} s, peak slip ${maxK.toFixed(2)}, limiter steps ${lim}` + (BRIEF ? '' : '\n   ' + out.join('\n   ')));
}
