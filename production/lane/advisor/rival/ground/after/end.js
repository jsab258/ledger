// The pages when his evening is over, in the order they are turned: what he did and who saw him; the account of it, across
// the fold; what nobody told him, and where it left him.
import { pages, HEADS } from './tell.js';
import { clock, pounds, sum } from './words.js';
import { el, u, wet, leaf, page, rulesOf, PITCH, TOP, RULES } from './leaf.js';

const X = { arcs: -4, time: 104, name: 252, how: 498, right: 990 };
const WIDTH = { when: 166, how: 146, took: 152, by: 236, sure: 150, hit: 240 };
const MID = 930; // the fold

export function endLeaves(book, evening, unit) {
  const P = pages(evening), leaves = [];
  // ---------- the first leaf ----------
  const first = leaf(book, [146, 716, 818]), l = page(first, 'left', 62), r = page(first, 'right', 63);
  l.head.append(wet(el('span', '', (P.name ? P.name + ', ' : '') + 'October 1990')));
  for (const [t, x] of [['in', 748], ['out', 842]]) {
    const h = wet(el('div', 'after-head after-small', t));
    h.style.cssText = 'left:' + u(x) + ';right:auto';
    first.append(h);
  }
  dayBook(l.body, P, unit);
  if (P.eyes.length) {
    r.head.append(wet(el('span', '', P.eyes[0][0].id === 'eyes.nobody' ? 'Who saw him' : 'The ones who saw him')));
    lay(r.body, P.eyes.map((line) => [paragraph(line), el('div', 'after-gap')]), unit, true);
  }
  leaves.push({ l: first, title: 'What he did' });
  // ---------- the account ----------
  if (P.main) leaves.push(P.wide ? wideLeaf(book, P, 64) : narrowLeaf(book, P, 64));
  // ---------- what nobody told him, and where it left him ----------
  const third = leaf(book), a = page(third, 'left', 66), b = page(third, 'right', 67), blocks = [];
  if (P.unseen.length) {
    a.head.append(wet(el('span', 'pencil', 'What nobody told him')));
    blocks.push(P.unseen.map(asLine));
  }
  const inFirst = !P.eyes.length && P.words.length;
  if (P.words.length && !inFirst) blocks.push([sub('What he told Ron'), ...P.words.map(asLine)]);
  if (inFirst) {
    r.head.append(wet(el('span', '', 'What he told Ron')));
    lay(r.body, [P.words.map(asLine)], unit);
  }
  lay(a.body, blocks, unit);
  b.head.append(wet(el('span', '', 'Where it left him')));
  const ends = P.left.map(asLine);
  lay(b.body, P.last ? [ends, [asLine(P.last)]] : [ends], unit);
  leaves.push({ l: third, title: 'Where it left him' });

  return { P, leaves };
}
const asLine = (s) => wet(el('div', 'after-line ' + s.ink, s.text));
// Several sentences on one person, each in its own ink.
function paragraph(line) {
  const e = el('div', 'after-line');
  line.forEach((s, i) => e.append(i ? ' ' : '', el('span', s.ink, s.text)));
  return wet(e);
}
const sub = (t) => {
  const s = el('div', 'after-sub');
  s.append(el('span', '', t));
  return wet(s, t.length);
};
// Blocks on a page while they fit, a line left free between them. What does not fit is left off from the end of a block,
// where the least of it stands, and a block of which only the heading would be there is left out.
function lay(body, blocks, unit, tight) {
  let used = 0;
  for (const b of blocks) {
    const start = used;
    if (used && !tight) {
      body.append(el('div', 'after-gap'));
      used += 1;
    }
    const put = [];
    for (const e of b) {
      body.append(e);
      const n = e.classList.contains('after-gap') ? 1 : rulesOf(e, unit);
      if (used + n > RULES) {
        e.remove();
        break;
      }
      used += n;
      put.push(e);
    }
    if (!put.length || (put.length === 1 && b.length > 1 && put[0].classList.contains('after-sub'))) {
      for (const e of put) e.remove();
      used = start;
    }
  }
  return used;
}

// ---------- the day book ----------
function dayBook(body, P, unit) {
  const F = P.F, rent = F.by.rent, have = P.book.reduce((n, l) => n + (l.in || 0) - (l.out || 0), 0);
  const row = (t, text, a, b, cls) => {
    const r = el('div', 'after-line after-day ' + (cls || ''));
    r.append(el('span', 't', t), el('span', '', text), el('span', '', a), el('span', '', b));
    return wet(r, text.length + 10);
  };
  const day = (t) => { const r = el('div', 'after-line after-day'); r.append(el('span'), el('span', 'after-dayname', t)); return wet(r, t.length); };
  const end = F.S.over && (F.D.rentpaid || F.D.rentshort) ? [row('', 'In his hand at the count', pounds(have), '', 'after-sumline')] : [];
  if (F.S.over && F.D.rentshort) end.push(row('', 'The rent is ' + sum(rent), '', ''));
  // the money is all there; of the rest as much as the page holds, the weightiest first
  let keep = P.book.slice();
  for (;;) {
    const list = [];
    let was = null;
    for (const l of keep) {
      const d = l.min >= 1440 ? 'Thursday 18' : 'Wednesday 17';
      if (d !== was) list.push(day(d));
      was = d;
      list.push(row(clock(l.min), l.text, l.in ? pounds(l.in) : '', l.out ? pounds(l.out) : ''));
    }
    body.replaceChildren(...list, ...end);
    if ([...body.children].reduce((n, e) => n + rulesOf(e, unit), 0) <= RULES) break;
    const least = keep.filter((l) => l.weight < 100).sort((a, b) => a.weight - b.weight)[0];
    if (!least) break;
    keep = keep.filter((l) => l !== least);
  }
  P.bookShown = keep;
}

// ---------- accounts ----------
// The left half of an account, on either page: the hour, who, and how it came to them, with the strokes down the margin.
function half(table, A, left, tight) {
  const at = {}, put = placer(table);
  let day = A.min >= 1440 ? 'Thu' : 'Wed';
  put(0, left + X.time, day + ' ' + clock(A.min), 'ink');
  put(0, left + X.name, A.deed.name, 'ink');
  put(0, left + X.how, A.deed.detail, 'ink');
  A.rows.forEach((r, i) => {
    const d = r.min >= 1440 ? 'Thu' : 'Wed';
    r.rule = i + 1;
    at[r.hold] = r;
    put(r.rule, left + X.time, (d !== day ? d + ' ' : '') + clock(r.min), r.ink);
    day = d;
    put(r.rule, left + X.name, r.name, r.ink);
    put(r.rule, left + X.how, r.detail, r.ink);
  });
  arcs(table, A.rows, at, tight, left + X.arcs);

  return at;
}
const placer = (table) => (rule, x, text, cls, w) => {
  const e = el('div', 'after-line ' + (cls || ''), text);
  e.style.cssText = 'position:absolute;left:' + u(x) + ';top:calc(var(--pitch) * ' + rule + ')' + (w ? ';width:' + u(w) : ';white-space:nowrap');
  table.append(wet(e));
  return e;
};
function paper(L) {
  const t = el('div');
  t.style.cssText = 'position:absolute;left:0;right:0;top:' + u(TOP) + ';bottom:0;font-size:' + u(31);
  L.append(t);
  return t;
}
function heads(a, P) {
  a.head.append(wet(el('span', '', P.main.title)));
  a.head.style.left = u(X.time);
  if (!P.name) return;
  const who = wet(el('div', 'after-head', P.name));
  who.style.cssText = 'left:auto;right:' + u(40);
  a.p.append(who);
}
function key(table, pencil, red) {
  if (!pencil && !red) return;
  const k = el('div', 'after-line after-key');
  k.append(el('span', 'pencil', pencil ? 'In pencil: what nobody told Frank.' : ''), el('span', 'red', red ? 'In red: what was not so.' : ''));
  k.style.cssText = 'position:absolute;left:' + u(X.time) + ';top:' + u(RULES * PITCH - 1);
  table.append(wet(k));
}

function wideLeaf(book, P, folio) {
  const A = P.main, right = [];
  let x = X.right;
  for (const c of A.cols) {
    right.push({ c, x });
    x += WIDTH[c];
  }
  const L = leaf(book, [X.time - 8, X.name - 8, X.how - 8, ...right.map((r) => r.x - 12)]), a = page(L, 'left', folio);
  page(L, 'right', folio + 1);
  heads(a, P);
  for (const r of right) {
    const h = wet(el('div', 'after-head after-small', HEADS[r.c]));
    h.style.cssText = 'left:' + u(r.x) + ';right:auto';
    L.append(h);
  }
  // a leaf holds so many rules; an evening with more to it is written a little closer
  const need = A.rows.length + 1 + 1 + 2, tight = Math.min(1, RULES / need), table = paper(L), put = placer(table);
  L.style.setProperty('--pitch', u(PITCH * tight));
  half(table, A, 0, tight);
  for (const r of right) {
    put(0, r.x, A.truth[r.c], 'ink');
    let above = A.truth[r.c], redAbove = false;
    for (const row of A.rows) {
      const c = row.cells[r.c];
      if (!c || !c.text) continue;
      // the same as stands above it is not written out again
      const ditto = c.text === above && !c.was && !!c.wrong === redAbove, e = put(row.rule, r.x + (ditto ? 34 : 0), ditto ? '"' : '', c.wrong ? 'red' : row.ink);
      if (c.was) e.append(el('s', '', c.was), ' ');
      if (!ditto) e.append(c.text);
      above = c.text;
      redAbove = !!c.wrong;
    }
  }
  const foot = Math.max(A.rows.length + 2, Math.floor(RULES / tight) - 2);
  for (const s of A.foot) put(foot, X.time, s.text, s.ink, 800);
  if (A.told) put(foot, X.right, A.told.text, A.told.ink, 836);
  key(table, A.rows.some((r) => r.ink === 'pencil'), A.rows.some((r) => right.some((q) => r.cells[q.c] && r.cells[q.c].wrong)));
  return { l: L, title: A.title };
}
// Two accounts, a page each, where nothing was broken.
function narrowLeaf(book, P, folio) {
  const two = !!P.second, downs = [X.time - 8, X.name - 8, X.how - 8], L = leaf(book, two ? downs.concat(downs.map((x) => MID + 14 + x)) : downs), a = page(L, 'left', folio), b = page(L, 'right', folio + 1), table = paper(L), put = placer(table);
  heads(a, P);
  half(table, P.main, 0, 1);
  for (const s of P.main.foot) put(P.main.rows.length + 2, X.time, s.text, s.ink, 800);
  if (two) {
    b.head.append(wet(el('span', '', P.second.title)));
    b.head.style.left = u(X.time + 14);
    half(table, P.second, MID + 14, 1);
    for (const s of P.second.foot) put(P.second.rows.length + 2, MID + 14 + X.time, s.text, s.ink, 790);
  }
  key(table, P.main.rows.concat(two ? P.second.rows : []).some((r) => r.ink === 'pencil'), false);
  return { l: L, title: P.main.title };
}
// From the telling it came from to the telling it became: a stroke of the pen down the margin.
function arcs(table, rows, at, tight, left) {
  const NS = 'http://www.w3.org/2000/svg', svg = document.createElementNS(NS, 'svg'), mid = 24;
  svg.setAttribute('class', 'after-arcs');
  svg.setAttribute('viewBox', '0 0 100 1000');
  svg.style.cssText = 'left:' + u(left) + ';width:' + u(100) + ';height:' + u(1000);
  for (const r of rows) {
    const from = r.fromHold && at[r.fromHold] ? at[r.fromHold] : r.from ? rows.filter((x) => x.who === r.from && x.rule < r.rule).pop() : null;
    if (!from || from.rule >= r.rule) continue;
    const y1 = from.rule * PITCH * tight + mid, y2 = r.rule * PITCH * tight + mid, reach = Math.min(66, 14 + (r.rule - from.rule) * 5.6), p = document.createElementNS(NS, 'path');
    p.setAttribute('d', 'M 100 ' + y1 + ' C ' + (100 - reach * 1.32) + ' ' + (y1 + 4) + ', ' + (100 - reach * 1.32) + ' ' + (y2 - 6) + ', 100 ' + y2 + ' m -9 -6 l 9 6 l -10 4');
    p.setAttribute('stroke', r.ink === 'pencil' ? 'var(--pencil)' : 'var(--ink)');
    svg.append(p);
  }
  table.append(wet(svg, 40));
}
