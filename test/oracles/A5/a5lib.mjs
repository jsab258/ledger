// A5's shared oracle plumbing (STAGE-1-PROMPT heading 5 A5 "Talking to Sheila"; BUILD-METHOD 4.4, 4.5, 4.12).
// Written by the verifier opening A5 (run hb-20261209-1243-verify). Read-only to the builder.
//
// One talk per seed, judged four ways (O1 to O4): the game is opened as A4's oracles open it (A1's openGame, the
// harness reads and monitors installed before the game loads). The builder's driver brings Frank from the title to
// Sheila; the oracle itself then presses the use key, reads the talk screen, says the highlighted suggested line by
// Enter, leaves by Escape and tests that no key is swallowed afterwards. The driver alone runs under the second route
// (LEDGER_ROUTE, harness/perturb.mjs; the driver is never told); the oracle's own presses go to the game as they are.
// Positions come only from the monitor channel (harness/monitor-paths.json: frank LEDGER.G.tom x and z; people
// LEDGER.G.people, Sheila's record under the key 'sheila'); words only from the harness's screen() (data-door marks).
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { existsSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { openGame, SEEDS, REPO } from '../A1/lib.mjs';
export { SEEDS, REPO };
export const LOGS = process.env.A5_LOG_DIR || join(tmpdir(), 'ledger-oracles-A5');
export const DRIVER = join(REPO, 'test', 'drivers', 'S01', 'to-sheila.mjs');
export const MEDIA = join(REPO, 'build', 'pc', 'MEDIA.json');

// 60 logic steps a real second on the stepped clock (A1).
export const STEPS_PER_SECOND = 60;
// 1.1.1 ER-INPUT-01 "every action answers within 100 ms"; 8.11.2: 100 ms is 6 steps.
export const ANSWER = 6;
// 5.2.4 "Frank stands about 1.5 m from a speaker": at Sheila is within 1.5 m plus 1 m.
export const TALK_RADIUS = 2.5;
// 3.6.1 / 5.6.3 / 8.6.1 "a reply is heard within 2 s or the written line plays": 120 steps.
export const REPLY_STEPS = 2 * STEPS_PER_SECOND;
// 6.1.2 and AX-01 "never under 24 units" (24 px at 1080p); the oracle's window is 1280 by 720, so 16 px.
export const MIN_TEXT_PX = 24 * 720 / 1080;
// S01's opening acts on the suggested lines (verifier's reading, README): the greeting (data/lines/frank.json
// situation suggest.greet, from production/specs/suggested-lines.json approved 1 Oct) and Leave (6.7 "Leave always
// there"; S01 Must happen "Leave is always offered"). The greet texts are copied here at the opening, frozen.
export const GREET = ['Hello. Have you got a minute?', 'Sorry to bother you.', 'All right? Can I have a word?', 'Hello there.', 'Mind if I stop a minute?', 'Hello. Is now a good time?'];
// The harness's cap on the driver from New game (not a criterion of the step): eight real minutes.
export const DRIVE_CAP_STEPS = 8 * 60 * STEPS_PER_SECOND;

const norm = (s) => String(s || '').replace(/[‘’]/g, "'").replace(/\s+/g, ' ').trim().toLowerCase();
export const has = (hay, needle) => norm(hay).includes(norm(needle));

export async function snap(g) { return g.page.evaluate(() => window.__mon.snapshot()); }
export async function where(g) {
  const s = await snap(g);
  const sh = (s.people || {}).sheila || null;
  return { frank: s.frank || null, sheila: sh, faults: (s.faults || []).length };
}
const near = (w) => !!(w.frank && w.sheila && w.frank.space === w.sheila.space && Math.hypot(w.frank.x - w.sheila.x, w.frank.y - w.sheila.y) <= TALK_RADIUS);
const r2 = (v) => (typeof v === 'number' ? +v.toFixed(2) : v);
// Subtitle elements' drawn font size (px), the smallest seen.
async function subtitlePx(g) {
  return g.page.evaluate(() => {
    let m = null;
    for (const el of document.querySelectorAll('[data-door="subtitle"], [data-door="subtitle"] *')) {
      const r = el.getBoundingClientRect(); if (r.width < 1 || r.height < 1) continue;
      if (!(el.innerText || '').trim()) continue;
      const px = parseFloat(getComputedStyle(el).fontSize || '0'); if (m === null || px < m) m = px;
    }
    return m;
  });
}
function arrivedVoices() {
  // build/pc/MEDIA.json, written only by the fold of 4.13, marks each item owed or arrived. Absent: nothing arrived.
  if (!existsSync(MEDIA)) return [];
  try { const m = JSON.parse(readFileSync(MEDIA, 'utf8')); return (m.items || []).filter((i) => i.status === 'arrived' && /sheila/i.test(i.speaker || '')); } catch { return []; }
}

// The whole talk for one seed. Returns the record; never judges.
export async function talk(dist, seed) {
  const route = process.env.LEDGER_ROUTE || null;
  const g = await openGame(dist, { seed, log: join(LOGS, `talk-${seed}-${route || 'path'}.jsonl`) });
  const rec = { seed, route: null, applied: null, driver: false };
  try {
    rec.launched = !!(g.launched && g.launched.ok === true);
    if (!existsSync(DRIVER)) { rec.why = 'no driver at test/drivers/S01/to-sheila.mjs'; return rec; }
    const { perturb, pickRoute, pickMark } = await import(join(REPO, 'harness', 'perturb.mjs'));
    let ticked = 0;
    const watched = {};
    for (const c of Object.keys(g.door)) if (typeof g.door[c] === 'function' && c !== 'logFrame') watched[c] = (a) => g.door[c](a);
    watched.tick = async (a = {}) => { const r = await g.door.tick(a); if (r && r.ok && Number.isInteger(a.steps)) { ticked += a.steps; if (ticked > DRIVE_CAP_STEPS) throw new Error(`the driver passed the harness's cap of ${DRIVE_CAP_STEPS} steps`); } return r; };
    // S and R's mark: inside the walk to Sheila, after the ferry shot (about 20 s) and before the talk (A4's window).
    const picked = route === 'pick' ? pickRoute(['P', 'S', 'R'], seed) : route;
    const { door: routed, applied } = perturb(watched, { route: picked, mark: picked === 'R' || picked === 'S' ? pickMark(seed, 1300, 2000) : undefined, replay: 600 });
    rec.route = picked;
    const mod = await import(pathToFileURL(DRIVER).href);
    if (typeof mod.default !== 'function') { rec.why = 'test/drivers/S01/to-sheila.mjs has no default export'; return rec; }
    rec.driver = true;
    try { await mod.default(Object.freeze({ ...routed }), { seed }); } catch (e) { rec.driverError = String(e && e.message || e).slice(0, 300); }
    rec.applied = applied();
    rec.driverSteps = ticked;

    // At Sheila: by the monitor channel, and the prompt that names her (1.6.8; S01 "every person he walks up to has a prompt").
    let w = await where(g);
    rec.atSheila = { frank: w.frank && { x: r2(w.frank.x), y: r2(w.frank.y), space: w.frank.space }, sheila: w.sheila && { x: r2(w.sheila.x), y: r2(w.sheila.y), space: w.sheila.space }, near: near(w) };
    let scr = await g.door.screen();
    rec.promptNamesSheila = scr.prompts.some((p) => has(p.text, 'Sheila'));
    rec.controlBefore = await g.door.control();

    // O1: the use key at Sheila opens talk.
    await g.door.press({ device: 'keyboard', control: 'KeyE', action: 'tap' });
    rec.talkAt = null;
    for (let n = 1; n <= ANSWER; n++) { await g.door.tick({ steps: 1 }); const c = await g.door.control(); if (c.picksLine && !c.movesFrank) { rec.talkAt = n; break; } }
    const f0 = (await where(g)).frank;
    await g.door.tick({ steps: 30 });
    scr = await g.door.screen();
    const panel = scr.panels.find((p) => has((p.title || '') + ' ' + p.text, 'Sheila')) || null;
    rec.talkPanel = panel ? { title: panel.title || null, text: panel.text.slice(0, 1500) } : null;
    rec.panels = scr.panels.map((p) => (p.title || p.text).slice(0, 80));
    rec.controlInTalk = await g.door.control();
    // O2: the opening acts on the suggested lines, Leave offered; Frank still while talk is up (S01 "typing never moves Tom").
    const txt = panel ? (panel.title || '') + ' ' + panel.text : '';
    rec.greetShown = GREET.filter((l) => has(txt, l));
    rec.leaveShown = /\bleave\b/i.test(txt);
    await g.door.tick({ steps: 90 });
    const f1 = (await where(g)).frank;
    rec.movedInTalk = f0 && f1 ? r2(Math.hypot(f1.x - f0.x, f1.y - f0.y)) : null;

    // O4: Enter says the highlighted suggested line (VERB-BOOK "Enter ... A says"); every line said shows its subtitle.
    await g.door.press({ device: 'keyboard', control: 'Enter', action: 'tap' });
    const seen = []; let frankAt = null, sheilaAt = null, minPx = null, sounds = 0;
    for (let n = 1; n <= REPLY_STEPS + 60; n++) {
      await g.door.tick({ steps: 1 });
      const s = await g.door.screen();
      for (const sub of s.subtitles) {
        if (!seen.some((x) => x.speaker === sub.speaker && x.text === sub.text)) seen.push({ at: n, speaker: sub.speaker, text: sub.text.slice(0, 200) });
        if (frankAt === null && sub.speaker && /frank/i.test(sub.speaker)) frankAt = n;
        if (sheilaAt === null && sub.speaker && /sheila/i.test(sub.speaker)) sheilaAt = n;
      }
      if (s.subtitles.length) { const px = await subtitlePx(g); if (px !== null && (minPx === null || px < minPx)) minPx = px; }
      if (n % 10 === 0) { const m = await g.door.mix(); sounds = Math.max(sounds, (m.sounds || []).filter((x) => x.heardMs > 0).length); }
    }
    rec.subtitles = seen.slice(0, 12);
    rec.frankSubtitleAt = frankAt; rec.sheilaSubtitleAt = sheilaAt; rec.minSubtitlePx = minPx;
    rec.voicesArrived = arrivedVoices().length; rec.soundsHeard = sounds;
    rec.unnamed = seen.filter((x) => !x.speaker).length;
    rec.controlAfterSay = await g.door.control();

    // O3: Escape leaves; no key swallowed afterwards.
    await g.door.press({ device: 'keyboard', control: 'Escape', action: 'tap' });
    rec.leftAt = null;
    for (let n = 1; n <= ANSWER; n++) { await g.door.tick({ steps: 1 }); const c = await g.door.control(); if (!c.picksLine && c.movesFrank && !c.paused) { rec.leftAt = n; break; } }
    await g.door.tick({ steps: 30 });
    scr = await g.door.screen();
    rec.panelAfterLeave = scr.panels.some((p) => has((p.title || '') + ' ' + p.text, 'Sheila'));
    rec.controlAfterLeave = await g.door.control();
    const a0 = (await where(g)).frank;
    await g.door.press({ device: 'keyboard', control: 'KeyW', action: 'down' });
    rec.walkAt = null;
    for (let n = 1; n <= ANSWER; n++) { await g.door.tick({ steps: 1 }); const a = (await where(g)).frank; if (a && a0 && Math.hypot(a.x - a0.x, a.y - a0.y) > 0.005) { rec.walkAt = n; break; } }
    await g.door.press({ device: 'keyboard', control: 'KeyW', action: 'up' });
    await g.door.tick({ steps: 60 });
    await g.door.press({ device: 'keyboard', control: 'Escape', action: 'tap' });
    rec.pauseAt = null;
    for (let n = 1; n <= ANSWER; n++) { await g.door.tick({ steps: 1 }); const c = await g.door.control(); if (c.paused) { rec.pauseAt = n; break; } }
    await g.door.press({ device: 'keyboard', control: 'Escape', action: 'tap' });
    await g.door.tick({ steps: 10 });
    rec.faults = (await where(g)).faults;
  } catch (e) {
    rec.error = String(e && e.message || e).slice(0, 300);
  } finally {
    rec.pageErrors = g.errors.length; rec.pageErrorFirst = g.errors[0] || null;
    await g.close();
  }
  return rec;
}

// The four verdicts on one seed's record.
export function judge(rec) {
  const base = rec.launched && rec.driver && !rec.driverError && !rec.error && rec.pageErrors === 0;
  const routeOk = !rec.route || (rec.applied && rec.applied.complete !== false);
  return {
    O1: !!(base && routeOk && rec.atSheila && rec.atSheila.near && rec.promptNamesSheila && rec.talkAt !== null && rec.talkPanel),
    O2: !!(base && rec.talkPanel && rec.greetShown.length > 0 && rec.leaveShown && rec.movedInTalk !== null && rec.movedInTalk <= 0.05),
    O3: !!(base && rec.leftAt !== null && !rec.panelAfterLeave && rec.walkAt !== null && rec.pauseAt !== null && rec.faults === 0),
    O4: !!(base && rec.talkPanel && rec.frankSubtitleAt !== null && rec.sheilaSubtitleAt !== null && rec.sheilaSubtitleAt <= REPLY_STEPS && rec.unnamed === 0 && rec.minSubtitlePx !== null && rec.minSubtitlePx >= MIN_TEXT_PX - 0.01 && (rec.voicesArrived === 0 || rec.soundsHeard > 0)),
  };
}
