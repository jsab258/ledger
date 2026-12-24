// The kinds that weigh most for the evening, asked of the living town itself, one small scene each: who tells and who
// does not, what stops a witness, what the constable makes of an answer, whom somebody suspects, whose pound it was, and
// Frank's own words going round. Every scene is played by the town's own people, streets, clock and save; only the
// screen is answered for.
//   node evening-town/check/kinds.mjs [--show] [name]      exit 1 when a scene ends otherwise
const { L, G, newTown, passTown, saveTown, loadTown } = await import('../lib/open.mjs');
const args = process.argv.slice(2), show = args.includes('--show'), only = args.find((a) => !a.startsWith('--'));
globalThis.TOWN_SCREEN = true;
let answers = [], asked = [], said = [];
const real = {
  sub: (t) => void said.push(t), say: async (who, t) => void said.push(t), panel: async () => 0, closePanel() {}, showWatch() {}, noted() {}, tomName: (P) => (P.def ? P.def.name : P), after: (s, fn) => void queueMicrotask(fn), fade: async (fn) => (typeof fn === 'function' ? fn() : undefined), bubble() {}, soundWord() {},
  scene: async (fn) => fn(),
  choose: async (who, line, list) => {
    asked.push({ who, line, list });
    const want = answers.shift(), i = want === undefined ? list.length - 1 : list.findIndex((x) => (want instanceof RegExp ? want.test(x) : x === want));
    if (i < 0) throw new Error(`no such answer ${want} among ${list.join(' | ')}`);
    return i;
  },
};
const scenes = [];
const scene = (name, run) => scenes.push({ name, run });
const settle = async () => { for (let i = 0; i < 60; i++) await null; };
const at = (P, x, z) => Object.assign(P, { space: 'street', x, z, gone: false, awake: true, dead: false, down: false, route: null, hold: true, atWindow: false });
/** Frank breaks the pawn shop's glass at this hour of Wednesday; who is stood where they see him, and nobody else about. */
async function window_(who, { hour = 20, seed = 1, metres = 5, knows = true, kind = 'window_in', target = null } = {}) {
  await newTown({ seed });
  L.plug(real);
  answers = []; asked = []; said = [];
  passTown(2 * 1440 + hour * 60 - G.t);
  G.weather.rain = G.weather.mist = 0;
  G.weather.next = G.t + 5000;
  for (const Q of [...G.named, ...G.crowd]) Object.assign(Q, { space: 'off', gone: true });
  Object.assign(G.tom, { space: 'street', x: 5.6, z: -27.5, inCar: false, coat: false, ang: Math.PI, run: false, v: 1, still: 0 });
  const W = who.map((id, i) => { const P = G.people[id]; at(P, 5.6, -27.5 - metres - i * 0.7); P.ang = 0; P.mind.fam = knows ? 0.7 : 0.1; if (!knows) P.mind.inh = 0; return P; });
  const E = L.act(kind, { thing: "the pawn shop's window", owner: kind === 'window_in' ? 'rita' : undefined, noiseR: 45, ...(target ? { target } : {}) });
  if (kind === 'window_in') L.emit('crime.damage', { e: E.id, owner: 'rita', thing: "the pawn shop's window", place: 'ritawin' });
  return { E, W };
}
const walk = (id) => L.X('walks').walks.filter((w) => w.who === id && KIND(w)).at(-1), KIND = (w) => G.ev[w.e].kind !== 'threat';
const step = async (minutes) => { for (let i = 0; i < minutes * 4; i++) { const t = G.t; L.simStep(0.5); L.storyStep(0.5); L.gameStep(0.5); G.played += 0.5; if (G.t === t) break; } await settle(); };
const want = (ok, what) => { if (!ok) throw new Error(what); };

// ---------- the witness ----------
const T = L.PEOPLE, P_ = (id) => G.people[id];
scene('witness: everybody by name is asked the one question, and answers it as his file says', async () => {
  const { E } = await window_(['darren']);
  let tell = 0, not = 0;
  for (const P of G.named) {
    if (P.def.police) continue;
    delete P.mind.by[E.id];
    P.mind.mem = P.mind.mem.filter((m) => m.e !== E.id);
    P.mind.by[E.id] = { e: E.id, src: 'saw', who: 'tom', sure: 0.95, heat: 1, rung: 5 };
    P.mind.regard = 0;
    const t = T.temperOf(P), owner = P.id === 'rita', near = P.win && Math.hypot(P.win.x - E.x, P.win.z - E.z) <= 40;
    const sum = t.law + 0.05 + 0.6 * (0.3 - 0.5) + (owner ? 0.25 : near ? 0.2 : 0) - Math.max(0, T.regardOf(P) - 0.5), kept = ['sheila', 'ron', 'pauline', 'kevin', 'terry'].includes(P.id);
    want(T.meansToReport(P, E) === (!kept && sum >= 0.5 - 1e-9), `${P.id}: law ${t.law}, comes to ${sum.toFixed(2)}, and the town says ${T.meansToReport(P, E)}`);
    if (T.meansToReport(P, E)) tell++; else not++;
  }
  return `${tell} of ${tell + not} would go over a window`;
});
scene('witness: she sets off, rings, and only then is it on record; the constable comes to the spot', async () => {
  const { E } = await window_(['ada']);
  want(walk('ada'), 'she does not mean to go');
  want(!(E.stmt || []).length, 'on record already');
  await step(3);
  want(walk('ada').st === 'going' || walk('ada').st === 'calling', 'she has not set off: ' + walk('ada').st);
  await step(40);
  want(walk('ada').st === 'told' && E.stmt.includes('ada'), 'no call was made: ' + walk('ada').st);
  want([G.story.arrest, ...(G.story.wanted || [])].some((a) => a && a.by.includes('ada')), 'nobody comes for him over it');
  want(L.X('law').reports.some((r) => r.e === E.id && r.named), 'the constable has it not on his book');
  want(L.X('law').watched.some((w) => w.e === E.id), 'nobody at the spot');
});
scene('witness: a threat stops the report of one with little nerve, and the street still hears of it', async () => {
  const { E } = await window_(['nora']);
  G.people.nora.def = { ...G.people.nora.def };
  await step(4);
  const go = G.hooks.walkBeat(P_('nora'));
  want(go, 'she is on no walk');
  answers = ['Say what happens to people who talk.'];
  await go();
  want(walk('nora').st === 'stopped' && P_('nora').mind.by[E.id].noReport, 'she was not stopped');
  want(!T.meansToReport(P_('nora'), E), 'she would still go');
  await step(60);
  want(!(E.stmt || []).length, 'it was reported');
  at(P_('nora'), 0, -60);
  const B = at(P_('brenda'), 1, -60);
  want(T.tieOf(P_('nora'), B) > 0 && !B.mind.by[E.id], 'no tie, or she has it already');
  passTown(12);
  want(B.mind.by[E.id] && B.mind.by[E.id].from === 'nora', 'and Brenda, beside her, has not heard');
});
scene('witness: the same threat does nothing to one with nerve, and money buys only the greedy', async () => {
  let r = await window_(['ada']);
  await step(4);
  answers = ['Say what happens to people who talk.'];
  await G.hooks.walkBeat(P_('ada'))();
  want(walk('ada').st !== 'stopped', 'Ada was frightened');
  await step(40);
  want((r.E.stmt || []).includes('ada'), 'she made no call');
  r = await window_(['ada']);
  await step(4);
  const before = T.regardOf(P_('ada'));
  answers = [/^Put /];
  G.money.clean = 100000;
  await G.hooks.walkBeat(P_('ada'))();
  want(walk('ada').st !== 'stopped' && T.regardOf(P_('ada')) < before && G.money.clean === 100000, 'Ada took his money');
});
scene('witness: a good word to somebody who thinks well of him holds it, and to one who half does, until the morning', async () => {
  let r = await window_(['ada']);
  await step(4);
  P_('ada').mind.regard = 0.9; // she has come to like him very well
  want(T.regardOf(P_('ada')) > 0.65, 'not enough');
  P_('ada').mind.by[r.E.id].noReport = undefined;
  answers = [/round\.$/];
  const go = G.hooks.walkBeat(P_('ada'));
  if (go) { await go(); want(walk('ada').st === 'stopped' && P_('ada').mind.by[r.E.id].noReport === 'ask', 'a good word did not hold it'); }
  r = await window_(['ada']);
  await step(4);
  P_('ada').mind.regard = 0.25;
  answers = [/round\.$/];
  await G.hooks.walkBeat(P_('ada'))();
  const w = walk('ada');
  want(w.st === 'means' && w.atT > G.t + 300, 'she does not sleep on it');
  passTown(12 * 60 + 90);
  want((r.E.stmt || []).includes('ada') || walk('ada').st === 'going' || walk('ada').st === 'stayed', 'the morning came and nothing: ' + walk('ada').st);
});
scene('witness: told it was somebody else, the sure one catches the lie and the unsure one loses the name', async () => {
  let r = await window_(['ada']);
  await step(4);
  answers = [/somebody else/];
  await G.hooks.walkBeat(P_('ada'))();
  want(P_('ada').mind.by[r.E.id].who === 'tom' && walk('ada').st !== 'stopped', 'Ada, who trusts her own eyes, let the name go');
  r = await window_(['june']); // the law is a middling thing to June
  await step(4);
  const go = G.hooks.walkBeat(P_('june'));
  if (!go) return 'June was not going';
  answers = [/somebody else/];
  await go();
  want(P_('june').mind.by[r.E.id].who === 'man', 'June kept the name');
});
scene('witness: what stops the page\'s witness stops the compiled town\'s too, and only over that deed', async () => {
  const { E } = await window_(['ada', 'nora']);
  for (const id of ['ada', 'nora']) P_(id).mind.by[E.id].noReport = 'ask';
  L.X('walks').walks.length = 0;
  passTown(3 * 1440);
  want(!L.X('town').went.length, 'the compiled town sent ' + JSON.stringify(L.X('town').went));
  want(!L.X('town').taken, 'he was taken for it');
  const b = await window_(['ada', 'nora']);
  L.X('walks').walks.length = 0;
  passTown(3 * 1440);
  want(L.X('town').went.length, 'and left alone, the compiled town sends nobody');
  return 'left alone, ' + L.X('town').went.map((w) => w.who).join(' and ') + ' went';
});

// ---------- the constable ----------
async function stopped(reports, giving, { items = [], hurt = 0, clean = 5000 } = {}) {
  const { E } = await window_([]);
  const x = L.X('law');
  for (const r of reports) x.reports.push({ e: E.id, t: G.t, ...r });
  G.tom.hurt = hurt;
  G.money.clean = clean;
  G.story.arrest = null;
  for (const i of items) L.X('crime').pockets.push(i);
  at(P_('pc'), 5.6, -24);
  answers = giving.slice();
  L.SYSTEMS.find((s) => s.id === 'law').hook.challenge({ backAtTheSpot: true });
  await settle();
  return { E, x, did: x.challenges.map((c) => c.result).join(', '), arrest: G.story.arrest, answersLeft: answers.length };
}
const HOT = [{ id: 'watch', name: "a man's gold watch", unlawful: true }];
scene('constable: nothing against him and a word sends him home', async () => { const r = await stopped([], ['I have been indoors.']); want(r.did === 'leaves' && !r.arrest, r.did); });
scene('constable: a man described, and no more, is let go on his word', async () => { const r = await stopped([{ described: true }], ['I have been indoors.']); want(r.did === 'leaves' && !r.arrest, r.did); });
scene('constable: named, he asks for the pockets; empty, he lets him go; what was taken in them is the station', async () => {
  let r = await stopped([{ named: true }], ['I have been indoors.', 'Turn them out.']);
  want(r.did === 'pockets, leaves' && !r.arrest, r.did);
  r = await stopped([{ named: true }], ['I have been indoors.', 'Turn them out.'], { items: HOT });
  want(r.did === 'pockets, takes' && r.arrest && r.arrest.e === r.E.id, r.did);
  want(!L.X('crime').pockets.length, 'and the watch is still in his pocket');
});
scene('constable: described, and blood on him, he asks about the hand', async () => { const r = await stopped([{ described: true }], ['I have been indoors.', 'No.'], { hurt: 0.9 }); want(r.did === 'hand, notes' && !r.arrest, r.did); });
scene('constable: owning up is the station, and counts for him there', async () => { const r = await stopped([{ named: true }], ['It was me.']); want(r.did === 'takes' && r.arrest.owned, r.did); });
scene('constable: the word of the one he hit is enough', async () => { const r = await stopped([{ named: true, victim: true }], ['I have been indoors.']); want(r.did === 'takes' && r.arrest, r.did); });
scene('constable: a note is warned once, and twice is the station', async () => {
  const { E } = await window_([]), x = L.X('law');
  G.money.clean = 5000;
  at(P_('pc'), 5.6, -24);
  answers = ['A note, folded small.'];
  const go = async () => { L.SYSTEMS.find((s) => s.id === 'law').hook.challenge({ backAtTheSpot: true }); await settle(); };
  await go();
  want(x.challenges.at(-1).result === 'warns' && !G.story.arrest, x.challenges.at(-1).result);
  answers = ['A note, folded small.'];
  await go();
  want(x.challenges.at(-1).result === 'takes' && G.story.arrest, x.challenges.at(-1).result);
});
scene('constable: he comes to a reported deed in twelve minutes early on and six on his beat', async () => {
  for (const [hour, minutes] of [[17, 12], [22, 6]]) {
    const { E } = await window_([], { hour });
    L.X('law').spot = null;
    L.emit('walks.told', { who: 'ada', e: E.id, arrest: false, aftermath: false });
    want(Math.abs(L.X('law').spot.arriveByT - G.t - minutes) < 1e-6, `at ${hour} he is to be there in ${L.X('law').spot.arriveByT - G.t}`);
  }
});
scene('constable: nobody rang, and he comes on it himself on his round', async () => {
  const { E } = await window_([], { hour: 21.5 });
  const mine = L.X('traces').list.find((q) => q.e === E.id);
  Object.assign(mine, { x: 7, z: 10 }); // on his beat: Rita's own window is not
  Object.assign(G.tom, { space: 'boarding' });
  P_('pc').gone = true;
  for (let i = 0; i < 40 && !mine.found; i++) { for (const Q of [...G.named, ...G.crowd]) if (Q.id !== 'pc') Object.assign(Q, { space: 'off', gone: true }); await step(5); }
  const tr = L.X('traces').list.find((q) => q.e === E.id);
  want(tr && tr.found, 'nobody has found it');
  want(tr.found.by === 'pc' && L.X('law').reports.some((r) => r.e === E.id && r.foundOnly), 'found and not on his book');
  return 'found by ' + tr.found.by;
});

// ---------- found by a fresh pair of eyes on 24 December, and kept ----------
scene('sleep: a night slept changes nothing of when she rings', async () => {
  const when = [];
  for (const sleeps of [false, true]) {
    const { E } = await window_(['ada'], { hour: 22 });
    Object.assign(G.tom, { space: 'boarding', x: 7.2, z: -46.5 });
    const end = 3 * 1440 + 7 * 60;
    if (sleeps) L.advanceTo(end); else passTown(end - G.t);
    when.push(walk('ada').toldT);
    want((E.stmt || []).includes('ada'), 'she never rang');
  }
  want(Math.abs(when[0] - when[1]) <= 6, `awake she rang at ${when[0] % 1440}, asleep at ${when[1] % 1440}`);
});
scene('save: in the middle of a chase, a call and a round of the talk, the week goes on as it was', async () => {
  await window_([]);
  L.X('law').chase = { seconds: 3, unseen: 0, pause: 0 };
  at(P_('pc'), 5.6, -18);
  P_('pc').hold = false;
  const file = saveTown();
  await loadTown(file);
  L.plug(real);
  want(L.X('law').chase && L.X('law').chase.seconds === 3, 'the constable has forgotten he was running');
  G.story.arrest = { e: null, st: 'chase', violent: false, due: 0, by: [], ct: 2, lost: 0, rt: 1 };
  await loadTown(saveTown());
  want(G.story.arrest.st === 'chase', 'he walks up to Frank as if nothing had been');
  G.story.arrest = null;
  L.X('town').ranTo = Math.floor(G.t / 6) * 6;
  const rang = L.X('town').rang.length;
  await loadTown(saveTown());
  L.simStep(1 / 60);
  want(L.X('town').rang.length === rang && L.X('town').ranTo === Math.floor(G.t / 6) * 6, 'they ring again');
});
scene('found: she had heard the glass go, and finds it herself: she rings all the same', async () => {
  for (const src of ['heard', 'told', null]) {
    const { E } = await window_([]);
    Object.assign(G.tom, { space: 'boarding' });
    const A = P_('ada');
    E.owner = 'ada';
    if (src) L.remember(A, E, { src, from: 'nora', who: 'man', sure: 0.3, heat: 0.3, rung: src === 'heard' ? 1 : 0 });
    const tr = L.X('traces').list.find((q) => q.e === E.id);
    tr.owner = 'ada'; tr.notBefore = 0;
    at(A, tr.x, tr.z - 2);
    await step(45);
    want((E.stmt || []).length || L.X('law').reports.some((r) => r.e === E.id), `having ${src || 'known nothing'}, she did not ring: ${walk('ada') && walk('ada').st}`);
  }
});
scene('hold-up: whoever stands behind the counter is asked the one question', async () => {
  const { E } = await window_(['grace'], { kind: 'holdup', target: 'grace' });
  const g = P_('grace');
  L.X('walks').walks.length = 0;
  Object.assign(g.mind, { fear: 1 });
  const says = T.meansToReport(g, E);
  L.emit('crime.holdup', { shop: 'caff', keeper: g, r: {}, e: E.id });
  want(!G.story.arrest, 'an arrest with no statement');
  return 'frightened, ' + (says ? 'she would ring' : 'she would not');
});
scene('news: what is done to one of them goes round from him, in the compiled town too', async () => {
  const { E } = await window_(['nora'], { kind: 'strike', target: 'nora', metres: 1.5 });
  L.gameStep(0);
  want(L.SYSTEMS.find((s) => s.id === 'town').hook.knows().some((k) => k.who === 'vesna' && k.topic === 'player.strike_e' + E.id), 'the compiled town knows nothing of it');
});
scene('news: the story the page tells on Tuesday is told by two who are together', async () => {
  for (let seed = 1; seed <= 4; seed++) {
    await newTown({ seed });
    L.plug(real);
    passTown(1440 + 8 * 60 - G.t);
    const E = L.act('window_in', { thing: "the pawn shop's window", noiseR: 0, silent: true });
    L.witness(P_('ron'), E, { c: 0.8, d: 6 }, L.tomTarget(), 'tom');
    const n = G.transfers.length;
    for (let i = 0; i < 90; i++) { passTown(1); G.played += 1; L.storyStep(1); }
    for (const t of G.transfers.slice(n)) { const [A, B] = [t.a, t.b].map(P_); if (A && B && !t.phone) want(A.space === B.space, `start ${seed}: ${t.a} (${A.space}) told ${t.b} (${B.space})`); }
  }
});
scene('words: what is an errand and what is not', async () => {
  await window_([]);
  const Ron = P_('ron'), read = (s) => { const w = G.hooks.wordToTake(s, Ron); return w ? w.to.map((q) => q.id).join('+') + ': ' + w.words : null; };
  for (const no of ["Don't tell Rita I broke the glass", 'Never tell Rita that I did it', 'If you tell Rita anything I will hurt you', 'What did Hal tell Rita last night?', 'Did you tell Rita I was here?', 'They tell Rita everything', 'Let Rita go home now', 'Give Rita twenty pounds from me', 'tell me about Rita', 'Tell me, is Rita about?', 'Can you tell Rita what happened?', 'tell Ron I know', 'Tell the lads Rita is lying', '', '   ']) want(read(no) === null, `"${no}" was taken for an errand: ${read(no)}`);
  for (const [say, as] of [['Tell Rita I will pay', 'rita: I will pay'], ['Ron, tell Rita I will pay', 'rita: I will pay'], ['Can you let Hal know I am coming', 'hal: I am coming'], ['Give Ada a message: I am coming', 'ada: I am coming'], ['tell Rita and Hal I will pay', 'rita+hal: I will pay'], ['You can tell Rita from me that I am done', 'rita: I am done'], ['tell Rita i\u2019ll pay for it', "rita: i'll pay for it"]]) want(read(say) === as, `"${say}" was read as ${read(say)}`);
  const told = (words) => { L.X('sentword').list.length = 0; G.hooks.sendWord(Ron, [P_('rita')], words); return G.events.at(-1).words; };
  for (const [say, as] of [['I want you to know I am sorry', 'He wants you to know he is sorry'], ['I saw Ron', 'He saw Ron'], ["i\u2019ll pay for it", "He'll pay for it"], ['I will see the boss', 'He will see the boss'], ['I constructor', 'He constructor'], ['to wait for me', 'He wants you to wait for him']]) want(told(say) === as, `"${say}" went round as "${told(say)}"`);
  told('I will come '.repeat(5000));
  want(JSON.stringify(G.events.at(-1)).length < 700, 'the whole of a very long word is kept');
});

// ---------- suspicion ----------
const later = async (minutes) => { passTown(minutes); await settle(); };
scene('suspicion: whose window it was, seen near it and words the day before, she puts it together; one thing alone is not enough', async () => {
  const run = async (near, words) => {
    const { E } = await window_([]);
    Object.assign(G.tom, { space: 'boarding' });
    const R = P_('rita');
    R.mind.fam = 0.7; R.mind.last = null;
    G.weather.next = G.t + 9000;
    E.owner = 'rita';
    L.remember(R, E, { src: 'saw', who: 'man', sure: 0.35, heat: 0.8, rung: 0 }).aftermath = 1;
    if (near) R.mind.last = { z: E.zone, t: E.t - 20 };
    if (words) { const Q = L.mkEvent('threat', { target: 'rita', name: 'Rita' }); Q.t = E.t - 600; L.remember(R, Q, { src: 'self', who: 'tom', sure: 1, heat: 0.8, rung: 5 }); }
    at(R, 6, -33);
    const before = T.regardOf(R);
    await later(61);
    const m = R.mind.by[E.id];
    return { m, less: T.regardOf(R) < before };
  };
  let r = await run(true, true);
  want(r.m.who === 'owner' && r.m.guess && r.less, 'she suspects nobody: ' + JSON.stringify(r.m));
  const because = r.m.because.join(', ');
  want(L.PEOPLE.meansToReport(P_('rita'), G.ev[r.m.e]) === false, 'Rita goes to the police');
  r = await run(true, false);
  want(r.m.who === 'man', 'on one thing alone she has him');
  r = await run(false, false);
  want(r.m.who === 'man', 'on nothing she has him');
  return because;
});
scene('suspicion: a guess is no statement: no arrest on it alone', async () => {
  const { E } = await window_([]);
  const A = P_('ada');
  L.remember(A, E, { src: 'saw', who: 'man', sure: 0.35, heat: 0.8, rung: 2 });
  Object.assign(A.mind.by[E.id], { who: 'owner', guess: 1, sure: 0.5 });
  at(A, 6, -33);
  L.X('walks').walks.length = 0;
  Object.assign(G.tom, { space: 'boarding', x: 7.2, z: -46.5 }); // he is not there to be asked when the constable comes
  L.WALKS.walkFor(E, A);
  await step(60);
  want(walk('ada').st === 'told', 'she never rang: ' + walk('ada').st);
  want(!G.story.arrest, 'and he is to be taken for it: ' + JSON.stringify([G.story.arrest, L.X('town').went, L.X('town').taken, E.stmt, A.mind.by[E.id]]));
  want(L.X('law').reports.some((q) => q.e === E.id && !q.named), 'the constable was given a name');
});

// ---------- money ----------
const econ = () => L.SYSTEMS.find((s) => s.id === 'econ').hook;
scene('money: every pound on him has somebody it came from, the oldest spent first', async () => {
  await window_([]);
  const had = econ().cameFrom('pocket').reduce((a, p) => a + p.pence, 0);
  want(had === G.money.clean, `the pocket holds ${G.money.clean} and ${had} of it comes from somebody`);
  if (G.money.clean) L.pay(G.money.clean, true, 'spent');
  L.earn(500, false, 'a fare', 'grace');
  L.earn(700, false, 'a fare', 'peter');
  L.pay(600, true, 'the rent', 'sylvia');
  const now = econ().cameFrom('pocket');
  want(JSON.stringify(now.map((p) => [p.from, p.pence])) === '[["peter",600]]', JSON.stringify(now));
  for (let i = 0; i < 1500; i++) L.earn(1, false, 'a penny', i % 2 ? 'ron' : 'ada');
  const all = econ().cameFrom('pocket');
  want(all.reduce((a, p) => a + p.pence, 0) === G.money.clean && all[0].from === 'peter' && econ().balances().holds, 'after two thousand lines the book no longer knows: ' + JSON.stringify(all.slice(0, 2)));
});
scene('money: what he could not explain is held at the station, and what his fares explain is not', async () => {
  const { E } = await window_([]);
  if (G.money.clean) L.pay(G.money.clean, true, 'spent');
  if (G.money.dirty) L.pay(G.money.dirty, false, 'spent');
  L.earn(900, false, 'a fare', 'grace');
  L.earn(4000, true, 'taken from the till', 'rita', 1);
  L.earn(300, true, 'paid on the debt book', 'darren');
  L.X('law').reports.push({ e: E.id, t: G.t, named: true });
  at(P_('pc'), 5.6, -24);
  answers = ['It was me.'];
  L.SYSTEMS.find((s) => s.id === 'law').hook.challenge({ backAtTheSpot: true });
  await settle();
  want(G.story.arrest, 'he was never taken');
  G.hooks.custody(G.story.arrest, false, E); // the desk at the station (police.js calls it as he is booked in)
  want(G.money.clean === 900 && G.money.dirty === 300, `left with ${G.money.clean} and ${G.money.dirty}`);
  want(econ().balances().holds, 'the pocket is not what its lines say');
});

// ---------- his words ----------
scene('words: what he said to Ron for Rita reaches her as he said it, when the two are together, and nobody else', async () => {
  await window_([]);
  const [Ron, Rita, Darren] = ['ron', 'rita', 'darren'].map(P_);
  for (const P of [Ron, Rita, Darren]) { at(P, 0, 0); P.space = 'off'; P.gone = true; }
  const said = 'I want to see her on Friday, and I will pay for the glass.';
  const w = G.hooks.wordToTake('Tell Rita ' + said, Ron);
  want(w && w.to.length === 1 && w.to[0] === Rita, 'not read as a word for Rita');
  at(Ron, 2, -40);
  want(G.hooks.sendWord(Ron, w.to, w.words), 'Ron would not take it');
  await later(30);
  want(!Rita.mind.mem.some((m) => G.ev[m.e].kind === 'message'), 'she has it, and they have not met');
  at(Darren, 3, -40);
  at(Rita, 2, -42);
  await later(6);
  const m = Rita.mind.mem.find((q) => G.ev[q.e].kind === 'message');
  want(m && m.from === 'ron' && m.sure === 1, 'they met, and she has not got it');
  const words = G.ev[m.e].words;
  want(words === 'He wants to see her on Friday, and he will pay for the glass', 'it came to her as: ' + words);
  await later(60);
  want(!Darren.mind.mem.some((q) => G.ev[q.e].kind === 'message'), 'Darren, beside them, has it too');
  return `"${words}"`;
});
scene('words: she says it back to him as she had it', async () => {
  await window_([]);
  const [Ron, Rita] = ['ron', 'rita'].map(P_);
  at(Ron, 2, -40); at(Rita, 2, -42);
  G.hooks.sendWord(Ron, Rita, 'leave that window as it is until I have been');
  await later(6);
  const m = L.GOSSIP.comeback(Rita);
  want(m && G.ev[m.e].kind === 'message', 'she has nothing to say of it');
  const line = L.LINES.comebackLine(Rita, m);
  want(/until he has been/.test(line), line);
  return line;
});
scene('words: his own people ring it through when they are by a telephone, and not at midnight', async () => {
  for (const [hour, does] of [[20, true], [23, false]]) {
    await window_([], { hour });
    const [Ron, Rita] = ['ron', 'rita'].map(P_);
    Object.assign(Ron, { space: 'mickeys', gone: false, awake: true, hold: true });
    Object.assign(Rita, { space: 'home', gone: false, awake: true, hold: true });
    G.hooks.sendWord(Ron, Rita, 'I am coming over');
    for (let i = 0; i < 3; i++) { L.SYSTEMS.find((s) => s.id === 'sentword').minute(); }
    const s = L.X('sentword').list[0];
    want((s.told !== null) === does && (!does || s.phone), `at ${hour} it was ${s.told === null ? 'not ' : ''}told`);
  }
});
scene('news: somebody who saw it rings the one she is closest to, once', async () => {
  const { E } = await window_(['ada'], { hour: 19 });
  L.X('walks').walks.length = 0;
  G.people.ada.mind.by[E.id].noReport = 'ask';
  const [Ada, Sheila] = ['ada', 'sheila'].map(P_);
  Object.assign(Ada, { space: 'home', gone: false, awake: true, hold: true });
  Object.assign(Sheila, { space: 'mickeys', gone: false, awake: true, hold: true });
  for (let i = 0; i < 80 && !Sheila.mind.by[E.id]; i++) { L.advanceTo(G.t + 1, true); Object.assign(Ada, { space: 'home', gone: false, awake: true }); Object.assign(Sheila, { space: 'mickeys', gone: false, awake: true }); L.gameStep(0); }
  want(Sheila.mind.by[E.id] && Sheila.mind.by[E.id].from === 'ada', 'Sheila never heard');
  want(L.X('town').rang.filter((r) => r[0] === 'ada').length === 1, JSON.stringify(L.X('town').rang));
});

// ---------- found by the second fresh pair of eyes on 24 December, and kept ----------
const law = () => L.X('law'), stop = async (giving, cause = { backAtTheSpot: true }) => { answers = giving.slice(); law().spot = null; at(P_('pc'), 5.6, -24); L.SYSTEMS.find((s) => s.id === 'law').hook.challenge(cause); await settle(); return law().challenges.at(-1); };
/** They come for him and he goes with them; the hours he was held. */
const taken = async () => {
  const from = G.t, a = G.story.arrest;
  for (let i = 0; i < 300 && G.story.arrest === a; i++) { answers = [/^Go with/]; for (const id of ['pc', 'ellis']) if (!P_(id).gone && P_(id).space === 'street') Object.assign(P_(id), { x: G.tom.x, z: G.tom.z + 1.5 }); L.policeStep(0.2); await settle(); }
  for (let i = 0; i < 40; i++) await settle();
  return (G.t - from) / 60;
};
scene('away: a detective, a demand and an ending wait until he is awake; the street does not', async () => {
  const { E } = await window_(['ada'], { hour: 8 });
  G.story.ended = 1;
  Object.assign(L.X('acts'), { act: 3, insp: { letterT: G.t, startDay: 2, day: 1, grades: ['holds'], inWriting: 0, done: false, lastDay: 2 } });
  Object.assign(L.X('law').ellis, { stage: 1 });
  Object.assign(L.X('acts').insp, { startDay: 1 });
  L.X('endings').landAfterT = G.t + 60;
  L.X('rivals').moves.push({ id: 'widow', rung: 2, name: 'x', show: { how: 'said to his face', by: 'lee', line: 'Mrs Jensen', pressure: true }, t: G.t, shownT: null });
  Object.assign(G.tom, { space: 'caff', x: 0, z: 0 });
  Object.assign(P_('lee'), { space: 'caff', x: 1, z: 0, gone: false, awake: true, hold: true });
  asked = [];
  G.paused = true;
  L.advanceTo(G.t + 9.5 * 60, false);
  await settle();
  want(!asked.length && !L.X('endings').done, 'while the time went: ' + asked.map((a) => a.line).join(' / '));
  want((E.stmt || []).includes('ada'), 'and she did not ring meanwhile');
  G.paused = false;
});
scene('arrests: a statement made while he is in the cells for one deed brings them again for the other', async () => {
  const { E: A } = await window_([]);
  G.story.arrest = { e: A.id, violent: false, due: G.t, by: [] };
  Object.assign(G.tom, { x: 5.6, z: -40 });
  const W = at(P_('ada'), 5.6, -45); W.ang = 0; W.mind.fam = 0.7;
  const B = L.act('window_in', { thing: 'the other window', owner: 'rita', noiseR: 45 });
  await taken();
  want(law().takenFor[A.id] && !law().takenFor[B.id], 'done with ' + JSON.stringify(law().takenFor));
  want((B.stmt || []).includes('ada') && G.story.arrest && G.story.arrest.e === B.id, 'nobody comes for the second: ' + JSON.stringify(G.story.arrest));
});
scene('arrests: taken tonight for a blow, he is still wanted in the morning for the window, and never twice for one', async () => {
  const { E: B } = await window_(['ada']);
  Object.assign(G.tom, { space: 'boarding' });
  await step(40);
  want(G.story.arrest && G.story.arrest.e === B.id, 'she did not ring');
  Object.assign(G.tom, { space: 'street' });
  const A = L.act('strike', { target: 'kevin', silent: true });
  law().reports.push({ e: A.id, t: G.t, named: true, victim: true });
  await stop(['I have been indoors.']);
  want(G.story.arrest.e === A.id, 'taken for ' + JSON.stringify(G.story.arrest));
  await taken();
  want(G.story.arrest && G.story.arrest.e === B.id && G.story.arrest.due > G.t, 'the morning is forgotten: ' + JSON.stringify(G.story.arrest));
  G.story.arrest.due = G.t;
  await taken();
  want(!G.story.arrest && law().takenFor[A.id] && law().takenFor[B.id], 'still wanted: ' + JSON.stringify(G.story.arrest));
});
scene('arrests: what was found on him is its own deed, and he is not taken again when somebody rings about it', async () => {
  const { E } = await window_([], { kind: 'pocket', target: 'ada' });
  L.X('crime').pockets.push({ id: 'watch', name: "a man's gold watch", unlawful: true, e: E.id });
  await stop(['Turn them out.']);
  want(G.story.arrest && G.story.arrest.e === E.id, JSON.stringify(G.story.arrest));
  const held = await taken();
  want(held === 6 && law().charges.at(-1).offence === 'theft', `held ${held} hours, ${JSON.stringify(law().charges)}`);
  L.X('walks').walks.length = 0;
  L.emit('crime.lifted', { e: E.id, from: 'ada', missedBy: G.t });
  Object.assign(G.tom, { space: 'boarding' });
  await step(90);
  want(!G.story.arrest, 'and he is wanted for it again');
});
scene('arrests: a second note is a second note, whatever is on the book, and a gun is a gun', async () => {
  const { E } = await window_([], { kind: 'kill', target: 'wayne' });
  G.money.clean = 5000;
  law().reports.push({ e: E.id, t: G.t, described: true });
  for (let i = 0; i < 2; i++) await stop(['A note, folded small.']);
  want(G.story.arrest && !G.story.arrest.e && G.story.arrest.offence === 'bribery', JSON.stringify(G.story.arrest));
  const note = await taken();
  await window_([]);
  L.X('crime').pockets.push({ id: 'gun', name: 'a revolver', unlawful: true });
  await stop(['Turn them out.'], { carryingAtNight: true });
  const gun = await taken();
  want(note === 2 && gun === 12, `${note} hours for the note and ${gun} for the gun`);
  return 'two hours and a caution; twelve and a charge';
});
scene('constable: his round over, he goes in, and comes out again the next night', async () => {
  await window_([], { hour: 22 });
  law().beat = null; // the scene put everybody away
  Object.assign(G.tom, { space: 'boarding' });
  await step(5);
  want(P_('pc').space === 'street' && !P_('pc').gone, 'he is not out at ten');
  passTown(12 * 60);
  want(P_('pc').gone || P_('pc').space !== 'street', 'he stands in the street at ten in the morning');
  passTown(12.5 * 60);
  want(P_('pc').space === 'street' && !P_('pc').gone, 'and he did not come out the next night');
});
scene('witness: down, or in a hospital bed, she rings nobody until she is on her feet', async () => {
  for (const how of ['hospital', 'down']) for (const when of [0, 4]) {
    const { E } = await window_(['ada']), P = P_('ada');
    if (when) await step(when);
    if (how === 'down') Object.assign(P, { down: true, downT: G.t + 6000, route: null });
    else { L.X('cars').inHospital.ada = { untilT: G.t + 1440 }; Object.assign(P, { gone: true, override: { where: 'off', act: 'idle', until: G.t + 1440 } }); }
    Object.assign(G.tom, { space: 'boarding' });
    await step(50);
    want(!(E.stmt || []).length, `${how}, after ${when} minutes, and she rang`);
    if (how === 'down') P.down = false;
    else { delete L.X('cars').inHospital.ada; P.gone = false; P.override = null; }
    await step(50);
    want((E.stmt || []).includes('ada'), `${how}: up again, and she never rang: ${walk('ada').st}`);
  }
});
scene('save: a car stopped by the patrol car is caught after a load too, and a waiting fare still pays', async () => {
  await window_([]);
  Object.assign(G.car, { x: 5, z: -20, v: 0 });
  Object.assign(G.tom, { x: 5, z: -20, inCar: true });
  law().carChase = { seconds: 0, unseen: 0, slow: 0, trail: [[5, -20]] };
  await loadTown(saveTown());
  L.plug(real);
  for (let i = 0; i < 80 && law().carChase; i++) { L.simStep(0.1); L.gameStep(0.1); }
  want(G.story.arrest && G.story.arrest.ran, 'he got away by loading');
  G.story.arrest = null;
  Object.assign(G.tom, { x: 5, z: -20, inCar: true });
  L.X('fares').log.push({ id: 'wait', st: 'carrying' });
  L.X('fares').waiting = { pid: 'darren', untilPlayed: G.played + 10, x: 5, z: -20, pay: 300 };
  const had = G.money.clean + G.money.dirty;
  await loadTown(saveTown());
  L.plug(real);
  for (let i = 0; i < 200; i++) { L.simStep(0.1); L.gameStep(0.1); G.played += 0.1; }
  want(G.money.clean + G.money.dirty === had + 900, `he was paid ${G.money.clean + G.money.dirty - had} pence`);
});

scene('arrests: the gravest leads: the killing is not let off with the window, nor the gun, nor by running', async () => {
  const { E: W } = await window_([]);
  const K = L.act('kill', { target: 'wayne', silent: true });
  law().reports.push({ e: W.id, t: G.t, named: true });
  G.story.arrest = { e: K.id, violent: true, due: G.t + 700, by: ['ada'], also: [W.id] };
  await stop(['It was me.']);
  let held = await taken();
  want(held === 22 && law().takenFor[K.id] && law().takenFor[W.id], `owned up to the window, wanted for a killing: ${held} hours`);
  const { E } = await window_([]);
  law().reports.push({ e: E.id, t: G.t, named: true });
  L.X('crime').pockets.push({ id: 'gun', name: 'a revolver', unlawful: true });
  await stop(['I have been indoors.', 'Turn them out.']);
  held = await taken();
  want(held === 12 && law().takenFor[E.id], `named for a window with a gun on him: ${held} hours`);
  const { E: K2 } = await window_([], { kind: 'kill', target: 'wayne' });
  const a = (G.story.arrest = { e: K2.id, violent: true, due: G.t, by: ['ada'] });
  for (let i = 0; i < 900 && G.story.arrest === a && a.st !== 'gone'; i++) { answers = [/^Run/]; if (a.st === 'come') Object.assign(P_('ellis'), { x: G.tom.x, z: G.tom.z + 1.5 }); if (a.st === 'chase') G.tom.x = 300; L.policeStep(0.2); await settle(); }
  want(G.story.arrest && G.story.arrest.e === K2.id && !G.story.arrest.st && G.story.arrest.due === 3 * 1440 + 540, 'he ran from her, and the killing is forgotten: ' + JSON.stringify(G.story.arrest));
});
scene('save: written the moment he wakes, it still owes the night to those who waited; an older save puts the constable right', async () => {
  const ends = [];
  for (const load of [false, true]) {
    await window_([], { hour: 22 });
    L.gameStep(0);
    Object.assign(G.tom, { space: 'boarding', x: 7.2, z: -46.5 });
    L.advanceTo(3 * 1440 + 7 * 60);
    if (load) { await loadTown(saveTown()); L.plug(real); }
    L.gameStep(0);
    ends.push(JSON.stringify([L.X('econ').firmDays, L.X('econ').firmDue, G.money.clean, G.money.dirty]));
  }
  want(ends[0] === ends[1], ends.join(' and '));
  await window_([], { hour: 22 });
  law().beat = null;
  Object.assign(G.tom, { space: 'boarding', x: 7.2, z: -46.5 });
  await step(5);
  const old = JSON.parse(saveTown());
  delete old.x.law.out; delete old.x.lastMin; delete old.x.streetMin; delete old.story.wanted;
  await loadTown(JSON.stringify(old));
  L.plug(real);
  passTown(12 * 60);
  want(P_('pc').gone || P_('pc').space !== 'street', 'from an older save he stands out all day');
});

let bad = 0, n = 0;
for (const s of scenes) {
  if (only && !s.name.includes(only)) continue;
  n++;
  try {
    L.FAULTS.length = 0;
    const note = await s.run();
    if (L.FAULTS.length) throw new Error('a system failed: ' + L.FAULTS[0]);
    if (show) console.log('ok   ' + s.name + (note ? ' (' + note + ')' : ''));
  } catch (e) { bad++; console.log('NOT  ' + s.name + ': ' + (show ? e.stack : e.message)); }
}
console.log(`${n} scenes in the living town: ${n - bad} end as the rules have it, ${bad} otherwise`);
if (bad || !n) process.exitCode = 1;
