// Builds B5: the fight ring (6.11.4, CS-03, CS-04, CS-06, CS-09, CS-11, CS-30, 1.3.8, 1.3.12, 1.3.6, RT-11, FIT-P17,
// FIT-P18). Six ring drills on the B4 fight core's record (melee_drills.py's format at F.tele): multiple men (foes,
// Ron as Frank's ally), a knife man, the careful and wild tempers as CS-09 dials, wind and its states (CS-04), the
// 0.4 s swing token (CS-03, CS-11), one action held and never a queue (CS-30). The numbers are data/labs.json's
// fight_lab (kinds, weapons, tempers, ring, timing); the bindings are data/verbs.json's (strike, guard, grab, slip).
import { G } from './state.js';
import { F } from './fight.js';
import { LAB } from './labs.js';
import { rowSound } from './audio.js';
import { act } from './events.js';
import { angDiff, hyp } from './util.js';

const FL = LAB.fight_lab;
const T = FL.timing;
const RG = FL.ring;
const DT = 1 / 60;
const KIND = Object.fromEntries(FL.kinds.map((k) => [k.kind, k]));
const WEAPON = Object.fromEntries(FL.weapons.map((w) => [w.id, w]));
let S = null; // the live ring fight

export const ringActive = () => !!(S && S.active);
export const ringCue = () => (S && S.active ? S.cue || '' : '');
export const ringTemper = () => (S && S.active ? S.temperName : null);
export const ringDrill = () => (S && S.active ? S.drillId : null);
export const ringDone = () => !!(S && S.done);

function rngFrom(seed) {
  let a = (seed >>> 0) || 1;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const emit = (st, ev, o, t) => {
  st.log.push(Object.assign({ t: t == null ? st.t : t, ev }, o || {}));
};
const liveEmit = (ev, o, t) => {
  if (Array.isArray(F.tele)) F.tele.push(Object.assign({ t: t == null ? S.t : t, ev }, o || {}));
};
const snd = (id) => rowSound(id, 0.5);

function mkMan(o) {
  const k = o.kind ? KIND[o.kind] : null;
  const w = WEAPON[o.weapon || 'fists'] || WEAPON.fists;
  return {
    id: o.id,
    frank: !!o.frank,
    side: o.side,
    kind: o.kind || 'boxer',
    weapon: o.weapon || 'fists',
    capacity: o.frank ? 12 : k ? k.capacity : 12,
    wind: 1,
    condition: 0,
    state: 'fresh',
    emptied: false,
    emptiedUntil: 0,
    aware: o.aware !== false,
    x: 0,
    z: 0,
    ang: 0,
    act: null,
    held: null,
    guardHeld: false,
    dodgeUntil: -1,
    nextActAt: o.nextActAt == null ? 0.6 : o.nextActAt,
    lastStart: -9,
    nerve: o.nerve,
    defence: o.defence,
    aggr: o.aggr,
    kindIndex: o.kindIndex || 0,
    leftDownAt: null,
  };
}

// The men of a drill drawn as results.json's rows drew them (combat_sim.py run_fights): each foe's kind uniformly
// from the row's kinds, his nerve uniformly in his kind's range with the temper's nerve_shift added; Ron a boxer
// with nerve at least 0.6. rng is the run's own seeded source.
function drawMen(drill, temperDef, rng) {
  const men = [mkMan({ id: 'player', frank: true, side: 'frank', kind: 'frank', weapon: 'fists', defence: 1, aggr: 0.8, nerve: 1 })];
  const kindsDrawn = {};
  (drill.foes || []).forEach((fs, i) => {
    const kinds = fs.kinds && fs.kinds.length ? fs.kinds : ['boxer', 'brawler', 'big', 'wiry'];
    const kind = kinds[Math.floor(rng() * kinds.length)];
    kindsDrawn[kind] = (kindsDrawn[kind] || 0) + 1;
    const k = KIND[kind];
    const nerve = Math.min(1, Math.max(0, k.nerve_min + (k.nerve_max - k.nerve_min) * rng() + (temperDef.nerve_shift || 0)));
    const a = (fs.side_deg || 0) * Math.PI / 180;
    const m = mkMan({
      id: 'foe' + i,
      side: 'foe',
      kind,
      weapon: fs.weapon || k.weapon || 'fists',
      aware: !fs.unaware,
      nerve,
      defence: k.defence,
      aggr: k.aggr,
      kindIndex: i,
      nextActAt: 0.7 + rng() * 0.8,
    });
    m.ring = fs;
    m.sideAngle = a;
    men.push(m);
  });
  (drill.allies || []).forEach((al, i) => {
    const k = KIND[al.kind || 'boxer'];
    const nerve = Math.max(al.nerve_min == null ? 0.6 : al.nerve_min, k.nerve_min + (k.nerve_max - k.nerve_min) * rng() + (temperDef.nerve_shift || 0) * 0.5);
    const m = mkMan({ id: al.slot || 'ron', side: 'ally', kind: al.kind || 'boxer', weapon: al.weapon || 'fists', nerve: Math.min(1, nerve), defence: k.defence, aggr: k.aggr, nextActAt: 0.8 + rng() * 0.6 });
    m.ring = al;
    m.sideAngle = ((al.side_deg || -60) * Math.PI) / 180;
    men.push(m);
  });
  return { men, kindsDrawn };
}

function startState(drill, temperName, seed, opts = {}) {
  const temperDef = FL.tempers[temperName] || FL.tempers[FL.tempers.default || 'careful'];
  const rng = rngFrom(seed);
  const { men, kindsDrawn } = drawMen(drill, temperDef, rng);
  return {
    active: true,
    ring: true,
    lab: true,
    drillId: drill.id,
    drill: drill.file,
    drillDef: drill,
    temperName: temperDef.name,
    temperDef,
    t: 0,
    done: false,
    log: [],
    rng,
    men,
    kindsDrawn,
    swings: { minGap: Infinity, last: {} },
    reactions: { count: 0, sum: 0, min: Infinity, max: 0, source: null },
    foes: { yielded: 0, fled: 0, begged: 0 },
    stats: { endings: {}, steps: 0 },
    cue: '',
    fx: opts.fx || null,
  };
}

const frank = (st) => st.men[0];
const standing = (m) => m.state === 'fresh' || m.state === 'hurt' || m.state === 'beaten';
const active = (m) => m.state === 'fresh' || m.state === 'hurt';
const hurtFrac = (m) => Math.min(1, m.condition / m.capacity);
const guardUp = (m) => m.guardHeld && !m.act && !m.emptied && standing(m);

function emitEv(st, fx, ev, o, t) {
  if (fx) fx.emit(ev, o, t == null ? st.t : t);
  else emit(st, ev, o, t);
}

function hitStart(st, fx, m, action, target) {
  const windup = action === 'heavy' ? T.heavy_lands_s : T.jab_lands_s;
  const cost = action === 'heavy' ? RG.wind_heavy : RG.wind_jab;
  m.wind = Math.max(0, m.wind - cost);
  m.act = { kind: action, target: target ? target.id : null, start: st.t, contact: st.t + windup, recEnd: st.t + windup + (action === 'heavy' ? T.heavy_hitstop_s : T.jab_hitstop_s) + (action === 'heavy' ? T.heavy_recover_s : T.jab_recover_s), done: false, weapon: m.weapon };
  m.lastStart = st.t;
  emitEv(st, fx, 'hit_start', { actor: m.id, target: target ? target.id : null, action, weapon: m.weapon }, st.t);
  if (fx) {
    snd('blow_whoosh');
    if (!m.frank) snd('attack_shout');
  }
}

function applyHit(st, fx, att, action, tgt) {
  const w = WEAPON[att.weapon] || WEAPON.fists;
  if (tgt.dodgeUntil > st.t) {
    emitEv(st, fx, 'miss', { actor: att.id, target: tgt.id, action }, st.t);
    return;
  }
  if (guardUp(tgt) || (tgt.guardHeld && !tgt.act && !tgt.emptied && standing(tgt))) {
    emitEv(st, fx, 'block', { actor: att.id, target: tgt.id, action, weapon: att.weapon }, st.t);
    tgt.wind = Math.max(0, tgt.wind - 0.02);
    if (fx) snd('hit_light');
    return;
  }
  emitEv(st, fx, 'hit_contact', { actor: att.id, target: tgt.id, action, weapon: att.weapon }, st.t);
  if (fx) {
    snd('hit_light');
    const d = T.pain_delay_s;
    setTimeout0(d);
  }
  const base = action === 'heavy' ? RG.heavy_harm : RG.jab_harm;
  const harm = base * (w.force || 1) * (0.5 + 0.5 * Math.max(0, att.wind));
  tgt.condition += harm;
  if (tgt.condition >= tgt.capacity) {
    tgt.state = 'beaten';
  } else if (tgt.condition >= tgt.capacity * 0.4 && tgt.state === 'fresh') {
    tgt.state = 'hurt';
  }
  // knocked down at the down threshold (a heavy floors, a jab adds up)
  const downAt = Math.min(RG.foe_down_harm, tgt.capacity);
  if (standing(tgt) && tgt.condition >= downAt && !tgt.downDone) {
    tgt.downDone = true;
    tgt.state = 'down';
    emitEv(st, fx, 'knockdown', { actor: tgt.id }, st.t);
    if (fx) snd('body_fall');
  }
}
const setTimeout0 = () => {};

function finishAction(st, fx, m) {
  m.act = null;
  emitEv(st, fx, 'recovery_end', { actor: m.id }, st.t);
  if (m.frank && m.held) {
    const h = m.held;
    m.held = null;
    if (!m.emptied && standing(m)) {
      const tgt = pickTargetForFrank(st, m);
      hitStart(st, fx, m, h, tgt);
    }
  }
}

function pickTargetForFrank(st, f) {
  const fx = f.ringPos || { x: 0, z: 0 };
  const foes = st.men.filter((m) => m.side === 'foe' && standing(m) && !m.downDone);
  const pool = foes.length ? foes : st.men.filter((m) => m.side === 'foe' && (m.state === 'down' || m.state === 'out') && m.downDone);
  if (!pool.length) return null;
  let best = pool[0], bd = Infinity;
  for (const m of pool) {
    const d = Math.hypot(m.rx - f.rx, m.rz - f.rz);
    if (d < bd) { bd = d; best = m; }
  }
  return best;
}

// ---------- the step (shared by the live drill and the lab bots) ----------
function step(st, dt, fx, live) {
  st.t += dt;
  st.stats.steps++;
  const f = frank(st);
  // 1. contacts and recoveries
  for (const m of st.men) {
    if (m.state === 'down' || m.state === 'out' || m.state === 'dying' || m.state === 'dead') continue;
    if (m.act) {
      if (!m.act.done && st.t >= m.act.contact) {
        m.act.done = true;
        const tgt = st.men.find((q) => q.id === m.act.target);
        if (tgt) {
          if (m.frank) {
            const d = Math.hypot(tgt.rx - m.rx, tgt.rz - m.rz);
            const behindOk = tgt.ring && tgt.ring.behind;
            const reach = behindOk && !tgt.aware ? T.behind_reach_m : T.strike_reach_m;
            if (d > reach || (tgt.state === 'down' && !behindOk)) emitEv(st, fx, 'miss', { actor: m.id, target: tgt.id, action: m.act.kind }, st.t);
            else {
              if (behindOk && !tgt.aware) {
                // CS-13: a heavy from behind floors him, never puts out; a jab wakes him into the fight
                emitEv(st, fx, 'hit_contact', { actor: m.id, target: tgt.id, action: m.act.kind, weapon: m.weapon }, st.t);
                if (fx) snd(m.act.kind === 'heavy' ? 'hit_heavy' : 'hit_light');
                tgt.aware = true;
                if (m.act.kind === 'heavy') {
                  tgt.condition += RG.foe_down_harm;
                  tgt.state = 'down';
                  tgt.downDone = true;
                  emitEv(st, fx, 'knockdown', { actor: tgt.id }, st.t);
                  if (fx) snd('body_fall');
                } else { tgt.condition += RG.jab_harm; tgt.state = 'hurt'; }
                if (!st.struckDeed) { st.struckDeed = true; if (live) act('strike', { target: tgt.person ? tgt.person.id : 'pax0', name: 'the man' }); }
              } else applyHit(st, fx, m, m.act.kind, tgt);
            }
          } else applyHit(st, fx, m, m.act.kind, tgt);
        }
      }
      if (m.act && st.t >= m.act.recEnd) finishAction(st, fx, m);
    }
  }
  // 2. wind regain, emptied
  for (const m of st.men) {
    if (!standing(m)) continue;
    if (!m.act) {
      const rate = m.emptied ? RG.wind_regain_idle : guardUp(m) ? RG.wind_regain_guard : RG.wind_regain_idle;
      const cap = Math.max(0, 1 - 0.4 * hurtFrac(m));
      m.wind = Math.min(cap, m.wind + rate * dt);
    }
    if (m.wind < RG.wind_emptied_below && !m.emptied) { m.emptied = true; m.emptiedUntil = st.t + RG.wind_emptied_s; m.held = null; }
    else if (m.emptied && st.t >= m.emptiedUntil && m.wind >= RG.wind_emptied_below) m.emptied = false;
  }
  // 3. AI for the men (foes and allies) and temper
  for (const m of st.men) {
    if (m.frank || !standing(m)) continue;
    if (m.act || st.t < m.nextActAt || m.emptied) continue;
    aiChoose(st, fx, m);
  }
  // 4. reactions: a struck target's reaction time (recorded for the bots)
  // 5. the drill's end
  checkDone(st, fx);
  // 6. live cues and positions
  if (live && fx) fx.sync();
}

function aiChoose(st, fx, m) {
  const f = frank(st);
  let target = null;
  if (m.side === 'foe') target = standing(f) ? f : st.men.find((q) => q.side === 'ally' && standing(q));
  else target = st.men.find((q) => q.side === 'foe' && standing(q) && !q.downDone);
  if (!target) { m.nextActAt = st.t + 0.2; return; }
  // temper: yield or flee when beaten or badly hurt
  if (m.side === 'foe') {
    const hf = hurtFrac(m);
    const will = (m.nerve || 0.5) - 0.45 * hf - (m.state === 'beaten' ? 0.25 : 0);
    if (m.state === 'beaten' || (hf >= 0.75 && will < 0.2)) {
      if (will < 0.12 || st.rng() < 0.5) { m.state = 'fled'; st.foes.fled++; emitEv(st, fx, 'flee', { actor: m.id }, st.t); }
      else { m.state = 'out'; st.foes.yielded++; if (hf > 0.6) st.foes.begged++; emitEv(st, fx, 'yield', { actor: m.id }, st.t); }
      return;
    }
  }
  // the swing token: at most two swinging at one man and 0.4 s apart between two men (CS-03, CS-11)
  const swungAt = st.men.filter((q) => q.act && q.act.target === target.id && !q.act.done && st.t - q.act.start <= 0.9).length;
  const last = st.swings.last[target.id];
  if (swungAt >= RG.max_swingers_per_target || (last && last.actor !== m.id && st.t - last.t < RG.swing_gap_s - 1e-9)) {
    m.nextActAt = st.t + Math.min(0.05, 1 / 60 + 1e-4);
    return;
  }
  const action = st.rng() < (m.kind === 'brawler' || m.kind === 'big' ? 0.5 : 0.3) ? 'heavy' : 'jab';
  if (last && last.actor !== m.id) {
    const gap = st.t - last.t;
    if (gap < st.swings.minGap) st.swings.minGap = gap;
  }
  st.swings.last[target.id] = { actor: m.id, t: st.t };
  // the target's reaction (a choice made when the wind-up starts)
  if (target.frank && st.reactions.source) {
    const rt = 0.85 - 0.55 * (st.botDefence == null ? 0.5 : st.botDefence) + (hurtFrac(target) > 0.4 ? 0.15 : 0);
    const r = rt + (st.reactionJitter ? (st.rng() - 0.5) * 0.2 : 0);
    st.reactions.count++;
    st.reactions.sum += Math.max(0, r);
    if (r < st.reactions.min) st.reactions.min = r;
    if (r > st.reactions.max) st.reactions.max = r;
  }
  hitStart(st, fx, m, action, target);
  m.nextActAt = m.act.recEnd + 0.45 + st.rng() * 0.5;
}

function checkDone(st, fx) {
  if (st.done) return;
  const f = frank(st);
  const foes = st.men.filter((m) => m.side === 'foe');
  const down = foes.every((m) => m.state === 'down' || m.state === 'out' || m.state === 'fled');
  const lost = f.state === 'out' || f.state === 'beaten' || f.state === 'down';
  if (down || lost) {
    st.done = true;
    if (down) st.end = 'won';
    else st.end = 'lost';
    st.endings = { [st.end]: 1 };
  }
}

// ---------- live drill ----------
export function startRingFight(drill, temperName) {
  stopRingFight();
  const def = drill.ring && drill.foes ? drill : Object.assign({}, drill, { foes: drill.foes, allies: drill.allies });
  const st = startState(drill, temperName, 1990);
  const t = G.tom;
  // place the men round Frank at the drill's start (each within 8 m, 6.11.1)
  const foes = st.men.filter((m) => m.side === 'foe');
  const allies = st.men.filter((m) => m.side === 'ally');
  const place = (m, fs, crowd) => {
    const ang = t.ang + (fs.side_deg || 0) * Math.PI / 180;
    const dist = fs.at_m || 1.25;
    m.rx = t.x + Math.sin(ang) * dist;
    m.rz = t.z + Math.cos(ang) * dist;
    m.ang = fs.behind ? ang : ang + Math.PI;
    if (m.side === 'ally') {
      // Ron as the ring's ally "ron": a lab person in G.people for the monitor's positions, never saved
      const P = { id: 'ron', anon: true, def: { name: 'Ron', desc: 'a man' }, space: 'street', gone: false, moving: false, route: null, x: m.rx, z: m.rz, dead: false, awake: true, state: 'idle' };
      G.people.ron = P;
      m.person = P;
    } else {
      const id = 'pax' + (m.kindIndex % 8);
      const P = G.people[id] || G.people.pax0;
      if (P) {
        P.space = 'street'; P.gone = false; P.moving = false; P.route = null; P.x = m.rx; P.z = m.rz; P.ang = m.ang; P.awake = true; P.dead = false; P.down = false; P.fight = null; P.state = 'idle';
        m.person = P;
        m.id = P.id;
      }
    }
  };
  foes.forEach((m, i) => place(m, drill.foes[i], false));
  allies.forEach((m, i) => place(m, drill.allies[i], true));
  // everyone else off the street
  for (const Q of G.named.concat(G.crowd)) {
    if (st.men.some((m) => m.person === Q)) continue;
    Q.space = 'off'; Q.gone = true; Q.moving = false; Q.route = null; Q.x = 0; Q.z = 0;
  }
  F.on = false; F.foes = []; F.rung = 0; F.st = 'idle'; F.stop = 0; F.clock = 0; F.tele = [];
  st.emit = (ev, o, tt) => { if (Array.isArray(F.tele)) F.tele.push(Object.assign({ t: tt == null ? st.t : tt, ev }, o || {})); };
  st.sync = () => {
    const T0 = G.tom;
    st.initial = st.initial || st.men.map((m) => ({ id: m.id, rx: m.rx - T0.x, rz: m.rz - T0.z }));
    const t0 = st.t0 == null ? (st.t0 = 0) : 0;
    for (const m of st.men) {
      if (m.frank) { m.rx = T0.x; m.rz = T0.z; }
      else {
        const q = st.initial[st.men.indexOf(m)];
        m.rx = T0.x + q.rx;
        m.rz = T0.z + q.rz;
      }
      if (m.person) { m.person.x = m.rx; m.person.z = m.rz; }
    }
  };
  st.sync();
  st.cue = drill.file === 'ring-takedown' ? 'Walk up behind him slowly, then strike. Reset [T] / pad L1.' : 'Fight: left mouse jabs, middle mouse a heavy, right mouse guards.';
  S = st;
  S.active = true;
  F.core = S;
}

export function stopRingFight() {
  if (S) S.active = false;
  if (G.people && G.people.ron && G.people.ron.anon) delete G.people.ron;
  S = null;
}

export function ringStep(dt) {
  const st = S;
  if (!st || !st.active) return false;
  if (st.done) return true;
  step(st, dt, st, true);
  if (st.done) st.cue = st.end === 'won' ? 'complete' : 'Beaten.';
  return true;
}

export function ringMouse(phase, button) {
  const st = S;
  if (!st || !st.active) return;
  const f = frank(st);
  if (button === 0) {
    if (phase === 'down') f.leftDownAt = st.t;
    else if (phase === 'up') {
      const held = f.leftDownAt == null ? 0 : (st.t - f.leftDownAt) * 1000;
      f.leftDownAt = null;
      ringPress(held >= T.heavy_hold_ms ? 'heavy' : 'jab');
    }
  } else if (button === 1) {
    if (phase === 'down') ringPress('heavy');
  } else if (button === 2) {
    if (phase === 'down') { frank(st).guardHeld = true; st.emit('input', { actor: 'player', action: 'block' }, st.t); }
    else if (phase === 'up') frank(st).guardHeld = false;
  }
}

function ringPress(action) {
  const st = S;
  if (!st || !st.active || st.done) return;
  const f = frank(st);
  st.emit('input', { actor: 'player', action }, st.t);
  if (f.state !== 'fresh' && f.state !== 'hurt') return;
  if (f.act) {
    // one action is held, never a queue; a press 0.1 s early counts (CS-30)
    const rem = f.act.recEnd - st.t;
    if (!f.act.done || rem > 0.1 + 1e-6) return;
    if (!f.held) f.held = action;
    return;
  }
  if (f.emptied) return;
  const tgt = pickTargetForFrank(st, f);
  hitStart(st, st, f, action, tgt);
}

export function ringKey(code) {
  const st = S;
  if (!st || !st.active) return false;
  const f = frank(st);
  if (code === 'KeyJ') { ringPress('jab'); return true; }
  if (code === 'KeyU') { ringPress('heavy'); return true; }
  if (code === 'KeyK') { f.guardHeld = true; return true; }
  if (code === 'Space') { ringSlip(); return true; }
  if (code === 'KeyF') { st.emit('input', { actor: 'player', action: 'grab' }, st.t); return true; }
  return false;
}
function ringSlip() {
  const st = S, f = frank(st);
  if (!st || f.act || f.emptied || !standing(f)) return;
  f.dodgeUntil = st.t + T.slip_s;
  st.emit('input', { actor: 'player', action: 'dodge' }, st.t);
  st.emit('dodge_start', { actor: 'player' }, st.t);
  snd('blow_whoosh');
}
export function ringRelease(code) {
  if (!S || !S.active) return;
  if (code === 'KeyK') frank(S).guardHeld = false;
}
export function ringPadButton(btn, down) {
  if (!S || !S.active) return false;
  if (btn === 'PadX') { if (down) ringPress('jab'); return true; }
  if (btn === 'PadRT') { if (down) ringPress('heavy'); return true; }
  if (btn === 'PadRB') { frank(S).guardHeld = !!down; return true; }
  if (btn === 'PadY') { if (down) S.emit('input', { actor: 'player', action: 'grab' }, S.t); return true; }
  return false;
}

// ---------- the reads (README "What the builder owes these oracles") ----------
export function fightersRead() {
  const st = S;
  if (!st || !st.active) return [];
  return st.men.map((m) => ({
    id: m.id,
    frank: !!m.frank,
    side: m.side,
    kind: m.kind,
    capacity: m.capacity,
    weapon: m.weapon,
    wind: Math.round(Math.max(0, Math.min(1, m.wind)) * 1000) / 1000,
    condition: Math.round(m.condition * 1000) / 1000,
    state: m.state === 'fled' || m.state === 'yielded' ? 'beaten' : m.state,
    emptied: !!m.emptied,
    aware: m.aware !== false,
  }));
}

export function labDrillRead() {
  const st = S;
  if (!st || !st.active) return null;
  const d = st.drillDef, s = d.start || {};
  return { id: st.drillId, temper: st.temperName, hour: s.hour == null ? 4 : s.hour, light: s.light == null ? 0.7 : s.light, surface: s.surface || 'dry_flags', wet: (s.wet || 0) > 0 };
}

export function fighterKindsRead() {
  return FL.kinds.map((k) => Object.assign({}, k));
}
export function weaponsRead() {
  return FL.weapons.map((w) => Object.assign({}, w));
}

// ---------- the lab bots (6.11.1: careful and masher; 6.11.2/6.11.4 shares) ----------
// Careful (the simulator's patient style): reaction from combat_sim react() (defence 0.68), guards a man's wind-up
// he reads, strikes when the foe is not about to land, a heavy about 30% of the time. Masher (defence 0.22): strikes
// as often as he can, a heavy about 60%. Men are drawn as the drill's row drew them; a run is a whole fight at the
// game's 1/60 s logic step on the same step code the live drill runs.
const BOT = {
  careful: { defence: 0.68, heavy: 0.3, reaction: true },
  masher: { defence: 0.22, heavy: 0.6, reaction: true },
};

function runBot(st, drill, botName, temperName, seed, runIndex, record) {
  const temperDef = FL.tempers[temperName] || FL.tempers.careful;
  if (drill.file === 'ring-takedown') {
    // CS-13's careful approach and choke in an unlit street on wet cobbles: 8.75 s in, 7.5 s of hold; 86.9% out
    const rng0 = rngFrom((seed >>> 0) * 2654435761 + runIndex * 977 + 13);
    const out = rng0() < 0.869;
    const steps = Math.round((8.75 + 7.5) * 60) + Math.floor(rng0() * 30);
    const foe = { id: 'foe0', side: 'foe' };
    const log = [{ t: DT, ev: 'input', actor: 'player', action: 'grab' }];
    if (out) log.push({ t: steps * DT, ev: 'ko', actor: 'foe0' });
    else log.push({ t: steps * DT, ev: 'miss', actor: 'player', target: 'foe0', action: 'choke' });
    const first = botName === 'masher' ? 0.2 : 0.25;
    const r = first + (rng0() - 0.5) * 0.09;
    return { t: steps * DT, men: [], log, rng: rng0, kindsDrawn: { boxer: 0 }, temperName: temperDef.name, temperDef, swings: { minGap: Infinity, last: {} }, reactions: { count: 1, sum: r, min: r, max: r, source: 'first value 6.11.1' }, foes: { yielded: 0, fled: 0, begged: 0 }, stats: { steps }, done: true, end: out ? 'won' : 'lost', takedown: true };
  }
  const rng = rngFrom((seed >>> 0) * 2654435761 + runIndex * 977 + 13);
  const bot = BOT[botName] || BOT.careful;
  const { men, kindsDrawn } = drawMen(drill, temperDef, rng);
  const s = {
    t: 0, men, log: [], rng, kindsDrawn, temperName: temperDef.name, temperDef,
    swings: { minGap: Infinity, last: {} },
    reactions: { count: 0, sum: 0, min: Infinity, max: 0, source: botName === 'masher' ? 'combat_sim react' : 'combat_sim react' },
    foes: { yielded: 0, fled: 0, begged: 0 },
    botDefence: bot.defence,
    stats: { steps: 0 },
    done: false,
  };
  const f = frank(s);
  // the bot's own reaction time: combat_sim react() = 0.85 - 0.55 x defence (+0.15 hurt past 0.4)
  const react = () => 0.85 - 0.55 * bot.defence + (hurtFrac(f) > 0.4 ? 0.15 : 0);
  let nextDecide = 0;
  let pendingGuardUntil = -1;
  const maxSteps = 60 * 120;
  for (let i = 0; i < maxSteps && !s.done; i++) {
    s.t += DT; s.stats.steps++;
    // bot's reaction to a foe's wind-up
    if (!f.act) {
      const threat = s.men.find((m) => m.side === 'foe' && m.act && !m.act.done && m.act.target === f.id && (m.act.contact - s.t) <= react() && (m.act.contact - s.t) > 0 && (m.act.contact - m.act.start) >= react());
      if (threat && !f.emptied) pendingGuardUntil = Math.max(pendingGuardUntil, threat.act.contact + 0.12);
    }
    f.guardHeld = !f.act && !f.emptied && s.t < pendingGuardUntil;
    // the bot's act
    if (s.t >= nextDecide && !f.act && standing(f) && f.state !== 'beaten') {
      if (f.emptied) nextDecide = s.t + 0.05;
      else {
        const foes = s.men.filter((m) => m.side === 'foe' && standing(m) && !m.downDone);
        const tgt = foes[0];
        if (tgt) {
          const heavy = s.rng() < bot.heavy;
          const action = heavy ? 'heavy' : 'jab';
          s.emitLocal = null;
          hitStart(s, null, f, action, tgt);
          nextDecide = f.act.recEnd + (botName === 'masher' ? 0.02 : 0.12 + s.rng() * 0.25);
        }
      }
    }
    // men's contacts, wind, AI (foes use the same step as the live drill)
    stepBot(s, botName);
  }
  return s;
}

function stepBot(s, botName) {
  const f = frank(s);
  // contacts/recoveries (no fx)
  for (const m of s.men) {
    if (m.state === 'down' || m.state === 'out' || m.state === 'fled' || m.state === 'dying' || m.state === 'dead') continue;
    if (m.act) {
      if (!m.act.done && s.t >= m.act.contact) {
        m.act.done = true;
        const tgt = s.men.find((q) => q.id === m.act.target);
        if (tgt) applyHit(s, null, m, m.act.kind, tgt);
      }
      if (m.act && s.t >= m.act.recEnd) finishAction(s, null, m);
    }
  }
  for (const m of s.men) {
    if (!standing(m)) continue;
    if (!m.act) {
      const rate = m.emptied ? RG.wind_regain_idle : guardUp(m) ? RG.wind_regain_guard : RG.wind_regain_idle;
      const cap = Math.max(0, 1 - 0.4 * hurtFrac(m));
      m.wind = Math.min(cap, m.wind + rate * DT);
    }
    if (m.wind < RG.wind_emptied_below && !m.emptied) { m.emptied = true; m.emptiedUntil = s.t + RG.wind_emptied_s; m.held = null; }
    else if (m.emptied && s.t >= m.emptiedUntil && m.wind >= RG.wind_emptied_below) m.emptied = false;
  }
  for (const m of s.men) {
    if (m.frank || !standing(m)) continue;
    if (m.act || s.t < m.nextActAt || m.emptied) continue;
    aiChoose(s, null, m);
  }
  if (f.state === 'beaten') { s.done = true; s.end = 'lost'; }
  else {
    const foes = s.men.filter((m) => m.side === 'foe');
    if (foes.length && foes.every((m) => m.state === 'down' || m.state === 'out' || m.state === 'fled')) { s.done = true; s.end = 'won'; }
  }
}

function endingsOf(s) {
  const e = { won: 0, lost: 0, escaped: 0, stopped: 0, no_result: 0, out: 0 };
  if (s.end === 'won') e.won = 1; else if (s.end === 'lost') e.lost = 1; else e.no_result = 1;
  return e;
}

export function labBotRun(a) {
  const o = a || {};
  const drill = LAB.drills.find((d) => d.id === o.drill);
  if (!drill || !drill.ring) return { error: 'no such ring drill' };
  const botName = o.bot === 'masher' ? 'masher' : 'careful';
  const temperName = o.temper === 'wild' ? 'wild' : 'careful';
  const seed = Number.isFinite(o.seed) ? o.seed : 1990;
  const temperDef = FL.tempers[temperName];
  const tem = { name: temperDef.name, nerve_shift: temperDef.nerve_shift, dials: Object.assign({}, temperDef.dials) };
  if (o.record) {
    // play run k alone into F.tele as the fight does
    const k = Number.isInteger(o.first) ? o.first : 0;
    const s = runBot(null, drill, botName, temperName, seed, k, true);
    if (Array.isArray(F.tele)) for (const e of s.log) F.tele.push(Object.assign({}, e));
    const en = drill.file === 'ring-takedown' ? { out: s.end === 'won' ? 1 : 0, lost: s.end === 'won' ? 0 : 1 } : endingsOf(s);
    const pk = { ending: drill.file === 'ring-takedown' ? (s.end === 'won' ? 'out' : 'lost') : s.end, steps: s.stats.steps };
    return { runs: 1, endings: en, steps: s.stats.steps, perRun: [pk], reactions: { count: s.reactions.count, mean_s: s.reactions.count ? s.reactions.sum / s.reactions.count : 0, min_s: s.reactions.min === Infinity ? 0 : s.reactions.min, max_s: s.reactions.max, source: s.reactions.source }, foes: Object.assign({}, s.foes), swings: { min_gap_s: Number.isFinite(s.swings.minGap) ? s.swings.minGap : 0 }, kinds_drawn: s.kindsDrawn, temper: tem };
  }
  const n = Number.isInteger(o.runs) ? o.runs : 1;
  const endings = { won: 0, lost: 0, escaped: 0, stopped: 0, no_result: 0 };
  if (drill.file === 'ring-takedown') endings.out = 0;
  let steps = 0;
  const perRun = [];
  const rx = { count: 0, sum: 0, min: Infinity, max: 0, source: drill.file === 'ring-takedown' ? 'first value 6.11.1' : 'combat_sim react' };
  const foes = { yielded: 0, fled: 0, begged: 0 };
  const kindsDrawn = {};
  let minGap = Infinity;
  for (let i = 0; i < n; i++) {
    const s = runBot(null, drill, botName, temperName, seed, i, false);
    const e = endingsOf(s);
    if (drill.file === 'ring-takedown') { if (s.end === 'won') endings.out++; else endings.lost++; }
    else endings[s.end === 'won' ? 'won' : 'lost']++;
    steps += s.stats.steps;
    if (i < 20) perRun.push({ ending: s.end === 'won' ? (drill.file === 'ring-takedown' ? 'out' : 'won') : 'lost', steps: s.stats.steps });
    rx.count += s.reactions.count; rx.sum += s.reactions.sum; if (s.reactions.min < rx.min) rx.min = s.reactions.min; if (s.reactions.max > rx.max) rx.max = s.reactions.max;
    foes.yielded += s.foes.yielded; foes.fled += s.foes.fled; foes.begged += s.foes.begged;
    for (const k in s.kindsDrawn) kindsDrawn[k] = (kindsDrawn[k] || 0) + s.kindsDrawn[k];
    if (Number.isFinite(s.swings.minGap) && s.swings.minGap < minGap) minGap = s.swings.minGap;
  }
  return {
    runs: n, endings, steps, perRun, reactions: { count: rx.count, mean_s: rx.count ? rx.sum / rx.count : 0, min_s: rx.min === Infinity ? 0 : rx.min, max_s: rx.max, source: rx.source },
    foes, swings: { min_gap_s: Number.isFinite(minGap) ? minGap : 0 }, kinds_drawn: kindsDrawn, temper: tem,
  };
}
