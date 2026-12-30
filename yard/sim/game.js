// game.js - one try at the yard, without a picture. step(dt, hands) sixty times a second. The page, the bots, the films
// and the hand tool all run this same code, so what is measured is what is played.
import { makeMap, rng, roomAt, inYard, floorAt, FLOOR, WALL_H, cabOf } from './map.js';
import { Place, wrap, clamp, mix, hyp } from './geom.js';
import { Watchman } from './man.js';
import { LINES } from './lines.js';

export const DT = 1 / 60;
/** the hands of the player: speeds in metres a second, times in seconds. RULES.md says 1.6 / 1.2 / 0.9 / 5.5; what differs is explained in RULES-NEW.md */
export const HANDS = {
  walk: 2.0, crouch: 1.6, slow: 0.9, tinK: 0.88, crouchSlow: 0.8, run: 5.5, runTin: 4.9, lean: 1.0,
  acc: 16, accRun: 10, brake: 20, radius: 0.28,
  stepWalk: 0.74, stepCrouch: 0.62, stepRun: 1.30,
  noise: { slow: 0.4, crouch: 0.5, crouchSlow: 0.22, walk: 1, run: 2.6, lean: 0.25 }, tinRun: 13, tinWalk: 3.4, tinCrouch: 1.2,
  tap: 0.20,                                       // shorter than this the button means: quickly
  reach: 1.15, vault: 0.8, vaultTin: 1.15, climb: 1.5, climbTin: 2.1, van: 1.25, down: 0.55, window: 1.0, windowTin: 1.35,
  force: 0.8, blows: 4, forceNoise: 30, crack: 40, drawerQuick: 6.5, drawerSlow: 8.0, drawerKey: 2.2, drawerKeySlow: 4.0, cabQuick: 7.5, cabSlow: 15, cabLoud: 32, drawerLoud: 62, drawerSoft: 1.8,
  throwMax: 24, stones: 3, held: 1.7, grabFrom: 0.25,
};
/** how far a thing is heard when it lands on something */
export const LAND = { gravel: 11, setts: 13, mud: 9, water: 13, coal: 12, tin: 22, boards: 12, roof: 18, lane: 10, metal: 19, wood: 14, wall: 12, glass: 18, pane: 45 };
/** a night lasts eight minutes; then it is light and the first lorry comes */
export const NIGHT = 480;
const METAL = { lorry: 1, van: 1, bonnet: 1, skip: 1, skipOut: 1, barrels: 1, drums: 1, wheel: 0, pipes: 1, bin: 1 };

export const NOHANDS = { mx: 0, mz: 0, run: false, slow: false, use: false, crouch: false, lean: false, aim: false, fire: false, tear: false, drop: false, tx: 0, ty: 0, tz: 0 };

/** where the next night begins: in sight of the way in he used last. What the watchman has done there is the first thing he sees */
const NEAR = { low: { x: -1.8, z: 25.6, yaw: Math.PI }, coal: { x: 8.2, z: -2.3, yaw: -Math.PI / 2 }, shed: { x: 26.0, z: -2.5, yaw: Math.PI / 2 }, tin: { x: 42.7, z: 18.4, yaw: -Math.PI }, gate: { x: 28.6, z: 32.3, yaw: -Math.PI / 2 } };

export class Game {
  constructor(o = {}) {
    this.o = o; this.seed = o.seed ?? 1; this.level = o.level ?? 0; this.fix = o.fix ?? { lanterns: [], nailed: false, barred: false, belt: false }; this.coatKnown = this.level > 0; this.stern = o.stern || 0;
    this.t = 0; this.events = []; this.log = []; this.R = rng(this.seed * 104729 + 3); this.done = null;
    this.map = makeMap(this.seed, { first: o.first ?? this.seed === 1 }); this.pl = new Place(this.map);
    for (const l of this.fix.lanterns) this.map.lamps.push({ id: 'lantern-' + l.id, lantern: true, name: 'lantern', x: l.x, y: l.y ?? 1.5, z: l.z, r: 6.0, i: 0.75, on: true, broken: false, sw: { x: l.x, z: l.z } });
    if (this.fix.nailed) this.map.window.nailed = true; if (this.fix.barred) this.map.doors.office.barred = true; if (this.fix.belt) this.map.key.belt = true; if (this.fix.cab) { for (const d of this.map.drawers) d.locked = false; this.map.tinIn = this.map.drawers.push(cabOf(this.map.lorry)) - 1; } if (this.fix.wall) this.map.ways.low.boarded = true; if (this.fix.chain) { const w = this.map.doors.wicket; w.locked = w.chain = true; }                        // twice running: tonight the tin is not in the office at all
    const s = o.at || (o.near && NEAR[o.near]) || this.map.start; if (o.near && !o.at) this.map.start = s;
    this.p = { x: s.x, z: s.z, y: 0, vx: 0, vz: 0, yaw: s.yaw ?? 0, crouch: false, lean: null, act: null, on: null, held: null, stones: HANDS.stones, tin: false, key: false, coat: true, loose: 1, still: 0, walked: 0, light: 0, lamp: 0, near: null, hold: 0, useWas: false, gone: 0, room: 'out', speed: 0, aim: null, breath: 0 };
    this.tin = { where: 'drawer', drawer: this.map.tinIn, x: 0, z: 0 }; this.stones = []; this.wireless = { on: false, loud: false }; this.kettle = { state: 'cold', t: 0 }; this.phone = { state: 'idle', t: 0, n: 0, calls: 0 }; this.officeLight = false;
    { const r = rng(this.seed * 7907 + 5); r(); this.big = this.map.lamps.find(l => l.flood); this.heat = 0; this.fuseAt = 24 + 20 * r(); this.fuse = null; } this.seenEver = 0; this.stats = { seen: 0, lost: 0, caught: 0, loose: 0, near: 0, nearAt: [], hunts: 0, way: {}, sounds: 0, firstSeen: null, looksNear: 0 };
    this.man = o.noman ? null : new Watchman(this, o.man || {});
  }
  ev(type, d = {}) { this.events.push({ type, t: this.t, ...d }); }
  /** a sound in the world. reach: how far a listening man hears it in the open at night */
  sound(kind, x, z, reach, o = {}) { const e = { type: 'sound', kind, x, z, y: o.y ?? 0, reach, by: o.by || 'player', t: this.t, vol: o.vol, floor: o.floor, mode: o.mode, from: o.from }; this.events.push(e); if (e.by === 'player' && reach > 3) this.stats.sounds++; if (this.man && e.by !== 'man') this.man.hear(e); return e; }
  note(k, v) { this.log.push([+this.t.toFixed(2), k, v]); }

  step(dt, h) {
    this.events.length = 0; if (this.done) { this.t += dt; if (this.done === 'away') { this.stonesStep(dt); this.stroll(dt, h); } if (this.man) this.man.step(dt); return this.events; }
    this.t += dt; if (this.t > NIGHT) { const s = this.man?.state; if (s !== 'sees' && s !== 'hold' && s !== 'stagger' && !this.p.held && !this.p.act || this.t > NIGHT + 40) { this.done = 'late'; this.ev('done', { how: 'late' }); this.note('late'); this.man?.say(LINES.morning, { over: true, rank: 9, mood: 'calm' }); return this.events; } }
    this.things(dt); this.player(dt, h); this.light(); if (this.man) this.man.step(dt); this.nearMiss(dt); this.after(); return this.events;
  }

  /** over the wall with the tin: nobody takes it from him now. He may walk on in the lane and hear what comes */
  stroll(dt, h) { const p = this.p, x = p.x, z = p.z; this.player(dt, { ...NOHANDS, mx: h?.mx || 0, mz: h?.mz || 0, run: !!h?.run, slow: !!h?.slow, crouch: !!h?.crouch, look: h?.look }); p.near = null; if (inYard(p.x, p.z)) { p.x = x; p.z = z; p.vx = p.vz = 0; } }

  // ---- light ---------------------------------------------------------------------------------------------------------
  /** how far the morning has come, 0..1 */
  dawn() { return clamp((this.t - NIGHT * 0.7) / (NIGHT * 0.3), 0, 1); }
  /** light at a place, 0..1, from the lamps alone (his torch comes on top, in man.js) */
  lamp(x, y, z) {
    let l = 0.1 + 0.12 * this.dawn(); { const k = this.map.phone, d2 = (x - k.x) ** 2 + (z - k.z) ** 2; if (d2 < 9) l += 0.75 * (1 - d2 / 9); } for (const a of this.map.lamps) { if (!a.on || a.broken) continue; const dx = x - a.x, dz = z - a.z, dy = y - a.y, d2 = dx * dx + dz * dz + dy * dy; if (d2 > a.r * a.r) continue; let f = a.i * (1 - d2 / (a.r * a.r)); if (a.flood) { const h = Math.hypot(dx, dz) || 1, w = Math.acos(clamp((dx * a.dir[0] + dz * a.dir[1]) / h, -1, 1)); f *= clamp((a.half - w) / 0.12, 0, 1) * clamp((h - 1.2) / 1.5, 0, 1); } if (f < 0.03) continue; const b = this.pl.blocked(a.x, a.y - 0.15, a.z, x, y, z); if (b) continue; l += f; }
    const r = roomAt(x, z); if (r === 'office') { if (this.officeLight && !this.fuse) l += z > 5.4 ? 0.65 : (x < 16.4 ? 0.35 : 0.14); else l *= 0.7; } else if (r === 'shed') l = Math.min(l, 0.75) * 0.8;
    return Math.min(1, l);
  }
  /** the big light over the hut: the whole middle of the yard white, and long black shadows. After half a minute the fuse goes, and with it every lamp that hangs on a wire */
  lever(on, by) { const F = this.big, p = by === 'man' ? this.man : this.p; if (F.broken) return; F.on = on; F.by = by; F.at = this.t; if (!on) F.off = this.t; this.sound('lever', F.sw.x, F.sw.z, 45, { by }); this.ev('flood', { on, by }); this.note('flood', on ? 'on ' + by : 'off ' + by); }
  blow(by) { const was = this.map.lamps.filter(l => l.on && !l.lantern && !l.flood); this.fuse = { t: this.t, was, by }; for (const l of [...was, this.big]) { l.on = false; l.off = this.t; l.by = 'fuse'; } this.officeLight = false; this.heat = 0; if (by) this.sound('click', 21.7, 6.9, 3); else this.sound('fuse', 21.5, 7.2, 12, { by: 'man' }); this.ev('fuse', { on: false }); this.note('fuse', 'gone'); this.stats.fuse = (this.stats.fuse || 0) + 1; this.man?.blackout(); }
  mendFuse() { if (!this.fuse) return; for (const l of this.fuse.was) if (!l.broken) { l.on = true; l.by = null; } this.fuse = null; this.ev('fuse', { on: true }); this.note('fuse', 'mended'); }
  light() { const p = this.p; if ((this.tickL = (this.tickL || 0) + 1) % 3) return; const a = this.lamp(p.x, p.y + (p.crouch ? 0.7 : 1.25), p.z), b = this.lamp(p.x, p.y + 0.3, p.z); p.lamp = Math.max(a, b * 0.8); }

  // ---- the player ----------------------------------------------------------------------------------------------------
  player(dt, h) {
    this.hands = h;
    const p = this.p, H = HANDS; p.gone += dt; const press = h.use && !p.useWas, lift = !h.use && p.useWas; p.useWas = h.use;
    const was = this.was ||= {}, edge = k => { const w = h[k] && !was[k]; was[k] = h[k]; return w; }, eC = edge('crouch'), eL = edge('lean'), eF = edge('fire'), eT = edge('tear'), eD = edge('drop');
    if (p.held) { if (eT) p.held.tear = true; this.heldStep(dt, p.held.tear, h); return; }
    if (p.act) { if (!p.act.free) { if (eC && !p.on) { p.crouch = !p.crouch; this.ev('stance', { crouch: p.crouch }); } if (press && p.act.dur - p.act.t < 0.4) p.again = true; } this.actStep(dt, h, press, lift); if (p.act && !p.act.free) return; if (p.again) { p.again = false; const n = this.reachFor(); if (n) { this.use(n); return; } } }
    // stance
    if (eC && !(p.act && p.act.free)) { p.crouch = !p.crouch; p.lean = p.crouch ? p.lean : p.lean; this.ev('stance', { crouch: p.crouch }); }
    let m = Math.hypot(h.mx, h.mz), mx = m > 1e-6 ? h.mx / m : 0, mz = m > 1e-6 ? h.mz / m : 0; m = Math.min(1, m);
    if (eL) { if (p.lean) p.lean = null; else { p.lean = this.wallNear(p.x, p.z); if (p.lean) this.ev('lean', {}); } }
    if (h.run && m > 0.3 && p.crouch && !p.on) { p.crouch = false; this.ev('stance', { crouch: false }); }
    let v = 0, mode = 'still'; if (m > 0.05) { if (h.run && !p.lean) { v = p.tin ? H.runTin : H.run; mode = 'run'; if (p.on) { v = 2.2; mode = 'walk'; } } else if (p.crouch) { const slow = h.slow || m < 0.55; v = slow ? H.crouchSlow : H.crouch; mode = slow ? 'crouchSlow' : 'crouch'; } else { const slow = h.slow || m < 0.55; v = slow ? H.slow : H.walk; mode = slow ? 'slow' : 'walk'; } if (p.tin && mode !== 'run') v *= H.tinK; }
    // along the wall
    if (p.lean) { const L = p.lean, away = mx * L.nx + mz * L.nz; if (h.run && m > 0.3 || away > 0.5 && m > 0.3) p.lean = null; else { const s = mx * -L.nz + mz * L.nx; mx = -L.nz * Math.sign(s); mz = L.nx * Math.sign(s); v = Math.abs(s) > 0.3 && m > 0.05 ? Math.min(v, p.crouch ? 0.9 : H.lean) : 0; if (v) mode = 'lean'; const nx = p.x + mx * 0.34, nz = p.z + mz * 0.34, q = this.wallNear(nx, nz, L); if (v && !q) { v = 0; p.lean.edge = Math.sign(s); } else { p.lean.edge = 0; if (q && v) { p.lean = { ...q, edge: 0 }; } } p.yaw += wrap(Math.atan2(L.nx, L.nz) - p.yaw) * Math.min(1, dt * 14); } }
    if (h.aim) { v = Math.min(v, 1.2); if (mode === 'run') mode = 'walk'; p.aim = [h.tx, h.ty, h.tz]; p.yaw += wrap(Math.atan2(h.tx - p.x, h.tz - p.z) - p.yaw) * Math.min(1, dt * 12); } else p.aim = null;
    const tx = mx * v, tz = mz * v; p.tvx = tx; p.tvz = tz; const ax = tx - p.vx, az = tz - p.vz, al = Math.hypot(ax, az), lim = (v < 0.1 ? H.brake : Math.hypot(p.vx, p.vz) > 2.2 && v > 2.5 ? H.accRun : H.acc) * dt, k = al > lim ? lim / al : 1; p.vx += ax * k; p.vz += az * k;
    const ox = p.x, oz = p.z; p.x += p.vx * dt; p.z += p.vz * dt; const tall = p.crouch ? 1.0 : 1.75;
    if (p.on) this.onTop(ox, oz); else { p.y = this.pl.ground(p.x, p.z); const hit = this.pl.push(p, H.radius, p.y, tall); if (hit && dt > 0) { const rx = (p.x - ox) / dt, rz = (p.z - oz) / dt; if (Math.hypot(rx, rz) < Math.hypot(p.vx, p.vz)) { p.vx = p.tvx = rx; p.vz = p.tvz = rz; } } if (this.man && !this.man.away) { const m = this.man, dx = p.x - m.x, dz = p.z - m.z, d = Math.hypot(dx, dz); if (d < 0.5 && d > 1e-6 && Math.abs(p.y - m.y) < 1) { const qx = p.x, qz = p.z; p.x = m.x + dx / d * 0.5; p.z = m.z + dz / d * 0.5; this.pl.push(p, H.radius, p.y, tall); if (this.pl.blocked(qx, p.y + 0.5, qz, p.x, p.y + 0.5, p.z)) { p.x = qx; p.z = qz; } m.touched(); } } }
    p.speed = Math.hypot(p.vx, p.vz); p.mode = p.speed < 0.15 ? 'still' : mode; p.still = p.speed < 0.15 ? p.still + dt : 0; if (!p.lean && !h.aim) { if (p.speed > 0.3 && (m < 0.05 || (p.vx * mx + p.vz * mz) > 0.75 * p.speed)) p.yaw += wrap(Math.atan2(p.vx, p.vz) - p.yaw) * Math.min(1, dt * (p.speed > 3 ? 11 : 13)); else if (m > 0.2) p.yaw += wrap(Math.atan2(mx, mz) - p.yaw) * Math.min(1, dt * 12); }
    p.room = roomAt(p.x, p.z); this.tread(Math.hypot(p.x - ox, p.z - oz), mode, dt);
    // hands
    p.near = this.reachFor(); if (press && p.near) this.use(p.near); if (eF && !p.act) this.throwStone(h); if (eD && p.tin) this.dropTin();
    if (p.near && p.near.do === 'cross' && !h.run) p.near = p.near;
  }
  /** a wall to stand against: the nearest side of something at least as high as he stands */
  wallNear(x, z, same = null) { let best = null, bd = 0.75; const need = this.p.crouch ? 0.85 : 1.25, y = this.p.y; for (const b of this.pl.near(x, z)) { if (b.y1 < y + need || b.y0 > y + 0.7) continue; const nx = clamp(x, b.x0, b.x1), nz = clamp(z, b.z0, b.z1), dx = x - nx, dz = z - nz, d = Math.hypot(dx, dz); if (d > bd || d < 1e-6) continue; let ux = dx / d, uz = dz / d; if (Math.abs(ux) > 0.02 && Math.abs(uz) > 0.02) continue; if (same && ux * same.nx + uz * same.nz < 0.9) continue; bd = d; best = { nx: Math.round(ux), nz: Math.round(uz), b, edge: 0 }; } return best; }
  tread(way, mode, dt) {
    const p = this.p, H = HANDS; if (p.on && p.speed < 0.2) return; p.walked += way; const len = mode === 'run' ? H.stepRun : p.crouch || p.lean ? H.stepCrouch : H.stepWalk; if (p.walked < len) return; p.walked = 0; const f = floorAt(this.map, p.x, p.z, p.y); p.floor = f; let r = FLOOR[f] * (H.noise[mode] ?? 1); if (f === 'tin') r = mode === 'crouchSlow' ? 5 : mode === 'crouch' ? 10 : mode === 'slow' ? 9 : 19;
    this.sound('step', p.x, p.z, r, { y: p.y, floor: f, mode, vol: mode });
    if (p.tin) { const q = mode === 'run' ? H.tinRun : mode === 'walk' ? H.tinWalk : H.tinCrouch; if (q > 1.5) { this.sound('rattle', p.x, p.z, q, { y: 1 }); } }
  }
  // ---- on top of the van ----
  onTop(ox, oz) { const p = this.p, b = p.on, r = 0.18; p.y = b.top; p.x = clamp(p.x, b.x0 + r, b.x1 - r); p.z = clamp(p.z, b.z0 + r, b.z1 - r); }

  // ---- what is within reach. A list in the order of what one most likely means ----------------------------------------------
  reachFor() {
    const p = this.p, m = this.map, H = HANDS, flee = this.man?.state === 'sees' ? 0.9 : 0; let best = null, bs = 1e9; const L = this.hands?.look, wl = L == null ? 0 : p.speed < 0.4 ? 0.65 : 0.3, fx = Math.sin(p.yaw) * (1 - wl) + (wl && Math.sin(L) * wl), fz = Math.cos(p.yaw) * (1 - wl) + (wl && Math.cos(L) * wl);
    const open = (x, z, y = 1.0) => !this.pl.blocked(p.x, p.y + 1.2, p.z, x + (p.x - x) * 0.12, y, z + (p.z - z) * 0.12); const add = (x, z, o, r = H.reach, bias = 0, all = false) => { const dx = x - p.x, dz = z - p.z, d = Math.hypot(dx, dz); if (d > r) return; const f = d > 0.15 ? (dx * fx + dz * fz) / d : 1; if (!all && f < -0.25) return; const s = d - 0.6 * f + bias; if (s < bs) { bs = s; best = o; } };
    if (p.on) { const b = p.on; if (b.id === 'van') { if (p.x > 38.6) add(39.8, p.z, { do: 'overVan', text: 'over the wall' }, 1.6, -0.6); const L = [[b.x0, p.z], [p.x, b.z0], [p.x, b.z1]]; for (const [x, z] of L) add(x, z, { do: 'down', text: 'climb down', x, z }, 0.95, 0.2); } return best; }
    if (this.tin.where === 'ground' && open(this.tin.x, this.tin.z, this.pl.ground(this.tin.x, this.tin.z) + 0.25)) add(this.tin.x, this.tin.z, { do: 'pickTin', text: 'pick up the tin' }, 1.35, -0.8, true);
    if (m.key && !m.key.taken && !m.key.belt && !p.key) for (const [x, z, r] of [[m.key.at[0], m.key.at[1], 1.4], [m.key.x, m.key.z, 1.1]]) if (open(m.key.x, m.key.z, m.key.y ?? 1.2)) add(x, z, { do: 'key', text: 'take the key' }, r, -0.5);
    if (m.key.belt && !p.key && this.man && !p.tin) { const w = this.man, back = (p.x - w.x) * Math.sin(w.yaw) + (p.z - w.z) * Math.cos(w.yaw); if (back < 0.1 && !this.pl.blocked(p.x, 1.3, p.z, w.x, 1.3, w.z)) add(w.x, w.z, { do: 'belt', text: 'lift the key off his belt' }, 1.05, -0.9); }
    m.drawers.forEach((d, i) => { if (d.a < 0.99) add(d.at[0], d.at[1], d.cab ? { do: 'drawer', i, text: 'the cab is locked. Force it', slowText: 'pick it', two: true, stand: d.at } : d.locked ? p.key ? { do: 'drawer', i, text: 'unlock the drawer', two: true, stand: d.at } : { do: 'drawer', i, text: 'locked. Break the drawer open', slowText: 'pick it', two: true, stand: d.at } : { do: 'drawer', i, text: 'open the drawer', two: true, stand: d.at }, 1.15, -0.1); });
    for (const d of Object.values(m.doors)) { const [cx, cz] = d.axis === 'x' ? [clamp(p.x, d.x + 0.1, d.x + d.w - 0.1), d.z] : [d.x, clamp(p.z, d.z + 0.1, d.z + d.w - 0.1)]; if (d.a < 0.5) { if (d.chain) add(cx, cz, { do: 'chained', door: d, text: 'chained up. No way through here tonight' }, 1.3, 0.3); else if (d.locked && !(d.id === 'office' && p.z < d.z && !d.padlock)) add(cx, cz, p.key && !d.padlock ? { do: 'unlock', door: d, text: 'unlock the door' } : { do: 'locked', door: d, text: d.padlock ? (p.z < d.z ? 'a padlock on the other side. Hold: put your shoulder to it' : 'a padlock on it. Hold: put your shoulder to it') : d.barred ? 'locked and barred. Hold: put your shoulder to it' : 'locked. Hold: put your shoulder to it', two: true, force: true }, 1.5); else add(cx, cz, { do: 'door', door: d, text: d.sheet ? 'pull the tin aside' : d.id === 'wicket' ? 'open the gate' : 'open the door', two: true }, 1.5); } else if (this.t - (d.byMe ?? -9) > 0.6) add(cx, cz, { do: 'shut', door: d, text: d.id === 'office' && p.key && !d.broken ? 'shut and lock it' : d.broken ? 'pull it to' : 'close it' }, 1.0, Math.abs(d.axis === 'x' ? fz * Math.sign(cz - p.z) : fx * Math.sign(cx - p.x)) > 0.75 && (d.axis === 'x' ? fz * (cz - p.z) : fx * (cx - p.x)) > 0 ? 0.35 : 0.75, true); }
    { const w = m.window, out = p.z < 2.5; const q = [clamp(p.x, w.x0 + 0.15, w.x1 - 0.15), out ? 2.3 : 2.8]; if (w.a > 0.9) add(q[0], q[1], { do: 'window', out, text: out ? 'climb in' : 'climb out' }, 1.4, -0.2); else add(q[0], q[1], { do: 'sash', out, text: w.nailed ? out ? 'nailed up. Hold: break it in' : 'nailed. Hold: kick it out' : 'break the window', slowText: 'work it open', two: true, force: w.nailed }, 1.4, -0.1); }
    for (const a of m.lamps) if (Math.hypot(a.sw.x - p.x, a.sw.z - p.z) > 1.4 || !open(a.sw.x, a.sw.z, a.lantern ? 1.2 : 1.3)) continue; else if (a.flood) { if (!a.broken && !this.fuse) add(a.sw.x, a.sw.z, { do: 'lever', lamp: a, text: a.on ? 'throw the big light off' : 'throw the big light on' }, 1.3, 0.1); } else if (a.on && !a.broken) add(a.sw.x, a.sw.z, { do: 'lamp', lamp: a, text: a.lantern ? 'put out the lantern' : 'switch off the ' + a.name }, a.lantern ? 1.3 : 1.15, (a.lantern ? 0.45 : 0.15) + flee); else if (!a.broken && !a.on && (a.lantern || !this.fuse)) add(a.sw.x, a.sw.z, { do: 'lampOn', lamp: a, text: 'switch the lamp on' }, 0.7, 0.9);
    { const w = m.hut.wireless; add(w.at[0], w.at[1], { do: 'wireless', text: this.wireless.loud ? 'turn the wireless down' : 'turn the wireless up' }, 1.3); }
    { const k = m.tea.kettle; add(k.x - 0.6, k.z, { do: 'kettle', text: this.kettle.state === 'cold' ? 'put the kettle on' : 'take the kettle off' }, 1.0, 0.25 + flee); }
    { const k = m.phone; if (this.phone.state === 'idle' && Math.abs(p.x - k.x) < 0.42 && p.z > k.z0) add(k.at[0], k.at[1], { do: 'ring', text: 'ring the office' }, 1.0, -0.3, true); }
    if (!this.fuse && p.room === 'office') add(21.4, 6.9, { do: 'fuse', text: 'pull the fuse' }, 1.0, 0.3);
    { const o = this.overWhat(); if (o) add(o.x, o.z, { do: 'over', text: 'over it', ...o }, 1.9, 1.1); }
    { const w = m.ways.low; if (Math.abs(p.z - w.z) < w.half + 0.55) add(w.x, clamp(p.z, w.z - w.half, w.z + w.half), { do: 'vault', way: w, text: w.boarded ? 'climb over the boards' : 'over the wall' }, 1.3, -0.15); }
    { const w = m.ways.coal; if (Math.abs(p.x - w.x) < w.half + (p.z > 0 ? 1.0 : 0)) add(p.x, p.z > 0 ? 0.05 : -1.35, { do: 'climb', way: w, text: 'climb over the wall' }, 1.15, -0.15); }
    { const v = m.van; if (p.y < 0.5) { const cx = clamp(p.x, v.x0, v.x1), cz = clamp(p.z, v.z0, v.z1 + 0.75); if (Math.hypot(cx - p.x, cz - p.z) < 1.0 && p.x < 39.4) add(cx, cz, { do: 'van', text: 'climb onto the van', x: cx, z: Math.min(cz, v.z1) }, 1.0, 0.35); } }
    for (const q of STONES(m)) if (p.stones < H.stones) add(q[0], q[1], { do: 'stones', text: 'pick up stones' }, 1.3, 0.6);
    return best;
  }
  /** the places a hand could do something: for the small marks in the picture */
  usable() {
    const p = this.p, m = this.map, o = [], add = (x, y, z, id) => o.push({ x, y, z, id }); for (const d of Object.values(m.doors)) if (d.a < 0.5) { const e = d.hinge ? 0.16 : 0.84; if (d.axis === 'x') add(d.x + d.w * e, 1.0, d.z + (p.z > d.z ? 0.08 : -0.08), d.id); else add(d.x + (p.x > d.x ? 0.08 : -0.08), 1.0, d.z + d.w * 0.5, d.id); }
    add(17.95, 1.25, p.z > 2.52 ? 2.72 : 2.34, 'window'); m.drawers.forEach((d, i) => { if (d.a < 0.99) add(d.x, d.y || (i === 3 ? 0.95 : 0.6), d.z, 'drawer' + i); }); if (!m.key.taken && !m.key.belt) add(m.key.x, m.key.y, m.key.z, 'key'); for (const a of m.lamps) if (a.flood) { if (!a.broken) add(a.sw.x, 1.45, a.sw.wz, 'swflood'); } else if (a.on && !a.broken) add(a.sw.x, a.lantern ? 1.1 : 1.25, a.sw.wz ?? a.sw.z, 'sw' + a.id); { const w = m.hut.wireless; add(w.x, w.y + 0.15, w.z, 'wireless'); } { const k = m.tea.kettle; add(k.x, k.y + 0.1, k.z, 'kettle'); } if (p.x < 0 && this.phone.state === 'idle') add(m.phone.x, 1.35, m.phone.z0 + 0.25, 'phone');
    if (!this.fuse) add(21.68, 1.55, 6.9, 'fuse'); if (this.tin.where === 'ground') add(this.tin.x, 0.25, this.tin.z, 'tin'); add(m.ways.low.x, 1.15, clamp(p.z, 19.8, 22.2), 'low'); if (p.z < 0) add(2.0, 1.5, -0.4, 'coal'); else add(2.0, 2.3, 0.05, 'coal'); add(m.van.x0, 1.2, clamp(p.z, m.van.z0 + 0.6, m.van.z1 - 0.4), 'van'); if (p.stones < HANDS.stones) for (const q of STONES(m)) add(q[0], 0.12, q[1], 'stones'); return o;
  }
  /** something low right in front of him with room to land behind it */
  overWhat() {
    const p = this.p; if (p.y > 0.3 || p.room === 'office') return null; const fx = Math.sin(p.yaw), fz = Math.cos(p.yaw), run = p.speed > 3, far = run ? 1.55 : 0.8; let best = null, bd = far;
    for (const b of this.pl.near(p.x + fx * 0.8, p.z + fz * 0.8)) { if (!b.over) continue; for (const ax of ['x', 'z']) { const f = ax === 'x' ? fx : fz, q = ax === 'x' ? 'z' : 'x', lo = b[ax + '0'], hi = b[ax + '1']; if (Math.abs(f) < 0.6 || hi - lo > 1.95 || p[q] < b[q + '0'] - 0.12 || p[q] > b[q + '1'] + 0.12) continue; const s = Math.sign(f), d = s > 0 ? lo - p[ax] : p[ax] - hi; if (d < 0.05 || d > bd) continue; const to = s > 0 ? hi + 0.5 : lo - 0.5, x = ax === 'x' ? to : p.x, z = ax === 'x' ? p.z : to; if (!this.pl.free(x, z, 0.3)) continue; bd = d; best = { b, x: ax === 'x' ? (s > 0 ? lo : hi) : p.x, z: ax === 'x' ? p.z : (s > 0 ? lo : hi), to: [x, z], len: Math.abs(to - p[ax]), top: b.y1 }; } } return best;
  }
  /** where he stands to shut a door: beside the opening, by the edge that closes, so that the leaf swings past him */
  shutFrom(d) { const p = this.p, X = d.axis === 'x', at = X ? p.z > d.z ? 1 : -1 : p.x > d.x ? 1 : -1, mine = at === d.opens, e = d.hinge ? d.w * 0 - 0.12 : d.w + 0.12, a = (X ? d.x : d.z) + (mine ? e : d.hinge ? 0.3 : d.w - 0.3), n = (X ? d.z : d.x) + at * (mine ? 0.62 : 0.66), q = X ? [a, n] : [n, a]; return this.pl.free(q[0], q[1], 0.24) ? q : null; }

  // ---- begin what the button means ----
  use(n) {
    const p = this.p, H = HANDS, m = this.map, h0 = this.hands; const go = (kind, dur, o = {}) => { p.act = { kind, t: 0, dur, ...o }; p.lean = null; if (kind !== 'two' && kind !== 'force' && kind !== 'unlock') p.wantAt = null; this.ev('act', { kind, dur }); return p.act; }, face = (x, z, sx, sz) => { p.wantYaw = Math.atan2(x - (sx ?? p.x), z - (sz ?? p.z)); p.wantAt = sx == null ? null : [sx, sz]; }, front = d => { const c = d.axis === 'x' ? [d.x + d.w / 2, d.z] : [d.x, d.z + d.w / 2]; if (d.axis === 'x') face(c[0], c[1], c[0], d.z + (p.z > d.z ? 0.6 : -0.6)); else face(c[0], c[1], d.x + (p.x > d.x ? 0.6 : -0.6), c[1]); };
    switch (n.do) {
      case 'pickTin': face(this.tin.x, this.tin.z); go('pick', 0.4, { end: () => { if (this.tin.where === 'ground') { this.tin.where = 'player'; p.tin = true; this.sound('rattle', p.x, p.z, 3); this.ev('tin', { how: 'taken' }); } } }); break;
      case 'key': face(m.key.x, m.key.z); go('pick', 0.35, { high: true, end: () => { p.key = true; m.key.taken = true; this.sound('key', p.x, p.z, 2.2); this.ev('key', {}); this.note('key'); } }); break;
      case 'belt': go('pick', 0.55, { high: true, steal: true, end: () => { const w = this.man; if (Math.hypot(w.x - p.x, w.z - p.z) < 1.25) { p.key = true; m.key.taken = true; this.sound('key', p.x, p.z, 0.9); this.ev('key', { belt: true }); this.note('key', 'belt'); } } }); break;
      case 'drawer': { const d = m.drawers[n.i]; face(d.x, d.z, d.at[0], d.at[1]); const K = d.locked && p.key && !d.cab, L = d.locked && !K; if (K) this.sound('lock', p.x, p.z, 2); go('two', d.cab ? H.cabQuick : L ? H.drawerQuick : K ? H.drawerKey : 0.35, { done0: d.done || 0, slow: d.cab ? H.cabSlow : L ? H.drawerSlow : K ? H.drawerKeySlow : 0.9, lever: !!(d.cab || L), loud: d.cab ? H.cabLoud : L ? H.drawerLoud : K ? 7 : 6, soft: L ? H.drawerSoft : 1.2, sound: d.cab ? 'cab' : 'drawer', obj: d, at: d.at, end: () => { d.a = 1; d.locked = false; if (this.tin.where === 'drawer' && this.tin.drawer === n.i) { this.tin.where = 'player'; p.tin = true; this.sound('rattle', p.x, p.z, 2.4); this.ev('tin', { how: 'taken' }); this.note('tin'); if (d.cab) this.stats.way.office = 'cab'; } else this.ev('empty', {}); } }); break; }
      case 'unlock': front(n.door); go('unlock', 0.6, { end: () => { n.door.locked = false; n.door.keySide = null; this.sound('lock', p.x, p.z, 2); this.stats.way.office = 'key'; } }); break;
      case 'door': { const d = n.door; front(d); if (d.id === 'office' && !this.stats.way.office) this.stats.way.office = d.byKey ? 'key' : 'open'; go('two', d.quick, { done0: d.done || 0, slow: d.slow, loud: d.loud, soft: d.soft, sound: d.sheet ? 'sheet' : 'door', obj: d, door: true, end: () => { d.a = 1; d.byMe = this.t; d.locked = false; d.state = 'open'; d.moved = this.t; this.pl.setLeaf(d); } }); break; }
      case 'shut': { const d = n.door, q = this.shutFrom(d), mx = d.axis === 'x' ? d.x + d.w / 2 : d.x, mz = d.axis === 'x' ? d.z : d.z + d.w / 2; if (q) face(mx, mz, q[0], q[1]); else face(mx, mz); go('shut', 0.5, { obj: d, end: () => { const m = this.man, X = d.axis === 'x', u = X ? m.x : m.z, lo = X ? d.x : d.z; if (Math.abs(X ? m.z - d.z : m.x - d.x) < 0.42 && u > lo - 0.1 && u < lo + d.w + 0.1) { d.a = 1; this.pl.setLeaf(d); this.sound('thud', mx, mz, 9); this.note('foot'); m.say(LINES.foot, { over: true, rank: 3 }); return; } d.a = 0; d.state = 'shut'; d.moved = null; if (d.id === 'office' && p.key && !d.broken) { d.locked = true; d.round = false; d.keySide = p.z > d.z ? 'out' : 'in'; this.sound('lock', p.x, p.z, 2); this.ev('locks', {}); this.note('locks'); } this.pl.setLeaf(d); this.sound('door', p.x, p.z, d.sheet ? 3.5 : 2.2, { vol: 'soft' }); } }); break; }
      case 'chained': front(n.door); go('pick', 0.45, { high: true, end: () => this.sound('handle', p.x, p.z, 5) }); break;
      case 'locked': { const d = n.door; front(d); go('force', H.force, { n: 0, need: d.barred || d.padlock ? H.blows + 2 : H.blows, obj: d, name: 'door', done: () => { d.locked = d.padlock = false; d.broken = true; d.a = 1; d.state = 'open'; d.moved = this.t; this.pl.setLeaf(d); this.stats.way.office = 'force'; } }); this.sound('handle', p.x, p.z, 2.6); break; }
      case 'sash': { const w = m.window; { const q = n.out ? w.out : w.in; face(w.out[0], 2.52, q[0], n.out ? 2.02 : 3.05); } if (w.nailed) go('force', H.force, { n: 0, need: n.out ? 5 : 2, obj: w, name: 'window', glass: true, done: () => { w.a = 1; w.state = 'open'; w.nailed = false; w.broken = true; w.moved = this.t; } }); else go('two', w.quick, { done0: w.done || 0, slow: w.slow, loud: w.loud, soft: w.soft, sound: 'sash', loudSound: 'glass', creak: [0.36, 0.74], obj: w, end: () => { w.a = 1; w.state = 'open'; w.moved = this.t; w.broken ||= p.act0 === 'quick'; } }); break; }
      case 'window': { const w = m.window, a = [p.x, p.z], b = n.out ? w.in : w.out; go('through', p.tin ? H.windowTin : H.window, { from: a, to: b, h: 0.55, end: () => { this.sound('thud', p.x, p.z, p.tin ? 3.6 : 2.4); if (n.out && !this.stats.way.office) this.stats.way.office = 'window'; } }); break; }
      case 'lamp': go('pick', 0.22, { high: true, end: () => { n.lamp.on = false; n.lamp.off = this.t; n.lamp.by = 'player'; this.sound('click', p.x, p.z, 2.2); this.ev('lamp', { id: n.lamp.id, on: false }); } }); break;
      case 'fuse': face(21.8, 6.9); go('pick', 0.35, { high: true, end: () => this.blow('player') }); break;
      case 'lever': face(n.lamp.sw.x, n.lamp.sw.wz); go('pick', 0.3, { high: true, end: () => this.lever(!n.lamp.on, 'player') }); break;
      case 'lampOn': go('pick', 0.22, { high: true, end: () => { n.lamp.on = true; this.sound('click', p.x, p.z, 2.2); this.ev('lamp', { id: n.lamp.id, on: true }); } }); break;
      case 'wireless': go('pick', 0.3, { high: true, end: () => { const w = this.wireless; if (w.loud) { w.loud = false; w.by = null; } else { w.on = true; w.loud = true; w.by = 'player'; w.t = this.t; } this.ev('wireless', { ...w }); } }); break;
      case 'kettle': go('pick', 0.35, { high: true, end: () => { const k = this.kettle; if (k.state === 'cold') { k.state = 'heating'; k.t = 0; k.by = 'player'; this.sound('click', p.x, p.z, 2.5); } else { k.state = 'cold'; k.t = 0; } this.ev('kettle', { state: k.state }); } }); break;
      case 'ring': face(m.phone.x, m.phone.z - 0.6); go('pick', 2.7, { high: true, ring: true, end: () => { const f = this.phone; if (f.state === 'idle') { f.state = 'ringing'; f.t = 0; f.n = 9; f.calls++; this.note('ring'); this.ev('phone', { state: 'rings' }); } } }); this.sound('dial', p.x, p.z, 2); break;
      case 'vault': { const s = p.x > n.way.x ? -1 : 1; if (n.way.boarded) { const z = clamp(p.z, n.way.z - n.way.half, n.way.z + n.way.half); go('climb', p.tin ? H.climbTin : H.climb, { from: [p.x, p.z], to: [n.way.x + s * 0.85, z], h: 2.0, top: 1.9, wall: [n.way.x, z], y0: p.y, end: () => { this.sound('thud', p.x, p.z, 7); this.pass('low', s); } }); break; } go('vault', p.tin ? H.vaultTin : H.vault, { from: [p.x, p.z], to: [n.way.x + s * 0.85, clamp(p.z, n.way.z - n.way.half, n.way.z + n.way.half)], h: 1.15, top: 1.12, flow: p.speed > 3 ? 1 : 0, end: () => { this.sound('thud', p.x, p.z, 4.5); this.pass('low', s); } }); break; }
      case 'over': { const run = p.speed > 3, v = [p.vx, p.vz]; go('vault', (run ? 0.30 : 0.42) + n.len * (run ? 0.16 : 0.19) + (p.tin ? 0.28 : 0), { from: [p.x, p.z], to: n.to, h: n.top + 0.12, top: n.top, flow: run ? 1 : 0, long: n.len, end: () => { this.sound('thud', p.x, p.z, run ? 7 : 4.5); if (h0.run) { const l = Math.hypot(...v) || 1, k = Math.min(l, 4.2) / l; p.vx = v[0] * k; p.vz = v[1] * k; } } }); p.crouch = false; this.note('over', n.b.kind); this.stats.overs = (this.stats.overs || 0) + 1; break; }
      case 'climb': { const s = p.z > n.way.z ? -1 : 1, x = clamp(p.x, n.way.x - n.way.half + 0.1, n.way.x + n.way.half - 0.1); go('climb', (p.tin ? H.climbTin : H.climb) * (s < 0 ? 0.85 : 1.1), { from: [p.x, p.z], to: [x, s > 0 ? 0.55 : -1.9], h: WALL_H + 0.1, top: WALL_H, wall: [x, n.way.z], y0: p.y, end: () => { if (s > 0) this.sound('coal', p.x, p.z, p.crouch ? 8 : 12); else this.sound('thud', p.x, p.z, 5); this.pass('coal', s); } }); break; }
      case 'van': { const v = m.van; go('mount', H.van, { from: [p.x, p.z], to: [clamp(n.x, v.x0 + 0.45, v.x1 - 0.45), clamp(n.z, v.z0 + 0.45, v.z1 - 0.45)], y0: p.y, y1: v.top, top: v.top, wall: [clamp(p.x, v.x0, v.x1), clamp(p.z, v.z0, v.z1)], end: () => { p.on = { id: 'van', x0: v.x0, x1: v.x1, z0: v.z0, z1: v.z1, top: v.top }; p.crouch = true; this.sound('roof', p.x, p.z, 6); } }); break; }
      case 'down': { const b = p.on; const dx = n.x - p.x, dz = n.z - p.z, d = Math.hypot(dx, dz) || 1, o = { x: n.x + dx / d * 0.75, z: n.z + dz / d * 0.75 }; if (n.z >= b.z1 - 0.01) o.z = b.z1 + 1.2; this.pl.push(o, H.radius, 0, 1.6); go('drop', H.down, { from: [p.x, p.z], to: [o.x, o.z], y0: b.top, y1: 0, end: () => { p.on = null; p.y = 0; this.sound('thud', p.x, p.z, 5); } }); break; }
      case 'overVan': go('climb', p.tin ? 1.25 : 0.95, { from: [p.x, p.z], to: [40.95, p.z], h: WALL_H + 0.1, top: WALL_H, wall: [40.15, p.z], y0: p.on.top, end: () => { p.on = null; p.y = 0; this.sound('thud', p.x, p.z, 6); this.pass('van', -1); } }); break;
      case 'stones': go('pick', 0.5, { end: () => { p.stones = H.stones; this.sound('stone', p.x, p.z, 2.5); this.ev('stones', { n: p.stones }); } }); break;
    }
  }
  /** over, in or out: which way he came and went */
  pass(id, s) { const w = this.stats.way; if (s > 0) { w.in = id; } else w.out = id; }
  actStep(dt, h, press, lift) {
    const p = this.p, a = p.act, H = HANDS; a.t += dt; p.vx *= 0.7; p.vz *= 0.7; p.tvx = p.tvz = 0; p.speed = 0; p.mode = 'act'; p.still = 0; if (p.wantYaw != null) p.yaw += wrap(p.wantYaw - p.yaw) * Math.min(1, dt * 16); if (p.wantAt) { const k = Math.min(1, dt * 13); p.x += (p.wantAt[0] - p.x) * k; p.z += (p.wantAt[1] - p.z) * k; this.pl.push(p, HANDS.radius, p.y, p.crouch ? 1.0 : 1.75); } this.near0 = null; p.near = null;
    if (p.act !== a) return; const end = () => { p.act = null; p.wantYaw = p.wantAt = null; a.end && a.end(); };
    if (a.kind === 'two') {                                            // quickly or quietly: the first fifth of a second is the same movement
      if (!a.how) { if (!h.use) { a.how = 'quick'; a.t0 = a.t; } else if (a.t > H.tap) { a.how = 'slow'; a.p = Math.max(a.t / a.slow, a.done0 || 0); this.ev('how', { how: 'slow' }); } p.act0 = a.how; if (a.how === 'quick') this.sound(a.loudSound || a.sound, p.x, p.z, a.loud, { vol: 'loud' }); }
      if (a.how === 'quick') { a.p = (a.q0 ??= Math.min(a.done0 || 0, 0.9)) + (a.t - a.t0 + 0.05) / a.dur; const push = Math.hypot(h.mx, h.mz); if (a.dur > 1 && push > 0.5 && h.mx * Math.sin(p.wantYaw ?? p.yaw) + h.mz * Math.cos(p.wantYaw ?? p.yaw) < 0.4 * push) { if ((a.off = (a.off || 0) + dt) > 0.08) { if (a.obj) { a.obj.a = a.lever ? 0 : clamp(a.p, 0, 0.45); a.obj.done = a.lever ? 0 : Math.min(a.p, 0.92); } p.act = null; p.wantYaw = p.wantAt = null; return; } } else a.off = 0;                        // who steps away leaves it as far as it has got
        if (a.dur > 1.4 && !a.twice && a.p > 0.55) { a.twice = true; this.sound(a.sound, p.x, p.z, a.loud, { vol: 'loud' }); } } else if (a.how === 'slow') { if (h.use) { const c = a.creak?.find(c => a.p < c && a.p + dt / a.slow >= c); if (c && !(a.obj.stuck || []).includes(c)) { a.stick = (a.stick || 0) + dt; if (a.stick > 0.55) { a.stick = 0; (a.obj.stuck ||= []).push(c); this.sound('creak', p.x, p.z, 9, { vol: 'soft' }); } else return; } a.p += dt / a.slow; if ((a.n = (a.n || 0) + dt) > 0.55) { a.n = 0; this.sound(a.sound, p.x, p.z, a.soft, { vol: 'soft' }); } } else { a.rest = (a.rest || 0) + dt; if (Math.hypot(h.mx, h.mz) > 0.3 || a.rest > 1.2) { if (a.door && a.p > 0.66) { end(); return; } if (a.obj) { a.obj.a = clamp(a.p, 0, a.door ? 0.16 : 0.45); a.obj.done = Math.min(a.p, 0.92); } if (a.door) this.pl.setLeaf(a.obj); p.act = null; p.wantYaw = p.wantAt = null; return; } } } else a.p = Math.max(a.t / a.slow, a.done0 || 0);
      if (a.obj && !a.obj.id?.startsWith?.('desk')) { a.obj.a = Math.max(a.obj.a || 0, clamp(a.p, 0, 1)); if (a.door) this.pl.setLeaf(a.obj); } else if (a.obj) a.obj.a = clamp(a.p, 0, 0.98); if (a.p >= 1) end(); return;
    }
    if (a.kind === 'force') {                                          // one tries the handle; who holds on puts his shoulder to it
      if (!h.use && a.t > 0.1 && a.n === 0 && !a.go) { p.act = null; p.wantYaw = p.wantAt = null; this.ev('locked', {}); return; } if (h.use && a.t > 0.28) a.go = true; if (!a.go) return; if (!h.use && a.t > a.next) { p.act = null; p.wantYaw = p.wantAt = null; a.obj.blows = a.n; return; }
      if (a.next == null) { a.n = a.obj.blows || 0; a.next = 0.28 + a.dur * 0.55; } if (a.t >= a.next) { a.n++; a.obj.blows = a.n; a.next += a.dur; const last = a.n >= a.need; this.sound(last ? a.glass ? 'glass' : 'crack' : 'blow', p.x, p.z, last ? a.glass ? 45 : H.crack : H.forceNoise, { vol: 'loud' }); if (last) { p.act = null; p.wantYaw = p.wantAt = null; a.done(); } } a.beat = clamp(1 - (a.next - a.t) / a.dur, 0, 1); return;
    }
    if (a.from) {                                                       // over, through, up, down: his hips go along a line
      const u = clamp(a.t / a.dur, 0, 1), e = a.flow ? u : u * u * (3 - 2 * u); p.x = mix(a.from[0], a.to[0], e); p.z = mix(a.from[1], a.to[1], e); const y0 = a.y0 ?? this.pl.ground(...a.from), y1 = a.y1 ?? (a.kind === 'drop' ? 0 : this.pl.ground(...a.to)); a.g0 = y0; a.g1 = y1; p.wantYaw = Math.hypot(a.to[0] - a.from[0], a.to[1] - a.from[1]) > 0.1 ? Math.atan2(a.to[0] - a.from[0], a.to[1] - a.from[1]) : p.yaw;
      if (a.kind === 'vault' || a.kind === 'through') p.y = mix(y0, y1, u) + a.h * (a.long > 1.9 ? 0.86 : 0.72) * Math.sin(Math.PI * Math.min(1, u * 1.05)) ** (a.long > 1.9 ? 0.45 : 0.8) * (u < 1 ? 1 : 0); else if (a.kind === 'climb') { const up = clamp(u / 0.55, 0, 1), dn = clamp((u - 0.68) / 0.32, 0, 1); p.y = mix(mix(y0, a.h - 0.35, up * up * (3 - 2 * up)), y1, dn * dn); const s = clamp((u - 0.38) / 0.34, 0, 1), q = s * s * (3 - 2 * s); p.x = mix(a.from[0], a.to[0], q); p.z = mix(a.from[1], a.to[1], q); } else if (a.kind === 'mount') { const up = clamp(u / 0.7, 0, 1); p.y = mix(y0, y1, up * up * (3 - 2 * up)); const s = clamp((u - 0.35) / 0.65, 0, 1), q = s * s * (3 - 2 * s); p.x = mix(a.from[0], a.to[0], q); p.z = mix(a.from[1], a.to[1], q); } else p.y = mix(y0, y1, u * u);
      p.room = roomAt(p.x, p.z); if (u >= 1) { p.y = y1; end(); } return;
    }
    if (a.t >= a.dur) end();
  }
  // ---- a stone ----
  throwStone(h) {
    const p = this.p; if (p.stones <= 0) { this.ev('nostone', {}); return; } p.stones--; p.lean = null; let tx = h.tx, ty = h.ty, tz = h.tz; const dx = tx - p.x, dz = tz - p.z, d = Math.hypot(dx, dz) || 1, D = Math.min(d, HANDS.throwMax); tx = p.x + dx / d * D; tz = p.z + dz / d * D; const lamp = this.map.lamps.find(a => Math.hypot(a.x - tx, a.z - tz) < 0.5 && Math.abs(a.y - ty) < 0.6); const e = lamp ? 0.05 + 0.012 * D : 0.12 + 0.03 * D, g = () => (this.R() + this.R() + this.R() - 1.5) / 1.5; tx += g() * e; tz += g() * e; if (lamp) ty += g() * e;
    const T = 0.30 + D / 17, y0 = p.y + (p.crouch ? 1.1 : 1.6); this.stones.push({ x: p.x, y: y0, z: p.z, vx: (tx - p.x) / T, vz: (tz - p.z) / T, vy: (ty - y0) / T + 4.905 * T, t: 0, by: 'player', fx: p.x, fz: p.z }); p.wantYaw = p.wantAt = null; p.act = { kind: 'throw', t: 0, dur: 0.42, free: true }; p.yaw = Math.atan2(dx, dz); this.ev('throw', { n: p.stones }); this.sound('whoosh', p.x, p.z, 1.6);
  }
  stonesStep(dt) {
    for (const s of this.stones) { if (s.rest != null) { s.rest += dt; continue; } const n = 2; for (let i = 0; i < n; i++) { const q = dt / n, ox = s.x, oy = s.y, oz = s.z; s.vy -= 9.81 * q; s.x += s.vx * q; s.y += s.vy * q; s.z += s.vz * q; s.t += q; let hit = null, mat = null;
        for (const a of this.map.lamps) if (!a.broken && Math.hypot(a.x - s.x, a.y - s.y, a.z - s.z) < 0.34) { a.broken = true; a.on = false; a.off = this.t; a.by = 'player'; hit = 'lamp'; mat = 'glass'; this.ev('lamp', { id: a.id, on: false, broken: true }); break; }
        if (!hit && !this.map.front.broken && (oz - this.map.front.z) * (s.z - this.map.front.z) <= 0) { const f = this.map.front; if (s.x > f.x0 && s.x < f.x1 && s.y > f.y0 && s.y < f.y1) { f.broken = true; hit = 'box'; mat = 'pane'; this.ev('front', {}); s.x = ox; s.z = oz; } }
        if (!hit) { const g = this.pl.ground(s.x, s.z); if (s.y <= g + 0.03) { hit = 'ground'; mat = floorAt(this.map, s.x, s.z); s.y = g + 0.03; } else for (const b of this.pl.near(s.x, s.z)) if (s.x > b.x0 && s.x < b.x1 && s.z > b.z0 && s.z < b.z1 && s.y > b.y0 && s.y < b.y1) { hit = 'box'; mat = METAL[b.kind] ? 'metal' : b.kind === 'pane' ? this.map.window.nailed || this.map.window.a > 0.5 ? 'wood' : 'pane' : b.solidWall ? 'wall' : 'wood'; if (oy >= b.y1 - 0.05 && s.vy < 0) { s.y = b.y1 + 0.03; hit = 'top'; } else { s.x = ox; s.z = oz; } break; } }
        if (hit) { if (!s.hit) { s.hit = true; if (mat === 'pane' && hit === 'box' && s.z < 5) { const w = this.map.window; w.a = 1; w.state = 'open'; w.broken = true; w.moved = this.t; } this.sound(mat === 'glass' || mat === 'pane' ? 'glass' : 'stone', s.x, s.z, LAND[mat] ?? 9, { y: s.y, by: 'stone', from: [s.fx, s.fz], floor: mat }); } if (hit === 'lamp') { s.vx *= 0.2; s.vz *= 0.2; s.vy = -1; } else if (hit === 'box') { s.vx = s.vz = 0; } else { s.rest = 0; break; } } } }
    if (this.stones.length > 12) this.stones.shift();
  }
  dropTin() { const p = this.p; p.tin = false; this.tin.where = 'ground'; const o = { x: p.x + Math.sin(p.yaw) * 0.45, z: p.z + Math.cos(p.yaw) * 0.45 }; if (p.on) { const v = this.map.van; o.x = v.x0 - 0.5; o.z = clamp(p.z, v.z0 + 0.3, v.z1 - 0.3); this.pl.push(o, 0.14, 0, 0.2); } else { this.pl.push(o, 0.14, p.y, 0.2); if (this.pl.blocked(p.x, p.y + 0.35, p.z, o.x, p.y + 0.35, o.z) || this.pl.blocked(p.x, p.y + 1.2, p.z, o.x, this.pl.ground(o.x, o.z) + 0.25, o.z)) { o.x = p.x; o.z = p.z; } }                        // off the van it falls down on the yard side
    this.tin.x = o.x; this.tin.z = o.z; this.sound('tin', o.x, o.z, 9); this.ev('tin', { how: 'dropped' }); this.note('drop'); }

  // ---- in his grip ----
  heldStep(dt, tear, h) {
    const p = this.p, H = HANDS, a = p.held; a.t += dt; p.vx = p.vz = p.tvx = p.tvz = p.speed = 0; p.mode = 'held'; p.near = null; const m = this.man; p.yaw += wrap(m.yaw + 0.3 - p.yaw) * Math.min(1, dt * 10); if (a.from) { const u = clamp(a.t / 0.34, 0, 1); p.x = mix(a.from[0], a.to[0], u); p.z = mix(a.from[2], a.to[2], u); p.y = mix(a.from[1], 0, u * u); }
    if (tear && a.t > H.grabFrom && a.t < H.held && p.loose > 0) { p.loose--; p.held = null; p.coat = false; this.stats.loose++; this.ev('loose', {}); this.sound('tear', p.x, p.z, 6); m.shaken(); const dx = p.x - m.x, dz = p.z - m.z, d = Math.hypot(dx, dz) || 1; let ux = dx / d, uz = dz / d; const q = Math.hypot(h.mx, h.mz); if (q > 0.3) { ux = h.mx / q; uz = h.mz / q; } p.vx = ux * 4.5; p.vz = uz * 4.5; p.crouch = false; this.note('loose'); return; }
    if (a.t >= H.held) this.throwOut();
  }
  /** he has you: hands on the collar */
  grab() { const p = this.p; if (p.held || this.done) return; const on = p.on; p.act = null; p.wantYaw = p.wantAt = null; p.lean = null; p.on = null; if (on) { const v = this.map.van; p.held = { t: 0, from: [p.x, p.y, p.z], to: [v.x0 - 0.42, 0, clamp(p.z, v.z0 + 0.3, v.z1 - 0.3)] }; } else { p.y = this.pl.ground(p.x, p.z); this.pl.push(p, HANDS.radius, p.y, 1.7); p.held = { t: 0 }; } p.crouch = false; this.stats.caught++; if (p.tin) { p.tin = false; this.tin.where = 'man'; this.ev('tin', { how: 'lost' }); } this.ev('grab', { again: p.loose <= 0 }); this.note('caught'); }
  /** can he lay hands on him just now? Not when he is already over the top */
  canGrab() { const p = this.p, m = this.man, a = p.act, on = !!p.on; if (p.x < -0.2 || p.x > 40.2 || p.z < -0.2 || p.z > 30.2) return false; if (p.held || this.done || p.y - m.y > 2.05 || Math.hypot(p.x - m.x, p.z - m.z) > m.h.grab + (on ? 0.55 : 0.2)) return false; if (a && a.from && a.kind !== 'mount' && a.t / a.dur > 0.5) return false; return on ? !this.pl.blocked(m.x, Math.max(m.y, 0) + 2.03, m.z, p.x, p.y + 0.2, p.z) : !this.pl.blocked(m.x, m.y + 1.0, m.z, p.x, p.y + 0.8, p.z); }
  throwOut() { this.done = 'caught'; this.ev('done', { how: 'caught' }); this.note('out'); }

  // ---- things that go on by themselves -------------------------------------------------------------------------------------
  things(dt) {
    this.stonesStep(dt); const k = this.kettle; if (k.state === 'heating') { k.t += dt; if (k.t > (k.by === 'player' ? 16 : 24)) { k.state = 'boiling'; k.t = 0; this.ev('kettle', { state: 'boiling' }); } } else if (k.state === 'boiling' && k.t > 34) { k.state = 'cold'; k.t = 0; this.ev('kettle', { state: 'off', dry: true }); } else if (k.state === 'boiling') { k.t += dt; if ((k.n = (k.n || 0) + dt) > 0.5) { k.n = 0; this.sound('kettle', 21.4, 6.0, 40, { by: 'kettle' }); } }
    { const f = this.phone; if (f.state === 'ringing') { f.t += dt; if ((f.n += dt) > 3) { f.n = 0; if (f.t > 34) { f.state = 'idle'; this.ev('phone', { state: 'stops' }); } else this.sound('phone', this.map.phone.bell.x, this.map.phone.bell.z, 40, { by: 'phone' }); } } }
    if (this.wireless.on && (this.wireless.n = (this.wireless.n || 0) + dt) > 1) { this.wireless.n = 0; if (this.wireless.loud) this.sound('wireless', 26.75, 27.7, 34, { by: 'wireless' }); }
    if (this.big.on && !this.big.broken) { this.heat += dt; if (this.heat > this.fuseAt) this.blow(); }
  }
  /** how much of a sound he loses to the noise around him */
  mask(x, z) { let k = 1; const w = this.wireless, d = Math.hypot(x - 26.75, z - 27.7); if (w.on) k = Math.min(k, w.loud ? clamp(0.35 + d / 34, 0.35, 0.85) : clamp(0.6 + d / 14, 0.6, 1)); if (this.kettle.state === 'boiling') { const e = Math.hypot(x - 21.4, z - 6); k = Math.min(k, clamp(0.35 + e / 30, 0.35, 0.9)); } if (this.phone.state === 'ringing' && this.phone.n < 1.4) { const e = Math.hypot(x - 17.2, z - 6.45); k = Math.min(k, clamp(0.4 + e / 26, 0.4, 0.95)); } return k; }

  /** he looks within three metres of him and does not find him */
  nearMiss(dt) {
    const m = this.man, p = this.p; if (!m || p.held || p.x < -2 || p.z < -2 || p.x > 42 || p.z > 32) return; this.nmWait = Math.max(0, (this.nmWait || 0) - dt); if (m.state === 'sees' || m.sure > 0.3) { this.nm = 0; return; }
    const g = m.gaze(); let near = false; if (g && !m.sitting) { const dx = g.x - m.x, dz = g.z - m.z, l2 = dx * dx + dz * dz || 1, t = clamp(((p.x - m.x) * dx + (p.z - m.z) * dz) / l2, 0, 1), d = Math.hypot(m.x + dx * t - p.x, m.z + dz * t - p.z); near = d < 3 && Math.hypot(p.x - m.x, p.z - m.z) < 12; }
    if (near) { this.nm = (this.nm || 0) + dt; if (this.nm > 0.25 && !this.nmOn && this.nmWait <= 0) { this.nmOn = true; this.stats.near++; this.stats.nearAt.push(+this.t.toFixed(1)); this.ev('near', { d: Math.hypot(p.x - m.x, p.z - m.z) }); } } else { if (this.nmOn) this.nmWait = 4; this.nmOn = false; this.nm = 0; }
  }
  after() {
    const p = this.p; if (this.done) return; if (!p.act && !this.stats.way.office && p.room === 'office') this.stats.way.office = 'open'; const wasOut = this.wasOut ?? true, out = !inYard(p.x, p.z) && !p.act; if (out && (!wasOut || p.tin)) { const w = this.nearWay(p); this.stats.way.out = w; if (p.tin && !this.done) { this.done = 'away'; this.ev('done', { how: 'away' }); this.note('away', w); this.man?.missed(w); } else this.ev('outside', { way: w }); } if (!out && wasOut && !p.act && inYard(p.x, p.z)) { this.stats.way.in = this.nearWay(p); this.note('in', this.stats.way.in); this.ev('inside', { way: this.stats.way.in }); } if (!p.act) this.wasOut = out;
  }
  nearWay(p) { let b = null, bd = 1e9; for (const w of Object.values(this.map.ways)) for (const q of [w.a, w.b]) { const d = Math.hypot(q[0] - p.x, q[1] - p.z); if (d < bd) { bd = d; b = w.id; } } if (b === 'low' && this.p.z < 15) b = 'coal'; return b; }
}

/** another night after one that went well: he does not know who it was, but he has seen how. The last ways in are lit, the last way into
    the office is mended. After a second good night he leaves the wireless off, after a third nothing that was mended is taken away again */
export function remember(game, wins = 1) { const o = game.fix, keep = wins >= 3, k = harden({ fix: { lanterns: [...o.lanterns].slice(-Math.min(2, wins)), nailed: keep && o.nailed, barred: keep && o.barred, belt: keep && o.belt, wall: o.wall }, stats: game.stats }); if (game.stats.way.out === 'low' && !k.fix.wall) { k.fix.wall = true; k.say.push('And that wall’s boarded up. Climb that.'); } if (wins >= 2) k.fix.watch = game.stats.way.in || 'low'; if (wins % 2 === 0) { k.fix.cab = k.fix.chain = true; if (k.fix.watch === 'gate') k.fix.watch = 'low'; } return { fix: k.fix, stern: wins, near: game.stats.way.in, say: [wins < 2 ? 'Had the tin away last night, somebody.' : wins === 2 ? 'Two nights running, that tin.' : 'Every blessed night, that tin.', ...(wins % 2 === 0 ? ['So it’s in the lorry tonight. Under the seat.', 'And there’s a chain on that gate.'] : []), ...k.say, ...(wins >= 2 ? ['I’ll stand here a bit with the light out.'] : [])] }; }
/** what changes in the yard after he has thrown somebody out: he mends what was used. Said aloud at the gate, and to be seen */
const STONES = m => [[m.coal.x1 - 0.5, m.coal.z1 - 0.4], [9.9, 14.3], [0.7, 23.3], [-0.8, 23.4], [23.2, 6.0], [35.3, 12.9]];
const LANTERN = { low: { x: 1.0, z: 21.0, y: 1.5 }, tin: { x: 39.2, z: 10.0, y: 1.6 }, shed: { x: 33.0, z: 0.8, y: 1.9 }, coal: { x: 4.9, z: 1.0, y: 1.9 }, gate: { x: 22.4, z: 29.2, y: 1.7 }, van: { x: 36.8, z: 20.5, y: 1.6 } };
export function harden(game) {
  const f = { lanterns: [...game.fix.lanterns], nailed: game.fix.nailed, barred: game.fix.barred, belt: game.fix.belt }, w = game.stats.way, say = []; if (game.fix.wall) f.wall = true; const AT = LANTERN, NAME = { low: 'that wall', tin: 'that tin fence', shed: 'that shed door', coal: 'that coal', gate: 'that gate', van: 'that van' };
  const inn = w.in || 'low'; if (!f.lanterns.some(l => l.id === inn) && f.lanterns.length < 3) { f.lanterns.push({ id: inn, ...AT[inn] }); say.push(`There’s a light on ${NAME[inn]} now.`); }
  const n = (f.nailed ? 1 : 0) + (f.barred ? 1 : 0) + (f.belt ? 1 : 0); if (w.office && n < 2) { if (w.office === 'window' && !f.nailed) { f.nailed = true; say.push('And I’ve nailed that window.'); } else if (w.office === 'force' && !f.barred) { f.barred = true; say.push('And that door’s barred.'); } else if (w.office === 'key' && !f.belt) { f.belt = true; say.push('And the key stops on my belt.'); } }
  if (game.level >= 1) { f.watch = inn; say.push('And I’ll be stood in the dark somewhere. Think on.'); }
  return { fix: f, say };
}
