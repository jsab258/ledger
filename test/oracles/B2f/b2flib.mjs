// B2f oracles' library (STAGE-1-PROMPT heading 5 B2f; opened by hb-20261217-1605-verify, 17 Dec 2026).
// Two kinds of play:
//   1. the frozen copy of the AI playtester (pt/, copied from lane-2026-11 production/lane/playtest at the commit
//      named in README.md), run with no model on each lab and seed, with B2f's own lists (checks/); its faults.json
//      is read by fault kind (the Finish line: "The playtester's machine run on both labs finds none of these");
//   2. the oracle's own short plays for what the playtester does not measure: the brake lamps (O7), each walking
//      drill's picture at its start (O8) and banner (O13), the yard's Reset against the verb book (O5b).
// Read-only to the builder from "B2f tests red" on (BUILD-METHOD 4.4).
import { join, dirname } from 'node:path';
import { spawnSync } from 'node:child_process';
import { readFileSync, existsSync, mkdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { openGame, SEEDS, REPO } from '../A1/lib.mjs';
export { SEEDS, REPO };
export const HERE = dirname(fileURLToPath(import.meta.url));
export const LOGS = process.env.B2F_LOG_DIR || join(tmpdir(), 'ledger-oracles-B2f');
export const STEPS_PER_SECOND = 60;
const errText = (e) => String((e && e.message) || e).slice(0, 300);

// ---------- 1. the playtester's machine run ----------
// quick: the playtester's --quick (one pass at each edge, 35 s a drill's cues); the verifier's check runs it whole.
export function playtest(dist, lab, seed, { quick = false } = {}) {
  const out = join(LOGS, `pt-${lab}-${seed}${quick ? '-quick' : ''}`);
  mkdirSync(out, { recursive: true });
  const args = [join(HERE, 'pt', 'playtest.mjs'), '--dist', dist, '--src', REPO, '--lab', lab, '--out', out, '--seed', String(seed), '--no-model', '--list', join(HERE, 'checks', `${lab}.txt`)];
  if (quick) args.push('--quick');
  const env = { ...process.env }; for (const k of ['LEDGER_CLAUDE_KEY', 'ANTHROPIC_API_KEY', 'ANTHROPIC_AUTH_TOKEN', 'CLAUDE_CODE_OAUTH_TOKEN']) delete env[k];
  const r = spawnSync(process.execPath, args, { cwd: REPO, env, encoding: 'utf8', timeout: 75 * 60 * 1000, maxBuffer: 64 << 20 });
  const fj = join(out, 'faults.json');
  if (!existsSync(fj)) return { lab, seed, ran: false, why: `no faults.json (exit ${r.status}): ${String(r.stderr || r.stdout || '').slice(-300)}` };
  const f = JSON.parse(readFileSync(fj, 'utf8'));
  return { lab, seed, ran: true, out, verdict: f.verdict, faults: (f.faults || []).filter((x) => x.source === 'machine'), camera: f.camera || null, scripts: f.scripts || null, testerErrors: (f.faults || []).filter((x) => x.kind === 'tester-error').length };
}
// the faults of these kinds in a run; detailRe narrows by the fault's words (a never-say line's own pattern)
export function faultsOf(run, kinds, detailRe = null) {
  if (!run || !run.ran) return null;
  return run.faults.filter((x) => kinds.includes(x.kind) && (!detailRe || detailRe.test(String(x.detail || '') + ' ' + String(x.title || ''))))
    .map((x) => ({ kind: x.kind, count: x.count, detail: String(x.detail || '').slice(0, 200), scripts: x.scripts }));
}

// ---------- 2. the oracle's own plays ----------
// the screenshot's pixels by the harness's own reading (keyframes.mjs pagePixels: near-black share, mean luma)
async function pixels(page) {
  const { THRESHOLDS } = await import(pathToFileURL(join(REPO, 'harness', 'keyframes.mjs')).href);
  const png = await page.screenshot({ type: 'png' });
  return page.evaluate(async ([b64, black]) => {
    const img = await createImageBitmap(await (await fetch('data:image/png;base64,' + b64)).blob());
    const c = new OffscreenCanvas(img.width, img.height), g = c.getContext('2d'); g.drawImage(img, 0, 0);
    const d = g.getImageData(0, 0, img.width, img.height).data; let dark = 0, sum = 0, red = 0; const n = d.length / 4;
    for (let i = 0; i < d.length; i += 4) { const l = 0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2]; sum += l; if (Math.max(d[i], d[i + 1], d[i + 2]) <= black) dark++; if (d[i] >= 150 && d[i + 1] <= 90 && d[i + 2] <= 90 && d[i] >= 2 * d[i + 1]) red++; }
    return { nearBlack: +(dark / n).toFixed(4), lumaMean: +(sum / n).toFixed(2), red, w: img.width, h: img.height };
  }, [png.toString('base64'), THRESHOLDS.black_level]);
}
const tick = (g, n) => g.door.tick({ steps: n });
const press = (g, control, action, device = 'keyboard') => g.door.press({ device, control, action });

// O8 and O13: each walking drill by its frozen driver's start; at control and 120 steps on, the picture and the banner
export async function walkDrills(dist, seed) {
  const labs = JSON.parse(readFileSync(join(REPO, 'data', 'labs.json'), 'utf8'));
  const out = [];
  for (const d of labs.drills) {
    const g = await openGame(dist, { seed, log: join(LOGS, `drill-${d.file}-${seed}.jsonl`) });
    const rec = { drill: d.file, name: d.name };
    try {
      const mod = await import(pathToFileURL(join(REPO, 'test', 'drivers', 'lab-walking', `${d.file}.mjs`)).href);
      const watched = {}; for (const c of Object.keys(g.door)) if (typeof g.door[c] === 'function' && c !== 'logFrame') watched[c] = (a) => g.door[c](a);
      await mod.start(Object.freeze(watched), { seed });
      await tick(g, 120);
      rec.pixels = await pixels(g.page);
      rec.banner = await g.page.evaluate((name) => {
        const els = [...document.querySelectorAll('body *')].filter((e) => e.children.length < 6 && (e.innerText || '').trim().startsWith(name) && e.getBoundingClientRect().height > 0);
        els.sort((a, b) => (a.innerText || '').length - (b.innerText || '').length);
        const e = els.find((x) => (x.innerText || '').trim().length > name.length + 2) || els[0];
        if (!e) return null;
        const own = [...e.querySelectorAll('*')].some((c) => (c.innerText || '').trim() === name);
        return { text: (e.innerText || '').replace(/\s+/g, ' ').trim().slice(0, 200), raw: (e.innerText || '').trim().slice(0, 200), nameOwnElement: own };
      }, d.name);
      rec.pageErrors = g.errors.length;
    } catch (e) { rec.error = errText(e); } finally { await g.close(); }
    out.push(rec);
  }
  return out;
}
// the name and the cue separated as drawn: in the banner's text as the page lays it out (innerText), the name is
// followed by a colon or stands on its own line; a name in its own element drawn inline beside the cue is not apart
export function bannerSeparated(r, name) {
  if (!r || !r.banner || typeof r.banner.raw !== 'string') return false;
  const t = r.banner.raw;
  if (!t.startsWith(name)) return false;
  const rest = t.slice(name.length);
  return rest.length === 0 || /^[ \t]*:/.test(rest) || /^[ \t]*\n/.test(rest);
}

// O7: the brake lamps. The yard by the frozen cab driver's start (keys); 120 steps still, a picture from the camera
// behind the cab; then throttle 150 steps and the brake held 24 steps, a picture while braking. Lit lamps add red.
export async function brakeLamps(dist, seed) {
  const g = await openGame(dist, { seed, log: join(LOGS, `brake-${seed}.jsonl`) });
  const rec = { seed };
  try {
    const mod = await import(pathToFileURL(join(REPO, 'test', 'drivers', 'lab-driving', 'cab.mjs')).href);
    const watched = {}; for (const c of Object.keys(g.door)) if (typeof g.door[c] === 'function' && c !== 'logFrame') watched[c] = (a) => g.door[c](a);
    await mod.start(Object.freeze(watched), { seed });
    rec.control = await g.door.control();
    await tick(g, 120);
    rec.rest = await pixels(g.page);
    await press(g, 'KeyW', 'down'); await tick(g, 150); await press(g, 'KeyW', 'up');
    await press(g, 'KeyS', 'down'); await tick(g, 24);
    rec.braking = await pixels(g.page);
    await press(g, 'KeyS', 'up');
    rec.pageErrors = g.errors.length;
  } catch (e) { rec.error = errText(e); } finally { await g.close(); }
  return rec;
}

// O5b: the yard's Reset against the verb book: no act at the wheel or on foot (data/verbs.json controls) uses its pad
// button or its key.
const W = (w) => new RegExp(`(^|[^A-Za-z0-9])${w}([^A-Za-z0-9]|$)`);
const PAD_WORDS = { PadA: W('A'), PadB: W('B'), PadX: W('X'), PadY: W('Y'), PadLB: W('LB'), PadRB: W('RB'), PadLT: W('LT'), PadRT: W('RT'), PadUp: /D-pad up/i, PadDown: /D-pad down/i, PadLeft: /D-pad left/i, PadRight: /D-pad right/i, PadStart: W('Menu'), PadBack: W('View'), PadLS: W('L3'), PadRS: W('R3') };
export function resetClash() {
  const labs = JSON.parse(readFileSync(join(REPO, 'data', 'labs.json'), 'utf8'));
  const verbs = JSON.parse(readFileSync(join(REPO, 'data', 'verbs.json'), 'utf8'));
  const r = labs.drive_yard && labs.drive_yard.reset;
  if (!r) return { reset: null, clashes: ['the yard has no reset row'] };
  const keyName = String(r.key).replace(/^Key/, '').replace(/^Digit/, '');
  const keyRe = new RegExp(`(^|[^A-Za-z0-9])${keyName}([^A-Za-z0-9]|$)`);
  const padRe = PAD_WORDS[r.pad] || null;
  const clashes = [];
  for (const row of verbs.controls.rows) {
    const ctx = new Set([row.context, ...(row.contexts || [])]);
    if (!ctx.has('car') && !ctx.has('foot') && !ctx.has('all')) continue;
    if (keyRe.test(String(row.keys || ''))) clashes.push(`${row.id}: key ${keyName} (${row.keys})`);
    if (padRe && padRe.test(String(row.pad || ''))) clashes.push(`${row.id}: pad ${r.pad} (${row.pad})`);
  }
  return { reset: { key: r.key, pad: r.pad }, padKnown: !!padRe, clashes };
}

// O4b: in the cab at rest (the frozen cab driver's start), the camera by the harness's reads (camera()) and the cab by
// the monitor channel. The right stick up and down 1.5 s each (released 60 steps between), then right 1 s and let go:
// the bearing just after, and 4 s (240 steps) later.
const camNow = (g) => g.page.evaluate(() => { const c = window.__ledgerReads.camera(); const s = window.__mon.snapshot(); const v = s.vehicles && s.vehicles.car; return { cam: c && c.ok ? { x: c.x, y: c.y, z: c.z } : null, car: v ? { x: v.x, y: v.y } : null }; });
const bearing = (r) => (r.cam && r.car ? Math.atan2(r.cam.y - r.car.y, r.cam.x - r.car.x) : null);
const angDeg = (a, b) => { let d = Math.abs(a - b) % (2 * Math.PI); if (d > Math.PI) d = 2 * Math.PI - d; return +((d * 180) / Math.PI).toFixed(1); };
export async function cabCamera(dist, seed) {
  const g = await openGame(dist, { seed, log: join(LOGS, `cabcam-${seed}.jsonl`) });
  const rec = { seed };
  try {
    const mod = await import(pathToFileURL(join(REPO, 'test', 'drivers', 'lab-driving', 'cab.mjs')).href);
    const watched = {}; for (const c of Object.keys(g.door)) if (typeof g.door[c] === 'function' && c !== 'logFrame') watched[c] = (a) => g.door[c](a);
    await mod.start(Object.freeze(watched), { seed });
    await tick(g, 120);
    const rest = await camNow(g);
    const stick = async (x, y, n) => { await g.door.press({ device: 'pad', control: 'PadStickR', action: 'down', stick: { x, y } }); await tick(g, n); await g.door.press({ device: 'pad', control: 'PadStickR', action: 'up' }); };
    await stick(0, -1, 90); const up = await camNow(g); await tick(g, 240);
    await stick(0, 1, 90); const down = await camNow(g); await tick(g, 240);
    const back0 = await camNow(g);
    await stick(1, 0, 60); const turned = await camNow(g);
    await tick(g, 240); const after = await camNow(g);
    const z = (r) => (r.cam ? r.cam.z : null);
    rec.restZ = z(rest); rec.upDz = rest.cam && up.cam ? +(up.cam.z - rest.cam.z).toFixed(3) : null; rec.downDz = rest.cam && down.cam ? +(down.cam.z - rest.cam.z).toFixed(3) : null;
    rec.turnedDeg = bearing(back0) !== null && bearing(turned) !== null ? angDeg(bearing(turned), bearing(back0)) : null;
    rec.afterDeg = bearing(back0) !== null && bearing(after) !== null ? angDeg(bearing(after), bearing(back0)) : null;
    rec.pageErrors = g.errors.length;
  } catch (e) { rec.error = errText(e); } finally { await g.close(); }
  return rec;
}

// O5c: in the yard by the frozen cab driver's start (keys): the cab driven 120 steps, then the yard's own Reset
// (data/labs.json drive_yard.reset) pressed on the pad, then on the keys after another 120 steps: each time the cab
// back within 1 m of where control was given within 120 steps. The playtester's own reset step presses Triangle
// whatever the lab says, so its reset-wrong is not read for the yard.
const RESET_BACK_M = 1;
export async function yardReset(dist, seed) {
  const labs = JSON.parse(readFileSync(join(REPO, 'data', 'labs.json'), 'utf8'));
  const r = labs.drive_yard && labs.drive_yard.reset;
  const g = await openGame(dist, { seed, log: join(LOGS, `reset-${seed}.jsonl`) });
  const rec = { seed, reset: r || null };
  const carNow = () => g.page.evaluate(() => { const s = window.__mon.snapshot(); const v = s.vehicles && s.vehicles.car; return v ? { x: v.x, y: v.y } : null; });
  try {
    const mod = await import(pathToFileURL(join(REPO, 'test', 'drivers', 'lab-driving', 'cab.mjs')).href);
    const watched = {}; for (const c of Object.keys(g.door)) if (typeof g.door[c] === 'function' && c !== 'logFrame') watched[c] = (a) => g.door[c](a);
    await mod.start(Object.freeze(watched), { seed });
    const home = await carNow(); rec.home = home;
    const trial = async (device, control) => {
      await press(g, 'KeyW', 'down'); await tick(g, 120); await press(g, 'KeyW', 'up');
      const away = await carNow();
      await g.door.press({ device, control, action: 'tap' });
      let back = null;
      for (let n = 0; n < 120; n += 10) { await tick(g, 10); const c = await carNow(); if (c && home && Math.hypot(c.x - home.x, c.y - home.y) <= RESET_BACK_M) { back = n + 10; break; } }
      const end = await carNow();
      return { device, control, awayM: away && home ? +Math.hypot(away.x - home.x, away.y - home.y).toFixed(2) : null, backSteps: back, endM: end && home ? +Math.hypot(end.x - home.x, end.y - home.y).toFixed(2) : null };
    };
    if (r) { rec.pad = await trial('pad', r.pad); await tick(g, 60); rec.keys = await trial('keyboard', r.key); }
    rec.pageErrors = g.errors.length;
  } catch (e) { rec.error = errText(e); } finally { await g.close(); }
  rec.pass = !!(!rec.error && rec.pageErrors === 0 && rec.pad && rec.keys && rec.pad.awayM > 3 && rec.keys.awayM > 3 && rec.pad.backSteps !== null && rec.keys.backSteps !== null);
  return rec;
}
