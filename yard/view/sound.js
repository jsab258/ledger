// sound.js - puts the noises and his voice into the yard: left and right, near and far, dull behind a wall, with the answer of the
// brick round about. Everything follows from what the game says happened; nothing here can change the game.
import { noises } from './noises.js';
import { roomAt, floorAt } from '../sim/map.js';
const clamp = (v, a, b) => v < a ? a : v > b ? b : v, FLOORS = ['gravel', 'setts', 'mud', 'water', 'coal', 'cinders', 'tin', 'boards', 'roof', 'lane'];
const LOUD = { gravel: 0.8, setts: 0.75, mud: 0.6, water: 0.8, coal: 0.85, cinders: 0.75, tin: 1, boards: 0.8, roof: 0.95, lane: 0.6 };
// what the game calls a sound -> which noise, how loud
const KIND = { rattle: ['rattle', 0.5], tin: ['tindrop', 0.9], door: ['door', 0.8], sheet: ['sheet', 0.9], sash: ['sash', 0.6], glass: ['glass', 1], blow: ['blow', 1], hammer: ['hammer', 1], crack: ['crack', 1.1], drawer: ['drawer', 0.7], cab: ['door', 0.9], handle: ['handle', 0.55], lock: ['lock', 0.5], key: ['key', 0.45], click: ['click', 0.5], tear: ['tear', 0.7], thud: ['thud', 0.8], roof: ['roof', 0.9], stone: ['stone', 0.8], creak: ['creak', 0.75], scuff: ['cinders', 1.1], lever: ['lever', 1.1], fuse: ['fuse', 1], cough: ['cough', 0.9], phone: ['phonebell', 0.95], dial: ['dial', 0.55] };
const MOODS = { calm: 0.55, uneasy: 0.85, hunt: 0.9, sees: 1.35 };

export class Sound {
  constructor(o = {}) { this.base = o.base || ''; this.live = []; this.volume = 1.25; this.ready = false; this.lib = {}; this.last = {}; this.humT = 4; this.ear = { x: 0, z: 0, yaw: 0 }; }
  /** only after a key or a click may a page make a noise */
  start() {
    if (this.C) { if (this.C.state === 'suspended') this.C.resume().catch(() => { }); return; } const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return; let C; try { C = new AC({ latencyHint: 'interactive' }); } catch { return; } this.C = C; C.resume?.().catch(() => { });
    const out = this.out = C.createGain(); out.gain.value = this.volume; const press = C.createDynamicsCompressor(); press.threshold.value = -16; press.ratio.value = 5; press.attack.value = 0.004; press.release.value = 0.18; out.connect(press); press.connect(C.destination); this.N = noises(C.sampleRate, 9);
    this.yard = this.echo('yard', 0.55); this.room = this.echo('room', 0.5); this.queue = []; for (const k of Object.keys(this.N.make)) { const n = FLOORS.includes(k) ? 5 : ['rattle', 'stone', 'drawer', 'sash', 'breath'].includes(k) ? 3 : 1; for (let i = 0; i < n; i++) this.queue.push([k, () => this.N.make[k]()]); } for (const k of Object.keys(this.N.loop)) this.queue.push(['~' + k, () => this.N.loop[k]()]); for (let i = 0; i < this.N.TUNES; i++) this.queue.push(['~hum', () => this.N.hum(i)]); this.queue.push(['~band', () => this.N.band()], ['~horn', () => this.N.horn()]);
    const work = () => { const t = performance.now(); while (this.queue.length && performance.now() - t < 5) { const [k, f] = this.queue.shift(), x = f(), b = C.createBuffer(1, x.length, C.sampleRate); b.copyToChannel(x, 0); (this.lib[k] ||= []).push(b); } if (this.queue.length) setTimeout(work, 12); else { this.ready = true; this.lay(); } }; work(); this.voice();
  }
  mute(on) { this.quiet = on; if (this.out) this.out.gain.setTargetAtTime(on ? 0 : this.volume, this.C.currentTime, 0.03); }
  echo(kind, g) { const C = this.C, [l, r] = this.N.answer(kind), b = C.createBuffer(2, l.length, C.sampleRate); b.copyToChannel(l, 0); b.copyToChannel(r, 1); const v = C.createConvolver(); v.normalize = false; v.buffer = b; const q = C.createGain(); q.gain.value = g; v.connect(q); q.connect(this.out); return v; }
  /** his spoken lines lie one behind the other in one file; each is unpacked when he says it */
  async voice() { try { const [i, b] = await Promise.all([fetch(this.base + 'sound/voice.json').then(r => r.json()), fetch(this.base + 'sound/voice.mp3').then(r => r.arrayBuffer())]); this.words = i; this.pack = b; this.said = new Map(); } catch { this.words = null; } }

  // ================================================================================================= one source at one place
  /** how a place sounds from where he stands: loudness, side, dullness, how much echo */
  from(x, z, y, reach) {
    const e = this.ear, g = this.g, dx = x - e.x, dz = z - e.z, d = Math.hypot(dx, dz), a = Math.atan2(dx, dz) - e.yaw, wall = g ? g.pl.muffle(x, z, e.x, e.z) : 1, back = Math.cos(a) < 0 ? 0.8 : 1, near = 1 / (1 + (d / (reach || 5)) ** 1.6);
    return { d, gain: near * (0.35 + 0.65 * wall), pan: clamp(-Math.sin(a) * 0.85 * Math.min(1, d / 1.5), -1, 1), cut: clamp(17000 / (1 + d * 0.09) * (0.22 + 0.78 * wall) * back, 500, 18000), wet: clamp(0.10 + d * 0.022, 0, 0.7), inside: g && roomAt(x, z) !== 'yard' && roomAt(x, z) !== 'out' };
  }
  play(b, x, z, o = {}) {
    const C = this.C; if (!C || !b || C.state !== 'running') return null; const f = this.from(x, z, o.y || 1, o.reach); const g0 = (o.gain ?? 1) * f.gain; if (g0 < 0.002 && !o.loop) return null; const s = C.createBufferSource(); s.buffer = b; s.playbackRate.value = o.rate || 1; s.loop = !!o.loop; const lp = C.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = f.cut; lp.Q.value = 0.4; const g = C.createGain(); g.gain.value = g0; const p = C.createStereoPanner(); p.pan.value = f.pan; const w = C.createGain(); w.gain.value = f.wet * (o.wet ?? 1); s.connect(lp); lp.connect(g); g.connect(p); p.connect(this.out); g.connect(w); w.connect(f.inside ? this.room : this.yard); s.start(C.currentTime + (o.after || 0));
    const L = { s, lp, g, p, w, x, z, o, who: o.who, end: false }; s.onended = () => { L.end = true; for (const n of [s, lp, g, p, w]) n.disconnect(); }; if (o.who || o.loop || o.keep) this.live.push(L); return L;
  }
  stop(L, t = 0.08) { if (!L || L.end) return; const n = this.C.currentTime; L.g.gain.cancelScheduledValues(n); L.g.gain.setTargetAtTime(0, n, t / 3); L.stopping = true; try { L.s.stop(n + t * 1.6); } catch { } }
  one(k) { const l = this.lib[k]; if (!l || !l.length) return null; let i = Math.floor(Math.random() * l.length); if (l.length > 1 && this.last[k] === i) i = (i + 1) % l.length; this.last[k] = i; return l[i]; }
  /** what never stops: wind, harbour, the hum of the lamps */
  lay() { const C = this.C, bed = (k, g) => { const s = C.createBufferSource(); s.buffer = this.lib[k][0]; s.loop = true; const q = C.createGain(); q.gain.value = 0; q.gain.setTargetAtTime(g, C.currentTime, 1.5); s.connect(q); q.connect(this.out); s.start(); return q; }; this.wind = bed('~wind', 0.085); this.far = bed('~harbour', 0.03); }

  // ================================================================================================= what the game tells
  event(e, g) {
    this.g = g; if (!this.C || !this.ready) return; const mine = e.by !== 'man';
    if (e.type === 'sound') {
      if (e.kind === 'step' || e.kind === 'kettle' || e.kind === 'wireless' || e.kind === 'whoosh') { if (e.kind === 'whoosh') this.play(this.one('throw'), e.x, e.z, { gain: 0.35 }); return; } let k = KIND[e.kind]; if (e.kind === 'coal') k = ['coal', 0.8]; if (!k) return; let [n, v] = k; const soft = e.vol === 'soft' || e.reach < 3.4;
      if (e.kind === 'phone' && this.boxed(g)) this.play(this.one('burr'), g.map.phone.x, g.map.phone.z, { gain: 0.35, reach: 2, wet: 0 });
      if (soft && n === 'door') n = 'doorsoft'; if (soft && n === 'sheet') n = 'sheetsoft'; if (soft && n === 'drawer') n = 'drawersoft'; if (n === 'glass' && e.by === 'stone') n = 'lampsmash'; if (soft) v *= 0.45;
      if (e.kind === 'stone') { const f = FLOORS.includes(e.floor) ? e.floor : { metal: 'roof', wood: 'boards' }[e.floor]; if (f && f !== 'lane' && f !== 'setts') this.play(this.one(f), e.x, e.z, { gain: f === 'tin' || f === 'roof' ? 0.9 : 0.7, reach: 8, rate: 1.3 }); if (f !== 'tin' && f !== 'mud') this.play(this.one('stone'), e.x, e.z, { gain: 0.6, reach: 8 }); return; }
      this.play(this.one(n), e.x, e.z, { gain: v, reach: clamp(e.reach * 0.55, 3, 14), rate: 0.94 + Math.random() * 0.12 }); return;
    }
    if (e.type === 'say') this.speak(e, g); else if (e.type === 'grab') this.play(this.one('grab'), g.p.x, g.p.z, { gain: 1 }); else if (e.type === 'light') this.play(this.one('click'), 21.4, 7.7, { gain: 0.4 }); else if (e.type === 'puffed') { for (let i = 0; i < 3; i++) this.play(this.one('breath'), g.man.x, g.man.z, { gain: 0.8, reach: 6, who: g.man, after: 1.4 + i * 0.85, rate: 1 + Math.random() * 0.1 }); } else if (e.type === 'stance' || e.type === 'lean') this.play(this.one('cloth'), g.p.x, g.p.z, { gain: 0.10 });
    else if (e.type === 'state' && e.to !== 'calm') this.hush(); else if (e.type === 'missed') { this.play(this.one('cloth'), g.man.x, g.man.z, { gain: 0.8, reach: 6 }); this.play(this.one('thud'), g.man.x, g.man.z, { gain: 0.5, reach: 6 }); }
  }
  /** a foot comes down. The game tells how loud; the ground tells how it sounds */
  foot(who, body, g) {
    this.g = g; if (!this.ready) return; const me = who === 'player', q = me ? g.p : g.man; if (me && (q.act && q.act.kind !== 'force' || q.held)) return; const f = me && q.y > 1.6 ? 'roof' : floorAt(g.map, q.x, q.z), v = Math.hypot(q.vx || 0, q.vz || 0); if (v < 0.15) return; const run = v > 3, low = me && q.crouch, g0 = LOUD[f] * (me ? (run ? 0.85 : low ? (q.mode === 'slow' ? 0.10 : 0.17) : q.mode === 'slow' ? 0.16 : 0.34) : run ? 1.25 : 0.72);
    this.play(this.one(f), q.x, q.z, { gain: g0, reach: me ? 6 : f === 'tin' ? 12 : run ? 9 : 6.5, rate: (me ? 1.06 : 0.92) * (0.94 + Math.random() * 0.12) * (run ? 1.05 : 1) }); if (me && q.tin && run) this.play(this.one('rattle'), q.x, q.z, { gain: 0.2 });
  }
  boxed(g) { const q = g.map.phone; return Math.hypot(g.p.x - q.x, g.p.z - q.z) < 1.3; }
  hush() { if (this.humming) { this.stop(this.humming, 0.12); this.humming = null; this.humT = 9; } }
  async speak(e, g) {
    this.hush(); if (this.talking) this.stop(this.talking, 0.05); this.talking = null; const w = this.words?.[e.text], id = this.sayId = (this.sayId || 0) + 1; if (!w) return; let b = this.said.get(e.text); if (!b) { try { b = await this.C.decodeAudioData(this.pack.slice(w[0], w[0] + w[1])); } catch { return; } if (this.said.size > 60) this.said.delete(this.said.keys().next().value); this.said.set(e.text, b); } if (id !== this.sayId) return;
    if (g.phone.state === 'talking' && this.boxed(g)) this.play(b, g.map.phone.x, g.map.phone.z, { gain: 0.5, reach: 2, wet: 0 });                        // his voice in the receiver
    this.talking = this.play(b, g.man.x, g.man.z, { who: g.man, gain: MOODS[e.mood] ?? 0.8, reach: e.mood === 'calm' ? 7 : e.mood === 'sees' ? 16 : 11, y: 1.6, rate: 0.985 + Math.random() * 0.03, wet: e.mood === 'sees' ? 1.4 : 1 });
  }

  // ================================================================================================= every picture
  frame(g, ear, dt) {
    this.g = g; this.ear = ear; if (!this.C || !this.ready || this.C.state !== 'running') return; const C = this.C, n = C.currentTime, set = (p, v, t = 0.05) => p.setTargetAtTime(v, n, t);
    for (const L of this.live) { if (L.end || L.stopping) continue; if (L.who) { L.x = L.who.x; L.z = L.who.z; } const f = this.from(L.x, L.z, 1, L.o.reach); set(L.g.gain, f.gain * (L.vol ?? L.o.gain ?? 1)); set(L.p.pan, f.pan); set(L.lp.frequency, f.cut); set(L.w.gain, f.wet * (L.o.wet ?? 1)); } if (this.live.length > 40 || this.t60 == null || (this.t60 -= dt) < 0) { this.live = this.live.filter(l => !l.end); this.t60 = 2; }
    const hold = (id, on, k, x, z, o) => { this.held ||= {}; let L = this.held[id]; if (on && (!L || L.end || L.stopping)) L = this.held[id] = this.play(this.lib[k]?.[0], x, z, { ...o, loop: true }); if (!on && L && !L.stopping) { this.stop(L, 0.25); this.held[id] = null; } if (on && L) L.vol = o.gain; };
    for (const l of g.map.lamps) hold('lamp' + l.id, l.on && !l.broken, '~buzz', l.x, l.z, l.flood ? { gain: 0.22, reach: 9 } : { gain: 0.05, reach: 2.2 }); const K = g.map.tea.kettle; hold('simmer', g.kettle.state === 'heating', '~simmer', K.x, K.z, { gain: 0.05 + 0.4 * clamp((g.kettle.t || 0) / 12, 0, 1), reach: 3 }); hold('whistle', g.kettle.state === 'boiling', '~whistle', K.x, K.z, { gain: 0.32, reach: 12 }); const w = g.map.hut.wireless; hold('radio', g.wireless.on, '~band', w.x, w.z, { gain: g.wireless.loud ? 1.0 : 0.22, reach: g.wireless.loud ? 11 : 4.5 });
    // he hums while all is well; when it stops, he has noticed something
    const m = g.man, well = m.state === 'calm' && !g.done && m.hums; if (this.humming && (this.humming.end || !well)) { if (!this.humming.end) this.stop(this.humming, 0.15); this.humming = null; this.humK = (this.humK ?? 0) + 1; } if (well && !this.humming && !(this.talking && !this.talking.end)) this.humming = this.play(this.lib['~hum']?.[(this.humK ?? 0) % this.N.TUNES], m.x, m.z, { who: m, gain: 0.28, reach: 6 });
    // running short of breath one hears before one sees it; and one's own heart, when he looks for one close by
    if (m.state === 'sees' && m.breathLeft < 1.8 && m.speed > 2) { if ((this.pantT = (this.pantT ?? 0) - dt) < 0) { const q = clamp((1.8 - m.breathLeft) / 5, 0.15, 1); this.pantT = 0.62 - 0.16 * q; this.play(this.one('breath'), m.x, m.z, { who: m, gain: 0.35 + 0.65 * q, reach: 7, rate: 1.25 + 0.15 * q }); } }
    { const d = Math.hypot(m.x - g.p.x, m.z - g.p.z), q = g.done || m.state === 'calm' || m.state === 'sees' || m.sitting ? 0 : clamp(1.25 - d / 7, 0, 1); this.fear = (this.fear || 0) + (q - (this.fear || 0)) * Math.min(1, dt * 1.6); if (this.fear > 0.12 && (this.heartT = (this.heartT ?? 0) - dt) < 0) { this.heartT = 0.95 - 0.3 * this.fear; const b = this.one('heart'); if (b) { const s = C.createBufferSource(), a = C.createGain(); s.buffer = b; a.gain.value = 0.5 * this.fear; s.connect(a); a.connect(this.out); s.start(); } } }
    if ((this.hornT = (this.hornT ?? 18) - dt) < 0) { this.hornT = 45 + Math.random() * 60; const b = this.lib['~horn']?.[0]; if (b) { const s = C.createBufferSource(); s.buffer = b; const q = C.createGain(); q.gain.value = 0.02; s.connect(q); q.connect(this.out); const v = C.createGain(); v.gain.value = 0.05; s.connect(v); v.connect(this.yard); s.start(); } }
    if (this.wind) { const r = roomAt(g.p.x, g.p.z); set(this.wind.gain, r === 'office' ? 0.02 : r === 'shed' ? 0.045 : 0.085, 0.3); }
  }
}
