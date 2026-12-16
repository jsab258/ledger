// Builds B4: the fight core (1.3.1 to 1.3.4, CS-00, CS-01, CS-02, CS-03, CS-05, CS-08, CS-13 revision 1, CS-26,
// CS-31, CS-35, RT2-11, 5.2.2, 5.2.8, 5.5.6, verb:strike, verb:guard, verb:grab). One model for Frank and the man
// he faces: the same actions, the same wind, the same body thresholds (CS-01); the man fights back by the town's
// nerve rule once struck. The fight writes its record as it steps at F.tele (melee_drills.py's format) and names
// every sound by its data/sounds.json row (rowSound in audio.js). The numbers are data/labs.json's fight_lab,
// read through LAB; the bindings are data/verbs.json's (strike left/middle mouse, guard right mouse held, slip
// Space with a direction, grab F and from a grab F with a direction).
import { G } from './state.js';
import { F } from './fight.js';
import { LAB } from './labs.js';
import { rowSound } from './audio.js';
import { act } from './events.js';
import { RULES } from './rules.js';
import { angDiff, hyp } from './util.js';
import { ringActive, ringCue, ringStep, ringMouse, ringKey as ringKeyIn, ringRelease as ringReleaseIn, ringPadButton, startRingFight, stopRingFight } from './ring.js';

const FL = LAB.fight_lab;
const T = FL.timing;
let C = null;

export const coreActive = () => ringActive() || !!(C && C.active);
export const coreCue = () => (ringActive() ? ringCue() : C && C.active ? C.cue || '' : '');
export function stopLabFight() {
  stopRingFight();
  if (C) C.active = false;
  C = null;
  F.core = null;
}
const emit = (ev, o, t) => {
  if (Array.isArray(F.tele)) F.tele.push(Object.assign({ t: t == null ? F.clock : t, ev }, o || {}));
};
const snd = (id) => rowSound(id, 0.5);
function at(c, t, fn) {
  c.q.push({ t, fn });
  c.q.sort((a, b) => a.t - b.t);
}
function manPos(C) {
  return C.opp;
}
function distToMan(C) {
  const P = manPos(C), t = G.tom;
  return hyp(P.x, P.z, t.x, t.z);
}
function manInFront(C, facing) {
  const P = C.opp, t = G.tom;
  return Math.abs(angDiff(t.ang, Math.atan2(P.x - t.x, P.z - t.z))) <= facing;
}

// ---------- scene start ----------
export function startLabFight(drill, temper) {
  if (drill && drill.ring) {
    if (C) { C.active = false; C = null; F.core = null; }
    startRingFight(drill, temper);
    return;
  }
  const scene = FL.scenes[drill.file];
  const P = G.people[scene.opponent];
  const t = G.tom;
  for (const Q of G.named.concat(G.crowd)) {
    if (Q === P) continue;
    Q.space = 'off';
    Q.gone = true;
    Q.moving = false;
    Q.route = null;
    Q.x = 0;
    Q.z = 0;
  }
  const ang = t.ang;
  P.x = t.x + Math.sin(ang) * scene.distance_m;
  P.z = t.z + Math.cos(ang) * scene.distance_m;
  P.ang = scene.behind ? ang : ang + Math.PI;
  P.space = 'street';
  P.gone = false;
  P.dead = false;
  P.down = false;
  P.moving = false;
  P.route = null;
  P.awake = true;
  P.state = 'idle';
  P.v = 0;
  P.fight = null;
  F.on = false;
  F.foes = [];
  F.rung = 0;
  F.st = 'idle';
  F.stop = 0;
  F.clock = 0;
  F.tele = [];
  C = {
    active: true,
    lab: true,
    drill: drill.file,
    scene,
    opp: P,
    oppId: P.id,
    q: [],
    cue: scene.behind
      ? 'Walk up behind him slowly: hold Z and W.'
      : drill.file === 'ladder'
        ? 'Calm man ahead. Press Q to front up.'
        : 'Fight: left mouse jabs, middle mouse a heavy, right mouse guards.',
    f: {
      state: 'idle',
      act: null,
      startAt: Infinity,
      guardHeld: false,
      guardUp: false,
      guardDownAt: 0,
      dodgeUntil: Infinity,
      leftDownAt: null,
      grabbing: false,
      choking: false,
      hurt: 0,
    },
    m: {
      state: scene.unaware ? 'unaware' : 'calm',
      active: false,
      unaware: !!scene.unaware,
      windupStart: Infinity,
      contactAt: Infinity,
      cycleAt: Infinity,
      down: false,
      downUntil: Infinity,
      upAt: Infinity,
      ko: false,
      out: false,
      hurt: 0,
    },
    ladder: { on: false, rung: 0 },
    struckDeed: false,
    heldF: false,
  };
  F.core = C;
}

// ---------- one logic step ----------
export function coreStep(dt) {
  if (ringActive()) return ringStep(dt);
  const c = C;
  if (!c || !c.active) return false;
  const now = F.clock + dt;
  F.clock = now;
  let guard = 0;
  while (c.q.length && c.q[0].t <= now + 1e-9 && guard++ < 500) {
    const it = c.q.shift();
    c.curT = it.t;
    it.fn(it.t);
  }
  return true;
}

// ---------- Frank's side ----------
function raiseGuard(C, t) {
  const f = C.f;
  f.guardUp = true;
  f.state = 'guard';
  emit('guard_up', { actor: 'player' }, t);
}
function coreGuard(down) {
  const c = C;
  if (!c || !c.active) return;
  const now = F.clock, f = c.f;
  if (down) {
    emit('input', { actor: 'player', action: 'block' }, now);
    if (!f.guardHeld) {
      f.guardHeld = true;
      f.guardDownAt = now;
      if ((f.state === 'idle' || f.state === 'guard') && !f.guardUp) raiseGuard(c, now);
    }
  } else {
    f.guardHeld = false;
    if (f.guardUp) {
      f.guardUp = false;
      if (f.state === 'guard') f.state = 'idle';
    }
  }
}
function coreStrike(action) {
  const c = C;
  if (!c || !c.active) return;
  const now = F.clock, f = c.f;
  emit('input', { actor: 'player', action }, now);
  if (f.state === 'windup' || f.state === 'recover' || f.state === 'dodge' || f.grabbing || f.choking) return;
  f.state = 'windup';
  f.act = action;
  f.startAt = now;
  if (f.guardUp) f.guardUp = false;
  const wind = action === 'heavy' ? T.heavy_lands_s : T.jab_lands_s;
  emit('hit_start', { actor: 'player', action, weapon: 'fists' }, now);
  snd('blow_whoosh');
  at(c, now + wind, (t) => resolveFrankHit(c, action, t));
}
function coreSlip() {
  const c = C;
  if (!c || !c.active) return;
  const now = F.clock, f = c.f;
  emit('input', { actor: 'player', action: 'dodge' }, now);
  if (f.state === 'windup' || f.state === 'recover' || f.state === 'dodge' || f.grabbing || f.choking) return;
  f.state = 'dodge';
  f.dodgeUntil = now + T.slip_s;
  emit('dodge_start', { actor: 'player' }, now);
  snd('blow_whoosh');
  const hadGuard = f.guardUp;
  at(c, f.dodgeUntil, (tt) => {
    emit('dodge_end', { actor: 'player' }, tt);
    if (f.state !== 'dodge') return;
    if (f.guardHeld) {
      f.guardUp = true;
      f.state = 'guard';
      if (!hadGuard) emit('guard_up', { actor: 'player' }, tt);
    } else {
      f.guardUp = false;
      f.state = 'idle';
    }
  });
}
function endFrankBlow(c, action, t, landed) {
  const f = c.f;
  const hs = landed ? (action === 'heavy' ? T.heavy_hitstop_s : T.jab_hitstop_s) : 0;
  const rec = action === 'heavy' ? T.heavy_recover_s : T.jab_recover_s;
  f.state = 'recover';
  emit('recovery_end', { actor: 'player', action }, t + hs + rec);
  at(c, t + hs + rec, (tt) => {
    if (f.state !== 'recover') return;
    if (f.guardHeld) {
      if (!f.guardUp) raiseGuard(c, tt);
      else f.state = 'guard';
    } else {
      f.state = 'idle';
    }
  });
}
function startManDown(c, t, why) {
  const m = c.m, P = c.opp;
  m.down = true;
  m.state = 'down';
  m.downUntil = t + T.down_time_s;
  emit('knockdown', { actor: c.oppId }, t);
  snd('body_fall');
  at(c, m.downUntil, (tt) => {
    if (!m.down) return;
    emit('getup_start', { actor: c.oppId }, tt);
    at(c, tt + T.getup_s, (t2) => {
      if (!m.down) return;
      m.down = false;
      emit('getup', { actor: c.oppId }, t2);
      if (m.active && !m.ko && !m.out) {
        m.state = 'fight';
        scheduleManSwing(c, t2 + T.foe_first_swing_s);
      } else m.state = 'calm';
    });
  });
}
function resolveFrankHit(c, action, t) {
  const P = c.opp, m = c.m, t0 = G.tom;
  const heavy = action === 'heavy';
  const d = distToMan(c);
  const reach = c.scene.behind && m.unaware ? T.behind_reach_m : T.strike_reach_m;
  const reachable = d <= reach && (c.scene.behind ? true : manInFront(c, 0.9));
  if (m.down || m.ko || m.out || !reachable) {
    emit('miss', { actor: 'player', action }, t);
    endFrankBlow(c, action, t, false);
    return;
  }
  emit('hit_contact', { actor: 'player', target: c.oppId, action, weapon: 'fists' }, t);
  snd(heavy ? 'hit_heavy' : 'hit_light');
  at(c, t + T.pain_delay_s, () => snd('pain_cry'));
  const hs = heavy ? T.heavy_hitstop_s : T.jab_hitstop_s;
  emit('hitstop_start', { actor: 'player' }, t);
  at(c, t + hs, (tt) => emit('hitstop_end', { actor: 'player' }, tt));
  if (!c.struckDeed) {
    c.struckDeed = true;
    act('strike', { target: c.oppId, name: P.def.name });
  }
  if (c.scene.behind && m.unaware) {
    m.unaware = false;
    if (heavy) {
      // CS-13 revision 1: a fist from behind floors, never puts out
      c.cue = 'He is down.';
      startManDown(c, t);
    } else {
      startManFighting(c, t);
    }
  } else {
    m.hurt += heavy ? T.heavy_harm : T.jab_harm;
    if (!m.active) startManFighting(c, t);
    if (m.hurt >= T.down_harm && !m.down && !m.ko && !m.out) startManDown(c, t);
  }
  if (c.ladder.on) {
    c.ladder.on = false;
    c.cue = c.scene.behind ? c.cue : 'Blow landed. The man is fighting back.';
  }
  endFrankBlow(c, action, t, true);
  if (RULES) void t0;
}

// ---------- the man's side: the town's temper rule (CS-01, CS-09) ----------
function startManFighting(c, t) {
  const m = c.m, P = c.opp;
  if (m.active || m.ko || m.out) return;
  const nerve = P.def.nerve ?? RULES.ladder.nerveAssumed;
  if (nerve < RULES.ladder.fleesWhenHitBelowNerve) {
    m.state = 'flee';
    return;
  }
  m.active = true;
  m.unaware = false;
  m.state = 'fight';
  scheduleManSwing(c, t + T.foe_first_swing_s);
}
function scheduleManSwing(c, t) {
  const m = c.m;
  m.cycleAt = t;
  at(c, t, (tt) => {
    if (!m.active || m.down || m.ko || m.out) return;
    if (m.state === 'down' || m.state === 'out') return;
    m.state = 'windup';
    m.windupStart = tt;
    m.contactAt = tt + T.foe_windup_s;
    emit('telegraph_start', { actor: c.oppId, action: 'jab' }, tt);
    emit('hit_start', { actor: c.oppId, target: 'player', action: 'jab', weapon: c.opp.weapon || 'fists' }, tt);
    snd('blow_whoosh');
    snd('attack_shout');
    at(c, m.contactAt, (ct) => resolveManHit(c, ct));
    at(c, tt + T.foe_cycle_s, (nt) => scheduleManSwing(c, nt));
  });
}
function resolveManHit(c, ct) {
  const m = c.m, f = c.f, P = c.opp;
  if (m.state !== 'windup' || m.down || m.ko || m.out) return;
  m.state = 'guard';
  if (f.state === 'dodge' && ct <= f.dodgeUntil + 1e-9) {
    emit('miss', { actor: c.oppId, target: 'player', action: 'jab' }, ct);
    return;
  }
  const facing = Math.abs(angDiff(G.tom.ang, Math.atan2(P.x - G.tom.x, P.z - G.tom.z))) < RULES.ladder.blockWorksWithinFacingRadians;
  if (f.guardUp && facing) {
    emit('block', { actor: c.oppId, target: 'player', action: 'jab' }, ct);
    snd('hit_light');
    return;
  }
  emit('hit_contact', { actor: c.oppId, target: 'player', action: 'jab', weapon: P.weapon || 'fists' }, ct);
  snd('hit_light');
  at(c, ct + T.pain_delay_s, () => snd('pain_cry'));
  G.tom.hurt = Math.min(0.9, (G.tom.hurt || 0) + T.foe_hit_harm);
}

// ---------- the ladder (1.3.4): each rung an act ----------
function climbLadder(c) {
  const P = c.opp, L = c.ladder;
  if (L.rung >= 4) return;
  L.rung++;
  const o = { target: P.id, name: P.def.name };
  if (L.rung === 1) {
    act('stare', o);
    c.cue = 'Stared him down. Press R to square up.';
  } else if (L.rung === 2) {
    act('squareup', o);
    c.cue = 'Squared up. Press R to threaten.';
  } else if (L.rung === 3) {
    act('threat', Object.assign({ noiseR: RULES.ladder.threatNoiseCarriesMetres }, o));
    c.cue = 'Threatened him. Press R to shove.';
  } else if (L.rung === 4) {
    act('shove', Object.assign({ noiseR: RULES.ladder.threatNoiseCarriesMetres }, o));
    c.cue = 'Shoved him. Strike him: left mouse.';
  }
}
function frontUp(c) {
  if (c.ladder.on) return true;
  const P = c.opp, t = G.tom;
  const d = hyp(P.x, P.z, t.x, t.z);
  if (d > RULES.ladder.targetWithinMetres) return false;
  if (!manInFront(c, RULES.ladder.targetWithinFacingRadians)) return false;
  c.ladder.on = true;
  climbLadder(c);
  return true;
}

// ---------- grab and choke from behind (CS-13, CS-08, verb:grab) ----------
function grabKey(c) {
  const now = F.clock, P = c.opp, m = c.m, f = c.f;
  if (m.unaware && c.scene.behind && !m.down && !m.ko && !m.out) {
    if (distToMan(c) <= T.grab_reach_m && manInFront(c, 0.9)) {
      emit('input', { actor: 'player', action: 'grab' }, now);
      f.grabbing = true;
      c.heldF = true;
      f.state = 'grab';
      m.state = 'grabbed';
      c.cue = 'Held from behind. Press F and a direction to choke.';
      act('shove', { target: c.oppId, name: P.def.name });
      return true;
    }
  }
  emit('input', { actor: 'player', action: 'grab' }, now);
  return true;
}
function startChoke(c) {
  const now = F.clock, f = c.f, m = c.m;
  emit('input', { actor: 'player', action: 'choke' }, now);
  emit('hit_start', { actor: 'player', action: 'choke', weapon: 'hands' }, now);
  snd('blow_whoosh');
  f.choking = true;
  f.state = 'choke';
  c.cue = 'Choking him.';
  at(c, now + T.choke_out_s, (tt) => {
    if (!f.choking) return;
    m.ko = true;
    m.out = true;
    m.down = true;
    m.state = 'out';
    emit('ko', { actor: c.oppId, cause: 'hands' }, tt);
    snd('body_fall');
    const upT = tt + T.out_after_release_s;
    at(c, upT, (ut) => {
      emit('getup_start', { actor: c.oppId }, ut);
      at(c, ut + T.getup_s, (ut2) => {
        m.ko = false;
        m.out = false;
        m.down = false;
        m.state = 'calm';
        emit('getup', { actor: c.oppId }, ut2);
      });
    });
  });
}

// ---------- doors: mouse and keys ----------
export function coreMouse(phase, button) {
  if (ringActive()) { ringMouse(phase, button); return; }
  const c = C;
  if (!c || !c.active) return;
  const now = F.clock;
  if (button === 0) {
    if (phase === 'down') c.f.leftDownAt = now;
    else if (phase === 'up') {
      const held = c.f.leftDownAt == null ? 0 : (now - c.f.leftDownAt) * 1000;
      c.f.leftDownAt = null;
      coreStrike(held >= T.heavy_hold_ms ? 'heavy' : 'jab');
    }
  } else if (button === 1) {
    if (phase === 'down') coreStrike('heavy');
  } else if (button === 2) {
    if (phase === 'down') coreGuard(true);
    else if (phase === 'up') coreGuard(false);
  }
}
export function coreKey(code) {
  if (ringActive()) return ringKeyIn(code);
  const c = C;
  if (!c || !c.active) return false;
  const f = c.f;
  if (code === 'KeyQ') return frontUp(c);
  if (code === 'KeyR') {
    if (c.ladder.on && c.ladder.rung < 4) {
      climbLadder(c);
      return true;
    }
    return false; // outside the climb R is the lab's Reset (6.11.1)
  }
  if (code === 'KeyX') return true;
  if (code === 'KeyF') return grabKey(c);
  if (code === 'KeyJ') {
    coreStrike('jab');
    return true;
  }
  if (code === 'KeyU') {
    coreStrike('heavy');
    return true;
  }
  if (code === 'KeyK') {
    coreGuard(true);
    return true;
  }
  if (code === 'KeyV') return true;
  if (code === 'Space') {
    coreSlip();
    return true;
  }
  if ((code === 'KeyA' || code === 'KeyD' || code === 'KeyW' || code === 'KeyS') && f.grabbing && !f.choking) {
    if (c.heldF) {
      startChoke(c);
      return true;
    }
  }
  return false;
}
export function coreRelease(code) {
  if (ringActive()) { ringReleaseIn(code); return; }
  const c = C;
  if (!c || !c.active) return;
  if (code === 'KeyK') coreGuard(false);
  else if (code === 'KeyF') {
    c.heldF = false;
    const f = c.f;
    if (f.choking) {
      f.choking = false;
      f.grabbing = false;
      f.state = 'idle';
    } else if (f.grabbing) {
      f.grabbing = false;
      f.state = 'idle';
      if (c.m.state === 'grabbed') c.m.state = 'unaware';
    }
  }
}
export function corePadButton(btn, down) {
  if (ringActive()) return ringPadButton(btn, down);
  const c = C;
  if (!c || !c.active) return false;
  if (btn === 'PadX') {
    if (down) coreKey('KeyJ');
    return true;
  }
  if (btn === 'PadRT') {
    if (down) coreKey('KeyR');
    return true;
  }
  if (btn === 'PadLT') {
    if (down) coreKey('KeyQ');
    return true;
  }
  if (btn === 'PadY') {
    if (down) coreKey('KeyF');
    else coreRelease('KeyF');
    return true;
  }
  if (btn === 'PadRB') {
    coreGuard(!!down);
    return true;
  }
  return false;
}
