// map.json -> src/plan.js. One command: node tools/make.mjs [path of map.json]
// Keeps the data as it is (metres, x east, y north), leaves out what no shape needs (sources, rules, prop scatter counts), and says how many rows of each kind went in.
import fs from 'node:fs'; import path from 'node:path'; import url from 'node:url';
const HERE = path.dirname(url.fileURLToPath(import.meta.url)), IN = process.argv[2] ?? '/home/claude/lane/production/lane/blueprint/data/map.json', OUT = path.join(HERE, '../src/plan.js'), m = JSON.parse(fs.readFileSync(IN, 'utf8'));
const pick = (o, keys) => Object.fromEntries(keys.filter(k => o[k] !== undefined && o[k] !== null).map(k => [k, o[k]])), rows = (n, keys) => m[n].map(r => pick(r, keys));
const P = {
  version: m.version,
  roads: m.roads.map(r => ({ ...pick(r, ['id', 'name', 'pts', 'z', 'foot_only', 'plates', 'soft_edge_end']), wide: r.carriageway_m, left: r.left, right: r.right, spans: r.spans?.map(s => pick(s, ['from_x', 'to_x', 'kind', 'left', 'right'])) })),
  water: rows('water', ['id', 'poly']), edges: rows('quay_edges', ['id', 'pts', 'water', 'cope_m', 'drop_to_water_m']),
  plots: rows('plots', ['id', 'name', 'use', 'building', 'storeys', 'street', 'number', 'place', 'enterable', 'outline', 'loading_yard', 'on_quay_apron', 'upstairs']),
  doors: rows('doors', ['id', 'plot', 'x', 'y', 'facing', 'street', 'number', 'kind', 'locked', 'vehicle_access', 'opens_on', 'setback_m']),
  plates: rows('name_plates', ['id', 'x', 'y', 'road', 'text']), lamps: rows('lamp_columns', ['id', 'x', 'y', 'road', 'height_m']), floods: rows('floodlights', ['id', 'x', 'y', 'height_m', 'aim_deg']),
  vaults: rows('vault_places', ['id', 'x', 'y', 'way', 'across', 'height_m']), climbs: rows('climb_places', ['id', 'kind', 'foot', 'top', 'height_m']), roofs: rows('roof_ways', ['id', 'plot', 'kind', 'outline', 'at', 'height_m']),
  ladders: rows('quay_ladders', ['id', 'x', 'y', 'edge']), bollards: rows('bollards', ['id', 'x', 'y', 'edge']), phones: rows('phone_boxes', ['id', 'x', 'y']), ranks: rows('cab_ranks', ['id', 'road', 'pts', 'cars']),
  rails: m.weapon_places.railings.map(r => pick(r, ['id', 'pts', 'height_m'])), steps: m.weapon_places.steps.map(r => pick(r, ['id', 'x', 'y', 'rise_m'])), marks: rows('landmarks', ['id', 'x', 'y', 'name', 'said']),
  furniture: rows('street_furniture', ['id', 'kind', 'x', 'y']), fishing: rows('fishing_spots', ['id', 'x', 'y']), shelters: rows('shelters', ['id', 'kind', 'x', 'y']), soft: rows('soft_edges', ['id', 'road', 'x', 'y']),
  props: m.props.items.map(p => [p.kind, p.x, p.y, p.road]), loops: Object.fromEntries(Object.entries(m.loops).filter(([, l]) => l.nodes).map(([k, l]) => [k, l.nodes.map(n => { const q = m.graph.nodes.find(g => g.id === n); return [q.x, q.y]; })]))
};
const q = v => JSON.stringify(v), body = Object.entries(P).map(([k, v]) => '  ' + k + ': ' + (Array.isArray(v) ? '[\n' + (k === 'props' ? '    ' + v.map(q).join(',') : v.map(r => '    ' + q(r)).join(',\n')) + '\n  ]' : q(v))).join(',\n');
fs.writeFileSync(OUT, '// Made by tools/make.mjs from map.json ' + m.version + '. Do not edit: change the map, then run it again.\n// Metres from the ferry landing, x east, y north; bearings in compass degrees.\nexport const PLAN = {\n' + body + '\n};\n');
console.log('src/plan.js', (fs.statSync(OUT).size / 1024).toFixed(0) + ' kB;', Object.entries(P).filter(([, v]) => Array.isArray(v)).map(([k, v]) => k + ' ' + v.length).join(', '));

// ---- worked out from it, for both shapes of Quay Street: walls, gates, yards, ways for walkers (tools/walls.mjs), written to src/made.js
import { spawnSync } from 'node:child_process'; const MADE = path.join(HERE, '../src/made.js'), made = {}; if (!fs.existsSync(MADE)) fs.writeFileSync(MADE, 'export const ALL = {}; export const MADE = { homes: [], walls: [], gates: [], walks: [] };\n');
for (const m of ['map', 'evening']) { const r = spawnSync(process.execPath, [path.join(HERE, 'walls.mjs'), m], { encoding: 'utf8', maxBuffer: 1e8 }); if (r.status) { console.error(r.stderr); process.exit(1); } made[m] = JSON.parse(r.stdout); console.log(m, r.stderr.trim()); }
const lines = o => '{\n' + Object.entries(o).map(([k, v]) => '    ' + k + ': [' + v.map(q).join(', ') + ']').join(',\n') + '\n  }'; fs.writeFileSync(MADE, "// Made by tools/make.mjs. Do not edit.\nimport { QUAY } from './fit.js';\nconst ALL = {\n  map: " + lines(made.map) + ',\n  evening: ' + lines(made.evening) + '\n};\n// walls: kind, x0, z0, x1, z1 (the open side lies on the left hand from the first to the second point), gate, yard of; gates: id, plot, x, z, yaw, width, kind; homes: plot, row, depth of the yard, closed, garden; walks: name, points\nexport const MADE = ALL[QUAY];\n'); console.log('src/made.js', (fs.statSync(MADE).size / 1024).toFixed(0) + ' kB');
