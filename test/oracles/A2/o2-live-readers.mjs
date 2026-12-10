// A2-O2 Every reader in the simulation counts only if it changes simulation state (the live dead-rules test).
// Written by the verifier opening A2 (run hb-20261208-1443-verify). Read-only to the builder from "A2 tests red".
// Source: STAGE-1-PROMPT heading 5, A2 Finish: "the dead-rules check reads zero, a reader counting only if it changes
// simulation state"; TECH-PLAN 2 layer 4 (systems talk to others only by emit/on with named events; "the aim is
// zero"); harness/monitors/monitors.mjs deadReaders() (the harness's live test: a reader is dead when the run with it
// switched off gives the same digest as the run with it on; a reader never fired is "not reached").
// The readers judged: every listener the simulation (src/game/, the bus at src/game/core.js on/emit) registers by
// on('event', fn). How they are switched, on a scratch copy outside the repository, never in the game:
//   - the source is copied; in the copy each call on('NAME', ...) in src/game/ (outside core.js) is tagged with its
//     file and line, and core.js's on() wraps each listener so the harness can count its calls and switch it off by
//     its tag (window.__a2Readers); the copy is built by the game's own build.mjs;
//   - listeners registered without the plain on('NAME', ...) form, beyond the shell's own plain sites (src/*.js and
//     src/render/, presentation, which the finish line does not judge), are counted as untagged and fail the oracle;
//   - if core.js's on(NAME, FN) { ... } cannot be found in the copy the oracle fails (the bus must stay one place).
// Expected, for each of the two seeds, on the stepped clock: launch; New game by Enter; one tick; Escape; ticks until
// control() says movesFrank; save "a2-base"; the window is the ticks to the next game hour plus two game hours and
// 1,200 ticks (so it holds three hourly town calls), with KeyW held for its first 600 ticks (Frank walks). The base run restores "a2-base", ticks
// the window and takes the monitors' world record (A1 lib worldRecord) every 600 ticks and at the end, with the game
// clock; its digest is that record. Then for each reader fired in the base run: restore, switch that one reader off,
// the same window, digest. A reader whose run gives the base digest is dead. Pass: the base run twice gives the same
// digest; the oracle's two calibration readers, planted in the copy's core.js on the oracle's own event
// '__a2probe.beat' (one adds a line to G.log, saved; one does nothing), are judged live and dead (the switch and the
// digest are sound); no dead reader, no untagged listener, no page error. The copy's core.js hands the oracle its emit
// (globalThis.__a2Emit) and the oracle sends '__a2probe.beat' through the game's own bus at each 600-tick record point,
// the same points in every run, so the calibration never rests on an event the game may stop sending (amended 8 Dec
// 2026 by hb-20261208-1643-verify on flag B-056: first planted on 'town.hour', which A2's own finish leaves unheard
// and so no longer sent). Readers not reached in the
// window are listed, not failed (the static check, O1, judges what nothing reads at all).
// Red at the opening on the green A1 build: see the README's red line.
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { REPO, HARNESS, openGame, tickAndWatch, worldRecord, SEEDS, guarded, report } from '../A1/lib.mjs';
import { LOGS } from './common-logs.mjs';
const SOURCE = 'STAGE-1-PROMPT 5 A2 Finish ("a reader counting only if it changes simulation state"); TECH-PLAN 2 layer 4; harness/monitors/monitors.mjs deadReaders()';
const READY = process.env.LEDGER_READY_START || '/home/claude/ready-start';
const SITE = /(^|[^.\w$])on\(\s*'([^']+)'\s*,/g;

function walk(d, out = []) {
  for (const f of readdirSync(d).sort()) { const p = join(d, f); if (statSync(p).isDirectory()) walk(p, out); else if (p.endsWith('.js') || p.endsWith('.mjs')) out.push(p); }
  return out;
}
function scratchBuild() {
  const root = join(LOGS, 'readers-build');
  if (existsSync(root)) rmSync(root, { recursive: true, force: true });
  mkdirSync(root, { recursive: true });
  for (const p of ['src', 'harness', 'data', 'content', 'build.mjs', 'package.json']) if (existsSync(join(REPO, p))) cpSync(join(REPO, p), join(root, p), { recursive: true });
  // The lettering faces build.mjs ships since C5 (B-110, from production/fonts): taken from the working tree, else from the
  // repository's objects already on this machine, as build.mjs takes them; without them the copy's page logs a 404 a face
  // (amended 10 Dec 2026 by hb-20261210-1449-verify; no threshold or judgement changed).
  const FONTS = 'production/fonts';
  if (existsSync(join(REPO, FONTS))) cpSync(join(REPO, FONTS), join(root, FONTS), { recursive: true });
  else {
    const names = spawnSync('git', ['ls-tree', '-r', '--name-only', 'HEAD', FONTS], { cwd: REPO, encoding: 'utf8' }).stdout || '';
    for (const name of names.split('\n').filter(Boolean)) {
      const blob = spawnSync('git', ['cat-file', 'blob', 'HEAD:' + name], { cwd: REPO, env: { ...process.env, GIT_NO_LAZY_FETCH: '1' }, maxBuffer: 64 << 20 });
      if (blob.status !== 0) continue;
      mkdirSync(dirname(join(root, name)), { recursive: true });
      writeFileSync(join(root, name), blob.stdout);
    }
  }
  const core = join(root, 'src', 'game', 'core.js');
  let text = readFileSync(core, 'utf8');
  const m = /export function on\(\s*(\w+)\s*,\s*(\w+)\s*\)\s*\{/.exec(text);
  if (!m) throw new Error('src/game/core.js has no "export function on(NAME, FN) {": the bus cannot be switched');
  const [, N, F] = m;
  text = text.replace(m[0], `export function on(${N}, ${F}, __a2fn) { let __a2tag = null; if (typeof ${F} === 'string' && typeof __a2fn === 'function') { __a2tag = ${F}; ${F} = __a2fn; } if (globalThis.__a2Readers) ${F} = globalThis.__a2Readers.wrap(${N}, __a2tag, ${F});`);
  // the oracle's own calibration, in the copy only: one reader that changes saved state (a line in G.log at each
  // beat the oracle sends) must be judged live, and one that changes nothing must be judged dead, or the test itself is unsound
  if (!/\bG\b/.test(text) || !/import \{[^}]*\bG\b[^}]*\} from '\.\.\/state\.js'/.test(text)) throw new Error('src/game/core.js does not import G from ../state.js: the calibration readers cannot be planted');
  if (!/export function emit\(/.test(text)) throw new Error('src/game/core.js has no "export function emit(": the calibration cannot be sent through the bus');
  text += "\non('__a2probe.beat', '__a2probe:live', () => { if (Array.isArray(G.log)) G.log.push('a2 probe'); });\non('__a2probe.beat', '__a2probe:dead', () => { void 0; });\nglobalThis.__a2Emit = (n) => emit(n);\n";
  writeFileSync(core, text);
  const tags = [];
  for (const p of walk(join(root, 'src', 'game'))) {
    if (p === core || p.includes('/game/sim/')) continue;
    const src = readFileSync(p, 'utf8');
    let out = '', last = 0;
    for (const mm of src.matchAll(SITE)) {
      const line = src.slice(0, mm.index).split('\n').length;
      const tag = `${relative(join(root, 'src'), p)}:${line}:${mm[2]}`;
      tags.push(tag);
      const end = mm.index + mm[0].length;
      out += src.slice(last, end) + ` '${tag}',`;
      last = end;
    }
    if (last) writeFileSync(p, out + src.slice(last));
  }
  let shellSites = 0;
  for (const p of walk(join(root, 'src'))) {
    if (p.includes('/src/game/')) continue;
    shellSites += [...readFileSync(p, 'utf8').matchAll(SITE)].length;
  }
  const dist = join(root, 'dist');
  const b = spawnSync('node', [join(root, 'build.mjs'), '--out', dist, '--ready-start', READY], { encoding: 'utf8', cwd: root, maxBuffer: 64 << 20 });
  if (b.status !== 0 || !existsSync(join(dist, 'index.html'))) throw new Error('the scratch build failed: ' + (b.stdout + b.stderr).trim().split('\n').slice(-3).join(' | ').slice(0, 400));
  const init = join(root, 'a2-readers.js');
  writeFileSync(init, `(function () {
  const R = window.__a2Readers = { off: new Set(), fired: {}, untagged: 0, tags: [], wrap(name, tag, fn) {
    if (!tag) { R.untagged++; return fn; }
    R.tags.push(tag);
    return function () { R.fired[tag] = (R.fired[tag] || 0) + 1; if (R.off.has(tag)) return; return fn.apply(this, arguments); };
  } };
})();\n`);
  return { dist, init, tags, shellSites };
}

// The save as simulation state: its top-level "at" (the real time the save was written, which differs between two
// identical runs) is dropped; nothing else is.
function saveState(text) {
  try { const o = JSON.parse(text); if (o && typeof o === 'object' && !Array.isArray(o)) delete o.at; return JSON.stringify(o); } catch { return text; }
}

await guarded('A2-O2 live readers', SOURCE, async () => {
  const sb = scratchBuild();
  const paths = JSON.parse(readFileSync(join(HARNESS, 'monitor-paths.json'), 'utf8'));
  const per = [];
  for (const seed of SEEDS) {
    const g = await openGame(sb.dist, { seed, log: join(LOGS, `o2-${seed}.jsonl`), extra: [sb.init] });
    try {
      if (!g.launched || g.launched.ok !== true) throw new Error('launch failed: ' + JSON.stringify(g.launched).slice(0, 300));
      const key = (control, action) => g.door.press({ device: 'keyboard', control, action });
      await key('Enter', 'tap');
      await g.door.tick({ steps: 1 });
      await key('Escape', 'tap');
      let n = 0, c = await g.door.control();
      while (!(c && c.movesFrank) && n < 2400) { await g.door.tick({ steps: 1 }); n++; c = await g.door.control(); }
      if (!(c && c.movesFrank)) throw new Error('control() never said movesFrank within 2,400 ticks of Escape');
      const t0 = await g.page.evaluate(() => window.LEDGER.G.t);
      const windowTicks = Math.round((Math.floor(t0 / 60) * 60 + 60 - t0) * 120) + 2 * 7200 + 1200;
      const saved = await g.door.save({ name: 'a2-base' });
      if (!saved || saved.ok !== true) throw new Error('door.save failed: ' + JSON.stringify(saved).slice(0, 300));
      const run = async (off) => {
        await g.page.evaluate((o) => { window.__a2Readers.off = new Set(o); window.__a2Readers.fired = {}; }, off);
        const rs = await g.door.restore({ name: 'a2-base' });
        if (!rs || rs.ok !== true) throw new Error('door.restore failed: ' + JSON.stringify(rs).slice(0, 300));
        await g.page.evaluate((pp) => { window.__mon = window.__ledgerMonitor.create(pp); }, paths); // a fresh collector each run, as A1-O7
        const rec = [];
        await key('KeyW', 'down');
        const beat = async (s) => { rec.push(worldRecord(s)); await g.page.evaluate(() => window.__a2Emit('__a2probe.beat')); };
        await tickAndWatch(g.page, g.door, 600, 600, beat);
        await key('KeyW', 'up');
        await tickAndWatch(g.page, g.door, windowTicks - 600, 600, beat);
        const end = await g.page.evaluate(() => ({ t: window.LEDGER.G.t, save: String(window.LEDGER.saveText()), fired: window.__a2Readers.fired }));
        rec.push({ t: end.t, save: createHash('sha256').update(saveState(end.save)).digest('hex') });
        return { digest: createHash('sha256').update(JSON.stringify(rec)).digest('hex').slice(0, 16), fired: end.fired };
      };
      const base = await run([]);
      const again = await run([]);
      const info = await g.page.evaluate(() => ({ tags: window.__a2Readers.tags.slice(), untagged: window.__a2Readers.untagged }));
      const dead = [], notReached = [], probe = {};
      for (const tag of info.tags) {
        if (!(base.fired[tag] > 0)) { if (tag.startsWith('__a2probe')) probe[tag] = 'not reached'; else notReached.push(tag); continue; }
        const off = await run([tag]);
        if (tag.startsWith('__a2probe')) probe[tag] = off.digest === base.digest ? 'dead' : 'live';
        else if (off.digest === base.digest) dead.push(tag);
      }
      const sound = probe['__a2probe:live'] === 'live' && probe['__a2probe:dead'] === 'dead';
      const r = {
        seed, windowTicks, base: base.digest, baseAgain: again.digest, calibration: probe, readers: info.tags.length - 2, sites: sb.tags.length,
        fired: info.tags.length - 2 - notReached.length, dead, notReached, untagged: info.untagged, shellSites: sb.shellSites, pageErrors: g.errors.length,
      };
      r.pass = sound && base.digest === again.digest && dead.length === 0 && info.untagged <= sb.shellSites && info.tags.length > 2 && g.errors.length === 0;
      per.push(r);
    } finally { await g.close(); }
  }
  report('A2-O2 live readers', SOURCE, per.every((r) => r.pass), per);
});
