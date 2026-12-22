// Builds: AX-04 (five volumes, each on a bus of its own: everything, voices, effects, the street, music; mono;
// voices clear; soften loud noises; a level meter on every bus for the check at 0 and 100: soundDesk).
// Sound made in the page: rain, the river, gulls, a ship's horn far off, the office radio, footsteps that carry at night, a sparse score.
// Also holds, for 8.11.1 and TP-06.2 (TP-05): a sound asked for inside a logic step is made when the step has ended (holdSounds, makeHeldSounds).
import { G, drivenCar } from './state.js';
import { num } from './game/data.js';
import { VOLUMES, volumeShare } from './ax_options.js';
import { clamp, showRnd as rnd } from './util.js'; // sound draws its own chance, never the world's
import { nightF, hourNoise } from './seeing.js';
import { LAB, footstepName, doorSoundId } from './labs.js';
import SOUNDS_DATA from '../data/sounds.json' with { type: 'json' };
import FIGHT_TEXT from '../data/fight.json' with { type: 'text' };

const A = { ctx: null, room: null };
// AX-04: the buses. Every sound goes out through exactly one of four (voices, effects, the street, music), dry by
// the bus's out and wet (its share of the one reverb) by the bus's wet, both set by that bus's slider and by
// nothing else; the four meet in the master, which the first slider and the mono switch set. So a slider at 0
// leaves its bus silent, echo and all, and moves no other bus.
const BUS = {}; // voices, effects, street, music: { out, wet }
const WET = new Map(); // a dry way in (sfxBus, world, voiceIn, amb, mus, radioBus) -> its bus's wet
const applied = {}; // what was last set on the nodes, so a change is made once, at once
let master,
  amb,
  sfxBus,
  world,
  worldWet,
  voiceIn,
  voiceWet,
  radioBus,
  mus,
  rev,
  roomWet = null,
  roomBus = null,
  wetTarget = 0,
  wetPlan = null,
  duckK = 1,
  noiseRms = 0.577,
  engO,
  engG,
  engF,
  noiseBuf,
  nextGull = 4,
  nextHorn = 30,
  stepT = 0,
  radioT = 6;
export function initAudio() {
  if (A.ctx) {
    if (A.ctx.state === 'suspended') A.ctx.resume();
    return;
  }
  try {
    A.ctx = new (window.AudioContext || window.webkitAudioContext)();
    if (A.ctx.state === 'suspended') A.ctx.resume();
  } catch (e) {
    return;
  }
  const c = A.ctx;
  master = c.createGain();
  master.connect(c.destination);
  for (const name of ['voices', 'effects', 'street', 'music']) {
    const out = c.createGain(),
      wet = c.createGain();
    out.connect(master);
    BUS[name] = { out, wet };
  }
  // the street: rain, the river, the hum of the town, gulls, the far horn
  amb = c.createBiquadFilter();
  amb.type = 'lowpass';
  amb.frequency.value = 18000;
  amb.connect(BUS.street.out);
  // effects: the page's own small sounds (sfxBus) and the world's doors, blows and cars (world, which carries
  // further at night and less in rain)
  sfxBus = c.createGain();
  sfxBus.connect(BUS.effects.out);
  world = c.createGain();
  world.connect(BUS.effects.out);
  // voices carry as the world's sounds do, on a way of their own
  voiceIn = c.createGain();
  voiceIn.connect(BUS.voices.out);
  // music: the score (quieter indoors) and the radio
  mus = c.createGain();
  mus.gain.value = 0.5;
  mus.connect(BUS.music.out);
  radioBus = c.createGain();
  radioBus.connect(BUS.music.out);
  // a plain reverb from decaying noise
  const len = c.sampleRate * 2.6,
    ir = c.createBuffer(2, len, c.sampleRate);
  for (let ch = 0; ch < 2; ch++) {
    const d = ir.getChannelData(ch);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.6);
  }
  rev = c.createConvolver();
  rev.buffer = ir;
  // C2b (5.5.4; SND-16): one shared reverb, its wet level one gain marked for the check (O4), ramped at a door
  roomWet = c.createGain();
  roomWet.gain.value = 0;
  roomWet.ledgerReverbWet = true;
  rev.connect(roomWet);
  roomWet.connect(master);
  wetTarget = 0;
  wetPlan = null;
  // room tones and the wall clock: their own way to the effects bus, clear of the street's lowpass
  roomBus = c.createGain();
  roomBus.connect(BUS.effects.out);
  for (const name in BUS) BUS[name].wet.connect(rev);
  worldWet = c.createGain();
  worldWet.gain.value = 0.1;
  world.connect(worldWet);
  worldWet.connect(BUS.effects.wet);
  voiceWet = c.createGain();
  voiceWet.gain.value = 0.1;
  voiceIn.connect(voiceWet);
  voiceWet.connect(BUS.voices.wet);
  WET.set(sfxBus, BUS.effects.wet).set(world, BUS.effects.wet).set(voiceIn, BUS.voices.wet);
  WET.set(amb, BUS.street.wet).set(mus, BUS.music.wet).set(radioBus, BUS.music.wet);
  noiseBuf = c.createBuffer(1, c.sampleRate * 3, c.sampleRate);
  const nd = noiseBuf.getChannelData(0);
  let nsum = 0;
  for (let i = 0; i < nd.length; i++) {
    nd[i] = Math.random() * 2 - 1;
    nsum += nd[i] * nd[i];
  }
  noiseRms = Math.sqrt(nsum / nd.length);
  // C2b attempt 2: the prototype's unnamed rain, river and hum loops (rainG, seaG, humG) are retired; the named
  // rows of data/sounds.json (bed_mixes, rain_light, rain_gutter, wind, water_quay) are the street's sound now.
  engO = c.createOscillator();
  engO.type = 'sawtooth';
  engF = c.createBiquadFilter();
  engF.type = 'lowpass';
  engF.frequency.value = 300;
  engG = c.createGain();
  engG.gain.value = 0;
  engO.connect(engF);
  engF.connect(engG);
  engG.connect(BUS.effects.out); // a car is an effect (ax.vol_effects: doors, blows, cars and the rest)
  engO.start();
  applySoundOptions();
}
// AX-04: the five sliders and two of the three switches, set on the nodes at once and exactly (a slider at 0 is a
// gain of 0, not a fade towards it). Each slider sets its own bus alone; voices clear lifts the voices bus by
// tune.json audio.voices_clear_lift_db; mono folds the master to one channel, which the output plays in both
// ears. (Soften loud noises is at the making of each sound: softenFor, below.) Called when a setting changes and
// every frame; it writes only what has changed.
const VOICES_CLEAR = Math.pow(10, num('audio.voices_clear_lift_db') / 20); // decibels to a gain
export function applySoundOptions() {
  if (!A.ctx) return;
  const s = G.settings,
    set = (name, param, v) => {
      if (applied[name] === v) return;
      applied[name] = v;
      param.cancelScheduledValues(A.ctx.currentTime);
      param.value = v;
    };
  for (const row of VOLUMES) {
    const k = volumeShare(s, row);
    if (row.bus === 'master') set('master', master.gain, k);
    else {
      const v = row.bus === 'voices' && s.voicesClear ? k * VOICES_CLEAR : k;
      set(row.bus + '.out', BUS[row.bus].out.gain, v);
      set(row.bus + '.wet', BUS[row.bus].wet.gain, v);
    }
  }
  const mono = !!s.mono;
  if (applied.mono !== mono) {
    applied.mono = mono;
    master.channelCountMode = mono ? 'explicit' : 'max';
    master.channelCount = mono ? 1 : 2;
  }
}
// AX-04's level meters, for the check with each slider at 0 and 100 (the test hook's sound()): one meter on
// each bus, fed by what the bus sends out, dry and wet together; one on the master; and one on the difference
// between the two ears, which is silent when the sound is mono. Made the first time they are asked for, so play
// carries none. ins and wets give a check the ways into each bus, to put a steady tone of its own on it.
let desk = null;
export function soundDesk() {
  const c = A.ctx;
  if (!c) return null;
  if (!desk) {
    const quiet = c.createGain(); // keeps the meters running and adds nothing to what is heard
    quiet.gain.value = 0;
    quiet.connect(c.destination);
    const meter = (...from) => {
      const an = c.createAnalyser();
      for (const n of from) n.connect(an);
      an.connect(quiet);
      return { an, buf: new Float32Array(an.fftSize) };
    };
    desk = { meters: {} };
    for (const name in BUS) desk.meters[name] = meter(BUS[name].out, BUS[name].wet);
    desk.meters.master = meter(master);
    // the two ears as the output hears them: one channel is played in both
    const ears = c.createGain(),
      split = c.createChannelSplitter(2),
      minus = c.createGain(),
      diff = c.createGain();
    ears.channelCountMode = 'explicit';
    ears.channelCount = 2;
    minus.gain.value = -1;
    master.connect(ears);
    ears.connect(split);
    split.connect(diff, 0);
    split.connect(minus, 1);
    minus.connect(diff);
    desk.meters.ears_apart = meter(diff);
  }
  const levels = {};
  for (const name in desk.meters) {
    const m = desk.meters[name];
    m.an.getFloatTimeDomainData(m.buf);
    let sum = 0,
      peak = 0;
    for (let i = 0; i < m.buf.length; i++) {
      sum += m.buf[i] * m.buf[i];
      peak = Math.max(peak, Math.abs(m.buf[i]));
    }
    levels[name] = { rms: Math.sqrt(sum / m.buf.length), peak };
  }
  const gains = { master: master.gain.value };
  for (const name in BUS) gains[name] = BUS[name].out.gain.value;
  return {
    levels,
    gains,
    mono: master.channelCount === 1,
    softening: !!G.settings.loudSoftening,
    ctx: c,
    ins: { voices: voiceIn, effects: sfxBus, street: amb, music: radioBus },
    wets: { voices: BUS.voices.wet, effects: BUS.effects.wet, street: BUS.street.wet, music: BUS.music.wet },
    make: sfx, // a named sound, asked for as the game asks (the softening check: a thud against a door)
  };
}
// A sound asked for inside a logic step is made by the page once that step has ended (TECH-PLAN 5: what is
// shown is read after the steps; 9.13.1: presentation is a layer of its own; 8.11.1 and TP-06.2: the logic
// step's time is the world's work). The asking is kept at once (heard, below), so what is heard and when is
// as before; only the making of the sound's own parts waits, for the end of the same step, where the shell
// times it apart from the step (the tick log's sounds). A sound asked for outside a step is made at once.
let held = null, later = [];
// On the stepped clock the page draws the step's picture in the same task the step ran in (present, look measure); a
// sound made there would play out while that drawing holds the page's thread, unheard by a sampler on the page's
// timers. So on that clock the step's sounds are made in the next task, once the drawing has returned; on the real
// clock they are made at once as before.
let deferred = [], deferredTimer = 0;
export function holdSounds() {
  if (!held) held = [];
}
function runMakes(list) {
  for (const make of list) {
    try {
      make();
    } catch (e) {
      if (G.hooks.fault) G.hooks.fault('a sound not made', String((e && e.message) || e)); // kept with the game's faults, on screen
    }
  }
}
export function makeHeldSounds(defer = false) {
  const q = held;
  held = null;
  const now = later;
  later = [];
  if (!q && !now.length) return 0;
  const list = (q || []).concat(now);
  if (defer) {
    deferred.push(...list);
    if (!deferredTimer) deferredTimer = setTimeout(() => { deferredTimer = 0; const l = deferred; deferred = []; runMakes(l); }, 0);
  } else runMakes(list);
  return list.length;
}
function env(g, t, a, peak, d, tail = 0) {
  g.gain.cancelScheduledValues(t);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(peak, t + a);
  if (tail > 0) {
    // a quiet tail that still sounds for the whole duration, then a short fade out (lab step sounds; 5.5.1)
    g.gain.exponentialRampToValueAtTime(Math.max(0.0001, peak * tail), t + a + d);
    g.gain.exponentialRampToValueAtTime(0.0001, t + a + d + 0.08);
  } else g.gain.exponentialRampToValueAtTime(0.0001, t + a + d);
}
// B4 slice 2 (B-247; 5.5.6, data/sounds.json group fight): a fight row's layer decays to a quiet tail (its share of
// the peak, data/fight.json fight.sound_tail_share) and holds it to the row's own length_s, then a short fade: the row
// sounds for the length its recipe states, not only for its first decay
function envHold(g, t, a, peak, d, tail, hold) {
  const q = Math.max(0.0001, peak * tail),
    end = Math.max(hold, a + d);
  g.gain.cancelScheduledValues(t);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(peak, t + a);
  g.gain.exponentialRampToValueAtTime(q, t + a + d);
  if (end > a + d) g.gain.setValueAtTime(q, t + end);
  g.gain.exponentialRampToValueAtTime(0.0001, t + end + 0.08);
}
// B4 slice 2 (B-247): on the stepped clock a picture drawn by the software renderer holds the page's thread for 0.3 to
// 0.9 s, and a fight sound made just before it played out unheard by the harness's mix() sampler (its 20 ms reads
// starve while the drawing holds the thread). After a fight row is made the stepped clock's picture rests this long
// (data/fight.json fight.sound_draw_rest_ms), so the sound is measured while it sounds; the real clock draws as before.
const FIGHT_NUM = new Map(JSON.parse(FIGHT_TEXT).numbers.map((r) => [r.key, r.value]));
const TAIL_SHARE = FIGHT_NUM.get('fight.sound_tail_share'),
  DRAW_REST_MS = FIGHT_NUM.get('fight.sound_draw_rest_ms');
let fightSoundMadeAt = -Infinity;
export const fightSoundRestUntil = () => fightSoundMadeAt + DRAW_REST_MS;
// B4 slice 3 (B-250; 5.5.6, data/sounds.json group fight length_s): on the stepped clock a fight row's quiet tail holds
// until the row's own length has passed on the game's clock as well as the audio's, so a row sounds through the steps
// it belongs to however slowly they are stepped (the harness reads mix() after each step; a slow step left a 0.2 s row
// played out unread, B4-O6 seed 1990 step 601). It never holds past fight.sound_step_hold_cap_s of real time (a clock
// that stops stepping). While such a row holds, the stepped clock's picture rests, at most fight.sound_draw_rest_cap_ms
// after the last drawn picture, so the sampler is not starved mid-row. The real clock is unchanged: there the row ends
// on the audio's clock at its length, as before.
const STEP_HOLD_CAP_S = FIGHT_NUM.get('fight.sound_step_hold_cap_s'),
  DRAW_REST_CAP_MS = FIGHT_NUM.get('fight.sound_draw_rest_cap_ms');
let onSteps = false;
const heldRows = []; // { left: game seconds the row still holds, nodes: [{ g, s, t, end, q }] }
export function fightSoundsOnSteps(on) {
  onSteps = !!on;
}
// one logic step of the game's clock: rows whose length has passed on it end at their own length or now, whichever is later
export function fightSoundsStep(dt) {
  for (let i = heldRows.length - 1; i >= 0; i--) {
    const r = heldRows[i];
    r.left -= dt;
    if (r.left > 0) continue;
    heldRows.splice(i, 1);
    r.ended = true; // a row whose making still waits (steps run in a batch) is made with its real length alone
    if (!A.ctx) continue;
    const now = A.ctx.currentTime;
    for (const n of r.nodes) {
      if (now >= n.t + STEP_HOLD_CAP_S) continue; // the cap has ended it already
      const at = Math.max(now, n.t + n.end);
      try {
        n.g.gain.cancelScheduledValues(at);
        n.g.gain.setValueAtTime(n.q, at);
        n.g.gain.exponentialRampToValueAtTime(0.0001, at + 0.08);
        n.s.stop(at + 0.12);
      } catch (e) {
        void e; // a source already stopped
      }
    }
  }
}
// the stepped clock's picture rests: just after a fight row is asked for or made, and while one holds (capped)
export const fightSoundRests = (now, lastDrawEnd) =>
  now < fightSoundRestUntil() || (onSteps && heldRows.length > 0 && now - lastDrawEnd < DRAW_REST_CAP_MS);
// B-250: the stepped clock's hold, the tail open until fightSoundsStep ends it (or the cap)
function envOpen(g, t, a, peak, d, tail, hold) {
  const q = Math.max(0.0001, peak * tail),
    end = Math.max(hold, a + d),
    cap = Math.max(STEP_HOLD_CAP_S, end + 0.08);
  g.gain.cancelScheduledValues(t);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(peak, t + a);
  g.gain.exponentialRampToValueAtTime(q, t + a + d);
  g.gain.setValueAtTime(q, t + cap - 0.08);
  g.gain.exponentialRampToValueAtTime(0.0001, t + cap);
  return { end, q, cap };
}
// AX-04, soften loud noises: a sound whose own loudness (LOUD, below) is over a slammed door's is made at the
// door's, every part of it by the same share, so a bang keeps its shape and loses its height. softK is that
// share while sfx() makes one sound's parts, and one otherwise. Only the making changes: what was asked for and
// how far it carries (heard, the noise rules) are as before (G24: an assist changes nothing in the world).
let softK = 1;
const softenFor = (name) => (G.settings.loudSoftening && LOUD[name] > LOUD.door ? LOUD.door / LOUD[name] : 1);
function tone(type, f0, f1, dur, vol, o = {}) {
  const v = vol * softK;
  if (held) return void held.push(() => makeTone(type, f0, f1, dur, v, o));
  makeTone(type, f0, f1, dur, v, o);
}
function makeTone(type, f0, f1, dur, vol, o) {
  const c = A.ctx,
    t = c.currentTime + (o.at || 0),
    os = c.createOscillator(),
    g = c.createGain();
  os.type = type;
  os.frequency.setValueAtTime(f0, t);
  if (f1) os.frequency.exponentialRampToValueAtTime(f1, t + dur);
  const open = o.rowHold && !o.rowHold.ended && o.hold ? envOpen(g, t, o.a || 0.01, vol, dur, o.tail || 0, o.hold) : null;
  if (open) o.rowHold.nodes.push({ g, s: os, t, end: open.end, q: Math.max(0.0001, vol * (o.tail || 0)) });
  else if (o.hold) envHold(g, t, o.a || 0.01, vol, dur, o.tail || 0, o.hold);
  else env(g, t, o.a || 0.01, vol, dur, o.tail || 0);
  if (o.fight) fightSoundMadeAt = performance.now();
  os.connect(g);
  const dry = o.bus || sfxBus,
    wet = WET.get(dry) || BUS.effects.wet; // the echo goes out by the same bus as the sound
  g.connect(o.dry === false ? wet : dry);
  if (o.wet) {
    const w = c.createGain();
    w.gain.value = o.wet;
    g.connect(w);
    w.connect(wet);
  }
  if (o.ledger) os.ledgerSound = o.ledger;
  if (o.tag) { const l = TAGGED.get(o.tag) || []; l.push({ g, s: os }); TAGGED.set(o.tag, l); }
  os.start(t);
  os.stop(t + Math.max(dur + (o.a || 0.01) + (o.tail ? 0.3 : 0.1), open ? open.cap + 0.04 : o.hold ? o.hold + 0.12 : 0));
}
function burst(freq, q, dur, vol, o = {}) {
  const v = vol * softK;
  if (held) return void held.push(() => makeBurst(freq, q, dur, v, o));
  makeBurst(freq, q, dur, v, o);
}
function makeBurst(freq, q, dur, vol, o) {
  const c = A.ctx,
    t = c.currentTime + (o.at || 0),
    s = c.createBufferSource(),
    f = c.createBiquadFilter(),
    g = c.createGain();
  s.buffer = noiseBuf;
  // B4 (5.5.6): the noise goes round until the sound's own stop. One pass of the 3 s of noise, begun up to 2 s in, ended a
  // held row's noise 1 to 3 s after it began: the whoosh, a fight row of noise alone, was gone from a slow page's mix
  // while its steps still had it sounding, and a long row's noise could stop short on the real clock too
  s.loop = true;
  s.loopStart = Math.random() * 2;
  f.type = o.type || 'bandpass';
  f.frequency.value = freq;
  f.Q.value = q;
  const open = o.rowHold && !o.rowHold.ended && o.hold ? envOpen(g, t, o.a || 0.004, vol, dur, o.tail || 0, o.hold) : null;
  if (open) o.rowHold.nodes.push({ g, s, t, end: open.end, q: Math.max(0.0001, vol * (o.tail || 0)) });
  else if (o.hold) envHold(g, t, o.a || 0.004, vol, dur, o.tail || 0, o.hold);
  else env(g, t, o.a || 0.004, vol, dur, o.tail || 0);
  if (o.fight) fightSoundMadeAt = performance.now();
  s.connect(f);
  f.connect(g);
  const dry = o.bus || sfxBus;
  g.connect(dry);
  if (o.wet) {
    const w = c.createGain();
    w.gain.value = o.wet;
    g.connect(w);
    w.connect(WET.get(dry) || BUS.effects.wet);
  }
  if (o.ledger) s.ledgerSound = o.ledger;
  if (o.tag) { const l = TAGGED.get(o.tag) || []; l.push({ g, s }); TAGGED.set(o.tag, l); }
  s.start(t, Math.random() * 2);
  s.stop(t + Math.max(dur + (o.tail ? 0.3 : 0.2), open ? open.cap + 0.04 : o.hold ? o.hold + 0.12 : 0));
}
// B4 (5.5.6, SND-19; data/sounds.json group fight): a sounds.json row played from its own recipe, every source named
// with the row id (source.ledgerSound), so mix() hears the row itself: the whoosh, the impacts, the pain cry, the
// shout and the fall. A recipe layer: osc (wave, freq_hz to freq_end_hz) or noise (filter at freq_hz, q), its gain in
// dB, attack and decay in seconds, start_s after the call.
const ROW_OF = new Map((SOUNDS_DATA.sound_list || []).map((r) => [r.id, r]));
export function playRow(id, loud = 1, opts = {}) {
  const r = ROW_OF.get(id);
  if (!r || !r.recipe || !Array.isArray(r.recipe.layers)) return false;
  heard(id, loud);
  if (!A.ctx) return true;
  const len = Number(r.recipe.length_s) || 0;
  // B-250: on the stepped clock the row holds on the game's clock too; the picture rests from the asking on
  let rowHold = null;
  if (r.group === 'fight') {
    fightSoundMadeAt = performance.now();
    if (onSteps) heldRows.push((rowHold = { left: len, nodes: [] }));
  }
  for (const l of r.recipe.layers) {
    const vol = Math.pow(10, (l.gain_db || 0) / 20) * loud,
      dur = (l.attack_s || 0.01) + (l.decay_s || 0.1),
      // B-247: the layer's quiet tail held to the row's own length_s (its last 0.08 s the fade), fight rows only
      hold = r.group === 'fight' ? Math.max(0, len - (l.start_s || 0) - 0.08) : 0,
      o = { at: l.start_s || 0, bus: world, a: l.attack_s || 0.01, ledger: id, hold, tail: hold ? TAIL_SHARE : 0, fight: r.group === 'fight', rowHold, tag: opts.tag };
    // C2b (SND-36): a layer with repeat_every_s and repeats is struck again at each interval (sunday_bells)
    const reps = Math.max(1, l.repeats || 1), every = l.repeat_every_s || 0;
    for (let k = 0; k < reps; k++) {
      const oo = k ? { ...o, at: (l.start_s || 0) + k * every } : o;
      if (l.layer === 'osc') tone(l.wave || 'sine', l.freq_hz || 220, l.freq_end_hz || 0, dur, vol, oo);
      else if (l.layer === 'noise') burst(l.freq_hz || 800, l.q || 1, dur, vol, { ...oo, type: l.filter || 'bandpass' });
    }
  }
  return true;
}
export const MIX = []; // every sound asked for: { n: name, loud: 0..1, who?, at: real seconds played }
export function heard(n, loud = 0.5, who) {
  MIX.push({ n, loud: Math.round(loud * 100) / 100, who: who || '', at: Math.round(G.played * 100) / 100, t: Math.round(G.t * 10) / 10 });
  if (MIX.length > 4000) MIX.splice(0, 1000);
}
// A spoken line: every subtitle comes with its audio (a voice in the mix, as long as the line)
export function voice(who, text, loud = 0.6) {
  heard('voice', loud, who);
  if (!A.ctx) return;
  const n = Math.min(14, Math.max(2, Math.round(String(text).length / 9)));
  const base = 110 + ((String(who).length * 37) % 90);
  for (let i = 0; i < n; i++) tone('sawtooth', base + rnd(-14, 26), base + rnd(-20, 20), 0.09, 0.05 * loud, { at: i * 0.11, bus: voiceIn, a: 0.01 });
}
const LOUD = { tick: 0.03, paper: 0.07, stamp: 0.5, coin: 0.08, door: 0.35, cardoor: 0.5, force: 0.7, boot: 0.45, shout: 0.6, thud: 0.5, hit: 0.6, block: 0.3, crash: 0.7, face: 0.07, radio: 0.14, step: 0.05, stair: 0.2, car_pass: 0.4 };
// C2b (8.4.1; SND-26): sound shown, through the page's edge word (src/game/feel.js), only when the assist is on
const word = (w) => {
  if (G.hooks && G.hooks.soundShown) G.hooks.soundShown(w);
};
export function sfx(name, loud) {
  if (name !== 'tick') heard(name, loud == null ? LOUD[name] || 0.2 : loud);
  if (!A.ctx) return;
  if (name.startsWith('bell:')) {
    for (let i = 0; i < +name.slice(5); i++) tone('sine', 523, 0, 1.4, 0.12 * (loud || 0.5) * 2, { at: i * 1.1, bus: world, wet: 0.7, ledger: 'chapel_bell' });
    return;
  }
  if (!held && name === 'door') {
    later.push(() => {
      softK = softenFor(name);
      try {
        sfxParts(name, loud);
      } finally {
        softK = 1;
      }
    });
    return;
  }
  softK = softenFor(name);
  try {
    sfxParts(name, loud);
  } finally {
    softK = 1;
  }
}
function sfxParts(name, loud) {
  switch (name) {
    case 'tick':
      burst(3200, 3, 0.02, 0.03);
      break;
    case 'paper':
      burst(2400, 0.7, 0.16, 0.07);
      break;
    case 'stamp':
      tone('sine', 120, 50, 0.16, 0.5);
      burst(900, 1, 0.07, 0.12);
      break;
    case 'coin':
      tone('triangle', 2100, 0, 0.09, 0.08);
      tone('triangle', 2900, 0, 0.14, 0.07, { at: 0.06 });
      break;
    case 'cloth':
      burst(1800, 0.6, 0.12, 0.03);
      break;
    case 'ferryhorn':
      tone('sawtooth', 98, 92, 1.6, 0.35, { bus: world, a: 0.2 });
      break;
    case 'stair':
      for (let i = 0; i < 4; i++) tone('sine', 140, 80, 0.07, 0.2, { at: i * 0.24, bus: world });
      break;
    case 'door': {
      const ds = doorSoundId(), da = LAB.door_sound;
      tone('sine', 150, 70, da.duration_s, da.gain, { bus: world, tail: da.tail_share || 0, ledger: ds });
      burst(500, 1, da.duration_s, da.burst_gain, { at: 0.02, bus: world, tail: da.tail_share || 0, ledger: ds });
      break;
    }
    case 'cardoor':
      tone('sine', 120, 58, 0.11, 0.5, { bus: world });
      burst(380, 1.4, 0.07, 0.3, { bus: world });
      burst(2600, 2, 0.02, 0.08, { at: 0.05, bus: world });
      break;
    // B3 (1.2.10): a locked car forced open, the sounds.json row door_forced (SND-18), named on its sources so mix() hears it
    case 'force':
      word('a door forced'); // C2b (8.4.1; SND-26): sound shown for Frank's loud noise
      tone('sine', 62, 30, 0.5, 0.55, { bus: world, ledger: 'door_forced' });
      burst(350, 1, 0.35, 0.4, { bus: world, type: 'lowpass', ledger: 'door_forced' });
      burst(2200, 1, 0.1, 0.28, { at: 0.04, bus: world, ledger: 'door_forced' });
      burst(900, 2, 0.4, 0.25, { at: 0.06, bus: world, ledger: 'door_forced' });
      break;
    // B3 (GV-01): the boot lid shut, the sounds.json row car_boot, named on its sources so mix() hears it
    case 'boot':
      tone('sine', 90, 60, 0.22, 0.5, { bus: world, ledger: 'car_boot' });
      burst(1400, 1, 0.08, 0.3, { bus: world, ledger: 'car_boot' });
      break;
    case 'shout':
      word('a shout'); // C2b (8.4.1; SND-26): a shout heard
      tone('sawtooth', 250, 170, 0.26, 0.2, { bus: world, a: 0.02 });
      tone('sawtooth', 505, 340, 0.22, 0.07, { bus: world, a: 0.02 });
      burst(1100, 2.2, 0.2, 0.2, { bus: world, type: 'bandpass' });
      break;
    // C2b (8.4.1; SND-26; SND-11): a car heard passing, the sounds.json row car_pass
    case 'car_pass':
      word('a car');
      playRow('car_pass', loud == null ? 0.5 : loud);
      break;
    case 'thud':
      tone('sine', 110, 45, 0.2, 0.5, { bus: world });
      break;
    case 'hit':
      tone('sine', 170, 55, 0.13, 0.6, { bus: world });
      burst(1300, 0.8, 0.08, 0.3, { bus: world });
      break;
    case 'block':
      burst(700, 1.2, 0.08, 0.3, { bus: world });
      tone('sine', 220, 120, 0.07, 0.2, { bus: world });
      break;
    case 'crash':
      burst(600, 0.4, 0.5, 0.7, { bus: world });
      tone('sawtooth', 160, 40, 0.4, 0.4, { bus: world });
      break;
    case 'face':
      tone('sine', 392, 0, 0.5, 0.07, { wet: 0.6 });
      tone('sine', 466, 0, 0.7, 0.06, { at: 0.16, wet: 0.6 });
      break;
    case 'radio':
      radio();
      break;
    case 'step': {
      const ss = LAB.step_sound;
      burst(G.weather.wet > 0.6 ? 1500 : 900, 1.1, ss.duration_s, Math.max(ss.min_loudness, (loud == null ? 0.5 : loud) * ss.loudness_times), { bus: world, type: 'bandpass', tail: ss.tail_share || 0, ledger: footstepName(G.tom, G.lab && G.lab.wetZones, G.weather.wet) });
      break;
    }
  }
}
function radio() {
  // AX-04: the radio is on the music bus (ax.vol_music sets the radio and any music)
  burst(2200, 2, 0.09, 0.14, { bus: radioBus });
  for (let i = 0; i < 7; i++)
    tone('sawtooth', rnd(150, 240), rnd(140, 260), 0.1, 0.035, { at: 0.12 + i * 0.13, bus: radioBus });
  burst(2200, 2, 0.06, 0.1, { at: 1.1, bus: radioBus });
}
// B-187: a lab drill's footstep clock starts afresh at its start (one start, Reset too), so the same seed and input
// name the same steps in the same order whatever ran before the drill.
export function resetFootsteps() {
  stepT = 0;
}
// Footsteps: his own are as loud as their reach (listen at three in the morning and you will hear the rule). Stepped
// with the game, not with the picture, so the mix is the same with the screen off.
export function footsteps(dt) {
  const t = G.tom;
  if (t.inCar || !(t.v > 0.4) || G.story.phase !== 'play' || t.space === 'away') return;
  stepT -= dt * (t.run ? 3.4 : t.slow ? 1.3 : 2.0);
  if (stepT <= 0) {
    stepT = 1;
    sfx('step', Math.min(1, (t.noiseR || 0) / 10)); // loudness is the reach in metres over ten
  }
}
export function audioStep(dt) {
  const c = A.ctx;
  if (!c) return;
  const t = G.tom,
    n = nightF(),
    w = G.weather,
    inside = t.space !== 'street',
    now = c.currentTime,
    title = G.story.phase === 'title';
  applySoundOptions(); // AX-04: the sliders and switches, each on its own bus
  mus.gain.setTargetAtTime(inside ? 0.3 : 0.5, now, 0.5); // the score, quieter indoors; its slider is the music bus
  amb.frequency.setTargetAtTime(inside ? 700 : t.inCar ? 1800 : 18000, now, 0.2);
  // noise, said with sound alone: the same rule as the noise radius. Footsteps, a car door, a shout carry at night and in quiet
  // streets, and drown under rain and the noon street
  {
    const k = inside ? 0.8 : clamp(hourNoise() * (1 - 0.6 * w.rain), 0.2, 2);
    A.carry = k;
    world.gain.setTargetAtTime(0.34 + 0.62 * k, now, 0.4);
    worldWet.gain.setTargetAtTime(inside ? 0.05 : 0.07 * k * k, now, 0.4);
    voiceIn.gain.setTargetAtTime(0.34 + 0.62 * k, now, 0.4); // a voice carries as any sound of the world does
    voiceWet.gain.setTargetAtTime(inside ? 0.05 : 0.07 * k * k, now, 0.4);
  }
  const quay = clamp(1 - Math.abs((t.inCar ? drivenCar().z : inside ? 0 : t.z) - 62) / 60, 0, 1);
  engG.gain.setTargetAtTime(t.inCar ? 0.055 : 0, now, 0.1);
  engO.frequency.setTargetAtTime(48 + Math.abs(drivenCar().v) * 9, now, 0.08);
  engF.frequency.setTargetAtTime(220 + Math.abs(drivenCar().v) * 50, now, 0.1);
  // gulls: a long falling cry answered now and then by a laughing run; thick on the quay, thin up the street, quiet after dark.
  // C2b attempt 2: played by the gull_call row, named on its sources, not as unnamed tones.
  nextGull -= dt;
  if (nextGull <= 0) {
    const R = Math.random;
    nextGull = (3.5 + R() * 9) / (0.45 + quay);
    if (n < 0.65 && !inside) {
      const v = (0.3 + quay * 0.5) * (1 - n),
        far = 0.45 + R() * 0.55;
      playRow('gull_call', Math.max(0.08, Math.min(1, v * far)));
    }
  }
  // the ships' horn, away from the timetable: played by the ship_horn row (SND-15), named on its sources
  nextHorn -= dt;
  if (nextHorn <= 0) {
    nextHorn = rnd(55, 140);
    if (!inside) playRow('ship_horn', 0.5);
  }
  if (t.space === 'mickeys' || t.inCar) {
    radioT -= dt;
    if (radioT <= 0) {
      radioT = rnd(9, 22);
      radio();
    }
  }
  // C2b attempt 2: the prototype's generated score is retired (data/sounds.json: score none in stage 1; SND-21 bans
  // it), and with it the unnamed pads and notes that played over the named beds.
}

// ---------- the cab's engine and its gear change (5.5.5; SND-08, SND-09; data/sounds.json car_engine, car_gear_dip) ----------
// The engine note is a live sawtooth at the four-cylinder firing rate rpm / 30 (28 Hz idle to 208 Hz at the limit),
// low-passed, carrying source.ledgerSound = car_engine (so the mix hears the engine's own row). Each gear change
// asks the change's own sound, car_gear_dip, a short voiced dip on the engine's note for its sounds.json length.
const findSound = (id) => {
  const walk = (o) => {
    if (!o || typeof o !== 'object') return null;
    if (o.id === id) return o;
    for (const k in o) {
      const r = walk(o[k]);
      if (r) return r;
    }
    return null;
  };
  return walk(SOUNDS_DATA);
};
const ENGINE_ROW = findSound('car_engine');
const GEAR_ROW = findSound('car_gear_dip');
const ENGINE_IDLE_RPM = ENGINE_ROW.rules.idle_rpm;
const ENGINE_LIMIT_RPM = ENGINE_ROW.rules.limit_rpm;
const GEAR_CHANGE_S = GEAR_ROW.rules.change_s || GEAR_ROW.recipe.length_s;
const ENGINE_HZ_PER_RPM = ENGINE_ROW.rules.idle_hz / ENGINE_ROW.rules.idle_rpm;
let cabEng = null;
export function cabAudio({ active, rpm = ENGINE_IDLE_RPM, throttle = 0 }) {
  const c = A.ctx;
  if (!c) return;
  if (c.state === 'suspended') try { c.resume(); } catch (e) { /* no gesture */ }
  if (!cabEng && !active) return;
  if (!cabEng) {
    const osc = c.createOscillator();
    osc.type = 'sawtooth';
    const filt = c.createBiquadFilter();
    filt.type = 'lowpass';
    filt.Q.value = 1;
    const gain = c.createGain();
    gain.gain.value = 0.0001;
    osc.connect(filt);
    filt.connect(gain);
    gain.connect(BUS.effects.out);
    osc.ledgerSound = 'car_engine';
    osc.start();
    cabEng = { osc, filt, gain };
  }
  const t = c.currentTime;
  if (!active) {
    cabEng.gain.gain.setTargetAtTime(0.0001, t, 0.04);
    return;
  }
  const r = clamp(rpm, ENGINE_IDLE_RPM, ENGINE_LIMIT_RPM);
  const f = clamp(r * ENGINE_HZ_PER_RPM, 20, 220);
  cabEng.osc.frequency.setTargetAtTime(f, t, 0.03);
  cabEng.filt.frequency.setTargetAtTime(600 + 2 * f, t, 0.03);
  const g = 0.06 + 0.1 * clamp(throttle || 0, 0, 1);
  cabEng.gain.gain.setTargetAtTime(g, t, 0.03);
}
// A gear change heard on the engine's own note as car_gear_dip (SND-09: a quick lift and drop, 0.45 s in all, no gap)
export function cabGearDip(rpm = ENGINE_IDLE_RPM) {
  const c = A.ctx;
  if (!c || !cabEng) return;
  if (c.state === 'suspended') try { c.resume(); } catch (e) { /* no gesture */ }
  const t = c.currentTime;
  const r = clamp(rpm, ENGINE_IDLE_RPM, ENGINE_LIMIT_RPM);
  const f = clamp(r * ENGINE_HZ_PER_RPM, 20, 220);
  const curve = GEAR_ROW.recipe.layers.find((l) => l.target === 'engine_rpm_multiplier');
  const osc = c.createOscillator();
  osc.type = 'sawtooth';
  osc.frequency.setValueAtTime(f, t);
  if (curve && Array.isArray(curve.curve)) {
    for (const [at, mult] of curve.curve) osc.frequency.linearRampToValueAtTime(clamp(f * mult, 20, 220), t + at);
  }
  const gain = c.createGain();
  gain.gain.setValueAtTime(0.0001, t);
  gain.gain.exponentialRampToValueAtTime(0.12, t + 0.02);
  gain.gain.setValueAtTime(0.12, t + GEAR_CHANGE_S);
  // B-206: the audible dip stays GEAR_CHANGE_S (0.45 s) and falls over 0.1 s to a quiet tail at engine pitch, 26 dB
  // under the engine (0.006 against its 0.06 to 0.16), held 2.5 s so a mix read after a slow drawn frame still
  // hears the change (the first tail had a below-floor notch at 0.55 s and ended at 1.3 s, and a 0.5 s drawing
  // right after the change hid it from the sampler)
  gain.gain.exponentialRampToValueAtTime(0.006, t + GEAR_CHANGE_S + 0.1);
  gain.gain.setValueAtTime(0.006, t + GEAR_CHANGE_S + 2.5);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + GEAR_CHANGE_S + 2.6);
  osc.connect(gain);
  gain.connect(BUS.effects.out);
  osc.ledgerSound = 'car_gear_dip';
  osc.start(t);
  osc.stop(t + GEAR_CHANGE_S + 2.65);
}
export function stopCabAudio() {
  if (cabEng && A.ctx) cabEng.gain.gain.setTargetAtTime(0.0001, A.ctx.currentTime, 0.04);
}

// ---------- C2b: The Hook's sound (SND-01 to 04, 16, 17, 24, 26, 31, 33 to 35, 5.5.3, 5.5.4, 5.5.7, 8.4.1) ----------
// The recipe rows of data/sounds.json as live sounds: a loop row is sustained at its recipe's layer gains while its
// rule holds (startRecipeLoop / stopRecipeLoop), a one-shot row is made through playRow, a spoken line's samples
// play on the voices bus by the road an arrived voice file takes (playLineSamples). All sources carry their row id
// (source.ledgerSound) so the harness's mix() hears them by name. Beds lower under a spoken line (setBedDuck).
const BED_DUCK = (SOUNDS_DATA.mix_rules && SOUNDS_DATA.mix_rules.bed_duck_gain) || 0.2;
const LOOPS = new Set();
const FILE_OF = new Map((SOUNDS_DATA.files || []).map((f) => [f.id, f]));
const MIX_OF = new Map((SOUNDS_DATA.mixes || []).map((m) => [m.id, m]));
const SYNTH_OF = (SOUNDS_DATA.mix_synth && SOUNDS_DATA.mix_synth.layers) || {};
// C2b attempt 2: RMS gain of a Web Audio biquad over white noise (same RBJ coefficients as the node, integrated over
// 0 to pi), so a synthesised mix layer comes out at its file's own lufs_integrated and its layer's gain_db.
function biquadRmsGain(type, freq, q, fs) {
  const f = Math.min(Math.max(1, freq), fs * 0.49);
  const w0 = (2 * Math.PI * f) / fs,
    alpha = Math.sin(w0) / (2 * Math.max(0.0001, q || 0.7)),
    cw = Math.cos(w0);
  let b0, b1, b2;
  if (type === 'highpass') {
    b0 = (1 + cw) / 2;
    b1 = -(1 + cw);
    b2 = (1 + cw) / 2;
  } else if (type === 'bandpass') {
    b0 = alpha;
    b1 = 0;
    b2 = -alpha;
  } else {
    b0 = (1 - cw) / 2;
    b1 = 1 - cw;
    b2 = (1 - cw) / 2;
  }
  const a0 = 1 + alpha,
    a1 = -2 * cw,
    a2 = 1 - alpha;
  let sum = 0;
  const N = 512;
  for (let k = 0; k < N; k++) {
    const w = (Math.PI * (k + 0.5)) / N,
      c1 = Math.cos(w),
      s1 = Math.sin(w),
      c2 = Math.cos(2 * w),
      s2 = Math.sin(2 * w);
    const br = b0 + b1 * c1 + b2 * c2,
      bi = -(b1 * s1 + b2 * s2);
    const ar = a0 + a1 * c1 + a2 * c2,
      ai = -(a1 * s1 + a2 * s2);
    sum += (br * br + bi * bi) / (ar * ar + ai * ai);
  }
  return Math.sqrt(sum / N);
}
// a loop row: a sustained row (room tones, beds) holds every osc or noise layer at its recipe gain, clipped to its
// own bus (room tones and the wall clock on roomBus, clear of the street's lowpass; everything else on amb).
// C2b attempt 2: bed_mixes plays the mix record's own layers (data/sounds.json mixes + mix_synth); a row whose
// recipe says loop_timed plays each layer by its own start_s, attack_s and decay_s, repeating every length_s.
// C2b attempt 3: a source of a loop has two gains on its way out. The first is its own shape, the recipe's gain,
// attack and decay, and nothing else ever touches it. The second is the loop's level: how near Frank is to its place
// (handle.level), lowered under a spoken line (duckK). It is one a source, not one a loop, so that a reader of the
// mix (the harness's mix()) finds the whole level on the source's own way.
function loopOut(handle, bus) {
  const out = A.ctx.createGain();
  out.gain.value = handle.level * duckK;
  out.connect(bus);
  handle.outs.push(out);
  return out;
}
function slideLoop(handle, tau) {
  const now = A.ctx.currentTime;
  for (const out of handle.outs) {
    try {
      out.gain.cancelScheduledValues(now);
      out.gain.setTargetAtTime(handle.level * duckK, now, tau);
    } catch (e) {
      void e;
    }
  }
}
// a placed loop follows Frank: its level slides to what his distance gives now (tau in seconds), never started again
export function setLoopLevel(handle, level, tau) {
  if (!handle || handle.stopped || !A.ctx || level === handle.level) return;
  handle.level = level;
  slideLoop(handle, tau);
}
export function startRecipeLoop(id, opts = {}) {
  const r = ROW_OF.get(id), c = A.ctx;
  if (!r || !r.recipe || !Array.isArray(r.recipe.layers) || !c) return null;
  const bus = opts.bus === 'room' ? roomBus : amb,
    t = c.currentTime,
    handle = { id, level: opts.atten == null ? 1 : opts.atten, outs: [], srcs: [], stopped: false, timer: 0 };
  if (id === 'bed_mixes' && opts.mix && MIX_OF.has(opts.mix)) {
    const mix = MIX_OF.get(opts.mix);
    for (const ml of mix.layers || []) {
      const f = FILE_OF.get(ml.file_id),
        cfg = SYNTH_OF[ml.file_id] || { filter: 'lowpass', freq_hz: 500, q: 0.7 };
      if (!f) continue;
      const targetDb = (f.lufs_integrated == null ? -45 : f.lufs_integrated) + (ml.gain_db || 0),
        targetRms = Math.pow(10, targetDb / 20),
        fr = Math.max(1e-4, biquadRmsGain(cfg.filter, cfg.freq_hz, cfg.q, c.sampleRate)),
        vol = targetRms / Math.max(1e-9, noiseRms * fr);
      if (!(vol > 0)) continue;
      const src = c.createBufferSource();
      src.buffer = noiseBuf;
      src.loop = true;
      const fn = c.createBiquadFilter();
      fn.type = cfg.filter || 'lowpass';
      fn.frequency.value = cfg.freq_hz || 500;
      fn.Q.value = cfg.q || 0.7;
      const g = c.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(Math.max(0.0002, vol), t + 0.3);
      src.connect(fn);
      fn.connect(g);
      g.connect(loopOut(handle, bus));
      src.ledgerSound = id;
      src.start(t, Math.random() * 2);
      handle.srcs.push(src);
    }
    if (!handle.srcs.length) return null;
    LOOPS.add(handle);
    return handle;
  }
  if (r.recipe.loop_timed && r.recipe.layers.length) {
    // timed loop: office_clock ticks once a second; tea_stall's hiss swells and its spoon clinks at 3 s; winch's motor
    // runs and its ratchet clicks at their own starts. Scheduled a little ahead on the audio clock each cycle.
    const len = Math.max(0.05, Number(r.recipe.length_s) || 1);
    let nextT = t + 0.02;
    const playCycle = (at) => {
      if (handle.stopped) return;
      for (const l of r.recipe.layers) {
        if (l.layer !== 'osc' && l.layer !== 'noise') continue;
        const vol = Math.pow(10, (l.gain_db || 0) / 20);
        const a = Math.max(0.0005, l.attack_s == null ? 0.01 : l.attack_s),
          d = Math.max(0.002, l.decay_s == null ? 0.1 : l.decay_s),
          s0 = at + (l.start_s || 0),
          g = c.createGain();
        // C2b attempt 3: a struck layer (the tick, the spoon, the ratchet) rings away; one as long as the loop itself (the
        // urn's hiss, the winch's motor) is no struck thing and rises and falls evenly over its own attack and decay. Rung
        // away, the hiss could be heard at the stall's own counter for under a second in every six
        if (a + d > len - 0.001) {
          g.gain.setValueAtTime(0, s0);
          g.gain.linearRampToValueAtTime(vol, s0 + a);
          g.gain.linearRampToValueAtTime(0, s0 + a + d);
        } else {
          g.gain.setValueAtTime(0.0001, s0);
          g.gain.exponentialRampToValueAtTime(Math.max(0.0002, vol), s0 + a);
          g.gain.exponentialRampToValueAtTime(0.0001, s0 + a + d);
        }
        let src, f;
        if (l.layer === 'osc') {
          src = c.createOscillator();
          src.type = l.wave || 'sine';
          src.frequency.setValueAtTime(l.freq_hz || 220, s0);
          if (l.freq_end_hz) src.frequency.exponentialRampToValueAtTime(Math.max(1, l.freq_end_hz), s0 + a + d);
          if (l.lowpass_hz) {
            f = c.createBiquadFilter();
            f.type = 'lowpass';
            f.frequency.value = l.lowpass_hz;
            src.connect(f);
            f.connect(g);
          } else src.connect(g);
        } else {
          src = c.createBufferSource();
          src.buffer = noiseBuf;
          src.loop = true;
          f = c.createBiquadFilter();
          f.type = l.filter || 'bandpass';
          f.frequency.value = l.freq_hz || 600;
          f.Q.value = l.q || 1;
          src.connect(f);
          f.connect(g);
        }
        const out = loopOut(handle, bus);
        g.connect(out);
        src.ledgerSound = id;
        handle.srcs.push(src);
        src.onended = () => {
          const i = handle.outs.indexOf(out);
          if (i >= 0) handle.outs.splice(i, 1);
          const j = handle.srcs.indexOf(src);
          if (j >= 0) handle.srcs.splice(j, 1);
        };
        src.start(s0, l.layer === 'noise' ? Math.random() * 2 : 0);
        src.stop(s0 + a + d + 0.05);
      }
    };
    const pump = () => {
      if (handle.stopped || !A.ctx) return;
      const nowT = A.ctx.currentTime;
      if (nextT < nowT - len) nextT = nowT + 0.02;
      while (nextT < nowT + 0.3) {
        playCycle(nextT);
        nextT += len;
      }
    };
    playCycle(nextT);
    nextT += len;
    handle.timer = setInterval(pump, 100);
    if (!handle.srcs.length) {
      clearInterval(handle.timer);
      handle.timer = 0;
      return null;
    }
    LOOPS.add(handle);
    return handle;
  }
  if (!r.recipe.layers.length) return null;
  for (const l of r.recipe.layers) {
    if (l.layer !== 'osc' && l.layer !== 'noise') continue;
    const vol = Math.pow(10, (l.gain_db || 0) / 20);
    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, t);
    const a = Math.min(0.3, Math.max(0.01, l.attack_s || 0.05));
    g.gain.exponentialRampToValueAtTime(Math.max(0.0002, vol), t + a);
    let src, f;
    if (l.layer === 'osc') {
      src = c.createOscillator();
      src.type = l.wave || 'sine';
      src.frequency.setValueAtTime(l.freq_hz || 220, t);
      if (l.lowpass_hz) {
        f = c.createBiquadFilter();
        f.type = 'lowpass';
        f.frequency.value = l.lowpass_hz;
        src.connect(f);
        f.connect(g);
      } else src.connect(g);
    } else {
      src = c.createBufferSource();
      src.buffer = noiseBuf;
      src.loop = true;
      f = c.createBiquadFilter();
      f.type = l.filter || 'bandpass';
      f.frequency.value = l.freq_hz || 600;
      f.Q.value = l.q || 1;
      src.connect(f);
      f.connect(g);
    }
    g.connect(loopOut(handle, bus));
    src.ledgerSound = id;
    src.start(t, l.layer === 'noise' ? Math.random() * 2 : 0);
    handle.srcs.push(src);
  }
  if (!handle.srcs.length) return null;
  LOOPS.add(handle);
  return handle;
}
// tau in seconds: how softly it goes (a street bed at a door, a placed loop at the edge of its range)
export function stopRecipeLoop(handle, tau = 0.02) {
  if (!handle || handle.stopped || !A.ctx) return;
  handle.stopped = true;
  if (handle.timer) {
    clearInterval(handle.timer);
    handle.timer = 0;
  }
  LOOPS.delete(handle);
  const now = A.ctx.currentTime;
  handle.level = 0;
  slideLoop(handle, tau);
  for (const s of handle.srcs) {
    try {
      s.stop(now + Math.max(0.15, tau * 5));
    } catch (e) {
      void e;
    }
  }
}
// SND-24: the beds at least 6 dB under a spoken line (the duck value in data/sounds.json mix_rules.bed_duck_gain)
export function setBedDuck(on) {
  duckK = on ? BED_DUCK : 1;
  if (!A.ctx) return;
  // C2b attempt 3: only the loops' levels move. A tick or a clink begun before the line keeps its own shape and dies
  // away as its recipe says; it was held as a tone until its source stopped.
  for (const h of LOOPS) slideLoop(h, 0.04);
}
// SND-24 / 4.13: a line's samples (a Float32Array, one channel) played by the road an arrived voice file takes:
// a buffer source on the voices bus, named voice.<speaker>, with the beds ducked for its length
// the lines being spoken now: the beds come back when the last of them has ended, so an answer that follows straight on
// a line is not left under a bed brought back by the line before it (C2b attempt 3)
const speaking = new Set();
export function playLineSamples({ who, samples, rate } = {}) {
  const c = A.ctx;
  if (!c || !samples || !samples.length) return false;
  if (c.state === 'suspended')
    try {
      c.resume();
    } catch (e) {
      /* no gesture */
    }
  const sr = rate || 24000,
    buf = c.createBuffer(1, samples.length, sr);
  buf.getChannelData(0).set(samples);
  const src = c.createBufferSource();
  src.buffer = buf;
  src.connect(voiceIn);
  src.ledgerSound = 'voice.' + String(who || 'someone').toLowerCase();
  const dur = samples.length / sr;
  const release = () => {
    if (speaking.delete(src) && !speaking.size) setBedDuck(false);
  };
  src.onended = release;
  setTimeout(release, dur * 1000 + 400); // should the end never be told
  speaking.add(src);
  setBedDuck(true);
  src.start();
  heard('voice', 0.6, who || '');
  return true;
}
// SND-16: the one shared reverb's wet level ramps from wherever it is to the room's wet over crossfade_s (0.6 s),
// never a jump. Called each step with the target the place calls for (0 in the street).
export function setRoomWetTarget(wet, dur) {
  const c = A.ctx;
  if (!c || !roomWet) return;
  wet = wet == null ? 0 : wet;
  if (wet === wetTarget) return;
  const now = c.currentTime;
  let cur = wetTarget;
  if (wetPlan) {
    const k = Math.max(0, Math.min(1, (now - wetPlan.start) / wetPlan.dur));
    cur = wetPlan.from + (wetPlan.to - wetPlan.from) * k;
  }
  const d = Math.max(0.01, dur || 0.6);
  try {
    roomWet.gain.cancelScheduledValues(now);
    roomWet.gain.setValueAtTime(cur, now);
    roomWet.gain.linearRampToValueAtTime(wet, now + d);
  } catch (e) {
    void e;
  }
  wetPlan = { from: cur, to: wet, start: now, dur: d };
  wetTarget = wet;
}
// a making asked for inside a logic step waits for the step's end (holdSounds / makeHeldSounds), as tone and burst do
export function askMake(fn) {
  if (held) return void held.push(fn);
  fn();
}
// C2b: a timed sound (the ferry horn, the bells) may be stopped when the clock is set to another minute (a jump):
// its nodes are kept under a tag in playRow's options and faded out (stopTagged)
const TAGGED = new Map();
export function stopTagged(tag) {
  const list = TAGGED.get(tag);
  if (!list || !A.ctx) return;
  TAGGED.delete(tag);
  const now = A.ctx.currentTime;
  for (const n of list) {
    // C2b attempt 2: the stopped sound keeps its own name; a read must report what really plays (it fades out here
    // and stops 0.12 s later, and the harness drops an ended source).
    try {
      n.g.gain.cancelScheduledValues(now);
      n.g.gain.setTargetAtTime(0.0001, now, 0.02);
    } catch (e) { void e; }
    try { n.s.stop(now + 0.12); } catch (e) { void e; }
  }
}
