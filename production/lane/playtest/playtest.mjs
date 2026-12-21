#!/usr/bin/env node
// LEDGER's AI playtester: plays a lab as the owner would, through the game's test door, and says GOOD TO PLAY or NOT YET.
//   node production/lane/playtest/playtest.mjs --dist DIST --lab drive|walk --out OUTDIR
//        [--src GAME_SOURCE] [--seed N] [--minutes N] [--no-model | --stub-model [--plant]] [--quick] [--only a,b] [--budget 10]
//   node production/lane/playtest/playtest.mjs --replay OUTDIR/replays/F01.json --dist DIST [--src GAME_SOURCE]
// See README.md beside this file.
import { mkdirSync, writeFileSync, readFileSync, existsSync, rmSync } from 'node:fs';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawn } from 'node:child_process';
import { Session, serve, openBrowser, replay } from './lib/session.mjs';
import { loadData, solids, driveTargets } from './lib/edges.mjs';
import { driveScripts, walkScripts, cameraCheck, cameraState, getOutAt, enterYard, enterDrill, getOut, walkTo, walkDir, reset as resetFn, setResets, fail } from './lib/checklist.mjs';
import { feelScripts, allBands, feelReport } from './lib/feel.mjs';
import { b3Scripts } from './lib/b3.mjs';
import { hisPlayScripts } from './lib/hisplay.mjs';
import { parseList, neverSay, groundTol, driveAtKinds, listScript } from './lib/owner.mjs';
import { callClaude, stubModel, Purse, screen, confirm, verdict, choose, MODELS } from './lib/model.mjs';
import { writeReport, KIND_WORDS } from './lib/report.mjs';

const here = dirname(fileURLToPath(import.meta.url));
// Node's own fetch goes through the proxy only when asked; ask once, at the start, before anything else runs.
const PARENT = !!((process.env.HTTPS_PROXY || process.env.https_proxy) && !process.env.NODE_USE_ENV_PROXY && !process.env.PT_CHILD);
if (PARENT) {
  // the run itself goes on in a child; a stop sent to this process is passed on, so nothing is left running
  const child = spawn(process.execPath, process.argv.slice(1), { stdio: 'inherit', env: Object.assign({}, process.env, { NODE_USE_ENV_PROXY: '1', PT_CHILD: '1' }) });
  for (const sig of ['SIGTERM', 'SIGINT', 'SIGHUP']) process.on(sig, () => child.kill(sig));
  child.on('exit', (code) => process.exit(code == null ? 1 : code));
}
const args = process.argv.slice(2);
const arg = (n, d = null) => (args.includes(n) ? args[args.indexOf(n) + 1] : d);
const flag = (n) => args.includes(n);
const dist = resolve(arg('--dist') || '');
if (!existsSync(join(dist, 'index.html'))) { console.error('usage: playtest.mjs --dist DIST --lab drive|walk --out OUTDIR (DIST holds the built index.html)'); process.exit(2); }
// the game's source (for harness/ and data/): --src, else the folder we are run from, else beside the dist
const src = resolve(arg('--src') || (existsSync('harness/door-record.mjs') ? '.' : join(dist, '..')));
if (!existsSync(join(src, 'harness', 'door-record.mjs')) || !existsSync(join(src, 'data', 'map.json'))) { console.error(`no game source at ${src} (needs harness/door-record.mjs and data/map.json): pass --src`); process.exit(2); }
const log = (...a) => console.log(new Date().toISOString().slice(11, 19), ...a);

async function doReplay() {
  const file = resolve(arg('--replay'));
  const rec = JSON.parse(readFileSync(file, 'utf8'));
  const browser = await openBrowser(), server = await serve(dist);
  try {
    const { MAP, LABS } = loadData(src);
    const out = file.replace(/\.json$/, '-replayed.jpg');
    const rs = rec.lab === 'walk' ? LABS.reset : LABS.drive_yard.reset;
    const r = await replay(rec, { browser, server, src, logDir: join(dirname(file), 'logs'), out, solids: solids(MAP), cutControls: new Set([rs.pad, rs.key]) });
    const kinds = {}; for (const t of r.trips) if (!t.perf) kinds[t.kind] = (kinds[t.kind] || 0) + 1;
    // each trip's step and words too (wrong-button words left out: they come every step), so a fix can be told apart from a moved fault
    const seen = r.trips.filter((t) => !t.perf && t.kind !== 'prompt-wrong-buttons').slice(0, 20).map((t) => ({ kind: t.kind, step: t.step, detail: t.detail, label: t.label }));
    console.log(JSON.stringify({ replayed: file, stopStep: rec.stopStep, tripStep: rec.trip && rec.trip.step, picture: out, trips: kinds, seen, readout: r.readout }, null, 1));
  } finally { await browser.close(); await server.close(); }
}

// one fault for each kind of wrong words: every text it was seen in listed, the first picture kept
export function mergeWords(run) {
  // the page itself crashing under play is a fault a player would meet, not the tester's script breaking
  for (const g of run.groups) if (g.kind === 'tester-error' && /Target crashed|Page crashed/i.test(g.first.detail || '')) { g.kind = 'page-crash'; g.first.detail = `the game's page crashed (${g.first.detail.replace(/^the script [\w-]+ stopped: /, '')}) while the player was ${g.first.label || 'playing'}; seen on the software renderer, so replay it on a real graphics card before blaming the game`; }
  for (const kind of ['prompt-wrong-buttons', 'list-never-say', 'words-overlap', 'words-off-screen', 'words-spill']) {
    const gs = run.groups.filter((g) => g.kind === kind);
    if (gs.length < 2) continue;
    gs.sort((a, b) => b.count - a.count);
    const keep = gs[0];
    keep.texts = gs.map((g) => ({ words: g.first.words || '', count: g.count, label: g.first.label, picture: g.picture, replay: g.replay }));
    keep.count = gs.reduce((t, g) => t + g.count, 0);
    keep.scripts = [...new Set(gs.flatMap((g) => g.scripts))];
    keep.where = `on the screen, in ${gs.length} different texts`;
    for (const g of gs.slice(1)) run.groups.splice(run.groups.indexOf(g), 1);
  }
  return run;
}
async function main() {
  if (arg('--replay')) return doReplay();
  if (arg('--report-from')) {
    const dir = resolve(arg('--report-from'));
    const run = mergeWords(JSON.parse(readFileSync(join(dir, 'run.json'), 'utf8')));
    const fj = writeReport(dir, run);
    return log(`${fj.verdict}: ${fj.faults.length} faults; report at ${join(dir, 'REPORT.md')}`);
  }
  const lab = arg('--lab', 'drive');
  if (!['drive', 'walk', 'b3'].includes(lab)) throw new Error('--lab is drive, walk or b3');
  const out = resolve(arg('--out', `playtest-${lab}`));
  mkdirSync(out, { recursive: true });
  for (const d of ['pictures', 'replays', 'recordings', 'keyframes', 'logs']) mkdirSync(join(out, d), { recursive: true });
  const seed = Number(arg('--seed', '1990'));
  const modelOn = !flag('--no-model');
  const stub = flag('--stub-model');
  const plant = flag('--plant') ? 'PLACEHOLDER TEXT' : null;
  const budget = Number(arg('--budget', '10'));
  const minutes = Number(arg('--minutes', modelOn ? '3' : '0'));
  const quick = flag('--quick');
  const only = arg('--only') ? new Set(arg('--only').split(',')) : null;
  const { MAP, LABS } = loadData(src);
  const list = parseList(arg('--list') || join(here, 'checks', `${lab === 'b3' ? 'drive' : lab}.txt`));
  // the feel bands: the sheets' (feel_numbers.py) and our own measurements of the reference games (--refs FILE)
  const refsFile = arg('--refs') ? resolve(arg('--refs')) : null;
  const bands = allBands(src, refsFile);
  // keyframes every 3 s of game time: with the model on, for its judge; with --keyframes, kept for a judge outside
  const keyOn = modelOn || flag('--keyframes');
  const never = neverSay(list), tol = groundTol(list);
  const call = stub ? stubModel(plant) : callClaude;
  const purse = new Purse(budget, stub);
  // a fresh browser for each script: the software renderer's memory grows over a long script, and one browser kept
  // across scripts ran out of memory on an 8 GB machine
  let browser = await openBrowser();
  const server = await serve(dist);
  const freshBrowser = async () => { try { await browser.close(); } catch {} browser = await openBrowser(); };
  const run = { lab, labName: lab === 'drive' ? 'The Driving yard' : lab === 'b3' ? "The Driving yard's six drills (B3)" : 'The walking lab (Walking and camera)', refs: refsFile, feel: { rows: [], notes: [], drills: [] }, seed, when: new Date().toISOString().slice(0, 16).replace('T', ' ') + ' UTC', scripts: [], groups: [], judged: [], looks: [], camera: [], perf: [], steps: 0, model: { on: modelOn, stub, budget, usd: 0, calls: 0, errors: [] } };
  const groups = new Map();
  let pictures = 0;
  const keyframes = [];
  const tripper = (s) => async (x) => {
        if (x.perf) return;
        const key = x.kind + '|' + (x.words || (Number.isFinite(x.x) && /ground|solid|floating|jump|stuck/.test(x.kind) ? `${Math.round(x.x / 30)},${Math.round(x.y / 30)}` : x.label || ''));
        let g = groups.get(key);
        if (!g) {
          g = { kind: x.kind, first: x, count: 0, scripts: [], worst: null, points: [], perf: false };
          groups.set(key, g);
          if (pictures < 60) {
            pictures++;
            const id = `P${String(pictures).padStart(2, '0')}`;
            try { g.picture = (await s.picture(join(out, 'pictures', `${id}-${x.kind}.jpg`))).path; } catch (e) { g.picture = null; }
            g.replay = join(out, 'replays', `${id}-${x.kind}.json`);
            writeFileSync(g.replay, JSON.stringify(s.recording({ trip: x }), null, 0));
          }
        }
        g.count++;
        if (!g.scripts.includes(x.script)) g.scripts.push(x.script);
        if (typeof x.value === 'number' && /under|floating/.test(x.kind)) g.worst = Math.max(g.worst || 0, x.value);
        if (Number.isFinite(x.x)) g.points.push([x.x, x.y]);
      };
  try {
    // ---------- the ground and the edges, read from a first visit ----------
    const ctx = { targets: [], scans: [] };
    {
      const s = await Session.open({ browser, server, src, seed, logDir: join(out, 'logs'), name: 'survey', lab, solids: solids(MAP) });
      run.build = s.build || null;
      if (lab === 'drive' || lab === 'b3') {
        await enterYard(s, 'keyboard');
        const Y = LABS.drive_yard.yard, R = 120;
        const scan = await s.page.evaluate(([a, b, c, d]) => window.__pt.scanGround(a, b, c, d, 3), [Y.x0 - R, Y.y0 - R, Y.x1 + R, Y.y1 + R]);
        ctx.scans.push(scan);
        ctx.targets = driveTargets(MAP, LABS.drive_yard, scan, { per: quick ? 1 : 2 });
        for (const k of driveAtKinds(list)) if (!ctx.targets.some((t) => t.kind === k)) s.notes.push(`the owner's list asks to drive at "${k}" and none was found near the yard`);
        run.targets = ctx.targets;
        log(`survey: ${scan.length} ground points, ${ctx.targets.length} edges: ${ctx.targets.map((t) => t.kind).join(', ')}`);
      } else {
        await enterDrill(s, 0, 'keyboard');
        const xs = LABS.drills.map((d) => d.start.x), ys = LABS.drills.map((d) => d.start.y);
        const scan = await s.page.evaluate(([a, b, c, d]) => window.__pt.scanGround(a, b, c, d, 2), [Math.min(...xs) - 60, Math.min(...ys) - 30, Math.max(...xs) + 60, Math.max(...ys) + 60]);
        ctx.scans.push(scan);
        log(`survey: ${scan.length} ground points`);
      }
      ctx.scanFor = (st) => ctx.scans.flat().filter((p) => Math.hypot(p[0] - st.x, p[1] - st.y) < 70);
      await s.close();
    }
    // ---------- the checklist ----------
    let scripts = lab === 'drive' ? driveScripts({ MAP, LABS, quick }) : lab === 'b3' ? b3Scripts({ LABS }) : walkScripts({ MAP, LABS, quick });
    setResets(LABS);
    if (!flag('--no-feel')) scripts.push(...feelScripts({ lab, LABS, bands, enterYard, getOut, walkTo, walkDir, resetFn }));
    // his playtest of 21 Dec, played again on every build of the yard (lib/hisplay.mjs)
    if (lab === 'drive') scripts.unshift(...hisPlayScripts({ LABS, enterYard, getOut, walkTo, walkDir, resetFn, fail }));
    const own = lab === 'b3' ? null : listScript(list, lab, { cameraCheck, cameraState, getOutAt }); // the yard's own list runs in the drive lab
    if (own) scripts.unshift(own);
    if (only) scripts = scripts.filter((x) => only.has(x.name));
    for (const sc of scripts) {
      log(`script ${sc.name}`);
      await freshBrowser();
      const s = await Session.open({ browser, server, src, seed, logDir: join(out, 'logs'), name: sc.name, lab, solids: solids(MAP), keyDir: join(out, 'keyframes') });
      s.keyAll = keyOn; s.keyEvery = keyOn ? 180 : 0;
      await s.page.evaluate(([nv, t]) => { window.__pt.never = nv; if (t.cab) window.__pt.cfg.groundTolM = t.cab; if (t.frank) window.__pt.cfg.groundTolM = Math.min(window.__pt.cfg.groundTolM, t.frank); }, [never, tol]);
      if (plant) await s.page.evaluate((p) => window.__pt.plantFault(p), plant);
      { const r = lab === 'walk' ? LABS.reset : LABS.drive_yard.reset; s.cutControls = new Set([r.pad, r.key]); }
      s.onTrip = tripper(s);
      const rec = { name: sc.name, device: sc.device, steps: 0, trips: 0, notes: s.notes };
      try { await sc.run(s, ctx); } catch (e) { rec.error = String(e && e.message || e).slice(0, 300); await s.onTrip({ kind: 'tester-error', detail: `the script ${sc.name} stopped: ${rec.error}`, step: s.step, script: sc.name, label: s.label }); }
      try { await s.releaseAll(); await s.gather(); } catch {}
      for (const e of s.consoleErrors) await s.onTrip({ kind: 'console-error', detail: `the page reported: ${e.text}`, step: e.step, script: sc.name, label: s.label });
      const pf = await s.page.evaluate(() => { const q = (a, p) => { if (!a.length) return null; const b = [...a].sort((x, y) => x - y); return +b[Math.min(b.length - 1, Math.floor(p * b.length))].toFixed(1); }; const P = window.__pt; return { stepMed: q(P.stepMs, 0.5), stepMax: q(P.stepMs, 1), stepSpikes: P.stepMs.filter((v) => v > 50).length, drawMed: q(P.drawMs.filter((v) => v > 1), 0.5), drawP99: q(P.drawMs.filter((v) => v > 1), 0.99), drawMax: q(P.drawMs, 1) }; }).catch(() => ({}));
      run.perf.push(Object.assign({ script: sc.name }, pf));
      rec.steps = s.step; rec.trips = s.trips.filter((t) => !t.perf).length;
      run.steps += s.step;
      run.scripts.push(rec);
      run.camera.push(...s.cameraResults);
      run.looks.push(...s.looks);
      keyframes.push(...s.keyframes);
      if (s.feel && s.feel.recs) { mkdirSync(join(out, 'feel'), { recursive: true }); for (const [k, fr] of Object.entries(s.feel.recs)) writeFileSync(join(out, 'feel', `${sc.name}-${k.replace(/[^a-z0-9]+/gi, '-')}.jsonl`), fr.map((f) => JSON.stringify(f)).join('\n') + '\n'); delete s.feel.recs; }
      if (s.feel) { run.feel.rows.push(...s.feel.rows.map((r) => Object.assign(r, { script: sc.name }))); run.feel.notes.push(...s.feel.notes); run.feel.drills.push(...s.feel.drills); }
      // the whole script as a recording, so film.mjs can film any stretch of it for a judge
      writeFileSync(join(out, 'recordings', `${sc.name}.json`), JSON.stringify(s.recording()));
      if (s.hisplay) run.hisplay = (run.hisplay || []).concat(s.hisplay);
      if (s.engine) run.engine = s.engine;
      await s.close();
      log(`  ${sc.name}: ${rec.steps} steps, ${rec.trips} trips${rec.error ? ', broke: ' + rec.error : ''}`);
    }
    // ---------- the free player ----------
    if (modelOn && minutes > 0 && purse.allows(0.05)) {
      await freshBrowser();
      const s = await Session.open({ browser, server, src, seed: seed + 1, logDir: join(out, 'logs'), name: 'free-play', lab, solids: solids(MAP), keyDir: join(out, 'keyframes') });
      await s.page.evaluate(([nv]) => { window.__pt.never = nv; }, [never]);
      if (plant) await s.page.evaluate((p) => window.__pt.plantFault(p), plant);
      s.onTrip = tripper(s);
      const free = { minutes, decisions: 0, stopped: null };
      run.free = free;
      try {
        if (lab === 'drive' || lab === 'b3') await enterYard(s, 'pad'); else await enterDrill(s, 0, 'pad');
        s.label = 'free play';
        s.keyAll = true;
        const end = s.step + minutes * 3600;
        while (s.step < end) {
          const k = await s.keyframe('free play');
          const recent = s.trips.slice(-5).map((t) => t.kind);
          const a = await choose(call, purse, k.path, k.readout, recent);
          if (!a) { free.stopped = purse.stopped; break; }
          if (a.error) { run.model.errors.push(a.error); await s.seconds(2); continue; }
          free.decisions++;
          if (a.suspect && String(a.suspect).trim()) keyframes.push(Object.assign({}, k, { suspect: String(a.suspect).slice(0, 300) }));
          await s.releaseAll();
          const p = a.pad || {}, kk = a.keys || {};
          const num = (v) => (Number.isFinite(+v) ? Math.max(-1, Math.min(1, +v)) : 0);
          if (num(p.lx) || num(p.ly)) await s.stick('L', num(p.lx), num(p.ly));
          if (num(p.rx) || num(p.ry)) await s.stick('R', num(p.rx), num(p.ry));
          for (const b of (p.hold || []).slice(0, 6)) if (/^Pad[A-Za-z]+$/.test(b)) await s.padDown(b);
          for (const b of (p.tap || []).slice(0, 4)) if (/^Pad[A-Za-z]+$/.test(b)) await s.padTap(b);
          for (const c of (kk.hold || []).slice(0, 6)) if (/^(Key[A-Z]|Space|Shift(Left|Right)|Arrow\w+|Escape|Enter|Tab)$/.test(c)) await s.key(c, 'down');
          for (const c of (kk.tap || []).slice(0, 4)) if (/^(Key[A-Z]|Space|Arrow\w+|Escape|Enter|Tab)$/.test(c)) await s.tap(c);
          s.keyAll = false; await s.seconds(2); s.keyAll = true;
        }
      } catch (e) { await s.onTrip({ kind: 'tester-error', detail: 'free play stopped: ' + String(e && e.message || e).slice(0, 200), step: s.step, script: 'free-play', label: s.label }); }
      try { await s.releaseAll(); await s.gather(); } catch {}
      for (const e of s.consoleErrors) await s.onTrip({ kind: 'console-error', detail: `the page reported: ${e.text}`, step: e.step, script: 'free-play', label: s.label });
      run.steps += s.step;
      run.scripts.push({ name: 'free-play', device: 'pad', steps: s.step, trips: s.trips.filter((t) => !t.perf).length, notes: s.notes });
      await s.close();
    }
    // ---------- the judge ----------
    if (modelOn) {
      log(`judging: ${keyframes.length} keyframes, ${run.looks.length} looks`);
      const cands = [];
      const toScreen = [...run.looks, ...keyframes.filter((k) => !k.question)];
      for (let i = 0; i < toScreen.length; i += 4) {
        const batch = toScreen.slice(i, i + 4);
        const r = await screen(call, purse, batch);
        if (!r) break;
        if (r.error) { run.model.errors.push(r.error); continue; }
        for (const f of r.frames || []) { const k = batch[f.i]; if (!k || f.ok !== false) continue; for (const x of f.faults || []) cands.push(Object.assign({}, k, x, { what: x.what })); }
      }
      for (const k of keyframes.filter((k) => k.suspect)) cands.push(Object.assign({}, k, { what: k.suspect, where: '', reason: 'the free player suspected it' }));
      // one candidate per kind of complaint: the first picture of each, counted
      const byWhat = new Map();
      for (const c of cands) { const key = String(c.what).toLowerCase().replace(/[^a-z ]/g, '').split(' ').slice(0, 6).join(' '); const g = byWhat.get(key); if (g) g.count++; else byWhat.set(key, Object.assign(c, { count: 1 })); }
      for (const c of [...byWhat.values()].slice(0, 25)) {
        const r = await confirm(call, purse, c);
        if (!r) break;
        if (r.error) { run.model.errors.push(r.error); continue; }
        run.judged.push({ real: !!r.real, title: r.title, severity: r.severity, reason: r.reason, what: c.what, script: c.script, label: c.label, picture: c.path, count: c.count, listLine: c.listLine });
      }
    }
    // ---------- group the machine trips ----------
    for (const g of groups.values()) {
      const pts = g.points; g.where = pts.length ? `around x ${(pts.reduce((a, p) => a + p[0], 0) / pts.length).toFixed(0)}, y ${(pts.reduce((a, p) => a + p[1], 0) / pts.length).toFixed(0)} on the map (x east, y north, metres)` : 'on the screen';
      if (g.first.words && /prompt|never-say|words/.test(g.kind)) g.where += `; the words "${g.first.words}"`;
      else if (g.first.words && /camera/.test(g.kind)) g.where = g.first.words;
      else if (g.first.words && /placeholder/.test(g.kind)) g.where = `the cab's model (${g.first.words})`;
      run.groups.push(g);
    }
    // one fault for each kind of place fault (sinking, floating, inside a solid, jumps, stuck): every place it happened
    // listed, the picture of the worst one kept
    const MERGE = new Set(['cab-under-ground', 'cab-floating', 'cab-off-ground', 'cab-in-solid', 'frank-in-solid', 'frank-under-ground', 'frank-floating', 'height-jump', 'camera-in-solid', 'camera-jump', 'stuck']);
    for (const kind of MERGE) {
      const gs = run.groups.filter((g) => g.kind === kind);
      if (gs.length < 2) continue;
      gs.sort((a, b) => (b.worst || 0) - (a.worst || 0) || b.count - a.count);
      const keep = gs[0];
      keep.places = gs.map((g) => ({ where: g.where, count: g.count, worst: g.worst, label: g.first.label, picture: g.picture, replay: g.replay }));
      keep.count = gs.reduce((t, g) => t + g.count, 0);
      keep.scripts = [...new Set(gs.flatMap((g) => g.scripts))];
      keep.where = `${gs.length} places; the worst ${keep.where.replace(/^around /, 'around ')}`;
      for (const g of gs.slice(1)) run.groups.splice(run.groups.indexOf(g), 1);
    }
    // his play's own faults: one fault a kind, each speed or thing listed under it
    for (const kind of ['car-whips', 'walks-through', 'wheels-dont-turn', 'sprint-not-held']) {
      const gs = run.groups.filter((g) => g.kind === kind);
      if (gs.length < 2) continue;
      gs[0].first.detail = gs.map((g) => g.first.detail).join('; '); gs[0].count = gs.reduce((t, g) => t + g.count, 0);
      for (const g of gs.slice(1)) run.groups.splice(run.groups.indexOf(g), 1);
    }
    // the owner's never-say lines that tripped on the same words as the built-in button check: one fault, both named
    for (const g of [...run.groups]) {
      if (g.kind !== 'list-never-say') continue;
      const twin = run.groups.find((h) => h !== g && h.kind === 'prompt-wrong-buttons' && h.first.words === g.first.words);
      if (twin) { twin.alsoList = `line ${g.first.rule}: ${g.first.detail.split(':')[0]}`; run.groups.splice(run.groups.indexOf(g), 1); }
    }
    // a feel number outside a measured band is a fault (outside an estimate it is listed in the feel table only)
    for (const r of feelReport(run.feel).faults) run.groups.push({ kind: 'feel-outside', first: { detail: `${r.id} measured ${r.value} ${r.unit || ''}, outside the band ${r.band[0]} to ${r.band[1]} measured from the reference games (${r.source})`, step: 0, label: r.drill }, count: 1, scripts: [r.script], where: `the feel table, ${r.drill}`, points: [] });
    mergeWords(run);
    const order = Object.keys(KIND_WORDS);
    run.groups.sort((a, b) => order.indexOf(a.kind) - order.indexOf(b.kind) || b.count - a.count);
    if (modelOn) {
      const machine = run.groups.filter((g) => g.kind !== 'tester-error');
      const summary = `Machine faults: ${machine.length}. ` + machine.map((g) => `${KIND_WORDS[g.kind] || g.kind}: ${g.first.detail} (${g.count} times)`).join('; ').slice(0, 4000) + `\nReal judged faults: ${run.judged.filter((j) => j.real).length}. ` + run.judged.filter((j) => j.real).map((j) => `${j.title}: ${j.reason}`).join('; ').slice(0, 3000) + `\nCamera: ${JSON.stringify(run.camera).slice(0, 1500)}`;
      const v = await verdict(call, purse, summary);
      if (v && v.error) run.model.errors.push(v.error);
      run.model.verdict = v || { error: purse.stopped || 'no verdict' };
    }
    run.model.usd = purse.spent; run.model.calls = purse.calls; run.model.stopped = purse.stopped; run.model.byModel = purse.byModel; run.model.tokens = purse.tokens;
    writeFileSync(join(out, 'run.json'), JSON.stringify(run, (k, v) => (v instanceof Set ? [...v] : v)));
    const fj = writeReport(out, run);
    log(`${fj.verdict}: ${fj.faults.length} faults; report at ${join(out, 'REPORT.md')}`);
  } finally { await browser.close(); await server.close(); }
}
if (!PARENT) main().catch((e) => { console.error(e); process.exit(1); });
