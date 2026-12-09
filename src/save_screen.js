// Builds: 6.4 AX-07 AX-06 (the save and load screens: eight slots of the player's own, each with its picture, the
// game day and hour, the place and his rung in words; the three rotating autosaves; a question before a save is
// replaced, deleted or loaded over play). The words are data/ui-text.json's (save_slots, menus). This file draws
// the pages and says what a line shows; the storage is src/saving.js, the acts are src/main.js's.
import { esc } from './util.js';
import { num } from './game/data.js';
import UI_TEXT from '../data/ui-text.json' with { type: 'text' };

const UI = JSON.parse(UI_TEXT);
const W = UI.save_slots,
  L = W.labels,
  B = UI.menus.buttons;
const idText = (list, id) => ((list || []).find((r) => r.id === id) || {}).text || '';
const CONFIRM = (id) => (UI.menus.confirms || []).find((r) => r.id === id) || { text: '' };
export const SAVE_TITLE = idText(UI.menus.pause.items, 'menu.pause.save') || 'Save game',
  LOAD_TITLE = idText(UI.menus.pause.items, 'menu.pause.load') || 'Load game';
const MIN_A_DAY = num('clock.game_minutes_per_day');
const two = (n) => String(n).padStart(2, '0');
const fill = (s, o) => String(s).replace(/\{(\w+)\}/g, (m, k) => (o[k] === undefined ? m : o[k]));

// The game's day and hour of a save (save_slots.game_date_format, "Mon 15 Oct, 14:20"). The week begins on
// Monday 15 October 1990 (tune.json date.*): the day of the month and the month's word follow the calendar.
export function gameDate(t) {
  const d = Math.floor(t / MIN_A_DAY),
    m = Math.floor(t % MIN_A_DAY),
    per = num('clock.game_minutes_per_hour');
  const date = new Date(Date.UTC(num('date.week_starts_year'), num('date.week_starts_month') - 1, num('date.week_starts_day') + d));
  return fill(W.game_date_format, {
    weekday: W.weekday_words[d % W.weekday_words.length],
    day: date.getUTCDate(),
    month: W.month_words[date.getUTCMonth() - (num('date.week_starts_month') - 1)] || '',
    hh: two(Math.floor(m / per)),
    mm: two(m % per),
  });
}
// When the save was made, by the player's own clock (save_slots.real_time_format, "24 Nov 2026, 10:42").
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
export function realTime(at) {
  if (!at) return '';
  const d = new Date(at);
  return fill(W.real_time_format, { day: d.getDate(), month: MONTHS[d.getMonth()], year: d.getFullYear(), hh: two(d.getHours()), mm: two(d.getMinutes()) });
}
// His rung in words, never as a number (save_slots.rung_words, no_numbers).
export function rungWords(rung, first) {
  const row = W.rung_words.find((r) => r.rung === rung) || W.rung_words[0];
  return fill(row.text, { first });
}
function lineOf(meta) {
  if (!meta) return esc(L.empty);
  if (meta.bad) return esc(L.corrupt);
  const line = fill(L.line, { game_date: gameDate(meta.t), place: meta.place || '', rung: meta.rung || '' })
    .replace(/( · )+$/, '')
    .replace(/ ·  · /, ' · ');
  return `${esc(line)}<br><small>${esc(fill(L.saved, { real_time: realTime(meta.at) }))}</small>`;
}
const pic = (meta) => (meta && meta.pic ? `<img class="savepic" src="${esc(meta.pic)}" alt="">` : '<span class="savepic"></span>');

// mode 'save': the eight slots, each a place to save into. mode 'load': the autosaves and the filled slots.
// list: saving.js listSaves(). note: a line said under the list (Saved., Loaded., No saves yet.).
export function savesHTML(mode, list, note = '') {
  const rows = [];
  if (mode === 'load')
    for (const a of list.autos) {
      const name = fill(L.autosave, { n: a.n }) + (a.newest ? ' (' + L.newest + ')' : '');
      const ok = a.meta && !a.meta.bad;
      rows.push(
        `<div class="saverow">${pic(a.meta)}<button class="btn alt" data-act="savepick" data-arg="auto:${a.n}" ${ok ? '' : 'disabled'}><b>${esc(name)}</b><br>${lineOf(a.meta)}</button></div>`,
      );
    }
  for (const s of list.slots) {
    const name = fill(L.slot, { n: s.n });
    const ok = s.meta && !s.meta.bad;
    const can = mode === 'save' || ok;
    rows.push(
      `<div class="saverow">${pic(s.meta)}<button class="btn alt" data-act="savepick" data-arg="slot:${s.n}" ${can ? '' : 'disabled'}><b>${esc(name)}</b><br>${lineOf(s.meta)}</button>${
        s.meta ? `<button class="btn alt" data-act="savedel" data-arg="${s.n}">${esc(B.delete)}</button>` : ''
      }</div>`,
    );
  }
  const none = mode === 'load' && !list.autos.some((a) => a.meta) && !list.slots.some((s) => s.meta);
  return `<h1>${esc(mode === 'save' ? SAVE_TITLE : LOAD_TITLE)}</h1><div class="saves">${rows.join('')}</div><p id="saved">${esc(note || (none ? L.no_saves : ''))}</p><div class="row"><button class="btn" data-act="back" data-focus="1">${esc(B.back)}</button></div>`;
}
// The question before a save is replaced, deleted or loaded: No is in hand when it opens (AX-06: nothing
// destructive sits one press away).
export function confirmHTML(kind, name) {
  const c = CONFIRM(kind === 'replace' ? 'confirm.overwrite' : kind === 'delete' ? 'confirm.delete' : 'confirm.load');
  const yes = kind === 'replace' ? B.replace : kind === 'delete' ? B.delete : B.yes;
  return `<h1>${esc(name)}</h1><p>${esc(c.text)}</p><div class="row"><button class="btn" data-act="saveno" data-focus="1">${esc(B.no)}</button><button class="btn alt" data-act="saveyes">${esc(yes)}</button></div>`;
}
export const SAVE_WORDS = { saved: L.saved_done, loaded: L.load_done, corrupt: L.corrupt, slot: (n) => fill(L.slot, { n }), auto: (n) => fill(L.autosave, { n }) };
