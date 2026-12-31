// bodycheck.mjs - does anybody sink, hang away from his feet or slide? node play/bodycheck.mjs [fights a kind = 6] [--from seed]
// Looks at every step of played fights: hips too low for a man who neither crouches nor kneels, both feet far from under him, a standing foot that slides.
import { Game } from '../guns/sim/game.js'; import { Bot } from './gunbots.mjs'; import { J } from '../src/body.js';
const A = process.argv.slice(2), n = +(A[0] && !A[0].startsWith('--') ? A[0] : 6), from = +(A.includes('--from') ? A[A.indexOf('--from') + 1] : 4100), bad = { sinks: [], hangs: [], slides: [] }; let all = 0;
for (const kind of ['careful', 'hasty', 'cover', 'rusher', 'threat', 'runner']) for (let s = from; s < from + n; s++) {
  const g = new Game({ seed: s, scene: 'fight' }), b = new Bot(kind, s), T = new Map(); while (!g.done && g.t < 200) {
    g.step(b.hands(g, 1 / 60)); for (const m of [g.frank, ...g.men]) {
      if (m.gone || m.flat || m.down || m.out || m.m?.fall || m.rise) continue; const P = m.P, D = m.do || {}, L = 3 * J.footL, R = 3 * J.footR, v = Math.hypot(m.vx, m.vz), q = T.get(m) || {}; T.set(m, q); all++; const low = (m.cr || 0) > 0.08 || D.kneel || D.sit || D.help || D.pick || D.cower || m.yielded, H = P[1], dl = Math.hypot(P[L] - P[0], P[L + 2] - P[2]), dr = Math.hypot(P[R] - P[0], P[R + 2] - P[2]);
      const t = (k, on) => { q[k] = on ? (q[k] || 0) + 1 : 0; if (q[k] === 5) bad[k].push(`${kind} ${s} ${g.t.toFixed(2)} ${m.name || 'Frank'} ${m.act?.k || ''} v ${v.toFixed(1)} hips ${H.toFixed(2)} feet ${dl.toFixed(2)} ${dr.toFixed(2)}`); };
      t('sinks', !low && H < 0.80 && !(m.limp || m.hurt?.leg)); t('hangs', Math.min(dl, dr) > 0.42 && v < 2.2); const sl = q.p ? Math.max(P[L + 1] < 0.10 ? Math.hypot(P[L] - q.p[0], P[L + 2] - q.p[1]) : 0, P[R + 1] < 0.10 ? Math.hypot(P[R] - q.p[2], P[R + 2] - q.p[3]) : 0) * 60 : 0; t('slides', sl > 0.8 && v < 0.5); q.p = [P[L], P[L + 2], P[R], P[R + 2]];
    } } }
for (const k in bad) { console.log(k.padEnd(7), bad[k].length, 'times'); for (const l of bad[k].slice(0, A.includes('--list') ? 40 : 6)) console.log('   ', l); } console.log(all, 'looks at a body');
