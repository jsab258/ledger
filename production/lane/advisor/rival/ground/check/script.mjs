// One evening driven by a short script, in the words of the buttons: what the checks that prove a promise are written in.
import { loadData } from './load.mjs';
import { begin, step } from '../rules/evening.js';
import { play } from '../play/standin.js';
export const D = loadData(), N = D.numbers;
export class Evening {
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
    if (stop && stop(this)) return this;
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
    if (this.S.talk && this.S.talk.who === 'darren') { this.pick('news'); for (let i = 0; i < 6 && this.S.talk && this.S.talk.who === 'darren'; i++) this.pick('leave', 'keep'); }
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
