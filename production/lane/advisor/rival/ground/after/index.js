// The way in: showEnd(root, evening, others) and showTable(root, evenings). JOIN.md says how the game calls them.
// Both draw into root and nothing outside it, take the keys and the pad while they are open, and hand back
//   { next, close() }   next: a promise of { what: 'new', name } or { what: 'back' }.
import { css } from './style.js';
import { FONTS } from './fonts.js';
import { el, writes } from './leaf.js';
import { endLeaves } from './end.js';
import { tableLeaves } from './table.js';
import { hears } from './pad.js';
import { asks } from './name.js';
import * as store from './store.js';
export { begun, noted } from './record.js';
export { store };

function room(root) {
  const doc = root.ownerDocument;
  if (!doc.getElementById('after-style')) {
    const s = doc.createElement('style');
    s.id = 'after-style';
    s.textContent = css(FONTS);
    doc.head.append(s);
  }
  root.replaceChildren();
  const box = el('div', 'after'), r = el('div', 'after-room'), book = el('div', 'after-book'), slip = el('div', 'after-slip');
  r.append(book);
  box.append(r, slip);
  root.append(box);
  return { box, room: r, book, slip };
}
const ready = (doc) => (doc.fonts ? Promise.all([doc.fonts.load("33px 'after hand'"), doc.fonts.load("24px 'after type'")]).catch(() => null) : Promise.resolve());

// What both have: leaves that are turned, a slip that says what the buttons do, and one way out.
function opens(root, draw, o) {
  const win = root.ownerDocument.defaultView, doc = root.ownerDocument, R = room(root), H = { root, at: 0 };
  let done, writer = null, asking = null, unit = 0, seen = {}, timer = null;
  H.next = new Promise((r) => { done = r; });
  const show = (i) => {
    if (writer) writer.finish();
    H.at = Math.max(0, Math.min(H.D.leaves.length - 1, i));
    H.D.leaves.forEach((x, k) => { x.l.hidden = k !== H.at; });
    writer = seen[H.at] || o.dry ? null : writes(H.D.leaves[H.at].l);
    if (!writer) for (const e of H.D.leaves[H.at].l.querySelectorAll('.after-wet')) e.classList.replace('after-wet', 'after-dry');
    seen[H.at] = true;
    slip();
  };
  const lay = () => {
    R.book.replaceChildren();
    unit = R.book.getBoundingClientRect().width / 1860;
    if (!unit) return; // not on the screen yet: laid when it is
    H.D = draw(R.book, unit);
    for (const x of H.D.leaves) {
      x.l.hidden = true;
      x.l.style.visibility = '';
    }
    show(H.at);
    if (o.laid) o.laid(H);
  };
  const slip = () => {
    if (asking) return;
    const pad = ears && ears.device === 'pad', list = o.slip(H, pad);
    R.slip.replaceChildren(...list.map(([k, p, text, run]) => {
      const b = el('button', '', (pad ? p : k) + '  ' + text);
      b.type = 'button';
      b.tabIndex = -1;
      b.onclick = run;
      return b;
    }));
  };
  H.slip = slip;
  H.show = show;
  H.turn = (by) => {
    if (writer && !writer.done) return void writer.finish();
    if (H.D.leaves[H.at + by]) show(H.at + by);
  };
  H.finish = () => (writer && !writer.done ? (writer.finish(), true) : false);
  // deaf from here on: it has been left for another page, or is over
  H.leave = () => {
    ears.stop();
    win.removeEventListener('resize', again);
    if (watch) watch.disconnect();
    clearTimeout(timer);
  };
  H.end = (result) => {
    H.leave();
    done(result);
  };
  H.close = () => {
    H.end({ what: 'back' });
    root.replaceChildren();
  };
  // a name is asked for on the slip, and nothing else is heard until it is given
  H.ask = (question, was) => new Promise((ok) => {
    if (H.finish()) void 0;
    asking = asks(R.slip, question, was, ears.device, (name) => {
      asking = null;
      slip();
      ok(name);
    });
  });
  let device = 'keys';
  const ears = hears(win, (what, e) => {
    if (e.device !== device) {
      device = e.device;
      slip();
    }
    if (asking) return asking.hears(what, e);
    if (what === 'key') return false;
    return o.hears(H, what);
  });
  const again = () => {
    clearTimeout(timer);
    timer = setTimeout(() => { if (H.D || !unit) { seen = Object.fromEntries((H.D ? H.D.leaves : []).map((x, i) => [i, true])); lay(); } }, 120);
  };
  win.addEventListener('resize', again);
  const watch = win.ResizeObserver ? new win.ResizeObserver(() => { const w = R.book.getBoundingClientRect().width / 1860; if (Math.abs(w - unit) > 0.002) again(); }) : null;
  H.ready = ready(doc).then(() => {
    lay();
    if (watch) watch.observe(R.box);
    return H;
  });
  H.R = R;
  return H;
}

// ---------- his evening is over ----------
export function showEnd(root, evening, others, options) {
  const o = options || {}, rest = () => (others || store.kept()).filter((e) => e !== evening && (!e.id || e.id !== evening.id));
  if (!evening.example && o.keep !== false && evening.state && evening.state.over) store.keep(evening);
  const H = opens(root, (book, unit) => endLeaves(book, evening, unit), {
    dry: o.dry,
    slip: (h) => {
      const last = h.at >= h.D.leaves.length - 1, l = [];
      if (!last) l.push(['Right', 'A', 'turn over', () => h.turn(1)]);
      if (h.at) l.push(['Left', 'LB', 'turn back', () => h.turn(-1)]);
      if (!evening.name) l.push(['Enter', 'A', 'write a name on it', () => names(h)]);
      if (rest().length) l.push(['T', 'X', 'side by side', () => sides(h)]);
      l.push(['N', 'Y', 'a new evening', () => fresh(h)]);
      if (!store.isKept() && !evening.example) l.push(['S', 'View', 'save it to a file, this browser keeps nothing', () => store.toFile(root.ownerDocument, [evening])]);
      return l;
    },
    hears: (h, what) => {
      if (what === 'right') h.turn(1);
      else if (what === 'left') h.turn(-1);
      else if (what === 'go') {
        if (h.finish()) return true;
        if (h.at < h.D.leaves.length - 1) h.turn(1);
        else if (!evening.name) names(h);
      } else if (what === 'up' || what === 'down') h.finish();
      else if (what === 'new') fresh(h);
      else if (what === 'table' && rest().length) sides(h);
      else if (what === 'save') store.toFile(root.ownerDocument, [evening]);
      else if (what === 'back') {
        if (o.back) h.close();
        else h.turn(-1);
      }
      return true;
    }
  });
  const names = (h) => h.ask('Whose evening was this?', '').then((n) => {
    evening.name = n;
    if (!evening.example && o.keep !== false) store.keep(evening);
    showAgain(h, showEnd(root, evening, others, Object.assign({}, o, { dry: true })));
  });
  const sides = (h) => showAgain(h, showTable(root, rest().concat(evening), { back: () => showEnd(root, evening, others, Object.assign({}, o, { dry: true })) }));
  const fresh = (h) => h.ask('Whose evening is it now?', '').then((n) => {
    h.end({ what: 'new', name: n });
    root.dispatchEvent(new root.ownerDocument.defaultView.CustomEvent('evening:new', { detail: { name: n }, bubbles: true }));
  });
  return H;
}
// One page gives way to the next: whoever waits for the first is told what comes of the last.
function showAgain(h, then) {
  h.leave();
  h.R.box.remove();
  then.next.then((r) => h.end(r));
}

// ---------- evenings side by side ----------
export function showTable(root, evenings, options) {
  const o = options || {}, list = evenings && evenings.length ? evenings : store.kept();
  let on = 0;
  const mark = (h) => h.D.heads.forEach((e, i) => e.classList.toggle('on', i === on));
  const H = opens(root, (book, unit) => tableLeaves(book, list, unit), {
    dry: o.dry,
    laid: mark,
    slip: (h) => {
      const l = [];
      l.push(h.at ? ['Up', 'LB', 'turn back', () => h.show(0)] : ['Down', 'RB', 'turn over', () => h.show(1)]);
      if (!h.at) l.push(['Enter', 'A', h.D.cols[on].name + '\'s pages', () => one(h)]);
      l.push(['N', 'Y', 'a new evening', () => fresh(h)]);
      l.push(['S', 'View', 'save them to a file', () => store.toFile(root.ownerDocument, list)]);
      if (o.back) l.push(['Esc', 'B', 'back', () => back(h)]);
      return l;
    },
    hears: (h, what) => {
      if (what === 'down' || (what === 'right' && h.at)) h.at ? h.finish() : h.turn(1);
      else if (what === 'up') h.turn(-1);
      else if (what === 'left' || what === 'right') {
        if (h.at) h.turn(what === 'left' ? -1 : 1);
        else {
          h.finish();
          on = (on + (what === 'left' ? -1 : 1) + h.D.cols.length) % h.D.cols.length;
          mark(h);
          h.slip();
        }
      } else if (what === 'go') { if (!h.finish()) h.at ? h.show(0) : one(h); }
      else if (what === 'new') fresh(h);
      else if (what === 'save') store.toFile(root.ownerDocument, list);
      else if (what === 'open') store.fromFile(root.ownerDocument).then((r) => { if (r.came) showAgain(h, showTable(root, store.kept(), o)); });
      else if (what === 'back') h.at ? h.show(0) : back(h);
      return true;
    }
  });
  const one = (h) => showAgain(h, showEnd(root, h.D.cols[on].e, list, { back: () => showTable(root, list, Object.assign({}, o, { dry: true })), dry: true, keep: false }));
  const back = (h) => { if (o.back) showAgain(h, o.back()); };
  const fresh = (h) => h.ask('Whose evening is it now?', '').then((n) => {
    h.end({ what: 'new', name: n });
    root.dispatchEvent(new root.ownerDocument.defaultView.CustomEvent('evening:new', { detail: { name: n }, bubbles: true }));
  });
  return H;
}
