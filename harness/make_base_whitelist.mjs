// The base build's whitelist (harness/whitelist-base.json), for the position guard on the start before A4a:
// the prototype is not in map.json's frame or places, so its own rooms, homes and edges stand in, read from its
// source (src/map.js ROOMS street doors and second exits, WINDOWS and the chapel gate as home doors, EXITS as the
// edges people come and go by). Frame: the prototype's x and z (z read as y). Frozen with the harness.
//   node harness/make_base_whitelist.mjs [--check]
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const here = dirname(fileURLToPath(import.meta.url));
const SRC = join(here, '..', 'tools/lane/prototype/project/src');
const { ROOMS, SPOTS, WINDOWS, EXITS } = await import(join(SRC, 'map.js'));
const OUT = join(here, 'whitelist-base.json');
const doors = [], buildings = {}, spaces = {};
const shared = {}; // rooms that share a street door are one building (the flat over Mickey's)
for (const [id, r] of Object.entries(ROOMS)) {
  const key = r.street ? r.street.slice(0, 2).join(',') : id;
  const b = shared[key] || (shared[key] = id);
  buildings[b] = buildings[b] || { name: r.name, rooms: [] };
  buildings[b].rooms.push(id);
  spaces[id] = b;
  if (r.street && b === id) doors.push({ id: id + '_door', x: r.street[0], y: r.street[1], building: b, kind: 'front', serves: 'anyone' });
  if (r.exit2 && r.exit2.street) doors.push({ id: id + '_exit2', x: r.exit2.street[0], y: r.exit2.street[1], building: b, kind: r.exit2.label || 'back', serves: 'anyone' });
}
buildings.home = { name: 'the homes (each person at home behind his own front door)', rooms: ['home'] };
spaces.home = 'home';
for (const [id, w] of Object.entries(WINDOWS)) doors.push({ id: 'home_' + id, x: +(w[0] + Math.sin(w[2]) * 0.9).toFixed(3), y: +(w[1] + Math.cos(w[2]) * 0.9).toFixed(3), building: 'home', kind: 'home door', serves: 'anyone' });
const cg = SPOTS.chapelgate;
doors.push({ id: 'home_chapelgate', x: cg[0], y: cg[1], building: 'home', kind: 'home door (the chapel gate, where the prototype sends anyone with no window)', serves: 'anyone' });
const spawn = Object.entries(EXITS).map(([k, e]) => ({ id: 'edge_' + k, x: e[0], y: e[1], r: 8, kind: 'edge', crowd: true, named: ['*'] }));
const wl = {
  file: 'harness/whitelist-base.json',
  made_by: 'harness/make_base_whitelist.mjs from the prototype source; for the base build only (its own frame), until A4a builds the town from map.json and harness/whitelist.json applies',
  frame: "the prototype's: x, and z read as y",
  rules: { door_radius_m: 2.5, vehicle_radius_m: 3.5, crowd_spawn_min_distance_m: 30, src: 'BUILD-METHOD 4.5 point 5; the prototype src/map.js' },
  buildings, spaces, doors, vehicles: [{ id: 'car', kind: 'the cab' }], spawn_points: spawn,
};
const text = JSON.stringify(wl, null, 1) + '\n';
if (process.argv.includes('--check')) {
  const ok = existsSync(OUT) && readFileSync(OUT, 'utf8') === text;
  console.log(ok ? 'base whitelist matches the prototype source' : 'base whitelist disagrees with the prototype source');
  process.exit(ok ? 0 : 1);
}
writeFileSync(OUT, text);
console.log(`base whitelist: ${doors.length} doors, ${Object.keys(buildings).length} buildings, ${spawn.length} edges`);
