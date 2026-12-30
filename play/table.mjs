// table.mjs - what the rules come to, measured: after how many seconds he knows a man, by distance, light and stance; and how far things are heard.
//   node play/table.mjs
import { Game, DT, NOHANDS, HANDS } from '../yard/sim/game.js'; import { FLOOR } from '../yard/sim/map.js'; import { MAN } from '../yard/sim/man.js';
function* stand(m, at) { for (;;) { m.aimed = { ...at }; m.vx = m.vz = 0; yield; } }
/** along the west wall, from (4, z) looking north, where the ground is free: the lamps out, or one hung over him */
function until(d, light, how) {
  const g = new Game({ seed: 2, at: { x: 7.5, z: 26.2 - d, yaw: 0 } }), m = g.man, p = g.p; g.pl.blocked = () => false; g.pl.push = () => false; for (const l of g.map.lamps) { l.on = false; l.by = 'fuse'; } g.traces = m.traces = () => { }; m.x = 7.5; m.z = 26.2; m.yaw = m.face = Math.PI; const at = { x: 7.5, z: 26.2 - d - (light === 'torch' ? 0 : 0), y: 0.9 }; m.tale = stand(m, at);
  if (light === 'lamp') g.map.lamps.push({ id: 'x', lantern: true, x: p.x + 1.2, y: 2.6, z: p.z, r: 8, i: 0.85, on: true, broken: false, sw: { x: 99, z: 99 } }); if (light !== 'torch') m.torch = false; if (how.crouch) p.crouch = true; let s = 1;
  for (let i = 0; i < 60 * 12; i++) { p.x = 7.5 + (how.walk ? 0.6 * Math.sin(i * DT * 2) : 0); p.z = 26.2 - d; const h = { ...NOHANDS, mx: how.walk ? Math.sign(Math.cos(i * DT * 2)) : 0, slow: false }; g.step(DT, h); if (m.state === 'sees') return i * DT; if (m.taleName !== 'round' && m.tale && m.state !== 'calm') { m.tale = stand(m, at); m.state = 'calm'; } } return Infinity;
}
const D = [2, 3, 4, 6, 8, 10, 13, 16, 20], HOW = { 'stands still': {}, walks: { walk: true }, 'crouches, still': { crouch: true }, 'creeps crouched': { crouch: true, walk: true } }, f = t => t === Infinity ? '   -' : t.toFixed(1).padStart(4);
console.log('seconds until he knows there is a man, looking straight at him (- : not within twelve seconds)\n' + ''.padEnd(26) + D.map(d => (d + ' m').padStart(6)).join('')); for (const light of ['dark', 'lamp', 'torch']) for (const [n, how] of Object.entries(HOW)) console.log(`${light.padEnd(7)}${n.padEnd(19)}` + D.map(d => '  ' + f(until(d, light, how))).join(''));
console.log('\nmetres a step is heard, listening man, open air, by ground'); for (const [k, r] of Object.entries(FLOOR)) console.log('  ' + k.padEnd(9), Object.entries(HANDS.noise).map(([m, q]) => `${m} ${(r * q).toFixed(1)}`).join('   '));
