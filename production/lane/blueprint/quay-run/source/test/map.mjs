import { Sim, Autopilot, STEP } from '../src/sim.js';
import { defaultParams } from '../src/params.js';
import { env, blocks, lamps, colliders, bollards, ZEBRA, QUAY_EDGE, QUAY_Z0, sdBlocks, puddleAt, PUD, trenches, potholes } from '../src/world.js';
import { lanes, connectors, PARKED } from '../src/traffic.js';
import { MPH, RAD } from '../src/util.js';
import sharp from 'sharp';
import fs from 'fs';
const wet = Number(process.argv[2] ?? 1), secs = Number(process.argv[3] ?? 240);
env.wet = wet;
const sim = new Sim(defaultParams()); sim.car.auto = true;
const ap = new Autopilot(sim, 1); ap.begin();
const S = 4.2, X0 = -90, Z0 = -200, W = 180 * S, H = 290 * S;
const X = (x) => ((x - X0) * S).toFixed(1), Z = (z) => ((z - Z0) * S).toFixed(1);
let svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><rect width="100%" height="100%" fill="#3a3d42"/>`;
svg += `<rect x="${X(-69.3)}" y="${Z(QUAY_Z0)}" width="${138.6 * S}" height="${(QUAY_EDGE - QUAY_Z0) * S}" fill="#5b5648"/><rect x="${X(-69.3)}" y="${Z(QUAY_EDGE)}" width="${138.6 * S}" height="${15 * S}" fill="#1d3447"/>`;
for (const b of blocks) svg += `<rect x="${X(b.x0)}" y="${Z(b.z0)}" width="${(b.x1 - b.x0) * S}" height="${(b.z1 - b.z0) * S}" rx="${b.r * S}" fill="#8a8a84"/><rect x="${X(b.x0 + 2.3)}" y="${Z(b.z0 + 2.3)}" width="${(b.x1 - b.x0 - 4.6) * S}" height="${(b.z1 - b.z0 - 4.6) * S}" fill="#6b4a3c"/>`;
// puddles
for (let j = 0; j < PUD.h; j += 2) for (let i = 0; i < PUD.w; i += 2) { const x = PUD.x0 + (i + 1) * PUD.res, z = PUD.z0 + (j + 1) * PUD.res; const p = puddleAt(x, z); if (p > 0.3) svg += `<rect x="${X(x - 0.5)}" y="${Z(z - 0.5)}" width="${S}" height="${S}" fill="#6fa8dc" opacity="${0.5 * p}"/>`; }
const pl = (P, col, w) => { let d = ''; for (let i = 0; i < P.n; i++) d += (i ? 'L' : 'M') + X(P.pts[i * 2]) + ' ' + Z(P.pts[i * 2 + 1]); return `<path d="${d}" stroke="${col}" stroke-width="${w}" fill="none"/>`; };
for (const id in lanes) svg += pl(lanes[id], '#d8d8d8', 0.8);
for (const id in connectors) svg += pl(connectors[id], connectors[id].turn === 1 ? '#7fd67f' : connectors[id].turn === -1 ? '#e39a5a' : '#9ac7ff', 0.8);
for (const l of lamps) svg += `<circle cx="${X(l.x)}" cy="${Z(l.z)}" r="2" fill="#ffb347"/><line x1="${X(l.x)}" y1="${Z(l.z)}" x2="${X(l.hx)}" y2="${Z(l.hz)}" stroke="#ffb347"/>`;
for (const b of bollards) svg += `<circle cx="${X(b.x)}" cy="${Z(b.z)}" r="1.5" fill="#111"/>`;
for (const t of trenches) svg += `<rect x="${X(t.x - t.hx)}" y="${Z(t.z - t.hz)}" width="${t.hx * 2 * S}" height="${t.hz * 2 * S}" fill="#222" opacity="0.6"/>`;
svg += `<rect x="${X(ZEBRA.x - 1.4)}" y="${Z(-3.3)}" width="${2.8 * S}" height="${6.6 * S}" fill="#fff" opacity="0.7"/>`;
const car = (b, col) => { const c = Math.cos(b.yaw), s = Math.sin(b.yaw); const p = [[-b.hw, -b.hl], [b.hw, -b.hl], [b.hw, b.hl], [-b.hw, b.hl]].map(([u, v]) => X(b.x + c * u + s * v) + ',' + Z(b.z - s * u + c * v)).join(' '); return `<polygon points="${p}" fill="${col}"/>`; };
let trace = '', events = [], k = 0;
const N = Math.round(secs / STEP);
for (let i = 0; i < N; i++) {
  sim.drive(ap.update(STEP), STEP); sim.step(STEP);
  const c = sim.car, o = sim.proxy.o;
  if (i % 12 === 0) trace += (trace ? 'L' : 'M') + X(o[0]) + ' ' + Z(o[2]);
  for (const im of sim.impacts) events.push(`t=${(i * STEP).toFixed(1)} IMPACT ${im.kind} j=${im.j.toFixed(0)} v=${im.v.toFixed(1)} at ${o[0].toFixed(1)},${o[2].toFixed(1)} speed ${(c.speed * MPH).toFixed(0)}mph seg ${ap.seg.id}`);
  sim.impacts.length = 0;
  if (c.kerbHit > 1.6 && i - k > 60) { k = i; events.push(`t=${(i * STEP).toFixed(1)} KERB sdot=${c.kerbHit.toFixed(2)} at ${o[0].toFixed(1)},${o[2].toFixed(1)} speed ${(c.speed * MPH).toFixed(0)} seg ${ap.seg.id} sd=${sdBlocks(o[0], o[2]).toFixed(2)} steer ${(c.steer * RAD).toFixed(0)}`); }
}
svg += `<path d="${trace}" stroke="#ff3bd4" stroke-width="1.6" fill="none"/>`;
for (const b of sim.traffic.bodies) svg += car(b, b.kind === 'ai' ? '#ffe14a' : b.kind === 'crate' ? '#b98a4a' : '#4a7fb9');
for (const p of sim.traffic.peds) svg += `<circle cx="${X(p.x)}" cy="${Z(p.z)}" r="2.4" fill="#ff5555"/>`;
{ const pb = sim.proxy.box; svg += car({ x: pb.x, z: pb.z, yaw: sim.car.heading, hw: 0.82, hl: 1.98 }, '#ff3bd4'); }
svg += '</svg>';
fs.writeFileSync('shots/map.svg', svg);
await sharp(Buffer.from(svg)).png().toFile('shots/map.png');
console.log(events.slice(0, 40).join('\n')); console.log('events', events.length);
