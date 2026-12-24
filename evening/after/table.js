// Evenings side by side, on one leaf of the cash book: a column for each, a line for each door. As long as two of them
// did the same, one entry stands for both; where they part, the red line between them begins and does not end again.
import { ROWS, arrange, partsAt, parted, told, only, none } from './sides.js';
import { el, u, wet, leaf, page, rulesOf, PITCH, TOP, RULES } from './leaf.js';

const LEFT = 292, RIGHT = 1846;
// What goes first when the leaf is too short for all of it.
const LEAST = ['line', 'fare', 'names', 'watch', 'law'];
export function tableLeaves(book, evenings, unit) {
  const cols = arrange(evenings.slice(-6)), n = cols.length, wide = (RIGHT - LEFT) / n, long = n <= 3, folio = 70;
  const L = leaf(book, [LEFT - 14]), a = page(L, 'left', folio);
  page(L, 'right', folio + 1);
  a.head.remove();
  const heads = cols.map((c, i) => {
    const h = wet(el('div', 'after-head after-name', c.name));
    h.style.cssText = 'left:' + u(LEFT + i * wide) + ';right:auto;width:' + u(wide - 16) + ';overflow:hidden;text-overflow:ellipsis';
    L.append(h);
    return h;
  });
  const box = el('div');
  box.style.cssText = 'position:absolute;left:0;right:0;top:' + u(TOP) + ';bottom:0;font-size:' + u(n > 5 ? 30 : n > 3 ? 32 : 35);
  L.append(box);
  let rows = ROWS.filter((r) => r.id !== 'want' && cols.some((c) => c.cells[r.id].text));
  const cells = [];
  const draw = () => {
    box.replaceChildren();
    cells.length = 0;
    let at = 0;
    const tops = [];
    for (const r of rows) {
      const head = el('div', 'after-line', r.head);
      head.style.cssText = 'font-size:' + u(29) + ';position:absolute;left:' + u(40) + ';width:' + u(LEFT - 62) + ';top:calc(var(--pitch) * ' + at + ')';
      box.append(wet(head));
      let most = rulesOf(head, unit);
      for (let i = 0; i < n;) {
        let k = i + 1;
        const c = cols[i].cells[r.id], here = rows.indexOf(r);
        // one entry for as many as have not parted yet and have the same to show
        while (k < n && (cols[k].cells[r.id].text === c.text || (c.shared && cols[k].cells[r.id].shared === c.shared)) && !cols.slice(i, k).some((x, j) => { const p = partsAt(cols[i + j], cols[i + j + 1], rows); return p >= 0 && p < here; })) k += 1;
        const many = k - i > 1, same = cols.slice(i, k).every((x) => x.cells[r.id].long === c.long), e = el('div', 'after-line ink', many ? (same ? c.long : c.shared) : long ? c.long : c.text);
        e.style.cssText = 'position:absolute;left:' + u(LEFT + i * wide) + ';width:' + u((k - i) * wide - 34) + ';top:calc(var(--pitch) * ' + at + ')';
        if (many && c.text) { // in the middle, with a line to either side: it stands for all of them
          e.replaceChildren(el('i', 'after-through'), el('span', '', e.textContent), el('i', 'after-through'));
        }
        box.append(wet(e));
        if (c.text) most = Math.max(most, rulesOf(e, unit));
        cells.push({ e, row: r.id, from: i, to: k - 1 });
        i = k;
      }
      tops.push(at);
      at += most;
    }
    return { tops, used: at };
  };
  let d = draw();
  for (const id of LEAST) {
    if (d.used <= RULES) break;
    rows = rows.filter((r) => r.id !== id);
    d = draw();
  }
  // the red lines: across all who came as far together, and down between the two who part there
  const forks = {};
  for (let i = 0; i + 1 < n; i++) {
    const p = partsAt(cols[i], cols[i + 1], rows);
    if (p < 0) continue;
    const line = el('div', 'after-parts'), y = 'calc(var(--pitch) * ' + d.tops[p] + ' - var(--u) * 7)';
    line.style.cssText = 'left:' + u(LEFT + (i + 1) * wide - 16) + ';top:' + y;
    box.append(line);
    let from = i, to = i + 1;
    while (from > 0) { const q = partsAt(cols[from - 1], cols[from], rows); if (q >= 0 && q < p) break; from -= 1; }
    while (to + 1 < n) { const q = partsAt(cols[to], cols[to + 1], rows); if (q >= 0 && q < p) break; to += 1; }
    if (forks[p + '.' + from]) continue;
    forks[p + '.' + from] = true;
    const fork = el('div', 'after-fork');
    fork.style.cssText = 'left:' + u(LEFT + from * wide - 4) + ';width:' + u((to - from + 1) * wide - 22) + ';top:' + y;
    box.append(fork);
  }
  // ---------- what there is to talk about ----------
  const blocks = parted(cols), o = only(cols), z = none(cols), flat = [];
  const L2 = leaf(book), l = page(L2, 'left', folio + 2), r = page(L2, 'right', folio + 3);
  l.head.append(wet(el('span', '', blocks.some((x) => x[0].head) ? 'The same eyes' : 'The same street')));
  const put = (body, list, room) => {
    let used = 0;
    for (const s of list) {
      const e = s === null ? el('div', 'after-gap') : s.sub ? subhead(s.sub) : s.head ? subhead(s.text) : wet(el('div', 'after-line ' + (s.ink || 'ink'), s.text));
      body.append(e);
      const h = rulesOf(e, unit);
      if (used + h > room) {
        e.remove();
        break;
      }
      used += h;
    }
    return used;
  };
  for (const b of blocks) flat.push(...(flat.length ? [null] : []), ...b);
  put(l.body, flat, RULES);
  // what each of them told Ron; then what only one of them did, one each before anybody has a second; then the hints
  const taken = {}, fair = [], hints = pick(z, cols, 3);
  let ron = null, some = null;
  for (let round = 0; round < 3; round++) for (const s of o) if (!fair.includes(s) && (taken[s.d.i] || 0) === round) { fair.push(s); taken[s.d.i] = round + 1; }
  r.head.append(wet(el('span', '', 'What you told Ron')));
  // whole sentences while the page has room for them; then fewer of the rest; then the sentences cut short
  for (const [most, many] of [[120, 6], [120, 4], [92, 3], [46, 4], [46, 2]]) {
    ron = told(cols, most);
    some = fair.slice(0, many);
    const list = [...ron, ...(some.length ? [null, { sub: 'Only one of you' }, ...some] : []), ...(hints.length ? [null, { sub: 'Still there' }, ...hints] : [])];
    r.body.replaceChildren();
    if (put(r.body, list, 99) <= RULES) break;
  }
  return { cols, rows, cells, heads, wide, parted: blocks, told: ron, only: o, none: z, shown: { only: some, none: hints }, leaves: [{ l: L, title: 'Side by side' }, { l: L2, title: 'The same eyes' }] };
}
const subhead = (t) => {
  const s = el('div', 'after-sub');
  s.append(el('span', '', t));
  return wet(s, t.length);
};
// Some hints of all there are: which ones goes by the evenings, so that the same table always shows the same.
function pick(list, cols, most) {
  const n = cols.reduce((k, c) => k + (c.F.S.seed || 0), 0);
  return list.map((s, i) => ({ s, k: (i * 7 + n) % (list.length || 1) })).sort((a, b) => a.k - b.k).slice(0, most).map((x) => x.s);
}
