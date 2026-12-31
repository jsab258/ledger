// sound.js - puts every noise at its place: left and right, near and far, dull behind a wall, a shot with the echo its walls give.
// Nothing in here can change the game. Works on a page and, for films and proofs, on an OfflineAudioContext with its own clock.
import { noises } from './noises.js';
import { echo } from './echo.js';
import { N } from '../sim/num.js';
import { clamp, hyp, wrap } from '../sim/util.js';

const MANY = { gravel: 5, setts: 5, lane: 4, boards: 4, flags: 4, stone: 4, tar: 4, revolver: 3, sawnoff: 2, masonry: 3, board: 3, sheet_metal: 2, car_body: 3, ground: 3, stoneground: 2, whine: 4, case1: 3, round: 4, glassCrack: 2, tin: 3, crock: 3, breath: 3, body: 2, plankhit: 2, sack: 2 };
const FLOOR = { gravel: 0.8, setts: 0.75, boards: 0.8, tar: 0.6, flags: 0.7, stone: 0.7 }, FIRST = ['revolver', 'sawnoff', 'cock', 'click', 'clickBig', 'cloth', 'leather', 'raise', 'gravel', 'setts', 'stone', 'openRev', 'round', 'closeRev', 'cases', 'masonry', 'tin', 'crock', 'board', 'plankhit', 'whine'];
const HIT = { masonry: 'masonry', heavy_metal: 'heavy_metal', plate_steel: 'plate_steel', car_body: 'car_body', sheet_metal: 'sheet_metal', glass: 'glassCrack', windscreen: 'windscreen', board: 'board', heavy_timber: 'heavy_timber', packed: 'packed', 'ground:gravel': 'ground', 'ground:setts': 'stoneground', 'ground:stone': 'stoneground', 'ground:tar': 'stoneground', 'ground:flags': 'stoneground', 'ground:boards': 'board', water: 'ground', tin: 'tin', crock: 'crock', plank: 'plankhit', sack: 'sack', bottle: 'crock' };

export class Sound {
  constructor(o = {}) { this.base = o.base || 'guns/'; this.vol = 1; this.lib = {}; this.last = {}; this.live = []; this.ear = { x: 0, z: 0, yaw: 0 }; this.ready = false; this.o = o; this.said = new Map(); }
  clock() { return this.o.clock ? this.o.clock() : this.C.currentTime; }
  /** the game stands still: so does every sound */
  sleep(on) { this.asleep = on; if (this.C) (on ? this.C.suspend?.() : this.C.resume?.())?.catch?.(() => { }); }
  start() { if (this.asleep) return; if (this.C) { if (this.C.state === 'suspended') this.C.resume?.().catch(() => { }); return; } const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return; try { this.open(new AC({ latencyHint: 'interactive' })); } catch { return; } this.C.resume?.().catch(() => { }); const work = () => { const t = performance.now(); while (this.queue.length && performance.now() - t < 6) this.make(); if (this.queue.length) setTimeout(work, 8); else { this.ready = true; this.lay(); } }; work(); this.voice(); }
  /** all at once, for a context that has its own clock */
  async whole(C) { this.open(C); while (this.queue.length) this.make(); this.ready = true; await this.voice(true); this.lay(); }
  open(C) {
    this.C = C; const G = v => { const g = C.createGain(); g.gain.value = v; return g; }, out = this.out = G(this.vol), lim = C.createDynamicsCompressor(); lim.threshold.value = -5; lim.knee.value = 4; lim.ratio.value = 14; lim.attack.value = 0.001; lim.release.value = 0.12; out.connect(lim); lim.connect(C.destination);
    // everything but shots goes through his ears, which a close shot shuts for a while
    this.ears = C.createBiquadFilter(); this.ears.type = 'lowpass'; this.ears.frequency.value = 18000; this.ears.Q.value = 0.3; this.duck = G(1); this.ears.connect(this.duck); this.duck.connect(out); this.bang = G(1); this.bang.connect(out); this.N = noises(C.sampleRate, 9); this.rooms = {}; for (const [k, t, d, f, w] of [['small', 0.5, 0.09, 3600, 0.004], ['mid', 1.8, 0.36, 2600, 0.03], ['wide', 3.4, 0.85, 1500, 0.12]]) { const [l, r] = this.N.answer(t, d, f, w), b = C.createBuffer(2, l.length, C.sampleRate); b.copyToChannel(l, 0); b.copyToChannel(r, 1); const v = C.createConvolver(); v.normalize = false; v.buffer = b; const g = G(1); v.connect(g); g.connect(out); this.rooms[k] = v; }
    this.queue = []; const K = Object.keys(this.N.make).sort((a, b) => (FIRST.includes(b) ? 1 : 0) - (FIRST.includes(a) ? 1 : 0)); for (const k of K) for (let i = 0; i < (MANY[k] || 1); i++) this.queue.push([k, () => this.N.make[k]()]); for (const k in this.N.loop) this.queue.push(['~' + k, () => this.N.loop[k]()]); this.queue.push(['~horn', () => this.N.horn()]);
  }
  make() { const [k, f] = this.queue.shift(), x = f(), b = this.C.createBuffer(1, x.length, this.C.sampleRate); b.copyToChannel(x, 0); (this.lib[k] ||= []).push(b); }
  mute(on) { this.quiet = on; if (this.out) this.out.gain.setTargetAtTime(on ? 0 : this.vol, this.clock(), 0.03); }
  async voice(all) { try { const [i, b] = await Promise.all([fetch(this.base + 'sound/voice.json').then(r => r.json()), fetch(this.base + 'sound/voice.mp3').then(r => r.arrayBuffer())]); this.words = i; this.pack = b; } catch { this.words = null; } }
  one(k) { const l = this.lib[k]; if (!l?.length) return null; let i = Math.floor(Math.random() * l.length); if (l.length > 1 && this.last[k] === i) i = (i + 1) % l.length; this.last[k] = i; return l[i]; }

  // ================================================================================================= one source at one place
  from(x, z, reach) { const e = this.ear, dx = x - e.x, dz = z - e.z, d = hyp(dx, dz), a = Math.atan2(dx, dz) - e.yaw, pl = this.g?.place, wall = pl && d > 0.6 ? (pl.blocked(x, 1.5, z, e.x, 1.6, e.z) ? 0.42 : 1) : 1, back = Math.cos(a) < 0 ? 0.82 : 1; return { d, gain: 1 / (1 + (d / (reach || 5)) ** 1.5) * (0.3 + 0.7 * wall), pan: clamp(-Math.sin(a) * 0.9 * Math.min(1, d / 1.5), -1, 1), cut: clamp(17000 / (1 + d * 0.06) * (0.2 + 0.8 * wall) * back, 450, 18000), wet: clamp(0.05 + d * 0.016, 0, 0.55) }; }
  play(b, x, z, o = {}) {
    const C = this.C; if (!b || !C) return null; const f = o.flat ? { d: 0, gain: 1, pan: 0, cut: 18000, wet: 0 } : this.from(x, z, o.reach), g0 = (o.gain ?? 1) * f.gain; if (g0 < 0.0015 && !o.loop) return null; const s = C.createBufferSource(); s.buffer = b; s.playbackRate.value = o.rate || 1; s.loop = !!o.loop; const lp = C.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = Math.min(f.cut, o.cut || 1e9); lp.Q.value = 0.4; const g = C.createGain(); g.gain.value = g0; const p = C.createStereoPanner(); p.pan.value = o.pan ?? f.pan; const w = C.createGain(); w.gain.value = f.wet * (o.wet ?? 1) * 0.5; s.connect(lp); lp.connect(g); g.connect(p); p.connect(o.bang ? this.bang : this.ears); g.connect(w); w.connect(this.rooms[this.inside ? 'small' : 'mid']); const at = this.clock() + (o.after || 0) + (o.flat ? 0 : f.d / N.sound.speed); s.start(at); const L = { s, lp, g, p, w, x, z, o, end: false }; s.onended = () => { L.end = true; }; if (o.who || o.loop) this.live.push(L); return L;
  }
  stop(L, t = 0.08) { if (!L || L.end || L.stopping) return; const n = this.clock(); L.g.gain.cancelScheduledValues(n); L.g.gain.setTargetAtTime(0, n, t / 3); L.stopping = true; try { L.s.stop(n + t * 2); } catch { } }
  lay() { const C = this.C, bed = (k, v) => { const s = C.createBufferSource(); s.buffer = this.lib[k][0]; s.loop = true; const q = C.createGain(); q.gain.value = v; s.connect(q); q.connect(this.ears); s.start(this.clock()); return q; }; this.wind = bed('~wind', 0.050); this.far = bed('~harbour', 0.016); this.ring = bed('~ears', 0); }

  // ================================================================================================= the shot
  shot(e) {
    const C = this.C, t0 = this.clock(), E = this.ear, m = { x: e.x, y: e.y, z: e.z }, d = hyp(m.x - E.x, m.z - E.z), wait = d / N.sound.speed, big = e.gun === 'sawnoff', me = d < 2.2, pl = this.g.place, wall = d > 1 && pl.blocked(m.x, 1.5, m.z, E.x, 1.6, E.z), a = Math.atan2(m.x - E.x, m.z - E.z) - E.yaw, pan = me ? 0.10 : clamp(-Math.sin(a) * 0.85, -1, 1), g = (big ? 1.0 : 0.88) * (me ? 1 : 1 / (1 + (d / 26) ** 1.3)) * (wall ? 0.62 : 1), buf = this.one(e.gun === 'sawnoff' ? 'sawnoff' : 'revolver'); if (!buf) return;
    const rate = (big ? 1 : 1.0) * (0.97 + Math.random() * 0.06), send = (b, at, gain, p, cut, to = this.bang, r = rate) => { const s = C.createBufferSource(); s.buffer = b; s.playbackRate.value = r; const f = C.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = cut; f.Q.value = 0.3; const q = C.createGain(); q.gain.value = gain; const n = C.createStereoPanner(); n.pan.value = clamp(p, -1, 1); s.connect(f); f.connect(q); q.connect(n); n.connect(to); s.start(at); return q; };
    send(buf, t0 + wait, g, pan, clamp(18000 / (1 + d * 0.035) * (wall ? 0.25 : 1), 600, 18000));
    const R = echo(pl, m, E); this.lastEcho = R; for (const q of R.early) { const b = Math.atan2(q.x - E.x, q.z - E.z) - E.yaw; send(buf, t0 + wait + q.t, (big ? 1.15 : 1) * q.g * 1.5 * (me ? 1 : 0.75), -Math.sin(b) * 0.95, q.dull, this.bang, rate * (this.o.proof ? 1 : 0.985)); }
    // the rest rolls: a little room, a yard, far water, as the walls and the open side say; and never before the first wall has answered
    const T = R.tail, pre = R.early.length ? Math.min(...R.early.map(q => q.t)) : clamp(2 * R.mean / N.sound.speed, 0, 0.25), roll = (k, v) => { if (v < 0.01) return; const s = C.createBufferSource(); s.buffer = buf; s.playbackRate.value = rate * 0.9; const q = C.createGain(); q.gain.value = v; s.connect(q); q.connect(this.rooms[k]); s.start(t0 + wait + pre); }; const near = R.roof ? 1 : clamp(1 - (T.len - 0.35) / 0.7, 0, 0.6), wide = clamp((T.len - 0.7) / 1.1, 0, 1); roll('small', near * T.g * 0.55 * g); roll('mid', (1 - near) * T.g * 0.34 * g); roll('wide', (0.12 + 0.5 * wide + 0.35 * R.open) * 0.30 * g);
    // ears: for a while everything else is under water
    if (this.o.softer !== true) { const hurt = me ? (R.roof ? 1.25 : 1) * (big ? 1.2 : 1) : clamp(1 - d / 9, 0, 0.6) * (wall ? 0.4 : 1); if (hurt > 0.1) { const f = this.ears.frequency, k = clamp(hurt, 0, 1); f.cancelScheduledValues(t0); f.setValueAtTime(Math.max(500, 18000 * Math.pow(0.055, k)), t0 + wait + 0.02); f.setTargetAtTime(18000, t0 + wait + 0.9 * k + 0.25, 0.55); this.duck.gain.cancelScheduledValues(t0); this.duck.gain.setValueAtTime(1 - 0.55 * k, t0 + wait + 0.01); this.duck.gain.setTargetAtTime(1, t0 + wait + 0.5, 0.5); if (this.ring) { const q = this.ring.gain; q.cancelScheduledValues(t0); q.setValueAtTime(0.012 * hurt, t0 + wait + 0.03); q.setTargetAtTime(0, t0 + wait + 0.6, 0.7); } } }
    // what it strikes, a breath later: as long as the bullet flies and the sound comes back
    const seen = new Set(); let n = 0; for (const h of e.s.hits) { const k = HIT[h.prop?.cls || h.cls]; if (!k || h.out && h.cls !== 'board' && h.cls !== 'sheet_metal' && h.cls !== 'car_body') continue; const id = h.pellet ? k + Math.round(h.x) + Math.round(h.z) : k + n; if (seen.has(id) || n > 6) continue; seen.add(id); n++; const after = h.far / N[e.gun === 'sawnoff' ? 'sawnoff' : 'revolver'].speed; if (h.out) { this.play(this.one('tear'), h.x, h.z, { gain: 0.35, reach: 8, after: after + 0.004, bang: true }); continue; } this.play(this.one(k), h.x, h.z, { gain: h.pellet ? 0.55 : 0.85, reach: 11, after, bang: true, rate: 0.93 + Math.random() * 0.14 }); if (h.glance || h.cls === 'heavy_metal' && Math.random() < 0.5 || h.flat && /setts|stone|tar|flags/.test(h.cls)) this.play(this.one('whine'), h.x, h.z, { gain: 0.42, reach: 12, after: after + 0.01, bang: true, rate: 0.85 + Math.random() * 0.35 }); }
    for (const b of e.s.bodies) this.play(this.one('body'), b.x, b.z, { gain: 0.8, reach: 7, after: b.far / 230, bang: true }); for (const q of e.s.near) if (q.who === this.g.frank && q.m < 1.3) this.play(this.one('pass'), E.x + 0.5, E.z, { gain: 0.8 * (1.4 - q.m), bang: true, pan: Math.random() < 0.5 ? -0.7 : 0.7 });
  }
  // ================================================================================================= what the game tells
  event(e, g) {
    this.g = g; if (!this.ready) return; const F = g.frank, me = e.who === F;
    switch (e.kind) {
      case 'shot': return this.shot(e);
      case 'gun': { const big = e.gun === 'sawnoff', v = me ? 1 : 0.8, P = (k, gain, reach = 4, o = {}) => this.play(this.one(k), e.x, e.z, { gain: gain * v, reach, ...o }); return ({ cock: () => P(big ? 'cock' : 'cock', 0.16, 3), click: () => P(big ? 'clickBig' : 'click', 0.62, 7), opened: () => { }, open: () => P(big ? 'openSawn' : 'openRev', 0.42, 5), cases: () => e.n && P(e.n > 1 ? 'cases' : 'case1', 0.34, 5, { after: 0.30 }), rounding: () => P(big ? 'roundBig' : 'round', 0.40, 5), closing: () => P(big ? 'closeSawn' : 'closeRev', 0.46, 6), raise: () => P('raise', 0.16, 3), out: () => P('leather', 0.26, 3), in: () => P('leather', 0.22, 3), reach: () => P('cloth', 0.22, 3), drop: () => P('gundrop', 0.7, 9), pick: () => P('pickup', 0.4, 4) }[e.what] || (() => { }))(); }
      case 'step': { const f = FLOOR[e.floor] ?? 0.7, own = me ? (e.low ? 0.10 : e.run ? 0.50 : 0.22) : e.run ? 0.85 : 0.5; return void this.play(this.one(e.floor === 'gravel' ? 'gravel' : e.floor), e.x, e.z, { gain: f * own * (e.soft ?? 1), reach: me ? 5 : e.run ? 10 : 6, rate: (me ? 1.05 : 0.95) * (0.93 + Math.random() * 0.14) }); }
      case 'stance': return void this.play(this.one('cloth'), F.x, F.z, { gain: 0.10 });
      case 'noise': return void this.play(this.one(e.what), e.x, e.z, { gain: e.gain ?? 0.7, reach: e.reach ?? 7, after: e.after || 0, rate: e.rate || (e.car ? 1 : 0.95 + Math.random() * 0.1), who: e.car });
      case 'glass': return void this.play(this.one('glassfall'), e.x, e.z, { gain: 0.9, reach: 12, after: 0.03 });
      case 'say': return void this.speak(e);
    }
  }
  async speak(e) {
    const w = this.words?.[e.id || e.text]; if (!w) return; const id = e.who.sayId = (e.who.sayId || 0) + 1; if (e.who.talk) this.stop(e.who.talk, 0.06); let b = this.said.get(e.id || e.text); if (!b) { try { b = await this.C.decodeAudioData(this.pack.slice(w[0], w[0] + w[1])); } catch { return; } this.said.set(e.id || e.text, b); if (this.said.size > 90) this.said.delete(this.said.keys().next().value); } if (id !== e.who.sayId) return;
    const loud = e.loud ?? 1, me = e.who === this.g.frank; e.who.talk = this.play(b, e.who.x, e.who.z, { who: e.who, gain: me ? 0.11 : 0.09 + 0.11 * loud, reach: me ? 6 : 6 + 13 * loud, wet: 0.8 + 1.2 * loud, rate: 1 });
  }
  frame(g, ear, dt) {
    this.g = g; this.ear = ear; if (!this.ready) return; const n = this.clock(), set = (p, v, t = 0.05) => p.setTargetAtTime(v, n, t); this.inside = ear.x > 8 && ear.x < 15 && ear.z > 6 && ear.z < 11.4;
    this.live = this.live.filter(l => !l.end); for (const L of this.live) { if (L.stopping) continue; if (L.o.who) { L.x = L.o.who.x; L.z = L.o.who.z; } const f = this.from(L.x, L.z, L.o.reach); set(L.g.gain, f.gain * (L.vol ?? L.o.gain ?? 1)); set(L.p.pan, f.pan); set(L.lp.frequency, f.cut); set(L.w.gain, f.wet * (L.o.wet ?? 1) * 0.5); }
    const S = g.siren, on = S && S.k > 0.01 && !S.hush; if (on && !this.sir) this.sir = this.play(this.lib['~siren'][0], S.x, S.z, { gain: S.k, reach: 40, loop: true }); if (this.sir && !on) { this.stop(this.sir, 0.6); this.sir = null; } if (on && this.sir) { this.sir.x = S.x; this.sir.z = S.z; this.sir.vol = S.k; }
    // his own breath when he is winded, his heart when somebody has a gun on him
    const F = g.frank; if (F.wind < 0.4 && (this.pant = (this.pant ?? 0) - dt) < 0) { this.pant = 0.75 + 0.5 * F.wind; this.play(this.one('breath'), F.x, F.z, { gain: 0.28 * (1.1 - F.wind), reach: 4, rate: 1.15 }); } const q = g.fear || 0; if (q > 0.15 && (this.beat = (this.beat ?? 0) - dt) < 0) { this.beat = 0.95 - 0.32 * q; this.play(this.one('heart'), F.x, F.z, { gain: 0.16 * q, flat: true }); }
    if ((this.hornT = (this.hornT ?? 22) - dt) < 0) { this.hornT = 50 + Math.random() * 60; this.play(this.lib['~horn'][0], ear.x + 5, -80, { gain: 0.5, reach: 14 }); }
  }
}
export { echo, wrap };
