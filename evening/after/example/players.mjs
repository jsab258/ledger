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
      if (!this.S.talk) this.do(stop ? { time: 4 } : { until: min });
      if (stop && stop(this)) break;
    }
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
