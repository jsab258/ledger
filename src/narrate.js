// Builds: AX-09 (read menus aloud). A switch, off by default and offered on the first menu (main.js showTitle);
// with it on, the item in hand and its value, a new page's heading, and the Ledger's headings and lines are
// spoken through the system's speech voice as the player moves to them; a second switch reads the prompts in
// play. Every speech asked for is kept in SPOKEN, the menu walk's log (XAG 106: a focused item with no speech
// event fails). Nothing here reads or changes the week: it says what is already drawn (G24).
import { G } from './state.js';
import { num } from './game/data.js';
import { ON_OFF } from './ax_options.js';

export const SPOKEN = []; // { text, why: item | value | ledger | prompt | offer, at: real seconds played, voice }
const LOG_KEEPS = num('code.narrate.log_keeps');
const clean = (s) => String(s || '').replace(/\s+/g, ' ').trim();
// Says one thing now, over whatever was being said (the item in hand is never queued behind an old one). voice is
// whether a speech voice took it; a machine with none keeps the event and stays silent.
export function speak(text, why = 'item') {
  const t = clean(text);
  if (!t) return false;
  let voice = false;
  try {
    const synth = window.speechSynthesis;
    if (synth && typeof window.SpeechSynthesisUtterance === 'function') {
      synth.cancel();
      synth.speak(new window.SpeechSynthesisUtterance(t));
      voice = true;
    }
  } catch (e) {
    /* no speech voice here */
  }
  SPOKEN.push({ text: t, why, at: Math.round(G.played * 100) / 100, voice });
  if (SPOKEN.length > LOG_KEEPS) SPOKEN.splice(0, SPOKEN.length - LOG_KEEPS);
  return true;
}
// an element's words as written: where the page only draws them in capitals, the words themselves are said
function wordsOf(el) {
  let caps = false;
  try {
    caps = getComputedStyle(el).textTransform === 'uppercase';
  } catch (e) {
    /* not drawn */
  }
  if (!caps) return clean(el.innerText || el.textContent);
  const parts = [],
    walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  while (walk.nextNode()) parts.push(walk.currentNode.textContent);
  return clean(parts.join(' '));
}
// parts said one after another: a full stop between them where a part does not already end in one
const said = (parts) =>
  parts
    .filter(Boolean)
    .map((p, i, all) => (i < all.length - 1 && !/[.?!:]$/.test(p) ? p + '.' : p))
    .join(' ');
const isField = (el) => el.tagName === 'INPUT' || el.tagName === 'SELECT' || el.tagName === 'TEXTAREA';
// an item's name: a button's own words; a field's label without the field
function nameOf(el) {
  if (!isField(el)) return wordsOf(el);
  const lab = el.closest('label');
  if (lab) {
    let t = '';
    for (const n of lab.childNodes) if (n.nodeType === Node.TEXT_NODE) t += n.textContent;
    if (clean(t)) return clean(t);
  }
  return clean(el.getAttribute('aria-label') || el.getAttribute('placeholder') || '');
}
// an item's value: a switch on or off, a slider's number, a list's chosen line, a box's typed words
function valueOf(el) {
  if (!isField(el)) return '';
  if (el.type === 'checkbox') return el.checked ? ON_OFF[0] : ON_OFF[1];
  if (el.tagName === 'SELECT') return el.selectedIndex >= 0 ? clean(el.options[el.selectedIndex].text) : '';
  return clean(el.value);
}
const BOXES = '#book, #tmenu, #lbook, #talk, #dialog';
let pageTop = null; // the first element of the page last announced: a new page says its heading once
function itemWords(el) {
  const box = el.closest(BOXES);
  let head = '';
  if (box && box.firstElementChild !== pageTop) {
    pageTop = box.firstElementChild;
    if (box.id === 'tmenu') {
      const t = document.querySelector('#title .t');
      head = t ? clean(t.textContent) : '';
    } else {
      // the page's heading, and what it says before its first button (a question's words, "Paused.")
      const parts = [];
      for (const n of box.children) {
        if (n.querySelector('button, input, select') || n.matches('button, input, select')) break;
        if (/^(H1|H2|P)$/.test(n.tagName)) parts.push(clean(n.textContent));
      }
      head = said(parts);
    }
  }
  const name = nameOf(el),
    value = valueOf(el);
  return said([head, value ? name + ', ' + value : name]);
}
export function initNarration() {
  document.addEventListener('focusin', (e) => {
    const el = e.target;
    if (!G.settings.readMenus || !el || !el.closest || !el.closest(BOXES)) return;
    speak(itemWords(el), 'item');
  });
  // a value changed under the player's hand is said again with its new value
  const changed = (e) => {
    const el = e.target;
    if (!G.settings.readMenus || !el || !el.closest || !isField(el) || el.tagName === 'TEXTAREA' || el.type === 'text' || !el.closest(BOXES)) return;
    const words = nameOf(el) + ', ' + valueOf(el);
    if (SPOKEN.length && SPOKEN[SPOKEN.length - 1].text === words) return; // one change, one saying
    speak(words, 'value');
  };
  document.addEventListener('change', changed);
  document.addEventListener('input', changed);
}
// The Ledger works by a line in hand, not the page's focus: its part and page are said when they change, and
// the line in hand whenever it does (main.js drawLedger calls this after every drawing).
let ledgerHead = '',
  ledgerLine = null;
export function narrateLedger(el) {
  if (!G.settings.readMenus || !el) return;
  const text = (sel) => {
    const n = el.querySelector(sel);
    return n ? wordsOf(n) : '';
  };
  const head = [text('button.on[data-part]'), text('.lpg.on')].filter(Boolean).join(', '),
    line = text('.le.cur');
  if (head === ledgerHead && line === ledgerLine) return;
  const words = said([head !== ledgerHead ? head : '', line]);
  ledgerHead = head;
  ledgerLine = line;
  speak(words || head, 'ledger');
}
export function narrateLedgerShut() {
  ledgerHead = '';
  ledgerLine = null;
}
// The prompts in play (ax.read_prompts): said when the set of prompts on screen changes.
export function narratePrompts(list) {
  if (!G.settings.readPrompts || !list || !list.length) return;
  speak(said(list.map((p) => p.k + ', ' + p.t)), 'prompt');
}
