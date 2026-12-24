// The page when his evening is over: leaves of the cash book, in the order they are turned.
import { pages, HEADS } from './tell.js';
import { clock, pounds, stamp } from './words.js';
import { el, u, wet, leaf, page, rulesOf, PITCH, TOP, RULES } from './leaf.js';

const X = { arcs: 34, time: 112, name: 254, how: 502, right: 990 };
const WIDTH = { when: 162, how: 140, took: 150, by: 244, sure: 150, hit: 230, sum: 260, words: 260 };

export function endLeaves(book, evening, unit) {
  const P = pages(evening), leaves = [];
  let folio = 62;
  // ---------- the first leaf: what became of it ----------
  if (P.main) leaves.push(accountLeaf(book, P, folio, unit));
  folio += 2;
  // ---------- what he did, and what went on without him ----------
  const second = leaf(book, [186, 712, 816]), l = page(second, 'left', folio), r = page(second, 'right', folio + 1);
  l.head.append(wet(el('span', '', (P.name ? P.name + ', ' : '') + 'Wednesday 17 October 1990')));
  dayBook(l.body, P, unit);
  r.head.append(wet(el('span', 'pencil', 'What he never knew')));
  const never = P.unseen.filter((x) => x.ink === 'pencil'), saw = P.unseen.filter((x) => x.ink !== 'pencil'), blocks = [];
  const block = (title, lines, cls) => {
    if (lines.length) blocks.push([sub(title, cls), ...lines]);
  };
  if (never.length) blocks.push(never.map(asLine));
  for (const w of P.words) block('What he said, and how it came back', w.map(asLine));
  block('Who kept quiet', P.quiet.map(asLine));
  block('What it cost him', P.cost.concat(saw, P.watch ? [P.watch] : []).map(asLine));
  if (P.going.length) {
    const line = (a, b, c, cls) => {
      const r = el('div', 'after-line after-round ' + cls);
      r.append(el('span', '', a), el('span', '', b), el('span', '', c));
      return wet(r, a.length + c.length);
    };
    blocks.push([sub('What else went round'), line('', 'of 11', 'the last to hear', 'ink after-small'), ...P.going.map((g) => line(g.title, String(g.n), g.last, g.ink))]);
  }
  if (!never.length) r.head.replaceChildren();
  lay(r.body, blocks, unit);
  leaves.push({ l: second, title: 'What he did' });
  folio += 2;
  for (let guard = 0; blocks.length && guard < 6; guard++) {
    const third = leaf(book), a = page(third, 'left', folio), b = page(third, 'right', folio + 1);
    folio += 2;
    lay(a.body, blocks, unit);
    if (blocks.length) lay(b.body, blocks, unit);
    leaves.push({ l: third, title: 'The rest' });
  }
  return { P, leaves };
}
const asLine = (s) => wet(el('div', 'after-line ' + s.ink, s.text));
const sub = (t, cls) => {
  const s = el('div', 'after-sub ' + (cls || ''));
  s.append(el('span', '', t));
  return wet(s, t.length);
};
// Whole blocks on a page while they fit; a block that begins and does not fit goes over to the next page from there.
function lay(body, blocks, unit) {
  let used = 0;
  while (blocks.length) {
    const b = blocks[0], probe = [];
    let n = 0;
    for (const e of b) {
      body.append(e);
      probe.push(rulesOf(e, unit));
      n += probe[probe.length - 1];
    }
    if (used + n <= RULES) {
      used += n;
      blocks.shift();
      if (used < RULES) {
        body.append(el('div', 'after-gap'));
        used += 1;
      }
      continue;
    }
    // too long for what is left of this page
    if (used > 0) {
      for (const e of b) e.remove();
      return;
    }
    let k = 0, m = 0;
    while (k < b.length && m + probe[k] <= RULES) m += probe[k++];
    for (const e of b.slice(k)) e.remove();
    blocks[0] = [b[0].cloneNode(true)].concat(b.slice(k));
    return;
  }
}

// ---------- the day book ----------
function dayBook(body, P, unit) {
  const F = P.F, rent = F.by.rent, have = P.book.reduce((n, l) => n + (l.in || 0) - (l.out || 0), 0), paid = F.D.rentpaid;
  const row = (t, text, a, b, cls) => {
    const r = el('div', 'after-line after-day ' + (cls || ''));
    r.append(el('span', 't', t), el('span', '', text), el('span', '', a), el('span', '', b));
    return wet(r, text.length + 10);
  };
  const end = [];
  if (F.S.over && (paid || F.D.rentshort)) {
    end.push(row('', 'In hand', pounds(have), '', 'after-sumline'));
    if (!paid) end.push(row('', 'Rent, eighteen pounds. Short', '', pounds(rent - have)));
  }
  const last = F.line('lastline');
  if (last) end.push(row('', last.fill && last.fill.words ? 'In Sheila\'s book for Wednesday: "' + last.fill.words.slice(0, 90) + '"' : 'Wednesday, in Sheila\'s book: left blank', '', ''));
  // the money is all there; of the rest as much as the page holds, the weightiest first
  let day = null;
  const make = (l) => {
    const d = l.min >= 1440 ? 'Thu' : 'Wed', t = (d !== day ? d + ' ' : '') + clock(l.min);
    day = d;
    return Object.assign(row(t, l.text, l.in ? pounds(l.in) : '', l.out ? pounds(l.out) : ''), { of: l });
  };
  let keep = P.book.slice();
  for (;;) {
    day = null;
    body.replaceChildren(...keep.map(make), ...end);
    const used = [...body.children].reduce((n, e) => n + rulesOf(e, unit), 0);
    if (used <= RULES) break;
    const least = keep.filter((l) => l.weight < 100).sort((a, b) => a.weight - b.weight)[0];
    if (!least) break;
    keep = keep.filter((l) => l !== least);
  }
  P.bookShown = keep;
}

// ---------- the account, across both pages ----------
function accountLeaf(book, P, folio, unit) {
  const A = P.main, right = [], F = P.F;
  let x = X.right;
  for (const c of A.cols) {
    right.push({ c, x });
    x += WIDTH[c];
  }
  const L = leaf(book, [X.time - 8, X.name - 8, X.how - 8, ...(A.cols.length ? right.map((r) => r.x - 12) : [])]), a = page(L, 'left', folio), b = page(L, 'right', folio + 1);
  a.head.append(wet(el('span', '', A.title)));
  a.head.style.left = u(X.time);
  if (P.name) {
    const who = wet(el('div', 'after-head', P.name));
    who.style.cssText = 'left:auto;right:' + u(40);
    a.p.append(who);
  }
  for (const r of right) {
    const h = wet(el('div', 'after-head', HEADS[r.c]));
    h.style.left = u(r.x);
    h.style.right = 'auto';
    h.style.fontSize = u(28);
    L.append(h);
  }
  // a leaf holds so many rules; an evening with more to it is written a little closer
  const need = 1 + A.rows.reduce((k, r) => k + (r.then ? 2 : 1), 0) + 1 + 3, tight = Math.min(1, RULES / need);
  L.style.setProperty('--pitch', u(PITCH * tight));
  const table = el('div');
  table.style.cssText = 'position:absolute;left:0;right:0;top:' + u(TOP) + ';bottom:0;font-size:' + u(31);
  L.append(table);
  // as it was, then everybody who has it, by the hour it first came to them
  let n = 0;
  const put = (rule, x, text, cls, chars) => {
    const e = el('div', 'after-line ' + (cls || ''), text);
    e.style.cssText = 'position:absolute;white-space:nowrap;left:' + u(x) + ';top:calc(var(--pitch) * ' + rule + ')';
    table.append(wet(e, chars));
    return e;
  };
  const did = { window: 'put the window in', blow: 'did it', want: 'said it, on the rank', crash: 'was driving', wire: 'pulled it out of the wall' }[A.kind];
  const own = F.event(A.account.events[0].id).by === 'frank';
  put(0, X.time, stamp(A.min), 'ink');
  put(0, X.name, own ? 'Frank' : 'Danny Cammack', 'ink');
  if (did && own) put(0, X.how, did, 'ink');
  for (const r of right) put(0, r.x, A.truth[r.c], 'ink');
  n = 1;
  let day = A.min >= 1440 ? 'Thu' : 'Wed';
  const at = {};
  for (const r of A.rows) {
    const d = r.min >= 1440 ? 'Thu' : 'Wed', k = r.ink;
    r.rule = n;
    at[r.who] = r;
    put(n, X.time, (d !== day ? d + ' ' : '') + clock(r.min), k);
    day = d;
    put(n, X.name, r.name, k);
    put(n, X.how, r.detail, k);
    for (const q of right) {
      const cell = r.cells[q.c];
      if (!cell || !cell.text) continue;
      const e = put(n, q.x, '', cell.wrong ? 'red' : k, cell.text.length);
      if (cell.was) e.append(el('s', '', cell.was), ' ');
      e.append(cell.text);
    }
    if (r.then) {
      const e = put(n + 1, X.how, r.then, k), over = e.scrollWidth / unit - (922 - X.how);
      if (over > 0) e.style.left = u(X.how - over);
    }
    n += r.then ? 2 : 1;
  }
  // from whose row to whose: a stroke of the pen down the margin
  const arcs = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  arcs.setAttribute('class', 'after-arcs');
  arcs.setAttribute('viewBox', '0 0 100 1000');
  arcs.style.cssText = 'width:' + u(100) + ';height:' + u(1000);
  const half = 24;
  A.arcs = [];
  for (const r of A.rows) {
    const from = r.from && at[r.from];
    if (!from || from.rule >= r.rule) continue;
    const y1 = from.rule * PITCH * tight + half, y2 = r.rule * PITCH * tight + half, reach = Math.min(70, 16 + (r.rule - from.rule) * 6.4), p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    p.setAttribute('d', 'M 106 ' + y1 + ' C ' + (106 - reach * 1.32) + ' ' + (y1 + 4) + ', ' + (106 - reach * 1.32) + ' ' + (y2 - 6) + ', 106 ' + y2 + ' m -9 -6 l 9 6 l -10 4');
    p.setAttribute('stroke', r.ink === 'pencil' ? 'var(--pencil)' : 'var(--ink)');
    p.dataset.from = r.from;
    p.dataset.to = r.who;
    arcs.append(p);
    A.arcs.push(p);
  }
  table.append(wet(arcs, 40));
  // under it: how many, and the tale as it came back to him
  const foot = Math.max(n + 1, Math.floor(RULES / tight) - 3);
  const wrap = (x, w, s, rule) => {
    const e = el('div', 'after-line ' + s.ink, s.text);
    e.style.cssText = 'position:absolute;left:' + u(x) + ';width:' + u(w) + ';top:calc(var(--pitch) * ' + rule + ')';
    table.append(wet(e));
  };
  for (const s of A.foot) wrap(X.time, 780, s, foot);
  if (A.told) wrap(X.right, 830, A.told, foot);
  const key = el('div', 'after-line after-key');
  key.append(el('span', 'pencil', 'In pencil: he was never told.'), el('span', 'red', A.rows.some((r) => right.some((q) => r.cells[q.c] && r.cells[q.c].wrong)) ? 'In red: not how it was.' : ''));
  key.style.cssText = 'position:absolute;left:' + u(X.time) + ';top:' + u(RULES * PITCH);
  if (A.rows.some((r) => r.ink === 'pencil')) table.append(wet(key));
  return { l: L, title: A.title, account: A, at, table };
}

