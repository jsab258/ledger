// B3b (6.6, 6.1.1, AX-05, AX-09): the one control table. Built from the verb book (data/verbs.json, controls.rows,
// the one home of every binding), it gives each act its key and its pad button, drives the binding (player.js
// onKey, main.js padStep) and names every control drawn on screen, for the device last used:
//   'keys'   the keyboard and mouse: the verb book's keys
//   'ps'     a pad whose id names a DualSense, a DualShock, Sony or vendor 054c: PlayStation names and glyphs, the
//            verb book's pad read by position (A as Cross, B as Circle, X as Square, Y as Triangle, LB as L1, RB as R1,
//            LT as L2, RT as R2, View as Create, Menu as Options)
//   'other'  any other pad: the verb book's own pad names (6.6, chosen 13c)
// Text never types a control: it carries the act as a token, {key.use}, and fill() names it for the device in hand.
// This file is the only one that holds the names.
import VERBS_TEXT from '../data/verbs.json' with { type: 'text' };

const CONTROLS = JSON.parse(VERBS_TEXT).controls,
  BOOK = CONTROLS.rows;
// how long a button with two acts is held for its held act (data/verbs.json controls.holds)
export const TAP_OR_HOLD_S = CONTROLS.holds.tap_or_hold_s;

// ---------- the pad, by position ----------
// The standard layout's buttons (W3C Gamepad, "standard" mapping) by the verb book's position names.
const POS = {
  A: { i: 0, ps: '\u2715', word: 'Cross' },
  B: { i: 1, ps: '\u25cb', word: 'Circle' },
  X: { i: 2, ps: '\u25a1', word: 'Square' },
  Y: { i: 3, ps: '\u25b3', word: 'Triangle' },
  LB: { i: 4, ps: 'L1' },
  RB: { i: 5, ps: 'R1' },
  LT: { i: 6, ps: 'L2' },
  RT: { i: 7, ps: 'R2' },
  View: { i: 8, ps: 'Create' },
  Menu: { i: 9, ps: 'Options' },
  LS: { i: 10, ps: 'L3', other: 'LS' },
  RS: { i: 11, ps: 'R3', other: 'RS' },
  'D-pad up': { i: 12, ps: 'D-pad up' },
  'D-pad down': { i: 13, ps: 'D-pad down' },
  'D-pad left': { i: 14, ps: 'D-pad left' },
  'D-pad right': { i: 15, ps: 'D-pad right' },
  'D-pad': { ps: 'D-pad' },
  'left stick': { ps: 'left stick', stick: 'L' },
  'right stick': { ps: 'right stick', stick: 'R' },
};
// The first control a verb book pad cell names, by position ("left stick click (LS / L3), a toggle" is LS)
function padPos(text) {
  const t = String(text || '');
  const says = t.match(/\bpicks, ([ABXY]) says\b/); // a single line taken: the button that says it
  if (says) return says[1];
  const m = t.match(/\b(left stick click|right stick click|left stick|right stick|right-stick|D-pad up|D-pad down|D-pad left|D-pad right|D-pad|LB|RB|LT|RT|View|Menu|[ABXY])\b/);
  if (!m) return null;
  return { 'left stick click': 'LS', 'right stick click': 'RS', 'right-stick': 'right stick' }[m[1]] || m[1];
}
// The first key a verb book key cell names ("Shift (held)" is Shift; "L (or Backspace)" is L; "Up, Down, Enter" is
// Enter: the key that says it)
function keyShort(text) {
  let t = String(text || '').trim();
  if (/^Up, Down, Enter$/.test(t)) return 'Enter';
  t = t.replace(/\s*\(.*$/, '');
  t = t.replace(/,? (?:then|within|with|at the press|again|aiming|not aiming)\b.*$/, '');
  t = t.replace(/, or .*$/, '');
  t = t.replace(/ and (?:a|the) direction.*$/, '');
  if (/^W A S D/.test(t)) return 'W A S D';
  return t.trim();
}
// The keyboard codes a key name stands for (KeyboardEvent.code; the mouse as Mouse0, Mouse1, Mouse2)
const KEY_CODES = {
  Tab: ['Tab'], Enter: ['Enter'], Esc: ['Escape'], Space: ['Space'], Shift: ['ShiftLeft', 'ShiftRight'],
  Backspace: ['Backspace'], 'Full stop': ['Period'], 'left mouse': ['Mouse0'], 'middle mouse': ['Mouse1'],
  'right mouse': ['Mouse2'], 'Page Up, Page Down': ['PageUp', 'PageDown'], 'Q and E': ['KeyQ', 'KeyE'],
  'Up, Down': ['ArrowUp', 'ArrowDown'], 'Up, Down, Left, Right': ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'],
  'W A S D': ['KeyW', 'KeyA', 'KeyS', 'KeyD'], 'A D': ['KeyA', 'KeyD'],
};
function codesOf(name) {
  if (KEY_CODES[name]) return KEY_CODES[name];
  if (/^[A-Z]$/.test(name)) return ['Key' + name];
  if (/^F\d{1,2}$/.test(name)) return [name];
  const m = name.match(/^([A-Z]) and /);
  if (m) return ['Key' + m[1]];
  return [];
}

// ---------- the table ----------
export const ROWS = BOOK.map((r) => {
  const pos = padPos(r.pad);
  const key = keyShort(r.keys);
  return {
    id: r.id,
    act: r.act,
    contexts: r.contexts || [r.context],
    hold: !!r.hold,
    bookKeys: r.keys,
    bookPad: r.pad,
    key,
    codes: codesOf(key),
    pos,
    button: pos && POS[pos] && Number.isInteger(POS[pos].i) ? POS[pos].i : null,
  };
});
const BY = Object.fromEntries(ROWS.map((r) => [r.id, r]));
export const row = (id) => BY[id] || null;

// ---------- the device in hand ----------
export const CTL = { device: 'keys', padId: '' };
const heard = [];
// redraw: every screen that names a control is told, the moment the device changes (by the next frame)
export const onDevice = (fn) => heard.push(fn);
export function padKind(id) {
  return /054c|dualsense|dualshock|sony|playstation/i.test(String(id || '')) ? 'ps' : 'other';
}
export function setDevice(device, padId) {
  if (padId != null) CTL.padId = padId;
  if (CTL.device === device) return false;
  CTL.device = device;
  for (const fn of heard) {
    try {
      fn(device);
    } catch (e) {
      /* a screen gone */
    }
  }
  return true;
}
export const onPad = () => CTL.device !== 'keys';

// ---------- names ----------
const KEY_SHOWN = { 'W A S D': 'W A S D', 'Full stop': '.', 'left mouse': 'left mouse button', 'right mouse': 'right mouse button', 'middle mouse': 'middle mouse button' };
// The name of a row's control for a device: a short chip-sized name ('E', '\u2715', 'L1', 'D-pad up', 'left stick')
export function name(id, device = CTL.device) {
  const r = BY[id];
  if (!r) return '';
  if (device === 'keys') return KEY_SHOWN[r.key] || r.key;
  if (!r.pos) return device === 'ps' ? r.bookPad : r.bookPad;
  const p = POS[r.pos];
  if (device === 'ps') return p ? p.ps : r.pos;
  return (p && p.other) || r.pos;
}
// Every control a row names where its cell gives a pair ("Q and E", "LB and RB", "Page Up, Page Down"): the first
// and the second, for a screen that draws both ends (the Ledger's tabs)
export function names(id, device = CTL.device) {
  const r = BY[id];
  if (!r) return [];
  if (device === 'keys') {
    const m = r.key.match(/^(.+?)(?: and |, )(.+)$/);
    return m && !/^W A S D/.test(r.key) ? [m[1], m[2]] : [name(id, device)];
  }
  const m = String(r.bookPad).match(/^(LB|RB|LT|RT|[ABXY])(?: and |, )(LB|RB|LT|RT|[ABXY])\b/);
  if (!m) return [name(id, device)];
  return [m[1], m[2]].map((p) => (device === 'ps' ? POS[p].ps : (POS[p] && POS[p].other) || p));
}
export const chipOf = (text, id = '', n = null) => `<kbd data-door="key" data-act="${esc(id)}"${n != null ? ` data-n="${n}"` : ''}>${esc(text)}</kbd>`;
// The name said aloud (AX-09): the PlayStation glyphs by their words
export function spoken(id, device = CTL.device) {
  const r = BY[id];
  if (!r) return '';
  if (device === 'ps' && r.pos && POS[r.pos] && POS[r.pos].word) return POS[r.pos].word;
  return name(id, device);
}
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
// a chip: the control drawn as a key cap, marked for the screen reader of the harness (data-door="key")
export const chip = (id, device = CTL.device) => `<kbd data-door="key" data-act="${esc(id)}">${esc(name(id, device))}</kbd>`;
// a direction on the move or steer row ({key.move:forward}): on the keys its own key, on a pad the stick
const DIRS = { forward: 0, left: 1, back: 2, right: 3 };
function dirName(id, dir, device = CTL.device) {
  const r = BY[id];
  if (!r || !(dir in DIRS)) return name(id, device);
  if (device !== 'keys') return name(id, device);
  const ks = r.key.split(' '); // 'W A S D' or 'A D'
  if (ks.length === 4) return ks[DIRS[dir]];
  if (ks.length === 2 && (dir === 'left' || dir === 'right')) return ks[dir === 'left' ? 0 : 1];
  return name(id, device);
}
// A binding that is not a verb book act but a lab's own (6.11.1 Reset, data/labs.json: { key, pad } as the door
// names them): its name per device, from the same position table
const DOOR_POS = { PadA: 'A', PadB: 'B', PadX: 'X', PadY: 'Y', PadLB: 'LB', PadRB: 'RB', PadLT: 'LT', PadRT: 'RT', PadBack: 'View', PadStart: 'Menu', PadLS: 'LS', PadRS: 'RS', PadUp: 'D-pad up', PadDown: 'D-pad down', PadLeft: 'D-pad left', PadRight: 'D-pad right' };
const BINDINGS = {};
export function addBinding(id, b) {
  BINDINGS[id] = b;
}
export function bindingName(id, device = CTL.device) {
  const b = BINDINGS[id];
  if (!b) return '';
  if (device === 'keys') return String(b.key || '').replace(/^Key/, '').replace(/^Digit/, '');
  const p = POS[DOOR_POS[b.pad]];
  return p ? (device === 'ps' ? p.ps : p.other || DOOR_POS[b.pad]) : '';
}
export const bindingChip = (id, device = CTL.device) => `<kbd data-door="key" data-bind="${esc(id)}">${esc(bindingName(id, device))}</kbd>`;
// Every chip on the page is named again for the device in hand (by the next frame: at the change itself)
function renameChips(device) {
  if (typeof document === 'undefined') return;
  for (const el of document.querySelectorAll('kbd[data-act], kbd[data-bind]')) {
    const id = el.dataset.act;
    const t = el.dataset.bind ? bindingName(el.dataset.bind, device) : el.dataset.dir ? dirName(id, el.dataset.dir, device) : el.dataset.n != null ? names(id, device)[+el.dataset.n] || '' : name(id, device);
    if (el.textContent !== t) el.textContent = t;
  }
}
heard.push(renameChips);
// Text with act tokens: "{key.use} to go in" names the control for the device. html: chips; else plain names.
// {key.use}, {key.move:forward} (a direction), {bind:lab.reset} (a lab's own binding)
const TOKEN = /\{((?:key\.[a-z_]+(?::[a-z]+)?)|(?:bind:[a-z._]+))\}/g;
function tokenText(tok, device, said) {
  if (tok.startsWith('bind:')) return bindingName(tok.slice(5), device);
  const [id, dir] = tok.split(':');
  if (!BY[id]) return null;
  if (dir) return dirName(id, dir, device);
  return said ? spoken(id, device) : name(id, device);
}
export function fill(text, { html = false, device = CTL.device, said = false } = {}) {
  if (html) return fillHTML(text, device);
  return String(text || '').replace(TOKEN, (m, tok) => {
    const t = tokenText(tok, device, said);
    // a name with a hyphen ("D-pad up") is never broken across two lines of a subtitle or a hint
    return t == null ? m : said ? t : t.replace(/-/g, '\u2011');
  });
}
// text with tokens, escaped, as html with chips (each chip renamed on a device change)
export const fillHTML = (text, device = CTL.device) => {
  const parts = String(text || '').split(TOKEN);
  return parts
    .map((p, i) => {
      if (!(i % 2)) return esc(p);
      if (p.startsWith('bind:')) return bindingChip(p.slice(5), device);
      const [id, dir] = p.split(':');
      if (!BY[id]) return esc('{' + p + '}');
      if (dir) return `<kbd data-door="key" data-act="${esc(id)}" data-dir="${esc(dir)}">${esc(dirName(id, dir, device))}</kbd>`;
      return chip(id, device);
    })
    .join('');
};

// ---------- the binding ----------
// Each act the game binds, by context, with the verb book row it comes from. The keys and the pad button are the
// row's; nothing here names a control. also: keyboard codes kept beside the book's key for an act the old prototype
// bound there and a measure still presses (the playtester's fists, J and U; B4 rebuilds the fight), never drawn.
export const ACTS = [
  // on foot
  { act: 'use', context: 'foot', row: 'key.use' },
  { act: 'pick', context: 'foot', row: 'key.pick' },
  { act: 'front up', context: 'foot', row: 'key.grab' },
  { act: 'coat on or off', context: 'foot', row: 'key.hands' },
  { act: 're-centre the camera', context: 'foot', row: 'key.recentre' },
  { act: 'run', context: 'foot', row: 'key.run' },
  { act: 'walk slowly', context: 'foot', row: 'key.slow_walk' },
  { act: 'wait', context: 'foot', row: 'key.wait' },
  { act: 'the Ledger', context: 'foot', row: 'key.ledger' },
  { act: 'pause', context: 'all', row: 'key.pause', also: ['KeyP'] },
  { act: 'the watch', context: 'foot', row: 'key.watch', also: ['KeyN'] },
  { act: 'torch', context: 'foot', row: 'key.torch', also: ['KeyI'], hold: true },
  { act: 'the paper map', context: 'foot', row: 'key.map', also: ['Comma'] },
  { act: 'stand about', context: 'foot', row: 'key.sit' },
  // how things stand: on the keys its own key; on a pad from the pause menu, as the verb book's report_line is
  { act: 'how things stand', context: 'foot', row: 'key.reading', pad: 'the pause menu' },
  // the pick, while it is up
  { act: 'pick: step its list', context: 'pick', row: 'key.pick_list' },
  { act: 'pick: shut it', context: 'pick', row: 'key.pick_close' },
  // at the wheel
  { act: 'get out', context: 'car', row: 'key.car_out' },
  { act: 'take the fare', context: 'car', row: 'key.car_fare' },
  { act: 'handbrake', context: 'car', row: 'key.car_handbrake' },
  { act: 'horn', context: 'car', row: 'key.car_horn' },
  { act: 'look behind', context: 'car', row: 'key.car_rear' },
  { act: 'the pick while driving', context: 'car', row: 'key.car_pick' },
  { act: 'the way again', context: 'car', row: 'key.car_way' },
  // the paper map, while it is open
  { act: 'close the map', context: 'map', row: 'key.map_close' },
  // fronting up (the fight's words, before blows)
  { act: 'step it up', context: 'fronting', row: 'key.strike', also: ['KeyJ'] },
  { act: 'walk away', context: 'fronting', row: 'key.fight_back_off' },
  { act: 'grab him', context: 'fronting', row: 'key.grab' }, // CS-35: a hand on his collar before any blow
  // B4f (Finish 6): the heavy strikes first, the guard and the slip are his before any blow as they are in one
  { act: 'heavy blow', context: 'fronting', row: 'key.fight_heavy', also: ['KeyU'] },
  { act: 'guard', context: 'fronting', row: 'key.fight_guard', also: ['KeyK'] },
  { act: 'slip', context: 'fronting', row: 'key.fight_slip' },
  { act: 'use', context: 'fronting', row: 'key.use' }, // CS-08: talk to the man pinned to a wall
  // blows
  { act: 'strike', context: 'fight', row: 'key.strike', also: ['KeyJ'] },
  { act: 'heavy blow', context: 'fight', row: 'key.fight_heavy', also: ['KeyU'] },
  { act: 'guard', context: 'fight', row: 'key.fight_guard', also: ['KeyK'] },
  { act: 'slip', context: 'fight', row: 'key.fight_slip' },
  { act: 'grab what is to hand', context: 'fight', row: 'key.grab' },
  { act: 'use', context: 'fight', row: 'key.use' }, // CS-08: talk to the man pinned to a wall
  { act: 'weapon out', context: 'fight', row: 'key.weapon_draw' },
  { act: 'walk away', context: 'fight', row: 'key.fight_back_off' },
  { act: 'finish a man who is down', context: 'fight, a man down', row: 'key.fight_finish' },
  // a talk
  { act: 'suggested lines', context: 'talk', row: 'key.talk_suggested' },
  { act: 'own words', context: 'talk', row: 'key.talk_type' },
  { act: 'choose a line', context: 'talk', row: 'key.talk_choose' },
  { act: 'say it', context: 'talk', row: 'key.talk_say' },
  { act: 'leave', context: 'talk', row: 'key.talk_leave', also: ['Escape'] },
  { act: 'the Ledger slip', context: 'talk', row: 'key.talk_turn', also: ['F2'] },
  // the Ledger
  { act: 'turn the pages', context: 'ledger', row: 'key.ledger_part' },
  { act: 'find', context: 'ledger', row: 'key.ledger_find' },
  { act: 'close', context: 'ledger', row: 'key.ledger_close', also: ['Escape'] },
  { act: 'move along the lines', context: 'ledger', row: 'key.ledger_move' },
  // menus and boxes
  { act: 'move', context: 'menu', row: 'key.menu_move' },
  { act: 'choose', context: 'menu', row: 'key.menu_select' },
  { act: 'back', context: 'menu', row: 'key.menu_back', also: ['Escape'] },
];
// how long the strike is held to finish a man who is down ("held 2 s", the verb book's own words)
export const FINISH_HELD_S = Number(((BY['key.fight_finish'] || {}).bookKeys || '').match(/held (\d+(?:\.\d+)?) s/)?.[1] || 2);
// Does a keyboard code (or Mouse0/1/2) reach this row's act?
export function keyIs(code, id, act) {
  const r = BY[id];
  if (!r) return false;
  if (r.codes.includes(code)) return true;
  const a = act && ACTS.find((x) => x.row === id && x.act === act);
  return !!(a && a.also && a.also.includes(code));
}
// B4f (Finish 1; AX-05, data/ui-text.json ax.hold_as_tap): a control that acts while it is held. By default the act lasts
// as long as the hold; with Settings' Holds as taps one press starts it and the next stops it (a row's toggle_alternative).
// down: is the control down now. Answers whether the act is on; live false (he is not free to do it) lets a toggle go.
const HELD = {};
export function heldAct(id, down, asTap, live = true) {
  const h = HELD[id] || (HELD[id] = { was: false, on: false });
  if (!asTap) h.on = down;
  else if (!live) h.on = false;
  else if (down && !h.was) h.on = !h.on;
  h.was = down;
  return h.on && live;
}
export function dropHeldActs() {
  for (const id in HELD) HELD[id].on = false;
}
// The pad button index of a row (null for a stick or a menu's own reading)
export const button = (id) => (BY[id] ? BY[id].button : null);
// Every act bound, each with the key and the pad control its row gives (O4 reads this; so does the playtester)
export function bound() {
  return ACTS.map((a) => {
    const r = BY[a.row];
    return { act: a.act, context: a.context, row: a.row, key: r ? r.key : null, pad: a.pad || (r ? r.pos || r.bookPad : null), hold: a.hold != null ? a.hold : r ? r.hold : false };
  });
}
