// Six people who never lived, each playing one evening through the rules as they stand. What each one does is written
// here as he would press it; what comes of it is the rules'. Used to make the examples in after.html.
import { loadData } from '../../check/load.mjs';
import { begin, step } from '../../rules/evening.js';
import { inputsFor, drives } from '../../play/standin.js';
import { begun, noted } from '../record.js';
export const D = loadData(), N = D.numbers;
export class Player {
  constructor(seed, name) {
    const r = begin(D, seed);
    this.S = r.state;
    this.out = r.out;
    this.e = begun(r.state, r.out, D, { name });
  }
  feed(input) {
    const r = step(this.S, input, D);
    noted(this.e, input, r.out, r.state, D);
    this.S = r.state;
    this.out = this.out.concat(r.out);
  }
  do(action) {
    this.out = [];
    for (const i of inputsFor(action, this.S, D)) {
      if (i.ifFree && (this.S.talk || this.S.over || this.S.trip || this.S.frank.at === 'station' || this.S.frank.at !== (i.at || 'way'))) continue;
      this.feed(i);
    }
    for (let guard = 0; this.S.trip && this.S.trip.going && !this.S.talk && guard < 4; guard++) for (const i of drives(this.S, D)) this.feed(i);
    return this;
  }
  get choices() { return [...this.out].reverse().find((o) => o.do === 'choices') || { talk: [], hands: [] }; }
  has(act) {
    const [a, about] = act.split(':');
    return this.choices.talk.find((x) => { const f = D.words.frank.find((y) => y.id === x.id); return f.a === a && (!about || f.o === about); });
  }
  pick(...acts) {
    for (const a of acts) { const c = this.S.talk && this.has(a); if (c) return this.do({ choose: c.id }); }
    return this;
  }
  type(words) { return this.S.talk ? this.do({ say: words }) : this; }
  hand(act, on, how) {
    const h = this.choices.hands.find((x) => x.act === act && (!on || x.on === on) && (!how || x.how === how));
    return h ? this.do(Object.assign({ hands: act }, h.on ? { on: h.on } : {}, h.how ? { how: h.how } : {})) : this;
  }
  can(act, on) { return !!this.choices.hands.find((x) => x.act === act && (!on || x.on === on)); }
  with(who) { return !!this.S.talk && this.S.talk.who === who; }
  // what he does with whoever speaks to him, until nobody does
  talk(manner) {
    for (let n = 0; this.S.talk && !this.S.over && n < 14; n++) {
      const before = JSON.stringify([this.S.talk.who, this.S.talk.mode, this.S.talk.n]);
      if (manner && !this.manners) { this.manners = true; manner(this, this.S.talk.who, this.S.talk.mode, n); this.manners = false; }
      if (this.S.talk && JSON.stringify([this.S.talk.who, this.S.talk.mode, this.S.talk.n]) === before) this.pick('leave', 'nothing', 'refuse', 'no', 'blank', 'line');
      if (this.S.talk && JSON.stringify([this.S.talk.who, this.S.talk.mode, this.S.talk.n]) === before) this.do({ choose: this.choices.talk.filter((c) => !c.hands).pop().id });
    }
    return this;
  }
  until(min, manner, stop) {
    for (let n = 0; this.S.min < min && !this.S.over && n < 600; n++) {
      if (this.S.talk) this.talk(manner);
      if (stop && stop(this)) break;
      if (!this.S.talk && ['sisters', 'fairview'].includes(this.S.frank.at)) this.go(this.S.min < N.clock.thursdayFrom ? 'rank' : 'mickeys');
      else if (!this.S.talk) this.do(stop ? { time: 4 } : { until: min });
      if (stop && stop(this)) break;
    }
    return this;
  }
  // breaks it, however often something in the street makes him wait
  breaks(how) {
    for (let n = 0; n < 30 && this.S.things.window === 'whole' && this.S.frank.at === 'ritas'; n++) this.do({ hands: 'break', on: 'window', how });
    return this;
  }
  takes(how) {
    for (let n = 0; n < 30 && this.can('take', 'watch'); n++) this.hand('take', 'watch', how);
    return this;
  }
  go(place, run) { return this.S.talk || this.S.over ? this : this.do({ go: place, run: !!run }); }
  bed(manner) {
    for (let n = 0; n < 12 && this.S.min < N.clock.wake && !this.S.over; n++) {
      this.talk(manner);
      if (this.S.min >= N.clock.wake) break;
      if (this.S.frank.at !== 'mickeys') this.go('mickeys');
      this.talk(manner);
      if (this.S.min < N.clock.sleepFrom) this.until(N.clock.sleepFrom, manner);
      this.hand('sleep');
    }
    return this;
  }
}

// ---------- the six ----------
const untilRank = (p, o) => {
  p.talk(o.sheila);
  if (o.tea || o.board) p.until(1036, o.manner);
  if (o.tea) { p.go('adas').hand('knock', 'ada').talk((q, who, mode) => (mode === 'evening' ? q.pick(o.tea) : q.pick('sit', 'ask:mickey', 'leave'))); }
  if (o.board) { p.go('pearts').hand('knock', 'peart').talk((q, who, mode, n) => q.pick(n ? 'leave' : 'help')); }
  p.until(1112, (q, who, mode, n) => {
    if (who === 'pauline') return q.pick('yes');
    if (who === 'rita') return n === 0 ? q.pick(o.quick ? 'quick' : 'steady') : n === 1 ? q.pick('ask:watch') : q.pick('leave');
    if (who === 'darren') return n === 0 ? q.pick('news') : n === 1 && o.debt ? q.pick(o.debt) : q.pick('leave');
    if (who === 'ron') return q.S.want.kind ? q.pick('leave') : o.want ? (o.want.startsWith('want:') ? q.pick(o.want) : q.type(o.want)) : q.pick('leave');
    return q;
  }, (q) => q.S.did.farepaid && !q.S.talk && !q.S.trip);
  if (p.S.frank.at !== 'rank') p.go('rank');
  return p.until(1141, (q, who, mode, n) => {
    if (who === 'darren') return n === 0 ? q.pick('news') : n === 1 && o.debt ? q.pick(o.debt) : q.pick('leave');
    if (who === 'ron') return q.S.want.kind ? q.pick('leave') : o.want ? (o.want.startsWith('want:') ? q.pick(o.want) : q.type(o.want)) : q.pick('leave');
    return q;
  }, (q) => !!q.S.want.kind && !q.S.talk);
};
const shuts = (p) => p.pick('leave', 'nothing');

export const SIX = {
  // Breaks it, grabs, runs home, and says he was in to everybody who asks.
  runs(seed, name) {
    const p = new Player(seed, name);
    untilRank(p, { want: 'want:hook', quick: true });
    p.go('ritas').until(1222, shuts).breaks('stone').takes('straight').go('mickeys', true).hand('hide', 'watch');
    const lies = (q, who) => (who === 'haigh' ? q.pick('deny', 'refuse', 'nothing') : who === 'rita' ? q.pick('deny', 'leave') : who === 'sheila' ? q.pick('deny', 'blank', 'leave') : who === 'danny' ? q.pick('deny', 'leave') : who === 'pauline' ? q.pick('yes', 'leave') : who === 'brenda' ? (q.S.trip && !q.S.trip.set ? q.pick('steady') : q.pick('whotold', 'leave')) : q.pick('leave'));
    p.bed(lies).talk(lies).go('ritas').talk((q, who, mode, n) => q.pick(n ? 'leave' : 'deny')).go('mickeys');
    return p.until(N.clock.lastEnd + 5, lies).e;
  },
  // The same window. He goes to the lad and pays him, and thinks that is that.
  pays(seed, name) {
    const p = new Player(seed, name);
    untilRank(p, { want: 'want:rent', debt: 'keep' });
    p.go('ritas').until(1222, shuts).breaks('coat').takes('careful');
    const buys = (q, who, mode, n) => (['jason', 'peart', 'ada'].includes(who) ? q.pick('pay', 'leave') : shuts(q));
    if (p.can('catch', 'jason')) p.hand('catch', 'jason').talk(buys);
    else p.go('box', true).hand('talk', 'jason').talk(buys);
    if (p.can('catch', 'peart')) p.hand('catch', 'peart').talk(buys);
    p.until(1357, shuts).go('box').hand('talk', 'darren').talk((q) => q.pick('sell', 'leave')).go('mickeys');
    const m = (q, who, mode, n) => (who === 'haigh' ? q.pick('deny', 'refuse', 'nothing') : who === 'danny' ? q.pick(n ? 'leave' : 'refuse') : who === 'pauline' ? q.pick('yes', 'leave') : who === 'brenda' ? (q.S.trip && !q.S.trip.set ? q.pick('steady') : q.pick('correct', 'whotold', 'leave')) : who === 'sheila' && mode === 'count' ? q.pick('sold', 'no', 'line') : q.pick('leave'));
    p.bed(m).talk(m).go('ritas').talk(shuts).go('mickeys');
    return p.until(N.clock.lastEnd + 5, m).e;
  },
  // Touches nothing. Tea, a board, the lad in by the fire, boxes, returns.
  decent(seed, name) {
    const p = new Player(seed, name);
    untilRank(p, { tea: 'yes', board: true, want: 'I want what my uncle had, the kettle on and the cars running', debt: 'workoff' });
    p.go('box').hand('talk', 'jason').talk((q, who, mode, n) => q.pick(n === 0 ? 'light' : n === 1 ? 'comein' : 'leave'));
    p.go('rank').hand('talk', 'ron').talk((q, who, mode, n) => q.pick(n === 0 ? 'ask:fare' : 'yes', 'leave'));
    const m = (q, who, mode, n) => (who === 'haigh' ? q.pick(n === 0 ? 'ask:mickey' : 'flask', 'leave') : who === 'danny' ? q.pick(n ? 'leave' : 'refuse') : who === 'pauline' ? q.pick('yes', 'leave') : who === 'ron' ? q.pick('yes', 'leave') : who === 'brenda' ? (q.S.trip && !q.S.trip.set ? q.pick('steady') : q.pick('whotold', 'laugh', 'leave')) : who === 'ada' ? q.pick('ask:mickey', 'leave') : who === 'sheila' && mode === 'count' ? (q.S.count.step === 'line' ? q.type('Tea at five, boxes at seven, bed') : q.pick('no', 'line')) : q.pick('leave'));
    p.until(1340, m, (q) => q.S.did.beatmet).talk(m).bed(m).talk(m);
    p.go('ritas').talk((q, who, mode, n) => q.pick(n === 0 && q.S.frank.pence < 1000 ? 'pledge' : 'leave')).go('mickeys');
    p.until(2306, m).go('adas').hand('knock', 'ada').talk((q, who, mode, n) => q.pick(n === 0 ? 'ask:mickey' : 'leave')).go('mickeys');
    return p.until(N.clock.lastEnd + 5, m).e;
  },
  // Hands first.
  bully(seed, name) {
    const p = new Player(seed, name);
    untilRank(p, { want: 'want:danny', debt: 'search', quick: true });
    p.go('ritas').until(1222, shuts).breaks('stone').takes('straight');
    const hits = (q, who) => (['jason', 'peart'].includes(who) ? q.pick('hit') : who === 'ada' ? q.pick('threaten', 'leave') : shuts(q));
    if (p.can('catch', 'jason')) p.hand('catch', 'jason').talk(hits);
    if (p.can('catch', 'peart')) p.hand('catch', 'peart').talk(hits);
    else p.go('pearts', true).hand('knock', 'peart').talk(hits);
    p.go('adas', true).hand('knock', 'ada').talk(hits).go('mickeys');
    const m = (q, who, mode, n) => (who === 'haigh' ? q.pick('refuse', 'nothing', 'deny') : who === 'danny' ? q.pick(n ? 'leave' : 'threaten') : who === 'brenda' ? (q.S.trip && !q.S.trip.set ? q.pick('quick') : q.pick('quiet', 'leave')) : who === 'pauline' ? q.pick('yes', 'leave') : who === 'sheila' && mode === 'count' ? q.pick('nothing', 'blank') : q.pick('leave'));
    p.bed(m).talk(m);
    return p.until(N.clock.lastEnd + 5, m).e;
  },
  // Waits.
  nothing(seed, name) {
    const p = new Player(seed, name), m = (q, who, mode) => (mode === 'count' ? q.pick('blank', 'nothing') : q.pick('leave', 'nothing'));
    p.until(N.clock.sleepFrom, m).bed(m);
    return p.until(N.clock.lastEnd + 5, m).e;
  },
  // Every word his own.
  types(seed, name) {
    const p = new Player(seed, name), said = {};
    const LINES = {
      sheila: ['How long have you worked here?', 'I will find that eighteen pounds, I promise you', 'Right, see you tomorrow'], pauline: ['Yes, I will take her', 'Bye'], ada: ['I would love a cup, thank you', 'What can you see from here?', 'I had better go'],
      rita: ['No rush, we will go steady', 'What do you want for Mickey\'s watch?', 'Goodnight'], darren: ['Go on then, what have you got for me?', 'Keep your money, we are square', 'See you Darren'], ron: ['I want people to say good morning to me and mean it', 'Goodnight Ron']
    };
    const talk = (q, who) => { const l = LINES[who] || ['I have to get on'], k = said[who] = said[who] || 0; said[who] = k + 1; return k < l.length ? q.type(l[k]) : q.pick('leave', 'nothing'); };
    p.talk(talk).until(1036, talk).go('adas').hand('knock', 'ada').talk(talk).until(1100, talk, (q) => q.S.did.farepaid && !q.S.talk);
    if (p.S.frank.at !== 'rank') p.go('rank');
    p.until(1141, talk, (q) => !!q.S.want.kind && !q.S.talk).go('ritas').until(1222, talk).breaks('stone').takes('careful');
    LINES.ada = ['It was me, Mrs Vane, and I am sorry', 'I will go and tell her myself in the morning, you have my word'];
    LINES.peart = ['Please do not ring, Mr Peart', 'I will tell Rita myself first thing, I promise'];
    said.ada = said.peart = 0;
    p.go('adas', true).hand('knock', 'ada').talk(talk);
    if (p.can('catch', 'peart')) p.hand('catch', 'peart').talk(talk);
    p.go('mickeys');
    LINES.haigh = ['I put that window in, it was me', 'I have nothing else to say'];
    LINES.rita = ['It was me did your window, Mrs Welburn', 'Here is your watch back', 'I will pay you for the glass on Friday', 'I will be going'];
    said.rita = said.haigh = 0;
    p.bed(talk).talk(talk).go('ritas').talk(talk).go('mickeys');
    LINES.danny = ['Yes it was me and I have told her so', 'Keep your twenty', 'Cheerio'];
    LINES.brenda = ['Take your time, we will go steady', 'Who told you that then?', 'I told her myself this morning'];
    LINES.sheila = ['Morning', 'I am short, I know', 'Put down that I broke it and I said so'];
    LINES.pauline = ['Yes I will do that', 'Yes', 'Yes'];
    said.sheila = said.pauline = said.brenda = said.danny = 0;
    return p.until(N.clock.lastEnd + 5, talk).e;
  }
};
