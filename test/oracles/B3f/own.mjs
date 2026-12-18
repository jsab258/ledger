// B3f's own plays, for the Finish clauses the frozen playtester does not measure (README "The oracles", O16 to O19).
// Opened by hb-20261218-1854-verify (18 Dec 2026), the second session of B3f's opening. Read-only to the builder
// once "B3f tests red". Each check speaks to the game through the door (harness/door-record.mjs) and reads what the
// game drew (window.LEDGER.scene, .camera, .THREE) and its records (LEDGER.G) without changing them.
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { spawnSync } from 'node:child_process';
import { openGame } from '../A1/lib.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO = join(HERE, '..', '..', '..');
const data = (f) => JSON.parse(readFileSync(join(REPO, 'data', f), 'utf8'));

// The four buildings round 2 opened (build/HANDOFF-PC2-2.md section 4, "Buildings open to the street": Regent House,
// the snooker hall, Rita's, Laverack's), by their plots in data/map.json.
export const OPENED = ['quay_regent', 'quay_snooker', 'qs_ritas', 'qs_laveracks'];
// O16's front: rays from FRONT_OUT_M in front of the door, square to the front, at the door's sides; the first thing
// drawn within FRONT_TOL_M of the door's line (either side of it) must be met; nearer things (props, posts) are passed. The verifier's first values (README calibration).
export const FRONT_OUT_M = 3, FRONT_TOL_M = 0.8, FRONT_SIDES_M = [-2.0, -1.2, 1.2, 2.0], FRONT_HEIGHTS_M = [1.0, 2.2];
// O17: a sentence ending in a gap: a word, white space, then the stop (the yard's notice read "something on .")
export const GAP = /\S\s+[.,;:!?](?=\s|$)/;
const KEYLESS = () => { const e = { ...process.env }; for (const k of ['LEDGER_CLAUDE_KEY', 'ANTHROPIC_API_KEY', 'ANTHROPIC_AUTH_TOKEN', 'CLAUDE_CODE_OAUTH_TOKEN']) delete e[k]; return e; };

function tuneText(key) {
  const t = data('tune.json');
  const rows = Array.isArray(t) ? t : t.numbers || t.rows || []; // data/tune.json keeps its rows under numbers (amended 18 Dec 2026 on flag B-230)
  const r = rows.find((x) => x.key === key);
  return r ? String(r.value) : null;
}

// O16: brick fronts with their doors on the four opened buildings, and Mickey's stair not leading into an unbuilt
// dark flat (locked like B2f's doors).
//  a. each of the four has a built inside, so its front door opens (data/tune.json kit.interiors: the one owner of
//     that fact, B-221);
//  b. a closed front beside each one's front door: every ray toward the building beside the door meets something
//     drawn within FRONT_TOL_M of the door's line (the round-2 fault: no front wall below the first floor);
//  c. the walking lab's Doors drill played by its frozen driver never puts Frank in a room above the ground floor
//     (data/rooms.json floor over 0, or the prototype's 'flat'), which the drawn town does not build.
export async function o16(dist, seed) {
  const built = (tuneText('kit.interiors') || '').split(/\s+/).filter(Boolean);
  const a = OPENED.map((p) => ({ plot: p, built: built.includes(p) }));
  const MAP = data('map.json');
  const doors = MAP.doors.filter((d) => OPENED.includes(d.plot) && d.kind === 'front');
  const rooms = data('rooms.json').rooms;
  const upstairs = new Set(['flat', ...rooms.filter((r) => (r.floor || 0) > 0).map((r) => r.id)]);
  const g = await openGame(dist, { seed, log: join(process.env.B3F_LOG_DIR || '/tmp', `o16-${seed}.jsonl`) });
  let b = [], c = { spaces: [], upstairs: [], driverError: null };
  try {
    const drv = await import(pathToFileURL(join(REPO, 'test', 'drivers', 'lab-walking', 'doors.mjs')).href);
    await drv.start(g.door, { seed });
    await g.door.tick({ steps: 30 });
    b = await g.page.evaluate(({ doors, out, tol, sides, heights }) => {
      const L = window.LEDGER, T = L.THREE, root = L.scene && L.scene.getObjectByName('map town');
      if (!root || !T) return [{ why: 'no map town root or THREE on LEDGER' }];
      root.updateMatrixWorld(true);
      const rc = new T.Raycaster();
      const res = [];
      for (const d of doors) {
        const f = (d.facing * Math.PI) / 180, ox = Math.sin(f), oy = Math.cos(f), px = Math.cos(f), py = -Math.sin(f);
        for (const h of heights)
          for (const s of sides) {
            const mx = d.x + ox * out + px * s, my = d.y + oy * out + py * s;
            const o = root.localToWorld(new T.Vector3(mx, h, -my));
            const e = root.localToWorld(new T.Vector3(mx - ox, h, -(my - oy)));
            rc.set(o, e.sub(o).normalize()); rc.far = out + 6;
            const hit = rc.intersectObject(root, true).find((x) => x.object.visible !== false && x.distance >= out - tol); // a prop or post nearer the ray's start than the front's band is not the front
            const dist = hit ? hit.distance : null;
            res.push({ door: d.id, h, side: s, dist: dist == null ? null : +dist.toFixed(3), what: hit ? String(hit.object.name || hit.object.parent && hit.object.parent.name || '').slice(0, 40) : null, pass: dist != null && dist <= out + tol });
          }
      }
      return res;
    }, { doors, out: FRONT_OUT_M, tol: FRONT_TOL_M, sides: FRONT_SIDES_M, heights: FRONT_HEIGHTS_M });
    // c: the drill by its frozen driver, the space read every 10 steps through a watched tick
    const base = {};
    for (const k of Object.keys(g.door)) if (typeof g.door[k] === 'function' && k !== 'logFrame') base[k] = (x) => g.door[k](x);
    let since = 0;
    const look = async () => { const sp = await g.page.evaluate(() => window.LEDGER.G.tom.space); if (c.spaces[c.spaces.length - 1] !== sp) c.spaces.push(sp); if (upstairs.has(sp) && !c.upstairs.includes(sp)) c.upstairs.push(sp); };
    base.tick = async (x = {}) => { const r = await g.door.tick(x); since += x.steps || 1; if (since >= 10) { since = 0; await look(); } return r; };
    try { await drv.default(Object.freeze(base), { seed }); } catch (e) { c.driverError = String(e && e.message || e).slice(0, 200); }
    await look();
  } finally { await g.close(); }
  const pass = a.every((x) => x.built) && b.length > 0 && b.every((x) => x.pass) && c.upstairs.length === 0;
  return { pass, built: a, fronts: { rays: b.length, short: b.filter((x) => !x.pass).slice(0, 12), range: b.length && b.every((x) => x.dist != null) ? [Math.min(...b.map((x) => x.dist)), Math.max(...b.map((x) => x.dist))] : null }, stair: c };
}

// O17: no sentence ending in a gap on a notice. In the Driving yard (the frozen cab driver's start), the place the
// game names for him (the page's place line, #zone, which src/ui.js fills from the same G.tom.zone the deed lines
// say "on {zone}" with) is not empty; and no words on screen (subtitles, panels, prompts) through the start and a
// drive of 300 steps up the yard and 120 braking end a sentence in a gap.
export async function o17(dist, seed) {
  const g = await openGame(dist, { seed, log: join(process.env.B3F_LOG_DIR || '/tmp', `o17-${seed}.jsonl`) });
  const seen = new Set(), gaps = [];
  let place = null, why = null;
  try {
    const drv = await import(pathToFileURL(join(REPO, 'test', 'drivers', 'lab-driving', 'cab.mjs')).href);
    await drv.start(g.door, { seed });
    const read = async () => {
      const s = await g.door.screen();
      for (const x of [...(s.subtitles || []), ...(s.panels || []), ...(s.prompts || [])]) {
        const t = [x.speaker, x.title, x.text].filter(Boolean).join(': ');
        if (!seen.has(t)) { seen.add(t); if (GAP.test(t)) gaps.push(t.slice(0, 160)); }
      }
    };
    const run = async (n) => { for (let i = 0; i < n; i += 5) { await g.door.tick({ steps: 5 }); await read(); } };
    await run(30);
    place = await g.page.evaluate(() => { const e = document.getElementById('zone'); return e ? e.textContent : null; });
    await g.door.press({ device: 'keyboard', control: 'KeyW', action: 'down' }); await run(300);
    await g.door.press({ device: 'keyboard', control: 'KeyW', action: 'up' });
    await g.door.press({ device: 'keyboard', control: 'KeyS', action: 'down' }); await run(120);
    await g.door.press({ device: 'keyboard', control: 'KeyS', action: 'up' }); await run(30);
  } catch (e) { why = String(e && e.message || e).slice(0, 200); } finally { await g.close(); }
  const placeOk = typeof place === 'string' && place.trim().length > 0;
  return { pass: !why && placeOk && gaps.length === 0, place, gaps, texts: seen.size, why };
}

// O19: B1's door sound heard again: B1's own oracle O6 (footsteps named by surface and gait, and the door sounds of
// data/sounds.json), run as it stands and read as this step's.
export function o19(dist, seed) {
  const r = spawnSync(process.execPath, [join(REPO, 'test', 'oracles', 'B1', 'run.mjs'), dist, '--only', 'O6', '--seed', String(seed)], { cwd: REPO, env: KEYLESS(), encoding: 'utf8', timeout: 30 * 60 * 1000, maxBuffer: 32 << 20 });
  const line = String(r.stdout || '').split('\n').map((l) => { try { return JSON.parse(l); } catch { return null; } }).find((x) => x && /O6$/.test(String(x.oracle || '')));
  if (!line) return { pass: false, why: `B1's O6 gave no line (exit ${r.status}): ${String(r.stderr || '').slice(-200)}` };
  return { pass: !!line.pass, detail: JSON.stringify(line.detail).slice(0, 600) };
}

// O18: the camera with his back to a building at its door not looking down onto the road. New game by the frozen
// S01 walk driver to Mickey's front door; in by the use key, then out again by the door's own prompt, so he stands
// at the door with his back to the building; standing still for OUT_STEPS, the drawn camera's look below the level
// (degrees, from LEDGER.camera's world direction) is read every 5 steps and against the open street's (the walk's own
// camera on The Quay, read over the walk). Pass: at the door the look never goes more than DOWN_MARGIN_DEG below the
// steepest the open street's camera took on the walk. The verifier's first values (README calibration).
export const OUT_STEPS = 120, DOWN_MARGIN_DEG = 10;
export async function o18(dist, seed) {
  const g = await openGame(dist, { seed, log: join(process.env.B3F_LOG_DIR || '/tmp', `o18-${seed}.jsonl`) });
  const lookDown = () => g.page.evaluate(() => { const L = window.LEDGER, c = L.camera, T = L.THREE; if (!c || !T) return null; const d = new T.Vector3(); c.getWorldDirection(d); return { down: +((Math.asin(-d.y) * 180) / Math.PI).toFixed(2), space: L.G.tom.space, inCar: !!L.G.tom.inCar }; });
  const street = [], door = [];
  let why = null, stood = null;
  try {
    const walk = await import(pathToFileURL(join(REPO, 'test', 'drivers', 'S01', 'walk.mjs')).href);
    const base = {};
    for (const k of Object.keys(g.door)) if (typeof g.door[k] === 'function' && k !== 'logFrame') base[k] = (x) => g.door[k](x);
    let n = 0;
    base.tick = async (x = {}) => { const r = await g.door.tick(x); n += x.steps || 1; if (n >= 200) { n = 0; const c = await g.door.control(); const l = await lookDown(); if (c && c.movesFrank && l && l.space === 'street') street.push(l.down); } return r; };
    await walk.default(Object.freeze(base), { seed });
    const tap = (c) => g.door.press({ device: 'keyboard', control: c, action: 'tap' });
    await tap('KeyE');
    await g.door.tick({ steps: 60 });
    const inside = (await lookDown()).space;
    if (inside === 'street') throw new Error('the use key at the S01 walk\'s end did not take him into Mickey\'s');
    // out by the door's own prompt (the one naming the street or going out)
    let out = false;
    for (let i = 0; i < 40 && !out; i++) {
      const s = await g.door.screen();
      const p = (s.prompts || []).find((x) => /street door/i.test(x.text || ''));
      if (p && !(p.text || '').includes(' / ')) { await tap('KeyE'); await g.door.tick({ steps: 30 }); out = (await lookDown()).space === 'street'; }
      else if (p) {
        // the street door shares the use key with the person there: the pick (Tab), as the Doors drill's driver gives it
        const want = p.text.split(' / ').findIndex((x) => /street door/i.test(x));
        await tap('Tab'); await g.door.tick({ steps: 6 });
        for (let k = 0; k < want; k++) { await tap('ArrowDown'); await g.door.tick({ steps: 1 }); }
        await tap('Enter'); await g.door.tick({ steps: 30 });
        out = (await lookDown()).space === 'street';
      }
      if (!out) await g.door.tick({ steps: 5 });
    }
    if (!out) throw new Error(`no way out by a prompt from ${inside}`);
    stood = await g.page.evaluate(() => { const t = window.LEDGER.G.tom; return { x: +t.x.toFixed(2), y: +t.z.toFixed(2), ang: +t.ang.toFixed(3) }; });
    for (let i = 0; i < OUT_STEPS; i += 5) { await g.door.tick({ steps: 5 }); const l = await lookDown(); if (l) door.push(l.down); }
  } catch (e) { why = String(e && e.message || e).slice(0, 200); } finally { await g.close(); }
  const streetMax = street.length ? Math.max(...street) : null, doorMax = door.length ? Math.max(...door) : null;
  const pass = !why && streetMax != null && doorMax != null && doorMax <= streetMax + DOWN_MARGIN_DEG;
  return { pass, streetMaxDeg: streetMax, streetMinDeg: street.length ? Math.min(...street) : null, streetReads: street.length, doorMaxDeg: doorMax, doorMinDeg: door.length ? Math.min(...door) : null, stood, why };
}
