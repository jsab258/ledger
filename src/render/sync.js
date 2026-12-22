// Puts the simulation on screen: one figure per person, Tom's two coats, the cabs, ground markers, speech bubbles.
import { bodyShows, cannotRun, handFor, F as FIGHT } from '../fight.js'; // B4: what the body rule left on a man, and what lies on the ground, for the drawing
import { THREE, OLD } from './core.js';
import { buildChar, poseChar, holdProp, lyingThing, realiseChar } from './actors.js';
import { buildCar, carLights, setCarEnv } from './cars.js';
import { buildCab, cabSeat, carSeat, driverSeat, buildYardCar, carLamps, UNDER } from './parkedcars.js';
import { mapTown } from './maptown.js';
import { setBlobs } from './effects.js';
import { rooms } from './rooms.js';
import { town } from './town.js';
import { G, hour, drivenCar } from '../state.js';
import { groundY } from '../map.js';
import { groundAt, roomExists } from '../game/mapwalk.js';
import { hyp, clamp, angDiff } from '../util.js';
import { nightF } from '../seeing.js';
import { CAB } from '../qr/cab.js';
import { drawnGroundAt, feetPlane, feetPlaneAt } from '../qr/world.js';
import { LAB } from '../labs.js';
import { boxHeld } from '../boot.js';
import { SEAT as DOORWAY, seatPlace } from '../seat.js';

// PC2 (17 Dec): on the street he stands on the ground as it is drawn, as the cars do (a yard on the hill is drawn
// at the hill's height and the Driving yard's land rises over a metre, where the roads' own level read 0 and left
// his feet under the setts and the grass): the drawn ground under him, else the roads' level as before
const FOOT_SNAP_M = 1, FOOT_CLIMB_MPS = 2.5, WHEEL_NEAR_M = 3;
function streetFootY(x, y) {
  const d = drawnGroundAt(x, y, Infinity);
  return d === null ? groundAt(x, y) : d;
}
// PC2 fix 1: a car in the Driving yard is drawn as it rides. The car he drives takes the study's body pose (its
// ground point under the middle of the wheelbase, its forward and up axes, so it pitches and rolls with the drawn
// ground and its suspension); a standing car sits on the drawn ground under its four wheels. Study frame: x east,
// y up, z north; drawn frame: z is minus north. B: { o, f, u, r } in the study frame.
const B = { o: [0, 0, 0], f: [0, 0, 1], u: [0, 1, 0], r: [1, 0, 0] };
const _m = new THREE.Matrix4(), _f = new THREE.Vector3(), _u = new THREE.Vector3(), _r = new THREE.Vector3();
const gh = (x, y) => {
  const g = drawnGroundAt(x, y, Infinity);
  return g === null ? 0 : g;
};
// B2f (B-217): the plane through the study car's four tyre feet, each lifted onto what is drawn under the tyre's
// width (qr/world.js feetPlane), as its up normal, its height under the body's origin o and the farthest foot from o
// on the level (the lever a tilt of the body turns a corner by). False until every wheel has been stepped near
// where the car is (just put down).
const FP = { n: [0, 1, 0], y: 0, lever: 0 }, FEET_DRAWN = { a: 0, b: 0, mx: 0, my: 0, mz: 0, n: 0 };
function footPlane(v, o) {
  let lever = 0;
  for (const W of v.wheels) {
    const d = Math.hypot(W.cx - o[0], W.cz - o[2]);
    if (d >= WHEEL_NEAR_M) return false;
    lever = Math.max(lever, d);
  }
  if (!feetPlane(v, FEET_DRAWN, true)) return false;
  const a = FEET_DRAWN.a, b = FEET_DRAWN.b, l = Math.hypot(a, 1, b);
  FP.n[0] = -a / l; FP.n[1] = 1 / l; FP.n[2] = -b / l;
  FP.y = feetPlaneAt(FEET_DRAWN, o[0], o[2]);
  FP.lever = lever;
  return true;
}
function carBasis(c, driven) {
  if (driven && CAB.live) {
    const v = CAB.veh, R = v.R;
    v.origin(B.o);
    B.f[0] = R[6]; B.f[1] = R[7]; B.f[2] = R[8];
    B.u[0] = R[3]; B.u[1] = R[4]; B.u[2] = R[5];
    B.r[0] = R[0]; B.r[1] = R[1]; B.r[2] = R[2];
    // B2f (B-217): its drawn wheels where the study's wheels ride (each tyre's foot: its centre, suspension travel and
    // all, less the radius, plus the tyre's squash). The drawn cab is one rigid piece, wheels and body together, so
    // it is laid on the plane through the four feet (pitched and rolled with the ground under them), and the body's
    // own sway on its springs (the rock at a gear change, the dip under the brakes, the lean in a bend) is added to
    // that plane only as far as the springs could carry it: a corner moves at most the bump travel. Until the wheels
    // have been stepped where the car now stands (just put down by a get-in or a Reset, and held still at rest, so
    // never stepped) it is drawn as a standing car is, below: the study's body is put down level, and a level cab on
    // the yard's bank stood a wheel 0.16 m under it (O1, the owner list's get-in on the bank).
    if (footPlane(v, B.o)) {
      const nx = FP.n[0], ny = FP.n[1], nz = FP.n[2];
      // the body's tilt off the ground's plane (its up less the part along the plane's normal), kept within the springs
      let d = B.u[0] * nx + B.u[1] * ny + B.u[2] * nz, tx = B.u[0] - d * nx, ty = B.u[1] - d * ny, tz = B.u[2] - d * nz;
      const t = Math.hypot(tx, ty, tz), most = FP.lever > 0 ? v.p.bumpTravel / FP.lever : 0;
      if (t > most) { const k = t > 0 ? most / t : 0; tx *= k; ty *= k; tz *= k; }
      let ux = nx + tx, uy = ny + ty, uz = nz + tz, l = Math.hypot(ux, uy, uz);
      ux /= l; uy /= l; uz /= l;
      // forward: the body's own, made square to that up; right square to both, on the side the body's own right is
      // (the yard runs the study's car mirrored, B-195, so its right is not always up x forward)
      d = B.f[0] * ux + B.f[1] * uy + B.f[2] * uz;
      let fx = B.f[0] - d * ux, fy = B.f[1] - d * uy, fz = B.f[2] - d * uz;
      l = Math.hypot(fx, fy, fz);
      fx /= l; fy /= l; fz /= l;
      let rx = uy * fz - uz * fy, ry = uz * fx - ux * fz, rz = ux * fy - uy * fx;
      if (rx * B.r[0] + ry * B.r[1] + rz * B.r[2] < 0) { rx = -rx; ry = -ry; rz = -rz; }
      B.u[0] = ux; B.u[1] = uy; B.u[2] = uz;
      B.f[0] = fx; B.f[1] = fy; B.f[2] = fz;
      B.r[0] = rx; B.r[1] = ry; B.r[2] = rz;
      B.o[1] = FP.y;
      return B;
    }
  }
  const s = Math.sin(c.ang), co = Math.cos(c.ang), HL = 1.3, HW = 0.75;
  // B2f (B-217): a standing car (the cab too, held while he gets out) on the drawn ground under its four wheels
  // themselves, the corners at HL along and HW across, and the plane through them (least squares: the front's mean
  // less the back's, the right's less the left's), not under the middles of its four sides, which left a corner
  // wheel 0.16 m under a bank that twists
  const at = (a, b) => gh(c.x + s * a + co * b, c.z + co * a - s * b);
  const hFR = at(HL, HW), hFL = at(HL, -HW), hBR = at(-HL, HW), hBL = at(-HL, -HW);
  const hF = (hFR + hFL) / 2, hB = (hBR + hBL) / 2, hR = (hFR + hBR) / 2, hL = (hFL + hBL) / 2;
  let fx = s * 2 * HL, fy = hF - hB, fz = co * 2 * HL, l = Math.hypot(fx, fy, fz);
  B.f[0] = fx / l; B.f[1] = fy / l; B.f[2] = fz / l;
  let rx = co * 2 * HW, ry = hR - hL, rz = -s * 2 * HW;
  l = Math.hypot(rx, ry, rz);
  rx /= l; ry /= l; rz /= l;
  // up = forward x right; right made square to forward and up
  const ux = B.f[1] * rz - B.f[2] * ry, uy = B.f[2] * rx - B.f[0] * rz, uz = B.f[0] * ry - B.f[1] * rx;
  l = Math.hypot(ux, uy, uz);
  B.u[0] = ux / l; B.u[1] = uy / l; B.u[2] = uz / l;
  B.r[0] = B.u[1] * B.f[2] - B.u[2] * B.f[1]; B.r[1] = B.u[2] * B.f[0] - B.u[0] * B.f[2]; B.r[2] = B.u[0] * B.f[1] - B.u[1] * B.f[0];
  // the study's car not yet stepped where it stands keeps its right on its own side (the seat rides on it; B-195)
  if (driven && CAB.live) {
    const R = CAB.veh.R;
    if (B.r[0] * R[0] + B.r[1] * R[1] + B.r[2] * R[2] < 0) { B.r[0] = -B.r[0]; B.r[1] = -B.r[1]; B.r[2] = -B.r[2]; }
  }
  B.o[0] = c.x; B.o[1] = (hF + hB + hR + hL) / 4; B.o[2] = c.z;
  return B;
}
// put a car model (local x forward, y up, z to its right) at its pose; dz is the drawn frame's z shift (0 under the
// map town's root, minus OLD.z in the scene)
function poseYardCar(obj, c, driven, dz) {
  const b = carBasis(c, driven);
  _f.set(b.f[0], b.f[1], -b.f[2]);
  _u.set(b.u[0], b.u[1], -b.u[2]);
  _r.crossVectors(_f, _u);
  obj.quaternion.setFromRotationMatrix(_m.makeBasis(_f, _u, _r));
  obj.position.set(b.o[0], b.o[1], -b.o[2] + dz);
}

export const LOD = { far: 26 };
export const S = {
  chars: {},
  tom: null,
  tomCoat: null,
  cab: null,
  cab1: null,
  marker: null,
  tomAnim: { mode: 'stand' },
  bubbles: [],
  traffic: [],
};
const TOM_LOOK = {
  h: 1.8,
  b: 0.4,
  skin: 1,
  hair: ['short', '#2a2018'],
  top: ['carcoat', '#55604f', '#2a2a2a'],
  bot: ['jeans', '#2f3a52'],
  x: [],
};
const TOM_COAT = Object.assign({}, TOM_LOOK, { top: ['runner', '#17181c', '#17181c'] });

export function buildActors(scene) {
  S.scene = scene;
  for (const P of G.named.concat(G.crowd)) {
    const c = buildChar(P.def.look, {
      sex: P.def.sex,
      age: P.def.age,
      frail: P.def.frail,
      props: !!P.lad || P.id === 'dennis',
    });
    c.mesh.visible = false;
    scene.add(c.mesh);
    S.chars[P.id] = c;
  }
  S.tom = buildChar(TOM_LOOK, { sex: 'm', age: 32, props: true });
  S.tomCoat = buildChar(TOM_COAT, { sex: 'm', age: 32, props: true });
  scene.add(S.tom.mesh, S.tomCoat.mesh);
  {
    const t0 = performance.now();
    for (const id in S.chars) realiseChar(S.chars[id]);
    realiseChar(S.tom);
    realiseChar(S.tomCoat);
    S.dressMs = Math.round(performance.now() - t0);
  } // everyone is dressed before the curtain goes up, so nobody hitches into view
  S.cab = buildCar('saloon', '#1d2a5c', { cab: true, beams: true });
  scene.add(S.cab.g);
  // a head and shoulders at the glass for everyone who has a window on the street: this is how a window watcher shows now
  S.busts = {};
  for (const P of G.named) {
    if (!P.win) continue;
    const W = town.winAt[P.id] || { x: P.win.x, y: P.win.y, z: P.win.z, ang: P.win.ang, w: 1, h: 1.45 },
      L = P.def.look || {},
      g = new THREE.Group(),
      col = (h, k) => new THREE.MeshBasicMaterial({ color: new THREE.Color(h || '#888').multiplyScalar(k) });
    const skin = ['#e3bfa3', '#d6a98a', '#b98564', '#7d5236'][L.skin | 0] || '#d6a98a',
      hair = (L.hair && L.hair[1]) || '#4a4038',
      top = (L.top && L.top[1]) || '#5a5a60',
      sill = -W.h / 2 + 0.02;
    const body = new THREE.Group();
    body.position.y = sill + 0.6; // shoulders a little above the sill, as someone stood back from the glass
    const sh = new THREE.Mesh(new THREE.SphereGeometry(0.25, 14, 8), col(top, 0.8));
    sh.scale.set(1.05, 0.5, 0.4);
    sh.position.y = -0.33;
    const chest = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.3, 0.1), col(top, 0.74));
    chest.position.y = -0.45;
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 0.12, 8), col(skin, 0.7));
    neck.position.y = -0.2;
    const head = new THREE.Group(),
      face = new THREE.Mesh(new THREE.SphereGeometry(0.105, 12, 10), col(skin, 0.82));
    face.scale.set(0.9, 1.12, 0.95);
    const cap = new THREE.Mesh(
      new THREE.SphereGeometry(0.113, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.56),
      col(hair, 0.85),
    );
    cap.position.set(0, 0.012, -0.014);
    cap.scale.set(0.93, 1.12, 1);
    head.add(face, cap);
    head.position.y = -0.04;
    body.add(sh, chest, neck, head);
    const curt = new THREE.Mesh(
      new THREE.PlaneGeometry(W.w * 0.36, W.h - 0.04),
      new THREE.MeshBasicMaterial({ color: '#cfc8b6' }),
    );
    curt.position.set(-W.w / 2 + W.w * 0.18, 0, -0.07);
    const cx0 = curt.position.x;
    g.add(body, curt);
    g.position.set(W.x + Math.sin(W.ang) * 0.12, W.y, W.z + Math.cos(W.ang) * 0.12);
    g.rotation.y = W.ang;
    g.visible = false;
    scene.add(g);
    const mats = [sh.material, chest.material, neck.material, face.material, cap.material, curt.material];
    S.busts[P.id] = {
      g,
      body,
      head,
      sh,
      curt,
      cx0,
      W,
      by: body.position.y,
      mats,
      base: mats.map((m) => m.color.clone()),
      yaw: 0,
      k: 0,
    };
  }
  S.cab1 = buildCar('saloon', '#6a1f24', { cab: true });
  S.cab1.g.position.set(4.1, 0, 32.2);
  scene.add(S.cab1.g);
  const mk = new THREE.Mesh(
    new THREE.RingGeometry(0.9, 1.15, 28).rotateX(-Math.PI / 2),
    new THREE.MeshBasicMaterial({
      color: new THREE.Color(2.2, 1.7, 0.5),
      transparent: true,
      opacity: 0.8,
      depthWrite: false,
    }),
  );
  mk.visible = false;
  mk.layers.set(1);
  scene.add(mk);
  S.marker = mk;
  // a few parked cars for life
  for (const [k, c, x, z, a] of [
    ['hatch', '#7a6a2a', -30, -17.2, 1.57],
    ['saloon', '#4a4a48', -58, -19.8, -1.57],
    ['van', '#d8d4c8', 29.2, -4, 0],
    ['flatbed', '#3a4a5a', -97, 36, 0.3],
    ['hatch', '#5a2a2a', 12, -127.4, 1.57],
    ['van', '#2f4a3a', 86, 51.4, 1.57],
    ['saloon', '#2a3a4a', -40, -182, 0],
  ]) {
    const car = buildCar(k, c, k === 'van' && z > 50 ? { lettering: ['JENSEN & SON', 'FISH'] } : {});
    car.g.position.set(x, 0, z);
    car.g.rotation.y = a;
    carLights(car, false, false);
    scene.add(car.g);
    S.traffic.push({ car, x, z, r: 1.5, parked: true });
  }
}
function modeFor(P) {
  if (P.down) return P.rising ? 'rise' : 'down';
  if (P.fight) return P.fight.mode || 'guard';
  if (P.held) return 'held'; // from behind (CS-13): his hands are up at the arm round him
  if (P.react) return P.react;
  const st = P.state;
  if (P.moving) return 'stand';
  if (st === 'sit' || st === 'queueSit') return 'sit';
  if (st === 'mend') return 'mend';
  if (st === 'smoke') return 'smoke';
  if (st === 'paint') return 'paint';
  if (st === 'work') return 'work';
  return 'stand';
}
// what a man holds, in the hand that can hold it (CS-31: the left, while his right arm is out of use)
function inHand(c, P, thing) {
  const side = (thing && P.body && handFor(P)) || 'R',
    now = thing ? thing + side : null;
  if (now === c.held) return;
  holdProp(c, thing || null, side);
  c.held = now;
}
// B4f (Finish 2): what he carries in one hand rides on the seat beside him while he is at the wheel, never unseen. (at: a
// place in the car's own frame, metres ahead of its middle, to its right and up, given as the scene's x, y, z)
const SEAT_UP = 0.5;
const UNDER_MORE_M = [0.25, 1]; // a car's soft shadow, close under it and wide: how far each reaches past its sides and ends
function seatThing(t, at) {
  const what = at && t.carry && t.carry !== 'envelope' ? t.carry : null; // the envelope is under his coat, in no hand
  for (const k in S.seatThings || {}) S.seatThings[k].visible = k === what;
  if (!what) return;
  const all = S.seatThings || (S.seatThings = {});
  if (!all[what]) {
    all[what] = lyingThing(what);
    all[what].name = 'the ' + what + ' on the seat';
    S.scene.add(all[what]);
  }
  all[what].visible = true;
  all[what].position.set(at[0], at[1], at[2]);
  all[what].rotation.y = at[3];
}
// B4 (CS-08 "a disarmed weapon is a real object on the ground"; law 2): what was knocked or let fall out of a hand lies
// where it fell, in Frank's own frame, until somebody takes it up
const LYING = new Map(); // a dropped thing's record (src/fight.js F.dropped) and its mesh
function dropped(t, blobs) {
  for (const [d, m] of LYING)
    if (!FIGHT.dropped.includes(d)) {
      S.scene.remove(m);
      m.geometry.dispose();
      LYING.delete(d);
    }
  for (const d of FIGHT.dropped) {
    let m = LYING.get(d);
    if (!m) {
      m = lyingThing(d.hand || d.carry);
      LYING.set(d, m);
      S.scene.add(m);
    }
    const at = d.space || 'street',
      onMap = at === 'street' || roomExists(at),
      y = !onMap ? groundY(d.x, d.z) : at === 'street' ? streetFootY(d.x, d.z) : 0,
      z = onMap ? -d.z - OLD.z : d.z;
    m.visible = at === t.space;
    m.position.set(d.x, y, z);
    m.rotation.y = d.x * 7 + d.z * 3; // as it fell: its own way round, the same on every load
    if (m.visible) blobs.push([d.x, y, z, 0.45]);
  }
}
const SEAT = { sit: 0.0, drive: -0.08 };
// B4f (Finish 2; law 2: a thing is in one place, and seen there): what fills both his hands is drawn between them, before
// his chest, from the moment it leaves the ground or the boot until it stands there again. How far on the lift is comes
// from the logic (boot.js boxHeld); the rig brings his hands to it (rig.js holdBox).
const BOX = LAB.drive_yard.boot.box,
  ease = (k) => k * k * (3 - 2 * k),
  BOX_MAT = () => S.boxMat || (S.boxMat = new THREE.MeshLambertMaterial({ color: '#8a6a3a' })),
  boxMesh = () => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(2 * BOX.half_m, BOX.high_m, 2 * BOX.half_m), BOX_MAT());
    m.castShadow = m.receiveShadow = true;
    m.name = 'the box';
    return m;
  };
function heldBox(tc, on) {
  const h = boxHeld();
  if (!on) {
    if (S.heldBox) S.heldBox.visible = false;
    // his empty hands on their way down to it, or coming away from it
    return h.bend > 0 && !G.tom.inCar ? { k: 0, hands: ease(h.bend), x: BOX.half_m, y: h.at === 'boot' ? BOX.boot_up_m : BOX.high_m / 2, z: h.at === 'boot' ? BOX.boot_ahead_m : BOX.before_him_m, low: h.at === 'boot' ? 0.35 : 1 } : null;
  }
  const m = S.heldBox || (S.heldBox = boxMesh()), k = ease(h.k), from = h.at === 'boot' ? [BOX.boot_up_m, BOX.boot_ahead_m] : [BOX.high_m / 2, BOX.before_him_m];
  if (m.parent !== tc.mesh) tc.mesh.add(m);
  m.visible = true;
  m.position.set(0, from[0] + (BOX.held_up_m - from[0]) * k, from[1] + (BOX.held_ahead_m - from[1]) * k);
  m.rotation.y = -h.turn * (1 - k); // off the ground as it lay, and squared to him as it comes up
  return { k, hands: 1, x: BOX.half_m, y: m.position.y, z: m.position.z, low: h.at === 'boot' ? 0.35 : 1 };
}
export function syncActors(dt, camera) {
  const t = G.tom,
    blobs = [],
    cx = camera.position.x,
    cz = camera.position.z,
    room = t.space !== 'street' ? t.space : null;
  for (const P of G.named.concat(G.crowd)) {
    const c = S.chars[P.id];
    if (!c) continue;
    // A5: a person who stands in a room of the map's town (src/game/mapstand.js) is drawn in the map's frame,
    // as Frank is; everyone else stays in the prototype's town.
    // B4 (B-252): the Fight ring's man stands on the map's ground beside Frank (main.js startFightScene places him
    // in Frank's own frame), so he is drawn in the map's frame too, on the street's own ground as Frank is, his
    // heading and look turned as the map's frame turns them (a bearing b is drawn as PI - b).
    const ringMap = !!P.ring && P.space === 'street' && t.space === 'street';
    const roomMap = roomExists(P.space);
    const zScene = roomMap || ringMap ? -P.z - OLD.z : P.z;
    const vis =
      !P.gone &&
      !P.dead &&
      P.space === t.space &&
      P.space !== 'home' &&
      hyp(P.x, zScene, cx, cz) < 110 &&
      !P.inCar;
    c.mesh.visible = vis;
    if (!vis) continue;
    const y = roomMap ? 0 : ringMap ? streetFootY(P.x, P.z) : groundY(P.x, P.z);
    c.mesh.position.set(P.x, y, zScene);
    c.mesh.rotation.y = roomMap || ringMap ? Math.PI - P.ang : P.ang;
    const turn = (b) => (ringMap && b != null ? Math.PI - b : b);
    const dist = hyp(P.x, zScene, cx, cz),
      near = dist < 60;
    c.lodFar = dist > LOD.far;
    if (near) {
      if (P.glanceT > 0) P.glanceT -= dt; // two people talking, and a glance his way
      const glance = P.glanceT > 0 && P.chat && !P.talking,
        toTom = Math.atan2(t.x - P.x, t.z - P.z);
      const look = P.talking
        ? toTom
        : glance
          ? P.glanceT % 1.3 > 0.55
            ? toTom
            : null
          : P.mind.look > 0
            ? toTom
            : null;
      if (P.backT > 0) {
        P.backT -= dt;
        const k = clamp(Math.min(3.4 - P.backT, P.backT) / 0.45, 0, 1) * 0.75,
          dd = hyp(P.x - t.x, P.z - t.z, 0, 0) || 1;
        c.mesh.position.x += ((P.x - t.x) / dd) * k;
        c.mesh.position.z += ((ringMap ? t.z - P.z : P.z - t.z) / dd) * k;
        c.mesh.rotation.y = ringMap ? turn(toTom) : toTom;
      }
      const halted = P.pauseT > 0 || P.backT > 0;
      poseChar(
        c,
        {
          v: P.moving && !halted ? P.v || 1.3 : 0,
          run: (P.hurry || 1) > 1.8,
          mode: modeFor(P),
          ang: turn(P.backT > 0 ? toTom : P.ang),
          look: turn(look),
          talk: !!P.chat || P.talking,
          hurt: P.hurt || 0,
          limp: P.body && cannotRun(P) ? 1 : (P.hurt || 0) > 0.4 ? 0.7 : 0,
          // B4 (5.2.2, CS-31): the side a blow met him, his line as he winds up, and what each hurt part does
          reel: P.fight && P.fight.reel,
          low: !!(P.fight && P.fight.low),
          body: P.body ? bodyShows(P) : null,
          out: !!P.out,
          choked: !!(FIGHT.hold && FIGHT.hold.P === P && FIGHT.hold.choke),
          snap: P.fight ? 22 : 13,
        },
        dt,
      );
      inHand(c, P, P.weapon);
    }
    blobs.push([P.x, y, zScene, P.down ? 1.6 : 0.85]);
  }
  // at the windows: somebody stood at the glass, and the head follows him when the seeing rule says they have him
  if (S.busts) {
    const nf = nightF(),
      watching = new Set();
    for (const w of G.watch || []) watching.add(w.P.id);
    for (const id in S.busts) {
      const b = S.busts[id],
        P = G.people[id],
        W = b.W,
        on =
          !!P &&
          P.space === 'home' &&
          P.atWindow &&
          !P.dead &&
          t.space === 'street' &&
          (P.winLit || nf < 0.6) &&
          hyp(W.x, W.z, cx, cz) < 90; // a dark window at night keeps its secret, as the rule says b.k += ((on ? 1 : 0) - b.k) * Math.min(1, dt * 3.5); b.g.visible = b.k > 0.03; if (!b.g.visible) continue;
      const lit = P.winLit ? 0.08 : 0.92 - nf * 0.72;
      b.mats.forEach((m, i) => m.color.copy(b.base[i]).multiplyScalar(i === 5 ? Math.max(lit, 0.32) : lit));
      const sees = watching.has(id);
      let yaw = sees ? angDiff(W.ang, Math.atan2(t.x - W.x, t.z - W.z)) : Math.sin(G.t * 0.11 + W.z) * 0.5;
      yaw = clamp(yaw, -1.25, 1.25);
      b.yaw += (yaw - b.yaw) * Math.min(1, dt * (sees ? 4 : 1.2));
      b.head.rotation.y = b.yaw * 0.8;
      b.head.rotation.x = sees ? 0.32 : 0.12;
      b.sh.rotation.y = b.yaw * 0.25;
      b.body.position.y = b.by - (1 - b.k) * 0.45;
      b.body.position.x = W.w * 0.1;
      b.curt.scale.x = 1 - b.k * 0.45;
      b.curt.position.x = b.cx0 - b.k * W.w * 0.08;
    }
  }
  // Tom
  const coat = t.coat && t.hasCoat,
    tc = coat ? S.tomCoat : S.tom,
    other = coat ? S.tom : S.tomCoat;
  other.mesh.visible = false;
  tc.mesh.visible = t.space !== 'away' && (!t.inCar || !!tc.rigged);
  const climbs = DOORWAY.car; // B4f: the car he is getting into or out of, while he is between its seat and its door
  if (tc.mesh.visible && (t.inCar || climbs)) {
    // at the wheel of his cab: the driver's seat of a right-hand-drive car, on the car's right behind its wheel
    // (B2, B-194: data/vehicles.json firm_fleet.driver_seat, the study's own car).
    // Each frame keeps its own sense of right: the side offset is put on the car's right in the frame it is drawn
    // in, never mirrored with the place.
    // B3 (1.2.10): the car he sits in, the cab or a parked car he took in the Driving yard (its own seat, its own body)
    const c = climbs || drivenCar(),
      s = Math.sin(c.ang),
      co = Math.cos(c.ang),
      labDrive = !!(G.lab && G.lab.drill && G.lab.drill.lab === 'LAB-DRIVE');
    if (labDrive) {
      // B2: the Driving yard is drawn in the map's own frame (x east, y north, c.ang a bearing): forward is
      // (sin, cos) and the car's right (cos, -sin), the seat as buildCab draws it (parkedcars.js cabSeat); the
      // drawing keeps world z = minus map y, so his scene-local z is minus that less OLD.z, as the cab's
      const seat = c === G.car ? cabSeat() : carSeat(c.model),
        way = climbs ? seatPlace(seat) : null,
        [fw, rt] = way ? [way.ahead, way.right] : seat,
        b = carBasis(c, t.inCar); // PC2 fix 1: the seat rides with the body
      tc.mesh.position.set(
        b.o[0] + b.f[0] * fw + b.r[0] * rt + b.u[0] * SEAT.drive,
        b.o[1] + b.f[1] * fw + b.r[1] * rt + b.u[1] * SEAT.drive,
        -(b.o[2] + b.f[2] * fw + b.r[2] * rt + b.u[2] * SEAT.drive) - OLD.z,
      );
      tc.mesh.rotation.y = Math.PI - c.ang - (way ? way.turn : 0);
      // off the seat and onto the ground beside it
      if (way) tc.mesh.position.y += (streetFootY(tc.mesh.position.x, -tc.mesh.position.z - OLD.z) - tc.mesh.position.y) * way.ground;
      const [sf, sr] = seat;
      seatThing(t, !t.inCar ? null : [b.o[0] + b.f[0] * sf - b.r[0] * sr + b.u[0] * SEAT_UP, b.o[1] + b.f[1] * sf - b.r[1] * sr + b.u[1] * SEAT_UP, -(b.o[2] + b.f[2] * sf - b.r[2] * sr + b.u[2] * SEAT_UP) - OLD.z, Math.PI - c.ang]);
    } else {
      // the prototype's frame, drawn as it stands (cars.js): forward is (sin, cos) in x and z, the car's right
      // (-cos, sin), where cars.js seats its drivers
      const [fw, rt] = driverSeat();
      tc.mesh.position.set(c.x + fw * s - rt * co, SEAT.drive, c.z + fw * co + rt * s);
      tc.mesh.rotation.y = c.ang;
      seatThing(t, [c.x + fw * s + rt * co, SEAT_UP, c.z + fw * co - rt * s, c.ang]);
    }
    heldBox(tc, false);
    tc.lodFar = false;
    poseChar(tc, climbs ? { mode: 'climb', climb: { u: DOORWAY.u, out: DOORWAY.out }, v: 0, ang: c.ang } : { mode: 'drive', v: 0, ang: c.ang }, dt);
    if (tc.held) {
      holdProp(tc, null);
      tc.held = null;
    }
  } else if (tc.mesh.visible) {
    // A4: on the map's town he stands in map.json's frame; the drawing keeps world z = minus map y, so his
    // scene-local z is 3,000 minus it, and his heading turns the same way (a figure faces local +z)
    const onMap = t.space === 'street' || roomExists(t.space);
    let y = onMap ? (t.space === 'street' ? streetFootY(t.x, t.z) : 0) : groundY(t.x, t.z);
    // a step up or down (a kerb, a yard's gate on the hill) is climbed over a moment, not popped; a move of
    // more than a stride in one frame (a Reset, a door) puts him straight there
    const F = S.foot || (S.foot = { x: t.x, z: t.z, y });
    if (Math.hypot(t.x - F.x, t.z - F.z) < FOOT_SNAP_M && Math.abs(y - F.y) > 0) y = F.y + Math.sign(y - F.y) * Math.min(Math.abs(y - F.y), dt * FOOT_CLIMB_MPS);
    F.x = t.x; F.z = t.z; F.y = y;
    tc.mesh.position.set(t.x, y, onMap ? -t.z - OLD.z : t.z);
    tc.mesh.rotation.y = onMap ? Math.PI - t.ang : t.ang;
    seatThing(t, null);
    const a = S.tomAnim;
    a.v = t.v;
    a.run = t.run && t.v > 2.4;
    a.ang = t.ang;
    a.hurt = t.hurt;
    a.body = t.body ? bodyShows(t) : null;
    a.limp = a.body && (a.body.legL || a.body.legR) ? 1 : t.hurt > 0.4 ? clamp((t.hurt - 0.3) * 1.4, 0, 1) : 0;
    const both = t.carry === BOX.kind,
      held = both ? null : t.carry || (t.armed ? t.weapon : null);
    a.box = heldBox(tc, both);
    a.carry = held ? (t.body && handFor(t)) || 'R' : false;
    a.puff = t.puff || 0;
    if (t.sit) a.mode = 'sit';
    poseChar(tc, a, dt);
    inHand(tc, t, held);
    blobs.push([t.x, y, onMap ? -t.z - OLD.z : t.z, 0.9]);
  }
  dropped(t, blobs);
  // the cabs
  const c = G.car,
    n = nightF();
  setCarEnv(1 - n);
  LOD.far = G.settings.quality === 'low' ? 11 : G.settings.quality === 'medium' ? 20 : 28;
  const labDrive = !!(G.lab && G.lab.drill && G.lab.drill.lab === 'LAB-DRIVE');
  if (mapTown.boundsFence) mapTown.boundsFence.visible = !!(G.lab && (G.lab.drive || G.lab.fight)) && !room;
  S.cab.g.position.set(c.x, 0, c.z);
  S.cab.g.rotation.y = c.ang;
  S.cab.g.visible = (t.space === 'street' || t.inCar) && !labDrive;
  for (const w of S.cab.wheels) w.rotation.x += (c.v * dt) / 0.3;
  carLights(S.cab, t.inCar && !labDrive ? n > 0.25 : false, t.inCar && !labDrive && c.braking);
  // B4f (Finish 4): the soft shadow under a car lies on the ground where the car is drawn: in the yard's own frame for the
  // cars there (it lay in the old town's, under nothing), and under each parked car of the street near enough to see
  const under = (x, y, ang, wide, long) => {
    for (const more of UNDER_MORE_M) blobs.push([x, streetFootY(x, y), -y - OLD.z, wide + more, long + more, Math.PI - ang]);
  };
  if (!labDrive) blobs.push([c.x, 0, c.z, 2.6, 5, c.ang]);
  else for (const o of [c, ...(G.lab.yardCars || []), ...(G.lab.chase ? [G.lab.chase] : [])]) under(o.x, o.z, o.ang, 1.64, 4.2);
  if (!room) for (const o of UNDER) if (o.root.parent && hyp(o.x, -o.y - OLD.z, cx, cz) < 60) under(o.x, o.y, Math.PI / 2 - o.yaw, o.wide, o.long);
  // B2: the cab at its place in the map's frame, drawn by the study's car code (parkedcars.js buildCab)
  if (labDrive) {
    if (!S.yardCab) {
      S.yardCab = buildCab();
      if (mapTown.root) { mapTown.root.add(S.yardCab); S.yardCabUnder = 'root'; }
      else if (S.scene) { S.scene.add(S.yardCab); S.yardCabUnder = 'scene'; }
    }
    if (S.yardCab) {
      S.yardCab.visible = !room;
      poseYardCar(S.yardCab, c, c === drivenCar() && G.tom.inCar, S.yardCabUnder === 'root' ? 0 : -OLD.z);
      carLamps(S.yardCab, c === drivenCar() && G.tom.inCar && !!c.braking); // PC2 fix 7: lit while it brakes
    }
  } else if (S.yardCab) S.yardCab.visible = false;
  // B3 (6.11.3 Chase drill): the chasing car behind the cab, drawn from G.lab.chase (a plain police-coloured saloon)
  {
    const ch = labDrive && G.lab && G.lab.chase ? G.lab.chase : null;
    if (ch) {
      if (!S.yardChase) {
        S.yardChase = buildCar('saloon', '#e2e5e8', { driver: true });
        if (mapTown.root) { mapTown.root.add(S.yardChase.g); S.yardChaseUnder = 'root'; }
        else if (S.scene) { S.scene.add(S.yardChase.g); S.yardChaseUnder = 'scene'; }
      }
      if (S.yardChase) {
        S.yardChase.g.visible = !room;
        if (S.yardChaseUnder === 'root') S.yardChase.g.position.set(ch.x, 0, -ch.z);
        else S.yardChase.g.position.set(ch.x, 0, -ch.z - OLD.z);
        S.yardChase.g.rotation.y = Math.PI - ch.ang;
      }
    } else if (S.yardChase) S.yardChase.g.visible = false;
  }
  // B3 (1.2.10; GV-01): the yard's parked cars (G.lab.yardCars) and the box behind the cab (G.lab.yardBox). Each parked
  // car is drawn as itself from its own record wherever it stands, taken or not (parkedcars.js buildYardCar, the cab's
  // own car code), placed and turned as the cab is drawn: the map's frame, world z = minus map y.
  if (S.yardCars) for (const id in S.yardCars) S.yardCars[id].visible = false;
  if (labDrive && G.lab) {
    if (G.lab.yardCars) {
      if (!S.yardCars) S.yardCars = {};
      for (const pc of G.lab.yardCars) {
        let m = S.yardCars[pc.id];
        if (!m) {
          m = buildYardCar({ id: pc.id, model: pc.model, colour: pc.colour, plate: pc.plate });
          if (mapTown.root) { mapTown.root.add(m); m.userData.yardUnder = 'root'; }
          else if (S.scene) { S.scene.add(m); m.userData.yardUnder = 'scene'; }
          S.yardCars[pc.id] = m;
        }
        m.visible = !room;
        poseYardCar(m, pc, pc === drivenCar() && G.tom.inCar, m.userData.yardUnder === 'root' ? 0 : -OLD.z);
        carLamps(m, pc === drivenCar() && G.tom.inCar && !!pc.braking);
      }
    }
    const yb = G.lab.yardBox;
    if (yb) {
      if (!S.yardBox) {
        S.yardBox = boxMesh();
        if (mapTown.root) { mapTown.root.add(S.yardBox); S.yardBox.userData.yardUnder = 'root'; }
        else if (S.scene) { S.scene.add(S.yardBox); S.yardBox.userData.yardUnder = 'scene'; }
      }
      const bs = G.car.boot || { contents: [] };
      S.yardBox.visible = !room && !bs.contents.some((i) => i.id === yb.id) && G.tom.carry !== yb.kind;
      S.yardBox.position.set(yb.x, streetFootY(yb.x, yb.y) + BOX.high_m / 2, -yb.y - (S.yardBox.userData.yardUnder === 'root' ? 0 : OLD.z));
      S.yardBox.rotation.y = Math.PI - (yb.ang || 0); // a bearing, as a figure's heading is drawn
    }
  }
  const kev = G.people.kevin,
    ter = G.people.terry,
    h = hour();
  const out = h >= 7 && h < 18.4 ? kev.gone : ter.gone && !(h >= 6.2 && h < 7);
  S.cab1.g.visible = !out && !room;
  if (S.cab1.g.visible) blobs.push([4.1, 0, 32.2, 2.6, 5, 0]);
  for (const v of S.traffic) {
    if (v.car.g.visible)
      blobs.push([
        v.car.g.position.x,
        0,
        v.car.g.position.z,
        v.car.wid + 1,
        v.car.len + 0.8,
        v.car.g.rotation.y,
      ]);
    if (v.parked) v.car.g.visible = !room;
  }
  setBlobs(room ? blobs.filter((b) => b[0] > 900) : blobs);
  // story dressing
  if (rooms.coat) rooms.coat.visible = !t.hasCoat && !G.story.flags.coatGone;
  if (rooms.suitcase) rooms.suitcase.visible = !!G.story.flags.unpacked;
  if (S.marker.visible) {
    const s = 1 + Math.sin(performance.now() * 0.005) * 0.12;
    S.marker.scale.set(s, 1, s);
  }
}
export function setMarker(x, z) {
  if (x == null) {
    S.marker.visible = false;
    return;
  }
  S.marker.position.set(x, groundY(x, z) + 0.05, z);
  S.marker.visible = true;
}
// Project a world point to screen for bubbles and name tags.
const v = new THREE.Vector3();
export function toScreen(x, y, z, camera) {
  v.set(x + OLD.x, y + OLD.y, z + OLD.z).project(camera); // the prototype's frame to the world (core.js OLD)
  if (v.z > 1) return null;
  return [(v.x * 0.5 + 0.5) * window.innerWidth, (-v.y * 0.5 + 0.5) * window.innerHeight, v.z];
}
export function charOf(P) {
  return S.chars[P.id];
}
