// one police car drives a lap of the block and the lane by itself, and out of awkward corners
import { town } from './town.mjs'; import { Net, lineOf } from '../game/src/chase/roads.js'; import { PoliceCar } from '../game/src/chase/rig.js'; import { Driver } from '../game/src/chase/hands.js';
const T = town('block'), DT = 1/120, off = T.car && T.car.place(300, 300, 0), net = new Net(T.layout.LINES); console.log(net.nodes.map(n => n.i + ':' + n.x + ',' + n.z + (n.dead ? ' dead' : '')).join(' | ')); console.log(net.edges.map(e => e.i + ' ' + e.name + ' ' + e.a + '-' + e.b + ' ' + e.len.toFixed(0) + (e.narrow ? ' narrow' : '')).join(' | '));
const goal = (x, z) => { const o = net.near(x, z, {}); return { e: o.e, s: o.s, dir: 0 }; };
export function trip(from, to, { skill = 'constable', v = 14, cut = 9, lane = 2.1, secs = 60, quiet = false } = {}) {
  const P = T.addPolice(0); P.enter(...from); const D = new Driver(T.H, skill, 3), n = net.near(from[0], from[1], {}), dir = Math.sin(from[2]) * n.hx + Math.cos(from[2]) * n.hz >= 0 ? 1 : -1, r = net.route({ e: n.e, s: n.s, dir }, goal(...to)); const path = lineOf(net, r, { cut, lane }); D.take(path, P.car); let hits = 0, hitMax = 0, t = 0, why = {}, top = 0, trace = [];
  for (let i = 0; i < secs * 120; i++) { if (i % 6 === 0) { D.think(.05, P.car, { v, stop: path.n - 1 }, T.things(P), (x, z, r) => T.W.near(x, z, r, true).slice()); why[D.s.why] = (why[D.s.why] || 0) + 1; if (D.s.done) break; } P.drive(DT, D.step(DT)); T.W.step(DT); t += DT; top = Math.max(top, P.car.speed); for (const e of P.car.events) if (e.type === 'hit' && !e.light) { hits++; hitMax = Math.max(hitMax, e.v); if (!quiet) console.log('   hit', e.v.toFixed(1), e.other?.name || e.other?.id, 'at', P.car.x.toFixed(1), P.car.z.toFixed(1), 't', t.toFixed(1)); } if (i % 60 === 0) trace.push([+P.car.x.toFixed(1), +P.car.z.toFixed(1), +(P.car.speed / .447).toFixed(0)]); }
  const end = Math.hypot(P.car.x - to[0], P.car.z - to[1]); P.leave(); return { t: +t.toFixed(1), len: path.n, end: +end.toFixed(1), top: +(top / .447).toFixed(0), hits, hitMax: +hitMax.toFixed(1), stucks: D.s.stucks, moves: D.s.moves || 0, why, trace };
}
const R = Math.PI / 2; const show = (n, a) => { const { trace, ...b } = a; console.log(n, JSON.stringify(b)); if (process.argv.includes('-t')) console.log(trace.map(q => q.join(',')).join(' ')); };
if (process.argv.includes('lane')) { const a = trip([-96, 20, Math.PI], [96, 0], { v: 12 }); console.log(a.trace.map(q => q.join(',')).join(' ')); process.exit(); }
show('quay to albion west', trip([60, 26, -R], [60, -26], {}));
show('fast round', trip([60, 26, -R], [60, -26], { v: 25, cut: 16, lane: .6 }));
show('lane', trip([-96, 20, Math.PI], [96, 0], { v: 12 }));
show('turn round', trip([0, 26, R], [-90, 26], {}));
show('yard', trip([-20, 26, -R], [-68, 48], {}));
show('out of yard', trip([-82, 52, 0.4], [0, 26], {}));
show('nose in wall', trip([20, 21.9, Math.PI], [80, 26], {}));
