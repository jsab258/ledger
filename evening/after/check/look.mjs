// The page itself, in a browser: does every line lie on the paper, beside its neighbours and not over them?
//   node check/look.mjs [evenings]      needs Playwright and Chromium
// Also: keys, a game pad that is pretended, a store that will not store, a page with no store at all, a file out and in.
import { createRequire } from 'node:module';
import { chance, KIND_NAMES } from './chance.mjs';
const require = createRequire(import.meta.url);
let pw;
for (const at of ['playwright', '/opt/npm-tools/node_modules/playwright']) try { pw = pw || require(at); } catch (e) { /* the next one */ }
const many = Number(process.argv[2]) || 60, HERE = new URL('../after.html', import.meta.url).href, bad = [], fails = (t) => { bad.push(t); console.log('FAIL ' + t); };
const browser = await pw.chromium.launch(), errors = [];
const open = async (o, before) => {
  const c = await browser.newContext(Object.assign({ viewport: { width: 1920, height: 1080 } }, o || {})), p = await c.newPage();
  p.on('pageerror', (e) => errors.push(e.message));
  if (before) await p.addInitScript(before);
  await p.goto(HERE);
  await p.waitForFunction(() => window.after && window.after.now.D);
  return p;
};
// what lies over what, leaf by leaf
const measure = () => {
  const out = [], h = window.after.t, book = h.R.book.getBoundingClientRect(), unit = book.width / 1860;
  h.D.leaves.forEach((x, i) => {
    h.show(i);
    const boxes = [];
    for (const e of x.l.querySelectorAll('.after-line, .after-sub, .after-head')) {
      const parts = e.matches('.after-day, .after-round') ? [...e.children] : [e];
      for (const q of parts) {
        const r = document.createRange();
        r.selectNodeContents(q);
        const list = [...r.getClientRects()].filter((b) => b.width > 1);
        if (!list.length || !q.textContent.trim()) continue;
        for (const b of list) boxes.push({ t: q.textContent.trim().slice(0, 50), l: b.left, r: b.right, y: (b.top + b.bottom) / 2, e: q });
      }
    }
    for (const b of boxes) {
      if (b.r > book.right - 4 * unit) out.push(x.title + ' ' + i + ': over the edge of the book by ' + Math.round((b.r - book.right) / unit) + ': ' + b.t);
      if (b.y > book.bottom - 2 * unit) out.push(x.title + ' ' + i + ': under the foot of the page: ' + b.t);
      if (/undefined|null|NaN/.test(b.t)) out.push('not a word: ' + b.t);
    }
    for (let a = 0; a < boxes.length; a++) for (let c = a + 1; c < boxes.length; c++) {
      const A = boxes[a], B = boxes[c];
      if (A.e === B.e || Math.abs(A.y - B.y) > 14 * unit) continue;
      const over = Math.min(A.r, B.r) - Math.max(A.l, B.l);
      if (over > 3 * unit) out.push(x.title + ' ' + i + ': written over each other by ' + Math.round(over / unit) + ': ' + A.t + ' / ' + B.t);
    }
  });
  return { out, leaves: h.D.leaves.length };
};
const p = await open();
let leaves = 0, most = 0;
const evenings = [], kinds = {};
for (let i = 0; i < many; i++) {
  const e = chance(KIND_NAMES[i % KIND_NAMES.length], 9001 + i);
  e.name = ['Jo', 'Maximiliane', 'Ana Lucia', 'Bartholomew', 'Kim'][i % 5];
  evenings.push(e);
  const r = await p.evaluate(async ([e, f]) => { const a = window.after; if (a.t) a.t.close(); else { a.own = document.createElement('div'); a.own.style.cssText = 'position:fixed;inset:0'; document.body.append(a.own); } a.t = a.M.showEnd(a.own, e, [], { dry: true, keep: false }); await a.t.ready; return eval('(' + f + ')')(); }, [e, measure.toString()]);
  leaves += r.leaves;
  most = Math.max(most, r.leaves);
  for (const t of r.out) { const k = t.replace(/.*?: /, '').slice(0, 26); if (!(kinds[k] = (kinds[k] || 0) + 1) || kinds[k] < 3) fails(e.name + ' ' + i + ', ' + t); }
}
console.log(`${many} evenings, ${leaves} leaves, at most ${most} for one.`);
for (let n = 2; n <= 6; n++) for (let i = 0; i + n <= Math.min(many, 36); i += n) {
  const r = await p.evaluate(async ([l, f]) => { const a = window.after; a.t.close(); a.t = a.M.showTable(a.own, l, { dry: true }); await a.t.ready; return eval('(' + f + ')')(); }, [evenings.slice(i, i + n), measure.toString()]);
  for (const t of r.out) fails(n + ' side by side from ' + i + ', ' + t);
}
console.log('Tables of two to six of them laid.');
await p.context().close();

// ---------- keys and pad ----------
const text = (q) => q.evaluate(() => { const l = document.querySelector('.after-leaf:not([hidden])'); return l ? l.textContent : ''; });
const press = async (q, ...keys) => { for (const k of keys) { await q.keyboard.press(k); await q.waitForTimeout(130); } };
{
  const q = await open();
  await press(q, 'ArrowRight');
  await press(q, 'ArrowRight', 'Enter');
  if (!/Rita Welburn's window|Ron/.test(await text(q))) fails('Enter on a name does not open its pages');
  await press(q, 'ArrowRight', 'ArrowRight');
  if (!/Who kept quiet|Where it left him/.test(await text(q))) fails('Right does not turn to the last leaf');
  await press(q, 't');
  if (!/Rita's fare/.test(await text(q))) fails('T does not lead back to the table');
  await press(q, 'n');
  await q.keyboard.type('Zoë 2');
  await press(q, 'Enter');
  if ((await q.evaluate(() => window.after.asked)) !== 'Zoë 2') fails('the name of a new evening does not come through');
  await q.context().close();
}
{
  const q = await open({}, () => {
    const pad = { buttons: Array.from({ length: 17 }, () => ({ pressed: false, value: 0 })), axes: [0, 0, 0, 0] };
    pad.buttons[0] = { pressed: true, value: 1 }; // still held from the game
    window.pad = pad;
    navigator.getGamepads = () => [pad];
  });
  const b = async (n) => { await q.evaluate((n) => { window.pad.buttons[n] = { pressed: true, value: 1 }; }, n); await q.waitForTimeout(90); await q.evaluate((n) => { window.pad.buttons[n] = { pressed: false, value: 0 }; }, n); await q.waitForTimeout(90); };
  await q.waitForTimeout(200);
  if (!/Rita's fare/.test(await text(q))) fails('a button held when the page opens is taken for a press');
  await q.evaluate(() => { window.pad.buttons[0] = { pressed: false, value: 0 }; });
  await q.waitForTimeout(90);
  await b(0); // writes it out
  await b(0); // opens the first
  if (/Rita's fare/.test(await text(q))) fails('A does not open an evening');
  await b(5);
  if (!/October 1990/.test(await text(q))) fails('RB does not turn over');
  if (!/^A {2}turn|^LB|RB|A {2}/.test(await q.evaluate(() => document.querySelector('.after-slip').textContent))) fails('the slip does not name the buttons of the pad');
  await b(3);
  await b(0); await b(15); await b(15); await b(0); // two letters
  await b(9);
  if ((await q.evaluate(() => window.after.asked)) !== 'Ac') fails('a name cannot be written with the pad: ' + await q.evaluate(() => window.after.asked));
  await q.context().close();
}
// ---------- what is kept ----------
const over = evenings.find((e) => e.state.over);
const keeps = (q, e) => q.evaluate(async (e) => { const M = window.after.M, a = M.store.keep(JSON.parse(JSON.stringify(e))), t = M.store.asText(M.store.kept()); return { a, n: M.store.kept().length, sure: M.store.isKept(), again: M.store.fromText(t).came, bad: M.store.fromText('{"evenings":[{"x":1},null]}').came, junk: M.store.fromText('not json').came }; }, e);
{
  const q = await open(), r = await keeps(q, over);
  await q.reload();
  await q.waitForFunction(() => window.after && window.after.now.D);
  const n = await q.evaluate(() => window.after.M.store.kept().length);
  if (!r.a || n !== 1 || r.again || r.bad || r.junk) fails('an evening is not kept over a reload: ' + JSON.stringify([r, n]));
  await q.context().close();
}
for (const [what, before] of [['throws when asked for', () => Object.defineProperty(window, 'localStorage', { get() { throw new Error('no'); } })], ['is not there', () => Object.defineProperty(window, 'localStorage', { value: null })], ['is full', () => { Storage.prototype.setItem = () => { throw new Error('full'); }; }], ['holds rubbish', () => { try { localStorage.setItem('ledger-evenings-kept-1', '{{{'); } catch (e) { /* as it is */ } }]]) {
  const q = await open({}, before), r = await keeps(q, over);
  if (r.n !== 1 || (what !== 'holds rubbish' && r.sure)) fails('a store that ' + what + ': ' + JSON.stringify(r));
  const s = await q.evaluate(async (e) => { const a = window.after, own = document.createElement('div'); own.style.cssText = 'position:fixed;inset:0'; document.body.append(own); const h = a.M.showEnd(own, e, []); await h.ready; return own.querySelector('.after-slip').textContent; }, over);
  if (what !== 'holds rubbish' && !/save it to a file/.test(s)) fails('a store that ' + what + ' is not said on the slip: ' + s);
  await q.context().close();
}
{
  const q = await open(), down = q.waitForEvent('download');
  await press(q, 'Enter', 's');
  const f = await (await down).path(), { readFileSync } = await import('node:fs');
  if (JSON.parse(readFileSync(f, 'utf8')).evenings.length !== 6) fails('the file does not hold the six');
  await q.context().close();
}
// ---------- both screens ----------
for (const [w, h] of [[3440, 1440], [1920, 1080], [1280, 720], [2560, 1600]]) {
  const q = await open({ viewport: { width: w, height: h } }), r = await q.evaluate(() => { const b = document.querySelector('.after-book').getBoundingClientRect(), s = document.querySelector('.after-slip').getBoundingClientRect(); return [b.left, b.right, b.bottom, s.top, s.bottom, innerWidth, innerHeight, document.documentElement.scrollWidth]; });
  if (r[0] < 0 || r[1] > w || r[3] < r[2] || r[4] > h || r[7] > w) fails(w + ' x ' + h + ': ' + r.join());
  await q.context().close();
}
await browser.close();
for (const e of new Set(errors)) fails('the page threw: ' + e);
console.log(bad.length ? bad.length + ' faults.' : 'Nothing lies over anything. Keys, pad, a held button, a name by letters, four kinds of bad store, a file out, four screens: all as they should be.');
process.exitCode = bad.length ? 1 : 0;
