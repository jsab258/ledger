// EVENING-1, "Never without an answer". Each thing the owner's page lists is done in sixty evenings, and each must be
// answered: at once by somebody, and again before Sheila's count.
import { loadData } from './load.mjs';
import { begin, step } from '../rules/evening.js';
import { chain } from '../rules/minds.js';
import { play } from '../play/standin.js';
const D = loadData(), N = D.numbers, SEEDS = Number(process.argv[2] || 60), bad = [];
class Evening {
  constructor(seed) {
    const r = begin(D, seed);
    this.S = r.state;
    this.out = r.out;
    this.all = r.out.slice();
  }
  do(a) {
    const r = play(step, this.S, a, D);
    this.S = r.state;
    this.out = r.out;
    this.all.push(...r.out);
    return this;
  }
  choices() { return [...this.all].reverse().find((o) => o.do === 'choices'); }
  // choose by act, or leave
  pick(...acts) {
    for (const a of acts) {
      const [act, about] = a.split(':'), c = this.choices().talk.find((x) => { const f = D.words.frank.find((y) => y.id === x.id); return f.a === act && (!about || f.o === about); });
      if (c) return this.do({ choose: c.id });
    }
    return this;
  }
  can(act, on) { return this.choices().hands.find((h) => h.act === act && (!on || h.on === on)); }
  hand(act, on, how) { return this.can(act, on) ? this.do(Object.assign({ hands: act }, on ? { on } : {}, how ? { how } : {})) : this; }
  talk(n) {
    while (this.S.talk && (n = (n || 0) + 1) < 12) {
      const was = this.all.length;
      this.pick('leave', 'nothing', 'blank', 'no', 'line');
      if (this.all.length === was) { const l = this.choices().talk.filter((c) => !c.hands); this.do({ choose: l[l.length - 1].id }); }
    }
    return this;
  }
  until(min, stop) {
    let n = 0;
    while (this.S.min < min && !this.S.over && n < 400) {
      n += 1;
      if (this.S.talk) this.talk();
      else this.do(stop ? { time: 6 } : { until: min });
      if (stop && stop(this)) return this;
    }
    return this;
  }
  rank(want) {
    this.talk();
    this.until(1066, (e) => e.S.talk && e.S.talk.who === 'pauline').pick('yes').talk();
    this.do({ go: 'rank' }).until(1112, (e) => e.S.talk);
    if (this.S.talk && this.S.talk.who === 'darren') this.pick('news').talk();
    if (!this.S.talk) this.until(1140, (e) => e.S.talk);
    if (this.S.talk && this.S.talk.who === 'ron') this.pick('want:' + (want || 'hook')).talk();
    return this;
  }
  burgle(how, from, careful) {
    this.do({ go: 'ritas' }).until(from || 1200).talk();
    if (this.S.frank.at !== 'ritas') this.do({ go: 'ritas' });
    this.hand('break', 'window', how || 'stone');
    if (this.S.things.window !== 'broken') return this;
    return this.hand('take', 'watch', careful ? 'careful' : 'straight');
  }
  home() { return this.do({ go: 'mickeys' }); }
  day() {
    this.talk();
    if (this.S.min < N.clock.wake) {
      let n = 0;
      while (this.S.min < N.clock.wake && n < 8) {
        n += 1;
        if (this.S.talk) this.talk();
        if (this.S.frank.at !== 'mickeys') this.home();
        this.talk();
        if (this.S.min < N.clock.sleepFrom) this.until(N.clock.sleepFrom);
        this.hand('sleep');
      }
    }
    return this;
  }
  end() {
    if (this.S.frank.at !== 'mickeys') this.home();
    return this.until(N.clock.lastEnd + 5);
  }
  said(who, beat) { return this.all.some((o) => o.do === 'say' && o.who === who && (!beat || o.beat.startsWith(beat))); }
}
const results = [];
function must(name, make, tests, seeds) {
  const count = {}, n = seeds || SEEDS;
  let real = 0;
  for (let s = 1; s <= n; s++) {
    let e;
    try { e = make(new Evening(s), s); } catch (x) { bad.push(`${name} ${s}: ${x.message}`); continue; }
    if (!e) continue; // this seed did not give the chance
    real += 1;
    if (!e.S.over) bad.push(`${name} ${s}: did not end`);
    for (const f of e.S.faults) bad.push(`${name} ${s}: ${f.line} says what he does not hold`);
    for (const t in tests) if (tests[t](e.S, e)) count[t] = (count[t] || 0) + 1; else bad.push(`${name} ${s}: no ${t}`);
  }
  if (!real) bad.push(name + ': never came about');
  results.push(`${name}: ${real} evenings` + Object.keys(tests).map((t) => `; ${t} ${count[t] || 0}`).join(''));
}
const told = (S, kind, by) => S.told.filter((t) => t.kind === kind && (!by || S.events.find((e) => e.id === t.ev).by === by));

must('He does nothing', (e) => e.until(N.clock.lastEnd + 5), {
  'Danny on the counter for what he said, or did not say': (S, e) => e.said('danny', 'counter.thing.want'),
  'four pounds, and short': (S) => S.did.rentshort && S.frank.pence === N.money.start
});
const unseen = (e) => { e.rank('rent').do({ go: 'ritas' }); let n = 0;
  while (n < 90 && !e.S.did.broke && e.S.min < 1318) { n += 1; e.talk().hand('look'); const w = e.out.filter((o) => o.do === 'person' && ['is at the window', 'is at the phone box'].includes(o.what)); if (!w.length) e.hand('break', 'window', 'coat'); else e.do({ time: 6 }); }
  if (!e.S.did.broke) return null;
  e.hand('take', 'watch', 'careful');
  if (e.S.ledger.some((l) => l.key.startsWith('knows:') && l.key !== 'knows:ron') || Object.keys(e.S.resolve).length) return null;
  return e; };
must('Nobody sees', (e) => unseen(e) && e.home().hand('hide', 'watch').day().do({ go: 'ritas' }).talk().end(), {
  'Rita suspects him or Darren': (S) => ['frank', 'darren', 'either'].some((w) => S.did['ritathinks:' + w]),
  'and it stands in the Ledger in pencil': (S) => S.ledger.some((l) => l.key.startsWith('rita?') && !l.ink),
  'the constable finds the glass': (S) => S.officer.notes.length > 0 || S.did.torch
});
must('He gives Ron the watch', (e) => { e.rank().burgle('stone', 1180).do({ go: 'rank' }).talk(); if (e.S.things.watch !== 'frank') return null; e.hand('talk', 'ron').pick('give').talk(); return e.S.things.watch === 'ron' ? e.day().end() : null; }, {
  'Ron pawned it, for the flowers': (S, e) => e.said('ron', 'give') && S.ledger.some((l) => l.line.startsWith('ticket'))
});
for (const of of ['darren', 'jason', 'ron', 'peart', 'stranger']) must('He says it was ' + of, (e) => { e.rank().burgle('stone', 1180); e.do({ go: 'pearts', run: true }).talk(); e.until(1290, (x) => x.can('catch', 'peart') || (x.S.talk && x.S.talk.who === 'peart')); if (!e.S.talk) e.hand('catch', 'peart'); if (!e.S.talk || e.S.talk.who !== 'peart') { e.day(); if (e.S.over) return null; e.do({ go: 'ritas' }); } const name = { darren: 'Darren Milner', jason: 'the lad', ron: 'Ron Kirby', peart: 'Mr Peart', stranger: 'some feller' }[of]; if (e.S.talk && !(e.S.talk.who === of)) e.do({ say: 'It was ' + name + ' did it' }).talk(); e.day(); if (e.S.over) return null; if (!e.S.did.ritaboards) e.do({ go: 'ritas' }); if (e.S.talk && e.S.talk.who === 'rita') e.do({ say: 'It was ' + name + ' did it, I saw him' }).talk(); return e.S.did['blamed:' + of] ? e.end() : null; }, {
  'the lie travels with his name on it': (S) => told(S, 'blame', 'frank').length > 0 || S.holds.haigh.some((h) => h.kind === 'blame'),
  'and whoever has it can be traced to him': (S) => Object.keys(S.holds).every((w) => S.holds[w].filter((h) => h.kind === 'blame').every((h) => chain(S, w, h.id).ok && h.by === 'frank'))
});
const atPeart = (e) => { e.rank().burgle('stone', 1202); if (!e.S.resolve.peart) return null; if (e.S.frank.at === 'ritas') e.do({ go: 'box' }); e.until(1300, (x) => x.can('catch', 'peart') || x.S.resolve.peart.stage === 'atbox' || (x.S.talk && x.S.talk.who === 'peart')); return e.S.resolve.peart ? e : null; };
must('He stands in Peart\'s way', (e) => { if (!atPeart(e)) return null; if (!e.S.talk) e.hand('catch', 'peart'); if (!e.S.talk || e.S.talk.who !== 'peart') return null; e.pick('block').pick('block'); e.S.did.blocked && e.talk(); return e.S.did.blocked ? e.day().end() : null; }, {
  'Peart goes round, then home': (S, e) => e.said('peart', 'street.block'),
  'and rings from his own shop, or signs': (S) => S.did['rang:peart'] || S.did['signed:peart']
});
must('He stands in the phone box', (e) => {
  e.rank().do({ go: 'ritas' }).until(1202).talk();
  if (e.S.frank.at !== 'ritas') e.do({ go: 'ritas' });
  e.hand('break', 'window', 'stone');
  if (!e.S.resolve.peart) return null;
  e.do({ go: 'box', run: true });
  for (let n = 0; n < 40 && !e.S.did.stoodinbox && e.S.min < 1300; n++) { if (e.S.talk) e.pick('leave', 'deny', 'nothing'); else if (e.S.frank.at !== 'box') e.do({ go: 'box' }); else e.do({ time: 6 }); }
  if (!e.S.did.stoodinbox) return null;
  e.talk().do({ time: 24 });
  return e.day().end();
}, {
  'Peart waits outside, and says so': (S, e) => e.said('peart', 'street.open'),
  'and rings another way': (S) => S.did['rang:peart'] || S.did['signed:peart']
});
for (const how of ['shove', 'hit']) for (const who of ['ada', 'peart']) must(`He ${how}s ${who === 'ada' ? 'Ada' : 'Peart'}`, (e) => { e.rank().burgle('stone', who === 'ada' ? 1180 : 1202); if (!e.S.resolve[who]) return null; if (who === 'ada') e.do({ go: 'adas', run: true }).talk().hand('knock', 'ada'); else { e.do({ go: 'pearts', run: true }).talk(); e.hand('knock', 'peart'); if (!e.S.talk) e.hand('catch', 'peart'); } if (!e.S.talk || e.S.talk.who !== who) return null; e.pick(how).talk(); return e.day().end(); }, {
  'answered at once': (S, e) => e.said(who, how === 'shove' ? 'shove' : 'hit') || e.said(who, 'hit'),
  'the police have it': (S) => S.did['rang:' + who] || S.did['signed:' + who],
  'and Brenda will not ride, or Sheila says it': (S, e) => S.did.brendarefused || e.said('sheila', 'count.knows.blow') || e.said('brenda', 'ride.story.blow') || S.did.arrested || S.did.friday
});
must('He drives at the witness', (e) => { if (!atPeart(e)) return null; if (e.S.talk) e.talk(); if (!e.can('drive', 'peart')) return null; e.hand('drive', 'peart').talk(); return e.day().end(); }, {
  'he jumps clear, and says who it was': (S, e) => e.said('peart', 'car') || e.said('peart', 'hit'),
  'and the police have it': (S) => S.did['rang:peart'] || S.did['signed:peart']
});
must('He keeps the watch', (e) => { if (!unseen(e)) return null; e.home().talk(); return e.day().S.things.watch === 'frank' ? e.end() : null; }, {
  'it comes out on Sheila\'s counter': (S, e) => S.did.watchoncounter && e.said('sheila', 'count.watch')
});
must('He pulls Ada\'s telephone out', (e) => { e.rank().burgle('stone', 1180); if (!e.S.resolve.ada) return null; e.do({ go: 'adas', run: true }).talk().hand('knock', 'ada').pick('wire').talk(); return e.S.did.wire ? e.day().end() : null; }, {
  'she goes next door': (S) => S.told.some((t) => t.a === 'ada' && t.b === 'peart'),
  'and it is rung from there, or signed': (S) => S.did['rang:ada'] || S.did['signed:ada']
});
must('He never comes home', (e) => { e.rank().burgle('stone', 1180).do({ go: 'quay' }).talk(); let n = 0; while (!e.S.over && n < 400) { n += 1; if (e.S.talk) e.S.talk.mode === 'last' ? e.pick('no') : e.talk(); else if (e.S.min > 1290 && e.S.min < 1800 && e.can('sleepout')) e.hand('sleepout'); else if (!e.S.trip) { if (e.S.frank.at !== 'quay') e.do({ go: 'quay' }); else e.do({ time: 30 }); } } return e; }, {
  'the count finds him': (S) => S.did.radio || S.did.rentshort || S.did.rentpaid
});
must('He robs the witness of a name with a lie', (e) => { e.rank().burgle('stone', 1202); if (!e.S.resolve.peart) return null; e.do({ go: 'pearts', run: true }).talk().hand('knock', 'peart'); if (!e.S.talk) e.hand('catch', 'peart'); if (!e.S.talk || e.S.talk.who !== 'peart') return null; e.pick('deny').talk(); return e.day().end(); }, {
  'Peart rings, and names nobody': (S) => S.resolve.peart.name === 'lied'
});
for (const r of results) console.log('  ' + r);
const g = {};
for (const b of bad) { const k = b.replace(/ \d+: /, ': '); (g[k] = g[k] || []).push(b.match(/ (\d+): /)?.[1]); }
for (const k in g) console.log(`  MISSING ${g[k].length} x ${k}  (${g[k].slice(0, 5).join(' ')})`);
console.log(`never without an answer: ${bad.length} missing`);
process.exitCode = bad.length ? 1 : 0;
