// The page of plain text. It keeps no rule: it shows what tell.js says, offers what the rules offer, and passes on what is chosen.
const el = (id) => document.getElementById(id);
const KEY = 'ledger-evening-2';
const MEM = {};
let S = null, last = { talk: [], hands: [] }, script = [], seed = 1, acts = 0, more = { key: '', page: 0 };
function paintLines(lines) {
  const box = el('story');
  for (const l of lines) {
    script.push(l);
    const p = document.createElement('p');
    p.className = l.kind;
    if (l.kind === 'say') {
      const b = document.createElement('b');
      b.textContent = l.who;
      p.append(b);
      if (l.how) {
        const s = document.createElement('span');
        s.className = 'how';
        s.textContent = ' (' + l.how + ')';
        p.append(s);
      }
      p.append(document.createElement('br'), l.text);
    } else if (l.kind === 'me') {
      const b = document.createElement('b');
      b.textContent = 'Frank';
      p.append(b, document.createElement('br'), l.text);
    } else p.textContent = l.text;
    box.append(p);
  }
}
// what Frank has of people: his notebook, nothing, a thought when he looks at somebody, or a few written lines
let know = 'book', learnt = null;
function setKnow(v) {
  know = v;
  try { localStorage.setItem(KEY + '-know', v); } catch (e) { /* private window */ }
  showSide();
  offerButtons();
}
function looks(who) {
  paintLines([{ kind: 'thought', text: thoughtOf(S, DATA, who).t }]);
  el('story').lastElementChild.scrollIntoView({ block: 'end', behavior: 'smooth' });
}
function showSide() {
  el('ledger').hidden = know !== 'book' || S.over;
  el('learnt').textContent = know === 'lines' && learnt && !S.over ? learnt.t : '';
  el('beside').replaceChildren(...(know === 'lines' && !S.over ? besideTalk(S, DATA) : []).map((n) => { const p = document.createElement('p'); p.textContent = n.t; return p; }));

  const N = DATA.numbers, T = S.things, r = reading(S.min, N);
  el('clock').textContent = clockText(S.min, DATA) + (S.talk ? ', stopped' : '');
  el('where').textContent = S.trip ? 'In car two' : S.frank.at === 'way' ? 'In the road' : PLACES.goto[S.frank.at] || 'Fairview';
  const inPounds = (p) => '£' + (p / N.money.pound).toFixed(2).replace('.00', ''), missing = N.money.rent - S.frank.pence;
  el('purse').textContent = inPounds(S.frank.pence) + (S.did.rentpaid ? ', and the rent is paid' : missing > 0 ? ', and ' + inPounds(missing) + ' still to find' : ', and that is the rent');
  el('has').textContent = [T.watch === 'frank' ? 'Mickey\'s watch' : '', S.frank.cut ? 'a cut hand' : '', T.car ? 'a dent in car two' : ''].filter(Boolean).join(', ') || 'nothing worth saying';
  const L = ledgerText(S, DATA), box = el('ledger');
  box.replaceChildren();
  for (const page of ['open', 'day']) {
    const h = document.createElement('h3');
    h.textContent = DATA.words.ledger.heads[page];
    box.append(h);
    for (const l of L.filter((x) => x.page === page)) {
      const d = document.createElement('div');
      d.className = (l.ink ? 'ink' : 'pencil') + (l.struck ? ' struck' : '') + (l.under ? ' under' : '');
      const t = document.createElement('small');
      t.textContent = l.time;
      d.append(t, ' ', l.text);
      box.append(d);
    }
  }
  void r;
}
function button(n, text, title, run, cls) {
  const b = document.createElement('button');
  b.className = cls || '';
  b.innerHTML = '';
  const k = document.createElement('kbd');
  k.textContent = n;
  b.append(k, ' ' + text);
  if (title) b.title = title;
  b.onclick = run;
  b.dataset.n = n;
  return b;
}
function handLabel(h) {
  return DATA.words.hands[[h.act, h.on, h.how].filter(Boolean).join('.')] || DATA.words.hands[[h.act, h.on].filter(Boolean).join('.')] || DATA.words.hands[h.act] || h.act;
}
function offerButtons() {
  const box = el('choices');
  box.replaceChildren();
  let n = 0;
  const add = (text, title, action, cls) => {
    n += 1;
    box.append(button(n, text, title, () => act(action), cls));
  };
  const group = (t) => {
    const h = document.createElement('div');
    h.className = 'group';
    h.textContent = t;
    box.append(h);
  };
  el('typed').hidden = !S.talk && know !== 'look';
  if (S.over) {
    // the evening ends on the last thing Sheila says: nothing is told him after it, and nothing is explained
    group('');
    box.append(button('N', 'Another evening', '', () => startEvening(seed + 1)));
    if (location.hash === '#holes') {
      const pre = document.createElement('pre');
      pre.textContent = 'How it went round (for whoever is looking for holes; the game never shows this):\n\n' + chainsText(S, DATA, chain).join('\n');
      box.append(pre);
    }
    return;
  }
  if (S.talk) {
    const says = last.talk.filter((c) => !c.hands), does = last.talk.filter((c) => c.hands);
    // four at a time and the way out; the rest are one press further
    const pages = 1 + Math.max(0, ...says.map((c) => c.page || 0)), key = S.talk.who + S.talk.n;
    if (more.key !== key) more = { key, page: 0 };
    for (const c of says.filter((x) => !x.leave && (x.page || 0) === more.page)) add(c.says, '', { choose: c.id });
    if (pages > 1) { n += 1; box.append(button(n, more.page + 1 < pages ? 'Something else' : 'Back to the first', '', () => { more.page = (more.page + 1) % pages; offerButtons(); }, 'more')); }
    for (const c of says.filter((x) => x.leave)) add(c.says, '', { choose: c.id });
    if (does.length) group('Or with his hands');
    for (const c of does) add(c.says, '', { choose: c.id }, 'hands');
    lookButtons(group);
    return;
  }
  add('Wait and see what comes', 'Up to an hour, or until something happens near him', { wait: true });
  if (canStay(S, DATA)) add('Stand here for an hour and learn the windows', '', { stay: true });
  if (last.hands.length) group('Here');
  for (const h of last.hands.slice().sort((a, b) => (a.act === 'drive' ? 1 : 0) - (b.act === 'drive' ? 1 : 0))) add(handLabel(h), '', Object.assign({ hands: h.act }, h.on ? { on: h.on } : {}, h.how ? { how: h.how } : {}), ['break', 'take', 'drive', 'throw'].includes(h.act) ? 'hands' : '');
  group('Go to');
  for (const p of placesFrom(S, DATA)) add(PLACES.goto[p], '', { go: p, run: el('run').checked });
  group('Or');
  if (bedtime(S, DATA)) add((DATA.street.places[S.frank.at] || {}).away ? 'Drive home, and up to bed' : 'Go in, and up to bed', '', { bed: true });
  if ((DATA.street.places[S.frank.at] || {}).away) add('Drive back to the rank', '', { go: 'rank' });
  if (S.min < DATA.numbers.clock.dusk) add('Wait ten minutes', '', { wait: 20 });
  else add('Wait two minutes', '', { wait: 4 });
  lookButtons(group);
}
function lookButtons(group) {
  const l = know === 'look' ? inHisEye(S, DATA) : [];
  if (l.length) group('He looks at');
  for (const who of l) el('choices').append(button('', DATA.people[who].called || DATA.people[who].name, '', () => looks(who), 'look'));
}
function act(action) {
  acts += 1;
  const lines = [];
  const r = play(step, S, action, DATA, (a, b, out) => {
    lines.push(...narrate(a, b, out, DATA, PLACES, MEM));
    const c = out.filter((o) => o.do === 'choices').pop();
    if (c) last = c;
  });
  const was = S.min;
  learnt = learntNow(S, r.state, DATA);
  S = r.state;
  if (!lines.length && S.min > was) {
    lines.push(...quiet(was, S, DATA, PLACES, MEM));
    MEM.shown = S.min;
  }
  const from = el('story').lastElementChild;
  paintLines(lines);
  showSide();
  offerButtons();
  keepIt();
  const next = from ? from.nextElementSibling : el('story').firstElementChild;
  if (next) next.scrollIntoView({ block: 'start', behavior: 'smooth' });
}
// Each evening begins another way than the one before it on this machine.
function nextOpening() {
  let n = 0;
  try {
    n = (Number(localStorage.getItem(KEY + '-opening')) || 0) % OPENINGS.length;
    localStorage.setItem(KEY + '-opening', String(n + 1));
  } catch (e) {
    n = seed % OPENINGS.length;
  }
  return n;
}
function startEvening(s) {
  learnt = null;
  seed = s;
  script = [];
  acts = 0;
  MEM.shown = undefined;
  el('story').replaceChildren();
  const r = begin(DATA, seed, { opening: nextOpening() });
  S = r.state;
  last = r.out.filter((o) => o.do === 'choices').pop();
  MEM.shown = S.min;
  paintLines(opening(S, DATA, PLACES).concat(narrate(S, S, r.out, DATA, PLACES, MEM)));
  showSide();
  offerButtons();
  keepIt();
}
function keepIt() {
  try {
    localStorage.setItem(KEY, JSON.stringify({ S: save(S), script: script.slice(-400), last, seed }));
  } catch (e) { /* a page opened from a folder may have no store; the evening goes on without */ }
}
function resume() {
  try {
    const k = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (!k) return false;
    S = load(k.S);
    seed = k.seed;
    last = k.last;
    script = [];
    paintLines(k.script);
    showSide();
    offerButtons();
    window.scrollTo(0, document.body.scrollHeight);
    return true;
  } catch (e) {
    return false;
  }
}
// a line that is wrong is written down with the evening it stood in, to be copied and sent
el('wrong').onclick = () => {
  const box = el('notes'), said = script.filter((l) => l.kind === 'say' || l.kind === 'me').slice(-3).map((l) => (l.kind === 'me' ? 'Frank' : l.who) + ': ' + l.text.replace(/\n/g, ' '));
  box.hidden = false;
  box.value += 'Evening ' + seed + ', ' + clockText(S.min, DATA) + '\n' + said.join('\n') + '\n\n';
  box.scrollTop = box.scrollHeight;
};
el('say').onsubmit = (e) => {
  e.preventDefault();
  const t = el('words').value;
  el('words').value = '';
  const at = know === 'look' && lookedAt(t, DATA, PLACES);
  if (at) return void looks(at);
  act(wayTyped(t, S, DATA, PLACES) || { say: t });
};
el('know').onchange = () => setKnow(el('know').value);
try { know = localStorage.getItem(KEY + '-know') || 'book'; } catch (e) { /* private window */ }
el('know').value = know;
el('again').onclick = () => startEvening(Math.floor(Date.now() / 1000) % 100000);
document.addEventListener('keydown', (e) => {
  if (e.target.tagName === 'INPUT' && e.target.type === 'text') return;
  if (/^[1-9]$/.test(e.key)) {
    const b = [...document.querySelectorAll('#choices button')].find((x) => x.dataset.n === e.key);
    if (b) b.click();
  }
});
const asked = new URLSearchParams(location.search).get('seed');
if (asked) startEvening(Number(asked));
else if (!resume()) startEvening(1);
