// What runs inside a stranger's kit (kit.mjs): the evening one move at a time, kept in a file between the moves.
const { Z, F, here, args, mode, log, know, from } = NODE, D = DATA, G = PLACES;
const wrap = (t) => t.split('\n').map((x) => x.replace(/(.{1,100})(\s|$)/g, '$1\n').trimEnd()).join('\n'), print = (t) => console.log(t);
const handLabel = (h) => D.words.hands[[h.act, h.on, h.how].filter(Boolean).join('.')] || D.words.hands[[h.act, h.on].filter(Boolean).join('.')] || D.words.hands[h.act] || h.act;
const MARKS = { y: 'fits', b: 'beside the point', a: 'did not understand', w: 'wrong thing done' };
const [name, ...rest] = args, file = here + '/' + (name || '').replace(/[^a-z0-9-]/gi, '') + '.save';
const put_ = (o) => F.appendFileSync(log, JSON.stringify(Object.assign({ kit: mode, name }, o)) + '\n');
let K = null; // S the state, offer the last list, MEM what has been shown, owes: a mark is owed, secs: a player's time so far, moves
const keep = () => F.writeFileSync(file, Z.deflateRawSync(Buffer.from(JSON.stringify(K))).toString('base64'));
const text = (lines) => lines.map((l) => (l.kind === 'head' ? '\n' + l.text : l.kind === 'see' ? wrap(l.text) : l.kind === 'me' ? wrap('FRANK: ' + l.text) : wrap(l.who.toUpperCase() + ': ' + (l.how ? '(' + l.how + ') ' : '') + l.text))).join('\n');
function list() {
  const S = K.S, l = [];
  if (S.talk) {
    const talk = K.offer.talk, pages = 1 + Math.max(0, ...talk.map((c) => c.page || 0)), put_in = (list) => { for (const c of list) l.push([c.hands ? '(' + c.says + ')' : c.says, { choose: c.id }]); };
    if (mode !== 'type') {
      if (K.page >= pages || K.pageOf !== S.talk.who + S.talk.n) { K.page = 0; K.pageOf = S.talk.who + S.talk.n; }
      put_in(talk.filter((c) => !c.hands && !c.leave && (c.page || 0) === K.page));
      if (pages > 1) l.push([K.page + 1 < pages ? 'Something else' : 'Back to the first', { more: pages }]);
      put_in(talk.filter((c) => c.leave));
    }
    put_in(talk.filter((c) => c.hands));
    lookList(l);
    return l;
  }
  l.push(['Wait and see what comes', { wait: true }]);
  if (canStay(S, D)) l.push(['Stand here for an hour and learn the windows', { stay: true }]);
  for (const h of K.offer.hands.slice().sort((a, b) => (a.act === 'drive' ? 1 : 0) - (b.act === 'drive' ? 1 : 0))) l.push([handLabel(h), Object.assign({ hands: h.act }, h.on ? { on: h.on } : {}, h.how ? { how: h.how } : {})]);
  for (const p of placesFrom(S, D)) l.push(['Go to ' + G.goto[p].replace(/^The /, 'the '), { go: p }]);
  if ((D.street.places[S.frank.at] || {}).away) l.push(['Drive back to the rank', { go: 'rank' }]);
  if (bedtime(S, D)) l.push([(D.street.places[S.frank.at] || {}).away ? 'Drive home, and up to bed' : 'Go in, and up to bed', { bed: true }]);
  l.push(['Wait a little', { wait: S.min < D.numbers.clock.dusk ? 20 : 4 }]);
  lookList(l);
  return l;
}
const lookList = (l) => { if (know === 'look') for (const w of inHisEye(K.S, D)) l.push([(K.S.talk ? '(' : '') + 'Look at ' + (D.people[w].called || D.people[w].name) + (K.S.talk ? ')' : ''), { look: w }]); };
const book = () => ['WHAT IS OPEN', ...ledgerText(K.S, D).filter((x) => x.page === 'open').map((x) => '  ' + (x.struck ? '(struck through) ' : '') + x.text), 'WHAT HAS BEEN', ...ledgerText(K.S, D).filter((x) => x.page !== 'open').map((x) => '  ' + x.time + '  ' + (x.ink ? '' : '(pencil) ') + (x.struck ? '(struck through) ' : '') + x.text)].join('\n');
// with nothing to press in a talk but his hands, they have numbers of their own: a 1 that was meant for the street strikes nobody
const first = () => (mode === 'type' && K.S.talk ? 91 : 1);
function menu_() {
  const S = K.S;
  if (S.over) return;
  print('');
  if (S.talk && mode === 'type') print('Things on the page he could say (you do not press them this time, you type your own):\n' + K.offer.talk.filter((c) => !c.hands && !c.page).map((c) => '     - ' + c.says).join('\n'));
  print(list().map(([t], i) => `  ${i + first()}. ${t}`).join('\n') + (S.talk ? (mode === 'type' ? '\n  or type what he says' : '\n  or type what he says, in your own words') : '\n  or type what he says or does') + '\n  ' + purseText(S, D, G));
  if (know === 'book') print('  (the Ledger, his notebook, lies beside this: ./evening ' + name + ' ledger)');
  if (know === 'lines' && S.talk && besideTalk(S, D).length) print('  Beside the talk stands:\n' + besideTalk(S, D).map((n) => '     ' + n.t).join('\n'));
  if (know === 'look') print('  (He can look at somebody, or at a window: the number, or in words, look at Brenda. It takes no time.)');
  if (K.owes) print('\n[Next time put your mark for that last answer first: y it fits what you said, b beside the point, a it did not understand you or asked what you mean, w something happened that you did not want]');
}
const count = (t) => t.split(/\s+/).filter(Boolean).length;
function start(seed) {
  if (from) {
    K = { seed: from.seed, S: from.S, offer: from.offer, MEM: from.MEM, owes: false, secs: 0, n: 0, typed: 0 };
    put_({ start: from.seed, saved: true });
    return void print(from.text);
  }
  const r = begin(D, seed, { opening: seed });
  K = { seed, S: r.state, offer: r.out.filter((o) => o.do === 'choices').pop(), MEM: { shown: D.numbers.clock.start }, owes: false, secs: 0, n: 0, typed: 0 };
  const t = text((typeof opening === 'function' ? opening(r.state, D, G) : [{ kind: 'head', text: clockText(K.S.min, D) }, { kind: 'see', text: G.intro + ' ' + G.places.mickeys.day }, { kind: 'see', text: purseText(K.S, D, G) }]).concat(narrate(K.S, K.S, r.out, D, G, K.MEM)));
  K.secs += count(t) / 3.5;
  put_({ start: seed });
  print(t);
}
function move(said, mark) {
  const t = said.trim(), m = t.match(/^(run )?(\d+)$/), l = list(), was = K.S;
  let action = null;
  if (m && l[Number(m[2]) - first()]) action = Object.assign({}, l[Number(m[2]) - first()][1], m[1] ? { run: true } : {});
  else if (!m && t) action = (know === 'look' && lookedAt(t, D, G) && { look: lookedAt(t, D, G) }) || (typeof wayTyped === 'function' && wayTyped(t, K.S, D, G)) || { say: t };
  if (!action) return void print('  (There is no such number.)');
  if (action.look) {
    const n = thoughtOf(K.S, D, action.look);
    put_({ look: action.look, shown: n.t, min: Math.round(K.S.min) });
    return void print('\n' + wrap(n.t));
  }
  if (action.more) return void (K.page = (K.page + 1) % action.more);
  if (K.owes) put_({ mark, n: K.n });
  K.owes = false;
  K.n += 1;
  const lines = [], beats = [], before = K.S.min;
  const read_ = action.say && K.S.talk ? read(action.say, K.S, D) : null;
  K.S = play(step, K.S, action, D, (a, b, out) => { lines.push(...narrate(a, b, out, D, G, K.MEM)); beats.push(...out.filter((o) => (o.do === 'say' && o.who !== 'frank') || o.do === 'unheard' || o.do === 'nothing').map((o) => (o.do === 'say' ? o.line : o.do))); K.offer = out.filter((o) => o.do === 'choices').pop() || K.offer; }).state;
  if (!lines.length && K.S.min > before) { lines.push(...quiet(before, K.S, D, G, K.MEM)); K.MEM.shown = K.S.min; }
  const shown = text(lines);
  K.secs += count(shown) / 3.5 + (action.say ? 10 : 4) + ((was.talk ? 0 : Math.min(K.S.min - before, 60)) * D.numbers.clock.realSecondsPerGameHour) / D.numbers.clock.minutesPerHour;
  put_({ n: K.n, min: Math.round(before), at: was.frank.at, who: was.talk && was.talk.who, talk: was.talk && was.talk.mode, last: was.talk && was.talk.last, action, read: read_ && read_.act + (read_.about ? ' ' + read_.about : '') + (read_.unsure ? ' ?' : ''), lines: beats, answer: lines.filter((x) => x.kind !== 'me').map((x) => (x.who ? x.who + ': ' : '') + x.text) });
  const nu = learntNow(was, K.S, D);
  if (action.say) { K.typed += 1; K.owes = mode === 'type'; }
  print(shown);
  if (know === 'lines' && nu && !K.S.over) print('\n     [' + nu.t + ']');
  if (K.S.over) {
    print('\nThe evening is over. You typed ' + K.typed + ' sentences.' + (K.owes ? ' One mark is still owed: ./evening ' + name + ' <mark> end' : ''));
  }
}
if (!name || !/^[a-z0-9-]+$/i.test(name)) print('./evening NAME start NUMBER');
else if (rest[0] === 'start') {
  if (F.existsSync(file)) print('That name is taken. Take another.');
  else { start(Number(rest[1]) || 1); menu_(); keep(); }
} else if (!F.existsSync(file)) print('./evening ' + name + ' start NUMBER   begins it');
else {
  K = JSON.parse(Z.inflateRawSync(Buffer.from(F.readFileSync(file, 'utf8'), 'base64')));
  let mark = null;
  if (mode === 'type' && MARKS[rest[0]] && rest.length > 1) mark = rest.shift();
  const said = rest.join(' ');
  if (said === 'ledger' && know === 'book') { print(book()); K.looked = (K.looked || 0) + 1; K.secs += count(book()) / 5; keep(); }
  else if (K.done) print(K.done);
  else if (K.owes && !mark) print('A mark is owed for the last answer. ./evening ' + name + ' y "what he says"   (y it fits, b beside the point, a did not understand you or asked what you mean, w something happened that you did not want)');
  else if (K.S.over) { if (K.owes) { put_({ mark, n: K.n }); K.owes = false; keep(); } print('It is over. Thank you.'); }
  else if (!said) menu_();
  else {
    move(said, mark);
    if (mode === 'ten' && K.secs >= 600 && !K.S.talk) {
      K.done = '\nTen minutes of play are over. Do not go back to read. Write the answers from memory into answers.md in this folder, each in one or two sentences, and say so where you do not know:\n1. Who is he?\n2. What does he owe, or have to find?\n3. To whom?\n4. By when exactly?\n5. What can he do about it? Name everything you have come across.\nThen three more: 6. What were you most unsure of? 7. What did the first ten minutes make you want to do next? 8. Which line or moment do you remember best?';
      put_({ ten: Math.round(K.S.min), secs: Math.round(K.secs) });
      print(K.done);
    } else menu_();
    keep();
  }
}
