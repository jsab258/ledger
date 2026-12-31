// cheap.mjs - the cheap tricks, each played by a program that does nothing else: node play/cheap.mjs [fights a trick = 40] [--only a,b] [--from seed]
// None may come out well nearly always. The hands are those of a good but human player: 0.3 s to react, an error of a degree in the aim.
import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads'; import os from 'node:os'; import { fileURLToPath } from 'node:url';
import { Game } from '../guns/sim/game.js'; import { Bot } from './gunbots.mjs'; import { hyp } from '../guns/sim/util.js';
const near = (F, p, r = 0.6) => hyp(p[0] - F.x, p[1] - F.z) < r;
export class Trick extends Bot {
  constructor(kind, seed) { super('careful', seed); this.trick = kind; this.i = 0; this.steady = 1.2; }
  path(g, L, run = true) { const F = g.frank; while (this.i < L.length && near(F, L[this.i], this.i < L.length - 1 ? 1.2 : 0.5)) this.i++; if (this.i >= L.length) return true; const k = this.way?.p[this.way.i]; if (k) this.turn(g, Math.atan2(k[0] - F.x, k[1] - F.z), 0, 1 / 60); this.walk(g, L[this.i][0], L[this.i][1], run); return false; }
  /** gun up on whoever shows, fire when the barrel is on him */
  shoot(g, dt, kind, far = 40) { const F = g.frank, k = this.nearest(g); if (!this.drawn(g, kind)) return; const G = F.G; if (!G.live && G.loose || G.busy && G.live < 2) { this.load(g); return; } if (!G.live) { this.h.swap = this.t % 1 < 0.02; return; } if (!k) { this.h.aim = false; return; } const a = this.aim(g, k, dt); if (k.now && F.up > 0.95 && a.d < far && a.off < a.size * 1.1 && g.t - this.lastShot > 0.55) { this.h.fire = true; this.lastShot = g.t; } }
  hands(g, dt = 1 / 60) {
    this.t += dt; this.h = { f: 0, r: 0, dyaw: 0, dpitch: 0 }; this.see(g, dt); const F = g.frank, T = this.trick, h = this.h; if (F.out || F.yielded || g.over) return h; const k = this.nearest(g), told = g.gang.phase !== 'come';
    if (T === 'walkoff') { if (told) this.leave(g, dt, false); else this.idle(g, dt); }
    else if (T === 'runwest') this.path(g, [[23.8, 24], [23.8, 29], [-11, 30.4]]);
    else if (T === 'runquay') { if (g.place.door?.gone) { if (!this.exitQ) { this.exitQ = true; this.i = 0; } this.path(g, [[47.0, 1.6], [49.4, 8], [49.6, 23]]); } else if (this.path(g, [[43.6, 1.6]])) h.use = this.t % 0.5 < 0.02; }
    else if (T === 'slipquay') { if (g.place.door?.gone) { if (!this.exitQ) this.exitQ = g.t; if (g.t - this.exitQ > 0.9) { if (!this.on) { this.on = true; this.i = 0; } this.path(g, [[47.0, 1.6], [49.4, 8], [49.6, 23]]); } else this.low(g, true); } else { const d = hyp(43.9 - F.x, 0.9 - F.z); if (this.path(g, [[43.9, 0.9]], d > 12)) this.low(g, true); } }
    else if (T === 'gatepost') { if (this.path(g, [[27.2, 24.4]])) { this.turn(g, -Math.PI / 2 + 0.35, 0, dt); this.shoot(g, dt, 'sawnoff', 7); } }
    else if (T === 'corner') { if (this.path(g, [[1.6, 24.4]])) { if (!k) this.turn(g, 2.4, 0, dt); this.shoot(g, dt, 'revolver', 30); this.low(g, true); } }
    else if (T === 'shed') { if (this.path(g, [[4.0, 9.0]])) { if (!k) this.turn(g, 1.5, 0, dt); this.shoot(g, dt, 'sawnoff', 9); } }
    else if (T === 'hide') { if (this.path(g, [[1.6, 24.4]])) { this.low(g, true); if (g.siren && g.siren.k > 0.6 && !this.foes().some(q => q.now)) this.leave(g, dt); } }
    else if (T === 'rush') { if (!told && !k) this.drawn(g, 'sawnoff'); else if (k) { if (hyp(k.x - F.x, k.z - F.z) > 4) { this.lookAt(g, k.x, k.z, dt); this.walk(g, k.x, k.z, true); if (!F.gun) this.drawn(g, 'sawnoff'); } else this.shoot(g, dt, 'sawnoff', 6); } }
    else if (T === 'words') { if (!F.gun) this.drawn(g, 'revolver'); if (k) { this.aim(g, k, dt); if (F.up > 0.9 && this.t - (this.sayAt ?? -9) > 1.6) { this.sayAt = this.t; h.say = 1; } } }
    else if (T === 'over') { if (!F.gun) this.drawn(g, 'revolver'); if (k) { const G = F.G; if (G && !G.live && G.loose) return this.load(g), h; this.turn(g, Math.atan2(k.x - F.x, k.z - F.z), 0.6, dt, 1.4); h.aim = true; if (F.up > 0.95 && F.vp > 0.45 && G?.live && g.t - this.lastShot > 0.6) { h.fire = true; this.lastShot = g.t; } } }
    else if (T === 'stand') { this.shoot(g, dt, 'revolver', 40); if (k) this.idle; }
    else if (T === 'circle') { const L = [[12.6, 17.6], [18.2, 17.6], [18.2, 21.4], [12.6, 21.4]]; if (told) { this.n = (this.n || 0); if (near(F, L[this.n % 4], 0.8)) this.n++; const q = L[this.n % 4]; this.walk(g, q[0], q[1], true); if (k) this.lookAt(g, k.x, k.z, dt); if (F.gun === null) this.drawn(g, 'revolver'); if (k?.now && this.t - this.lastShot > 0.7 && F.gun) { h.fire = true; this.lastShot = this.t; } } else this.path(g, [[12.6, 17.6]]); }
    else if (T === 'nothing') { /* he stands there */ }
    return h;
  }
}
export const TRICKS = { walkoff: 'walks off while they talk', runwest: 'runs out of the gate at once', runquay: 'runs to the quay door and slips out', slipquay: 'creeps to the quay door and slips out behind him', gatepost: 'waits by the gate with the sawn-off', corner: 'sits in the far corner and shoots what comes', shed: 'waits by the shed with the sawn-off', hide: 'hides in the corner till the siren', rush: 'runs at them with the sawn-off', words: 'aims and only shouts', over: 'only fires over their heads', stand: 'stands in the open and shoots', circle: 'runs round a car, firing from the hip', nothing: 'does nothing at all' };
export function one(kind, seed) { const g = new Game({ seed, scene: 'fight' }), b = new Trick(kind, seed); try { while (!g.done && g.t < 300) g.step(b.hands(g)); } catch (e) { return { kind, seed, how: 'broke', t: g.t, left: 0, why: e.message, log: g.log.slice(-16).map(l => `${l.t.toFixed(1)} ${l.k} ${l.who?.name || ''} ${l.text || l.out || l.zone || ''}`), men: g.men.map(m => `${m.name} ${m.act.k} gun ${m.gun} has ${Object.keys(m.guns).join('+')} put ${m.put}`) }; } return { kind, seed, how: g.over?.how || 'time', t: g.over?.t ?? g.t, left: g.men.filter(m => m.able && !m.yielded).length }; }
if (!isMainThread) parentPort.postMessage(workerData.jobs.map(j => one(...j)));
else if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const A = process.argv.slice(2), opt = (k, d) => { const i = A.indexOf('--' + k); return i < 0 ? d : A[i + 1]; }, n = +(A[0] && !A[0].startsWith('--') ? A[0] : 40), from = +opt('from', 3000), K = opt('only') ? opt('only').split(',') : Object.keys(TRICKS), jobs = []; for (let i = 0; i < n; i++) for (const k of K) jobs.push([k, from + i]); const W = os.cpus().length;
  const res = (await Promise.all(Array.from({ length: W }, (_, w) => new Promise((r, j) => { const q = new Worker(fileURLToPath(import.meta.url), { workerData: { jobs: jobs.filter((_, i) => i % W === w) } }); q.on('message', r); q.on('error', j); })))).flat();
  for (const r of res) if (r.how === 'broke') console.log('BROKE', r.kind, r.seed, r.t.toFixed(1), r.why, r.men, r.log);
  for (const k of K) { const l = res.filter(r => r.kind === k), h = {}; for (const r of l) h[r.how] = (h[r.how] || 0) + 1; const T = l.map(r => r.t).sort((a, b) => a - b); console.log(TRICKS[k].padEnd(46), String(Math.round(100 * l.filter(r => ['won', 'away'].includes(r.how)).length / l.length)).padStart(3) + '% well ', JSON.stringify(h).replace(/"/g, '').padEnd(40), 'middle', T[T.length >> 1].toFixed(0), 's, longest', T[T.length - 1].toFixed(0), 's'); }
}
