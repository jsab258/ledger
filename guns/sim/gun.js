// gun.js - one gun and what is in it. Every chamber counts for itself: a live round, a spent case, or nothing.
import { N } from './num.js';

export class Gun {
  constructor(kind, o = {}) { this.kind = kind; this.g = N[kind]; const n = this.g.chambers, k = o.in ?? this.g.start; this.ch = Array.from({ length: n }, (_, i) => i < k ? 'live' : 'empty'); this.loose = o.loose ?? this.g.loose; this.top = 0; this.cool = 0; this.open = false; this.act = null; this.shots = 0; }
  get live() { let n = 0; for (const c of this.ch) if (c === 'live') n++; return n; }
  get spent() { let n = 0; for (const c of this.ch) if (c === 'spent') n++; return n; }
  get busy() { return !!this.act || this.open; }
  /** which hole the next round goes into, counted from the one on top */
  get hole() { const i = this.ch.indexOf('empty'); return i < 0 ? 0 : i + (this.kind === 'sawnoff' ? 0 : this.top); }
  /** the hammer falls: 'bang' or 'click'. The cylinder turns either way; the other barrel is next */
  pull() { const c = this.ch[this.top], bang = c === 'live'; if (bang) { this.ch[this.top] = 'spent'; this.shots++; } this.top = (this.top + 1) % this.ch.length; this.cool = bang ? this.g.between : 0.32; return bang ? 'bang' : 'click'; }
  /** one press on the loading button. Opens it, puts one round in, or says why not */
  load() { if (this.act) { this.act.more = true; return 'later'; } if (!this.open) { this.act = { k: 'open', t: 0, dur: this.g.open, more: true }; return 'open'; } return this.next(); }
  next() { if (this.ch.includes('empty') && this.loose > 0) { this.act = { k: 'round', t: 0, dur: this.g.round, more: false }; return 'round'; } this.shut(); return 'close'; }
  shut() { if (this.open || this.act?.k === 'open') this.act = { k: 'close', t: 0, dur: this.g.close }; }
  /** hold: the button is still down, so he goes on until it is full */
  step(dt, hold = false, say = () => { }) {
    this.cool = Math.max(0, this.cool - dt); const a = this.act; if (!a) { if (this.open) { this.idle = (this.idle || 0) + dt; if (hold || this.idle > 1.1) { this.idle = 0; if (hold) this.next(); else this.shut(); } } return; }
    if (!a.begun) { a.begun = true; say(a.k === 'open' ? 'open' : a.k === 'round' ? 'rounding' : 'closing'); } this.idle = 0; a.t += dt;
    if (a.k === 'open' && !a.out && a.t > a.dur * 0.62) { a.out = true; const n = this.spent; this.ch = this.ch.map(c => c === 'spent' ? 'empty' : c); say('cases', n); }
    if (a.k === 'round' && !a.in && a.t > a.dur * 0.7) { a.in = true; const i = this.ch.indexOf('empty'); if (i >= 0 && this.loose > 0) { this.ch[i] = 'live'; this.loose--; say('round', this.live); } }
    if (a.t < a.dur) return; this.act = null;
    if (a.k === 'open') { this.open = true; say('opened'); if (a.more || hold) this.next(); } else if (a.k === 'round') { if (a.more || hold) this.next(); } else if (a.k === 'close') { this.lock(); say('closed'); }
  }
  /** shut, whatever was going on. The first live round comes under the hammer */
  lock() { this.act = null; this.open = false; const n = this.ch.length, i = this.ch.indexOf('live'); if (i < 0 || this.ch[this.top] === 'live') return; this.top = i; for (let q = 0; q < n; q++) if (this.ch[(i + q) % n] === 'live' && this.ch[(i + q - 1 + n) % n] !== 'live') { this.top = (i + q) % n; break; } }
  /** he wants it now: snaps it shut whatever is in it. Says how long that takes */
  hurry() { if (this.act?.k === 'close') return this.act.dur - this.act.t; if (this.open || this.act) { this.act = { k: 'close', t: 0, dur: this.g.close * 0.8 }; return this.act.dur; } return 0; }
}
