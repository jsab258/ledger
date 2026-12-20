// B3b's own plays: shared reads, words and routes (README "The oracles"). Each play speaks to the game through the
// door (harness/door-record.mjs) and reads what the page draws. Where a state is set up rather than played to (a person
// beside him in the street, a front-up), it goes through the game's own test hook (window.LEDGER), named where used.
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { openGame } from '../A1/lib.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
export const REPO = join(HERE, '..', '..', '..');
export const data = (f) => JSON.parse(readFileSync(join(REPO, 'data', f), 'utf8'));
export const LOGS = process.env.B3B_LOG_DIR || '/tmp/ledger-oracles-B3b';

// ---------- the words ----------
// A keyboard key or the mouse named in words (on a pad these name nothing he holds). From the playtester's own
// KEYBOARD_WORDS (pt/lib/probe.js) and the brief's search list: key letters in brackets, "hold W", "Press E", Enter,
// Tab, Esc, Shift, Space, the arrows and the mouse.
export const KEY_WORDS = [
  [/\b(?:press|hold|tap)\s+(?:[A-Z0-9]|Space|Shift|Enter|Esc|Escape|Tab|Ctrl|Backspace|F\d{1,2})\b/i, 'a key to press or hold'],
  [/\[[A-Za-z0-9][A-Za-z0-9/ ]{0,6}\]/, 'a key in brackets'],
  [/(?:^|[\s(/])(?:Tab|Enter|Esc|Backspace|Shift|Space|F2|F9|Page Up|Page Down)(?=[\s:,).;/]|$)/, 'a key by name'],
  [/\b(?:Up, Down|Left, Right|arrow keys|the arrows|W A S D|WASD|left mouse|right mouse|middle mouse|the mouse|number keys?)\b/i, 'the arrows, the mouse or the number keys'],
];
// An Xbox name for a control (the verb book's own names, which a DualSense does not carry). From the playtester's
// check and the owner's never-say lines (checks/*.txt) and the brief's list (A, B, X, Y, LB, RB, LT, RT, Start, Back,
// View, Menu as pad names).
export const XBOX_WORDS = [
  [/\bpad\s+[ABXY]\b/i, 'pad A, B, X or Y'],
  [/\b(?:RT|LT|RB|LB)\b/, 'an Xbox trigger or bumper'],
  [/\bxbox\b/i, 'Xbox'],
  [/\b[ABXY] button\b/, 'an Xbox face button'],
  [/\((?:pad )?[ABXY]\)/, 'an Xbox face button in brackets'],
  [/\b(?:View|Menu|Start|Back) button\b/, 'an Xbox middle button'],
  [/\bpad (?:View|Menu|Start|Back)\b/i, 'an Xbox middle button'],
];
// A PlayStation name for a control (on the keys these name nothing he holds)
export const PAD_WORDS = [
  [/[\u2715\u25cb\u25a1\u25b3]/, 'a PlayStation glyph'],
  [/\b[LR][123]\b/, 'a shoulder, trigger or stick click'],
  [/\b(?:press|hold|tap)\s+(?:Cross|Circle|Square|Triangle|Options|Create)\b/i, 'a PlayStation button'],
  [/\bD-pad\b/i, 'the D-pad'],
  [/\b(?:left|right) stick\b/i, 'a stick'],
  [/\btouch ?pad\b/i, 'the touch pad'],
];
// A control drawn as a chip (a kbd, or the prompt's own key): on a DualSense one of these (6.6, his list in the brief:
// Cross, Circle, Square, Triangle, L1, R1, L2, R2, L3, R3, Create, Options, the touch pad, the D-pad's four arms, the
// sticks), as a name or its glyph; on another pad one of the verb book's names.
export const PS_CHIP = /^(?:[\u2715\u25cb\u25a1\u25b3]|Cross|Circle|Square|Triangle|[LR][123]|Create|Options|touch pad|D-pad(?: (?:up|down|left|right))?|[\u25b2\u25bc\u25c0\u25b6]|(?:left|right) stick)$/;
export const VERB_BOOK_CHIP = /^(?:A|B|X|Y|LB|RB|LT|RT|LS|RS|L3|R3|View|Menu|D-pad(?: (?:up|down|left|right))?|(?:left|right) stick)$/;
// the pad's standard layout by a chip's PlayStation name (the door's names)
export const PS_TO_DOOR = { '\u2715': 'PadA', Cross: 'PadA', '\u25cb': 'PadB', Circle: 'PadB', '\u25a1': 'PadX', Square: 'PadX', '\u25b3': 'PadY', Triangle: 'PadY', L1: 'PadLB', R1: 'PadRB', L2: 'PadLT', R2: 'PadRT', L3: 'PadLS', R3: 'PadRS', Create: 'PadBack', Options: 'PadStart', 'D-pad up': 'PadUp', 'D-pad down': 'PadDown', 'D-pad left': 'PadLeft', 'D-pad right': 'PadRight', '\u25b2': 'PadUp', '\u25bc': 'PadDown', '\u25c0': 'PadLeft', '\u25b6': 'PadRight' };

export const hits = (text, list) => list.filter(([re]) => re.test(text)).map(([, why]) => why);

// ---------- reading the page ----------
// What a player sees: the page's visible lines (body innerText, as the playtester reads them), less the game's own
// fault panel; the chips (kbd and the prompt's key) that are drawn; the pad check page's own lines apart (it shows the
// pad's glyphs whatever device is in hand, by design: 6.11.2).
export async function readPage(page) {
  return page.evaluate(() => {
    const seen = (el) => {
      const r = el.getBoundingClientRect();
      if (r.width < 1 || r.height < 1 || r.bottom < 0 || r.right < 0 || r.left > innerWidth || r.top > innerHeight) return false;
      for (let e = el; e && e.nodeType === 1; e = e.parentElement) {
        const cs = getComputedStyle(e);
        if (cs.display === 'none' || cs.visibility === 'hidden' || +cs.opacity < 0.05) return false;
      }
      return true;
    };
    const split = (t) => String(t || '').split('\n').map((s) => s.replace(/\s+/g, ' ').trim()).filter(Boolean);
    let lines = split(document.body.innerText);
    const drop = (els) => { for (const el of els) for (const l of split(el.innerText)) { const i = lines.indexOf(l); if (i >= 0) lines.splice(i, 1); } };
    const padcheck = [...document.querySelectorAll('[data-door="padcheck"]')];
    drop(padcheck);
    drop([...document.querySelectorAll('#faults')]);
    const chips = [...document.querySelectorAll('kbd, [data-door="key"]')].filter(seen).filter((el) => !el.closest('[data-door="padcheck"]') && !el.closest('#faults')).map((el) => (el.innerText || el.textContent || '').replace(/\s+/g, ' ').trim()).filter(Boolean);
    const prompts = [...document.querySelectorAll('[data-door="prompt"]')].filter(seen).map((el) => { const k = el.querySelector('[data-door="key"],kbd'); const key = k ? (k.innerText || '').trim() : ''; let text = (el.innerText || '').replace(/\s+/g, ' ').trim(); if (key && text.startsWith(key)) text = text.slice(key.length).trim(); return { key, text }; });
    const bar = document.getElementById('labbar');
    const L = window.LEDGER;
    return {
      lines: [...new Set(lines)], chips: [...new Set(chips)], prompts,
      banner: bar && seen(bar) ? (bar.innerText || '').replace(/\s+/g, ' ').trim() : '',
      padcheckShown: padcheck.some(seen),
      modal: L && L.ui ? L.ui.modal || null : null,
      phase: L && L.G ? L.G.story.phase : null,
      active: document.activeElement && document.activeElement !== document.body ? (document.activeElement.innerText || document.activeElement.value || document.activeElement.tagName || '').trim().slice(0, 80) : '',
    };
  });
}
// faults on one screen for a device: 'ps' (a DualSense), 'other' (another pad), 'keys'
export function screenFaults(rd, device) {
  const f = [];
  for (const l of rd.lines) {
    if (device !== 'keys') for (const w of hits(l, KEY_WORDS)) f.push({ what: w, words: l.slice(0, 140) });
    if (device === 'ps') for (const w of hits(l, XBOX_WORDS)) f.push({ what: w, words: l.slice(0, 140) });
    if (device === 'keys') for (const w of hits(l, PAD_WORDS)) f.push({ what: w, words: l.slice(0, 140) });
  }
  for (const c of rd.chips) {
    if (device === 'ps' && !PS_CHIP.test(c)) f.push({ what: 'a control drawn that is not a PlayStation name', words: c });
    if (device === 'other' && !VERB_BOOK_CHIP.test(c)) f.push({ what: "a control drawn that is not the verb book's pad name", words: c });
    if (device === 'keys' && (PS_CHIP.test(c) || hits(c, PAD_WORDS).length)) f.push({ what: 'a pad control drawn on the keys', words: c });
  }
  return f;
}

// ---------- the game ----------
export async function open(dist, seed, name, opts = {}) {
  return openGame(dist, { seed, log: join(LOGS, `${name}-${seed}.jsonl`), ...opts });
}
export const tick = (g, steps = 1) => g.door.tick({ steps });
export async function padTap(g, control, hold = 2) {
  await g.door.press({ device: 'pad', control, action: 'down' });
  await tick(g, hold);
  await g.door.press({ device: 'pad', control, action: 'up' });
  await tick(g, 2);
}
export async function keyTap(g, control) {
  await g.door.press({ device: 'keyboard', control, action: 'tap' });
  await tick(g, 2);
}
export async function stick(g, which, x, y, steps) {
  await g.door.press({ device: 'pad', control: which === 'R' ? 'PadStickR' : 'PadStickL', action: 'down', stick: { x, y } });
  await tick(g, steps);
  await g.door.press({ device: 'pad', control: which === 'R' ? 'PadStickR' : 'PadStickL', action: 'up' });
  await tick(g, 1);
}
// a pad nudge that does nothing but say the pad is in hand: the right stick a little, a frame, let go
export async function padNudge(g) { await stick(g, 'R', 0.6, 0, 1); await tick(g, 2); }
export const state = (g) => g.page.evaluate(() => { const L = window.LEDGER, t = L.G.tom; return { phase: L.G.story.phase, modal: L.ui.modal || null, inCar: !!t.inCar, space: t.space, x: t.x, z: t.z, car: L.G.car ? { x: L.G.car.x, z: L.G.car.z, v: L.G.car.v } : null, fight: !!(L.F && L.F.on), rung: L.F ? L.F.rung : null, lab: L.G.lab ? { id: L.G.lab.drill && L.G.lab.drill.id, goal: L.G.lab.goalIndex, done: !!L.G.lab.done } : null, pick: !!document.querySelector('#pick[data-door="panel"]'), talk: L.ui.modal === 'talk', ledger: L.ui.modal === 'ledger', title: !!document.querySelector('#title:not(.hidden)') }; });

// moves along a menu by the device (D-pad or arrows) until the item in hand reads like re, then takes it
export async function choose(g, re, device = 'pad', max = 30) {
  for (let i = 0; i < max; i++) {
    const a = await g.page.evaluate(() => { const a = document.activeElement; return a && a !== document.body ? (a.textContent || a.value || '').replace(/\s+/g, ' ').trim() : ''; });
    if (new RegExp(re.source, 'i').test(a)) {
      if (device === 'pad') await padTap(g, 'PadA'); else await keyTap(g, 'Enter');
      await tick(g, 4);
      return true;
    }
    if (device === 'pad') await padTap(g, 'PadDown'); else await keyTap(g, 'ArrowDown');
  }
  return false;
}
export async function back(g, device = 'pad') { if (device === 'pad') await padTap(g, 'PadB'); else await keyTap(g, 'Escape'); await tick(g, 3); }
export async function until(g, fn, steps = 300, every = 5) {
  for (let n = 0; n < steps; n += every) { const r = await fn(); if (r) return r; await tick(g, every); }
  return null;
}
export const errText = (e) => String((e && e.message) || e).slice(0, 300);
