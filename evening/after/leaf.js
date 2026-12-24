// Paper: what the end page and the table are both drawn on. It lays lines on the stationer's rules, turns leaves, and
// writes a leaf out while one looks on. It knows nothing of the evening.
export function el(tag, cls, text) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text !== undefined && text !== null) e.textContent = text;
  return e;
}
export const u = (n) => 'calc(var(--u) * ' + n + ')';
// In parts of 1080: the height of a rule, where the first one lies, the height of the book.
export const PITCH = 44;
export const TOP = 66;
const HIGH = 990;
export const RULES = Math.floor((HIGH - TOP - 22) / PITCH); // how many lines a page holds

// One line of the page that is written on its own: it is wiped on from the left at the speed of a hand.
export function wet(e, chars) {
  e.classList.add('after-wet');
  e.dataset.chars = chars === undefined ? (e.textContent || '').length : chars;
  return e;
}
export function leaf(book, downs) {
  const l = el('section', 'after-leaf');
  l.append(el('div', 'after-lines'));
  for (const x of downs || []) {
    const d = el('div', 'after-down');
    d.style.left = u(x);
    l.append(d);
  }
  l.style.visibility = 'hidden'; // there to be measured; turn() shows it
  book.append(l);
  return l;
}
export function page(l, side, folio) {
  const p = el('div', 'after-page ' + side), head = el('div', 'after-head'), body = el('div', 'after-body');
  const f = el('div', 'after-folio', String(folio));
  f.style[side === 'left' ? 'left' : 'right'] = u(26);
  p.append(head, body, f);
  if (side === 'left') head.style.left = u(96);
  l.append(p);
  return { p, head, body };
}
// How many rules a line takes, once it is on the paper.
export const rulesOf = (e, unit) => Math.max(1, Math.round(e.getBoundingClientRect().height / (PITCH * unit)));

// Writes a leaf: every wet line in its order, one after the other. finish() has it all there at once.
export function writes(l, speed) {
  const list = [...l.querySelectorAll('.after-wet')];
  let done = false, timer = null, i = 0;
  const finish = () => {
    if (done) return;
    done = true;
    clearTimeout(timer);
    for (const e of list) {
      e.classList.remove('after-wet', 'after-writing');
      e.classList.add('after-dry');
    }
  };
  const next = () => {
    if (done) return;
    if (i >= list.length) return finish();
    const e = list[i++], t = Math.max(90, Number(e.dataset.chars) * (speed || 9));
    e.style.setProperty('--t', t + 'ms');
    e.classList.add('after-writing');
    e.classList.remove('after-wet');
    timer = setTimeout(next, t * 0.72);
  };
  next();
  return { finish, get done() { return done; } };
}
