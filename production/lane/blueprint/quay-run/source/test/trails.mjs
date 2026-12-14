// Where traffic actually drives through each junction, drawn over the nominal paths.
import { Sim, Autopilot, STEP } from '../src/sim.js';
import { defaultParams } from '../src/params.js';
import { env, blocks, bollards, cornerBollards, ROUNDABOUT, RW } from '../src/world.js';
import { lanes, connectors, NODES, PARKED } from '../src/traffic.js';
import sharp from 'sharp';
const secs = Number(process.argv[2] || 600);
env.wet = 1;
const sim = new Sim(defaultParams()); sim.car.auto = true; const ap = new Autopilot(sim, 1); ap.begin();
const trails = sim.traffic.ai.map(() => []), mine = [];
for (let i = 0; i < secs / STEP; i++) { sim.drive(ap.update(STEP), STEP); sim.step(STEP); sim.impacts.length = 0; if (i % 6 === 0) { sim.traffic.ai.forEach((a, k) => { if (a.state === 'drive') trails[k].push(a.b.x, a.b.z, a.b.yaw, a.b.hw, a.b.hl); else trails[k].push(NaN, 0, 0, 0, 0); }); mine.push(sim.proxy.o[0], sim.proxy.o[2]); } }
const tiles = ['E', 'F', 'H', 'B', 'D', 'I', 'A', 'K'], S = 22, R = 12, W = R * 2 * S;
let svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W * 4}" height="${W * 2}" viewBox="0 0 ${W * 4} ${W * 2}"><rect width="100%" height="100%" fill="#33363b"/>`;
tiles.forEach((n, ti) => {
  const N = NODES[n], ox = (ti % 4) * W, oz = Math.floor(ti / 4) * W, X = (x) => (ox + (x - N[0] + R) * S).toFixed(1), Z = (z) => (oz + (z - N[1] + R) * S).toFixed(1);
  svg += `<svg x="${ox}" y="${oz}" width="${W}" height="${W}" viewBox="${ox} ${oz} ${W} ${W}">`;
  for (const b of blocks) svg += `<rect x="${X(b.x0)}" y="${Z(b.z0)}" width="${(b.x1 - b.x0) * S}" height="${(b.z1 - b.z0) * S}" rx="${b.r * S}" fill="#77776f"/>`;
  if (n === 'E') svg += `<circle cx="${X(0)}" cy="${Z(0)}" r="${ROUNDABOUT.r * S}" fill="#ddd" opacity="0.5"/>`;
  for (const b of [...bollards, ...cornerBollards]) svg += `<circle cx="${X(b.x)}" cy="${Z(b.z)}" r="${0.14 * S}" fill="#000"/>`;
  for (const pk of PARKED) svg += `<rect x="${X(pk[0] - 0.85)}" y="${Z(pk[1] - 0.85)}" width="${1.7 * S}" height="${1.7 * S}" fill="#4a7fb9" opacity="0.6"/>`;
  // swept bodies of traffic, then centre lines
  for (const t of trails) for (let i = 0; i < t.length; i += 5) { const x = t[i], z = t[i + 1]; if (!(Math.abs(x - N[0]) < R + 3 && Math.abs(z - N[1]) < R + 3)) continue; const yaw = t[i + 2], hw = t[i + 3], hl = t[i + 4], c = Math.cos(yaw), s = Math.sin(yaw); const p = [[-hw, -hl], [hw, -hl], [hw, hl], [-hw, hl]].map(([u, v]) => X(x + c * u + s * v) + ',' + Z(z - s * u + c * v)).join(' '); svg += `<polygon points="${p}" fill="#ffe14a" opacity="0.05"/>`; }
  const pl = (P, col, w) => { let d = ''; for (let i = 0; i < P.n; i++) d += (i ? 'L' : 'M') + X(P.pts[i * 2]) + ' ' + Z(P.pts[i * 2 + 1]); return `<path d="${d}" stroke="${col}" stroke-width="${w}" fill="none"/>`; };
  for (const id in lanes) if (lanes[id].to === n || lanes[id].from === n) svg += pl(lanes[id], '#fff', 1);
  for (const id in connectors) if (connectors[id].node === n) svg += pl(connectors[id], connectors[id].turn === 1 ? '#7fd67f' : connectors[id].turn === -1 ? '#ff9a4a' : '#9ac7ff', 1);
  for (const t of trails) { let d = '', pen = false; for (let i = 0; i < t.length; i += 5) { const x = t[i], z = t[i + 1]; if (!(Math.abs(x - N[0]) < R + 3 && Math.abs(z - N[1]) < R + 3)) { pen = false; continue; } d += (pen ? 'L' : 'M') + X(x) + ' ' + Z(z); pen = true; } if (d) svg += `<path d="${d}" stroke="#c22" stroke-width="0.7" fill="none" opacity="0.7"/>`; }
  { let d = '', pen = false; for (let i = 0; i < mine.length; i += 2) { const x = mine[i], z = mine[i + 1]; if (!(Math.abs(x - N[0]) < R + 3 && Math.abs(z - N[1]) < R + 3)) { pen = false; continue; } d += (pen ? 'L' : 'M') + X(x) + ' ' + Z(z); pen = true; } if (d) svg += `<path d="${d}" stroke="#ff3bd4" stroke-width="1.2" fill="none"/>`; }
  // give-way lines
  svg += `<text x="${ox + 8}" y="${oz + 22}" fill="#fff" font-size="18" font-family="sans-serif">${n}</text></svg>`;
});
svg += '</svg>';
await sharp(Buffer.from(svg)).png().toFile('shots/trails.png');
console.log('ok');
