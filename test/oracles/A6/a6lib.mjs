// A6's shared oracle plumbing (STAGE-1-PROMPT heading 5 A6 "Saving and loading"; BUILD-METHOD 4.4, 4.5, 4.12).
// Written by the verifier opening A6 (run hb-20261209-1743-verify). Read-only to the builder.
//
// Four runs a seed, never judged here (run.mjs judges): old (a version 4 save in the browser's storage before the
// page loads, then Continue), refuse (a version 3 save: no Continue), first (New game, 200 s of play: the notice,
// the saves, the save record, then Esc and Resume), and core (S01's core by the frozen walk driver to Mickey's door;
// then either an unbroken ten minutes, or Esc, Quit to the title, Continue and the same ten minutes).
// Menus are worked as a player works them: Arrow keys move the focus, Enter takes the focused item. The focused
// item is document.activeElement, or the element marked aria-selected="true" (AX-06 "the focused item is always
// visible"). Positions come only from the monitor channel (harness/monitor-paths.json); words from the page.
import { join } from 'node:path';
import { existsSync, readFileSync, writeFileSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { openGame, tickAndWatch, worldRecord, SEEDS, REPO, HARNESS } from '../A1/lib.mjs';
export { SEEDS, REPO };
export const LOGS = process.env.A6_LOG_DIR || join(tmpdir(), 'ledger-oracles-A6');
export const HERE = join(REPO, 'test', 'oracles', 'A6');
export const WALK = join(REPO, 'test', 'drivers', 'S01', 'walk.mjs');
// 60 logic steps a real second on the stepped clock (A1); 8.11.2: 100 ms is 6 steps (ER-INPUT-01).
export const STEPS_PER_SECOND = 60;
export const ANSWER = 6;
// 8.11.3 "Save and reload give the same week and the same next 10 minutes": ten real minutes of play.
export const TEN_MINUTES = 10 * 60 * STEPS_PER_SECOND;
export const READ_EVERY = 600;
// 8.11.3 "autosave every 75 s": 200 s of play hold at least two saves.
export const FIRST_WINDOW = 200 * STEPS_PER_SECOND;
// 8.11.3 "under 200,000 characters at week 7".
export const MAX_SAVE_CHARS = 200000;
// The words the first save says (data/ui-text.json permanence_lines permanence.autosave, src AX-07 and 7.8), frozen.
export const SAVES_ITSELF = 'The game saves itself after every deed.';
// data/ui-text.json menus: the pause menu's first item, its default focus (menu.pause.resume "Resume"); its
// menu.pause.title "Quit to the title"; the title's menu.title "Continue".
export const RESUME = /^\s*resume\s*$/i;
export const QUIT_TITLE = /quit to the title/i;
export const CONTINUE = /^\s*continue\b/i;
export const STORE = 'ledger.save.v'; // the game's own key by version (src/saving.js at the opening), read, not owed
const CAP = 2400; // the harness's patience for control after New game or Continue (A1-O2's wait)

const norm = (s) => String(s || '').replace(/[‘’]/g, "'").replace(/\s+/g, ' ').trim();
const press = (g, k) => g.door.press({ device: 'keyboard', control: k, action: 'tap' });
const text = (g) => g.page.evaluate(() => (document.body.innerText || '').replace(/\s+/g, ' '));
const focused = (g) => g.page.evaluate(() => {
  const vis = (el) => { const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
  const sel = [...document.querySelectorAll('[aria-selected="true"]')].filter(vis);
  const el = sel[0] || document.activeElement;
  return el && el !== document.body ? (el.innerText || el.textContent || '').replace(/\s+/g, ' ').trim() : '';
});
const stored = (g) => g.page.evaluate((pre) => {
  const r = {};
  for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k.startsWith(pre)) r[k] = localStorage.getItem(k); }
  return r;
}, STORE);
const snap = (g) => g.page.evaluate(() => window.__mon.snapshot());
async function toControl(g) {
  for (let n = 0; n <= CAP; n++) { const c = await g.door.control(); if (c && c.movesFrank) return n; await g.door.tick({ steps: 1 }); }
  return null;
}
async function newGame(g) { await press(g, 'Enter'); await g.door.tick({ steps: 1 }); await press(g, 'Escape'); return toControl(g); }
// Moves the focus by ArrowDown (then ArrowUp) until the focused item matches; Enter on it. Returns what was focused.
async function choose(g, re) {
  const seen = [];
  for (const key of ['ArrowDown', 'ArrowUp']) {
    for (let n = 0; n < 16; n++) {
      const f = await focused(g); seen.push(f);
      if (re.test(f)) { await press(g, 'Enter'); await g.door.tick({ steps: 1 }); return { ok: true, seen }; }
      await press(g, key); await g.door.tick({ steps: 1 });
    }
  }
  return { ok: false, seen: [...new Set(seen)].slice(0, 12) };
}
function initStore(entries) {
  // entries: { key: text } put in the browser's storage once, before the page's first load.
  const dir = mkdtempSync(join(tmpdir(), 'a6-store-'));
  const p = join(dir, 'store.js');
  writeFileSync(p, `try{if(!sessionStorage.getItem('a6.put')){const e=${JSON.stringify(entries)};for(const k in e)localStorage.setItem(k,e[k]);sessionStorage.setItem('a6.put','1');}}catch(e){}`);
  return p;
}
export function fixture(v) {
  const f = join(HERE, 'fixtures', 'save-v4.json');
  const o = JSON.parse(readFileSync(f, 'utf8'));
  o.v = v;
  return o;
}

// old: a version 4 save converts. refuse: a version 3 save is refused, not guessed at.
export async function oldSave(dist, seed, v) {
  const o = fixture(v);
  const g = await openGame(dist, { seed, log: join(LOGS, `v${v}-${seed}.jsonl`), extra: [initStore({ [STORE + v]: JSON.stringify(o) })] });
  const rec = { seed, v };
  try {
    rec.launched = !!(g.launched && g.launched.ok === true);
    await g.door.tick({ steps: 30 });
    rec.titleOffersContinue = CONTINUE.test(norm(await focused(g))) || /\bcontinue\b/i.test(await text(g));
    if (v === 4 && rec.titleOffersContinue) {
      rec.chose = await choose(g, CONTINUE);
      rec.toControl = rec.chose.ok ? await toControl(g) : null;
      const s = await snap(g);
      rec.frank = s.frank ? { x: s.frank.x, y: s.frank.y } : null;
      rec.savedTom = { x: o.tom.x, z: o.tom.z };
      rec.atSave = rec.frank ? Math.hypot(rec.frank.x - o.tom.x, rec.frank.y - o.tom.z) : null;
      // Play on until the game's own next save (75 s) and read it.
      let saved = null;
      for (let n = 0; n < 100 && !saved; n++) { await g.door.tick({ steps: 60 }); const st = await stored(g); if (st[STORE + 5]) { try { const x = JSON.parse(st[STORE + 5]); if (x.t !== undefined) saved = x; } catch {} } }
      rec.after = saved ? { v: saved.v, t: saved.t, fixtureT: o.t } : null;
      rec.faults = ((await snap(g)).faults || []).length;
    }
    rec.pageErrors = g.errors.length; rec.pageErrorFirst = g.errors[0] || null;
  } catch (e) { rec.error = String(e).slice(0, 300); } finally { await g.close(); }
  return rec;
}

// first: New game; 200 s of play read each second; the save record; then Esc and Resume.
export async function first(dist, seed) {
  const g = await openGame(dist, { seed, log: join(LOGS, `first-${seed}.jsonl`) });
  const rec = { seed };
  try {
    rec.launched = !!(g.launched && g.launched.ok === true);
    rec.toControl = await newGame(g);
    const polls = [];
    let lastSave = null; const saves = [];
    for (let i = 0; i < FIRST_WINDOW / STEPS_PER_SECOND; i++) {
      await g.door.tick({ steps: STEPS_PER_SECOND });
      const shown = norm(await text(g)).toLowerCase().includes(SAVES_ITSELF.toLowerCase());
      const st = (await stored(g))[STORE + 5] || null;
      if (st && st !== lastSave) { saves.push(i); lastSave = st; }
      polls.push(shown ? 1 : 0);
    }
    rec.saveSeconds = saves;
    rec.noticeSeconds = polls.map((p, i) => (p ? i : -1)).filter((i) => i >= 0);
    rec.noticeRuns = polls.filter((p, i) => p && !polls[i - 1]).length;
    let o = null; try { o = JSON.parse(lastSave); } catch {}
    rec.save = o ? {
      chars: lastSave.length, v: o.v,
      content: o.content && typeof o.content === 'object' ? Object.keys(o.content).length : 0,
      contentBad: o.content && typeof o.content === 'object' ? Object.entries(o.content).filter(([, x]) => !(typeof x === 'string' || typeof x === 'number') || x === '').map(([k]) => k).slice(0, 5) : null,
      districts: Array.isArray(o.districts) ? o.districts.length : o.districts && typeof o.districts === 'object' ? Object.keys(o.districts).length : 0,
      seed: o.seed !== undefined ? o.seed : null,
    } : null;
    // Esc pauses; Resume is one press.
    await press(g, 'Escape');
    rec.pausedAt = null;
    for (let n = 1; n <= ANSWER; n++) { await g.door.tick({ steps: 1 }); const c = await g.door.control(); if (c && c.paused) { rec.pausedAt = n; break; } }
    await g.door.tick({ steps: 30 });
    rec.pauseFocus = await focused(g);
    await press(g, 'Enter');
    rec.resumedAt = null;
    for (let n = 1; n <= ANSWER; n++) { await g.door.tick({ steps: 1 }); const c = await g.door.control(); if (c && !c.paused && c.movesFrank) { rec.resumedAt = n; break; } }
    const a = (await snap(g)).frank;
    await g.door.press({ device: 'keyboard', control: 'KeyW', action: 'down' });
    await g.door.tick({ steps: ANSWER });
    const b = (await snap(g)).frank;
    await g.door.press({ device: 'keyboard', control: 'KeyW', action: 'up' });
    rec.walkAfter = a && b ? +Math.hypot(b.x - a.x, b.y - a.y).toFixed(3) : null;
    rec.faults = ((await snap(g)).faults || []).length;
    rec.pageErrors = g.errors.length; rec.pageErrorFirst = g.errors[0] || null;
  } catch (e) { rec.error = String(e).slice(0, 300); } finally { await g.close(); }
  return rec;
}

// core: the frozen walk driver to Mickey's door (S01's core, mid-way), then broken or not; then ten minutes read
// every 600 steps as the world record (A1's worldRecord). Broken: Esc, Quit to the title (which saves, AX-07), the
// game's storage taken, the page closed (the player quits); a fresh page opened with that storage, launched on the
// same seed, Continue from its title.
export async function core(dist, seed, broken) {
  let g = await openGame(dist, { seed, log: join(LOGS, `core-${seed}-${broken ? 'continued' : 'unbroken'}.jsonl`) });
  const rec = { seed, broken };
  try {
    rec.launched = !!(g.launched && g.launched.ok === true);
    const walk = (await import(WALK)).default;
    // The second route (LEDGER_ROUTE, A6's Routes P R; pick by seed) is applied under the walk alone, untold, the
    // same on both runs of a seed so that they stay comparable; R's mark inside the walk (A4's window).
    const route = process.env.LEDGER_ROUTE || null;
    const { perturb, pickRoute, pickMark } = await import(join(REPO, 'harness', 'perturb.mjs'));
    const picked = route === 'pick' ? pickRoute(['P', 'R'], seed) : route;
    const watched = {};
    for (const c of Object.keys(g.door)) if (typeof g.door[c] === 'function' && c !== 'logFrame') watched[c] = (a) => g.door[c](a);
    const { door: routed, applied } = perturb(watched, { route: picked, mark: picked === 'R' ? pickMark(seed, 1300, 2000) : undefined, replay: 600 });
    rec.route = picked;
    await walk(Object.freeze({ ...routed }), { seed });
    rec.applied = applied();
    rec.walked = true;
    if (broken) {
      await press(g, 'Escape'); await g.door.tick({ steps: 30 });
      rec.quit = await choose(g, QUIT_TITLE);
      if (!rec.quit.ok) return rec;
      let title = false;
      for (let n = 0; n < 120 && !title; n++) { await g.door.tick({ steps: 2 }); const t = await text(g); title = /\bnew game\b/i.test(t) && /\bcontinue\b/i.test(t); }
      rec.title = title;
      if (!title) return rec;
      const kept = await stored(g);
      rec.kept = Object.keys(kept);
      rec.pageErrorsFirstPage = g.errors.length;
      await g.close();
      g = await openGame(dist, { seed, log: join(LOGS, `core-${seed}-reopened.jsonl`), extra: [initStore(kept)] });
      rec.reopened = !!(g.launched && g.launched.ok === true);
      await g.door.tick({ steps: 30 });
      rec.cont = await choose(g, CONTINUE);
      if (!rec.cont.ok) return rec;
      rec.toControl = await toControl(g);
      if (rec.toControl === null) return rec;
    }
    const paths = JSON.parse(readFileSync(join(HARNESS, 'monitor-paths.json'), 'utf8'));
    await g.page.evaluate((p) => { window.__mon = window.__ledgerMonitor.create(p); }, paths);
    const out = [];
    await tickAndWatch(g.page, g.door, TEN_MINUTES, READ_EVERY, (s) => out.push(worldRecord(s)));
    rec.record = JSON.stringify(out);
    rec.readings = out.length;
    rec.faults = ((await snap(g)).faults || []).length;
    rec.pageErrors = g.errors.length + (rec.pageErrorsFirstPage || 0); rec.pageErrorFirst = g.errors[0] || null;
  } catch (e) { rec.error = String(e).slice(0, 300); } finally { await g.close(); }
  return rec;
}
