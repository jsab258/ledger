// monkey.mjs - hands without sense, in all four scenes: does anything break, does anybody get stuck, does every fight end?   node play/monkey.mjs [runs a scene = 40]
import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads'; import os from 'node:os'; import { fileURLToPath } from 'node:url';
import { Game } from '../guns/sim/game.js'; import { rng, hyp } from '../guns/sim/util.js';
function one(scene, seed) {
  const g = new Game({ seed, scene }), F = g.frank, R = rng(seed * 77 + 5), out = [], still = new Map(); let h = {}, until = 0, press = 0; const limit = scene === 'fight' ? 300 : 150;
  try {
    while (!g.done && g.t < limit) {
      if (g.t > until) { until = g.t + R.span(0.2, 2.6); const a = R() * 6.28, m = R() < 0.25 ? 0 : 1; h = { f: Math.cos(a) * m, r: Math.sin(a) * m, dyaw: R.bell() * 0.03, dpitch: R.bell() * 0.006, run: R() < 0.45, aim: R() < 0.35, loadHeld: R() < 0.12 }; }
      const q = { ...h }; if (R() < 0.05) q[['fire', 'crouch', 'use', 'draw', 'swap', 'load', 'fire', 'use'][Math.floor(R() * 8)]] = true; if (R() < 0.004) q.say = 1 + Math.floor(R() * 4); g.step(q);
      for (const v of [F.x, F.z, F.vy, F.vp, F.P[1], ...g.men.flatMap(m => [m.x, m.z, m.P[1]])]) if (!Number.isFinite(v)) throw new Error('not a number');
      for (const m of g.men) { if (m.gone || m.down || !m.way) { still.delete(m); continue; } const s = still.get(m); if (!s || hyp(m.x - s.x, m.z - s.z) > 0.4) still.set(m, { x: m.x, z: m.z, t: g.t }); else if (g.t - s.t > 8 && !s.told) { s.told = true; out.push(`${scene} ${seed} ${g.t.toFixed(0)}s ${m.name || m.kind} wants to go and stands for 8 s: ${m.act?.k} at ${m.x.toFixed(1)},${m.z.toFixed(1)}`); } }
    }
    // can he still go somewhere from where he stands? (only while the scene goes on)
    if (!g.over && !F.out && !F.yielded) { const x = F.x, z = F.z; let far = 0; for (const a of [0, 1.57, 3.14, 4.71, 0.8, 2.4, 3.9, 5.5]) { for (let i = 0; i < 70; i++) g.step({ f: Math.cos(a), r: Math.sin(a), dyaw: 0, dpitch: 0, run: true }); far = Math.max(far, hyp(F.x - x, F.z - z)); } if (far < 1) out.push(`${scene} ${seed} Frank cannot get away from ${x.toFixed(2)},${z.toFixed(2)}`); }
    if (scene === 'fight' && !g.over && g.t >= limit) out.push(`fight ${seed} did not end in ${limit} s`);
  } catch (e) { out.push(`${scene} ${seed} BROKE at ${g.t.toFixed(1)} s: ${e.message} ${(e.stack || '').split('\n')[1] || ''}`); }
  return { scene, t: g.t, how: g.over?.how || 'goes on', out };
}
if (!isMainThread) parentPort.postMessage(workerData.jobs.map(j => one(...j)));
else { const n = +(process.argv[2] || 40), jobs = []; for (const s of ['range', 'menace', 'fight', 'shot']) for (let i = 0; i < n; i++) jobs.push([s, 500 + i]); const W = os.cpus().length, res = (await Promise.all(Array.from({ length: W }, (_, w) => new Promise((r, j) => { const q = new Worker(fileURLToPath(import.meta.url), { workerData: { jobs: jobs.filter((_, i) => i % W === w) } }); q.on('message', r); q.on('error', j); })))).flat();
  for (const s of ['range', 'menace', 'fight', 'shot']) { const l = res.filter(r => r.scene === s), h = {}; for (const r of l) h[r.how] = (h[r.how] || 0) + 1; console.log(s.padEnd(8), l.length, 'runs', JSON.stringify(h).replace(/"/g, ''), 'longest', Math.max(...l.map(r => r.t)).toFixed(0), 's'); } const bad = res.flatMap(r => r.out); console.log(bad.length ? bad.length + ' faults' : 'nothing broke, nobody got stuck'); for (const b of bad.slice(0, 24)) console.log('  ', b); }
