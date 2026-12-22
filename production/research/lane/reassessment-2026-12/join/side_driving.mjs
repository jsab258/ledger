// The driving build's side of the join, in Node, without a picture. Its own files, not changed: car.js, collide.js, traffic.js,
// people.js and people/*.js, layout.js, util.js, camera.js, handling.json, and (when asked) frank.js.
// FAKED here, all of it picture: the pictures are cut out of the .glb files before three.js reads them (nothing in the sums
// reads them); fetch() reads from disk; there is no renderer, no world.js, no sound, no words on the screen (hud), no jobs.js.
import fs from 'node:fs'; import path from 'node:path'; import url from 'node:url';
const HERE = path.dirname(url.fileURLToPath(import.meta.url)), ROOT = path.join(HERE, 'driving'), GAME = path.join(ROOT, 'game');
globalThis.self ??= globalThis; globalThis.ProgressEvent ??= class { constructor(t) { this.type = t; } };
const disk = f => f.startsWith('/assets/') ? path.join(ROOT, f) : path.join(GAME, f);
// '/assets/...' in an import is the page's own address: here it is the folder beside game/ (the same thing serve.mjs does)
import { registerHooks } from 'node:module'; registerHooks({ resolve(spec, ctx, next) { return spec.startsWith('/assets/') ? { url: url.pathToFileURL(path.join(ROOT, spec)).href, format: 'module', shortCircuit: true } : next(spec, ctx); } });
const realFetch = globalThis.fetch; globalThis.fetch = async (u, o) => typeof u === 'string' && /^(\/assets|\.\/)/.test(u) ? { ok: fs.existsSync(disk(u)), json: async () => JSON.parse(fs.readFileSync(disk(u), 'utf8')) } : realFetch(u, o);
const THREE = await import(path.join(GAME, 'node_modules/three/build/three.module.js')), { GLTFLoader } = await import(path.join(GAME, 'node_modules/three/examples/jsm/loaders/GLTFLoader.js'));
export { THREE };
/** a .glb without its pictures */
function bare(file) {
  const b = fs.readFileSync(file), jl = b.readUInt32LE(12), J = JSON.parse(b.subarray(20, 20 + jl).toString('utf8')), rest = b.subarray(20 + jl);
  const drop = o => { if (!o || typeof o !== 'object') return; for (const k of Object.keys(o)) { if (/Texture$/.test(k)) delete o[k]; else drop(o[k]); } };
  for (const m of J.materials ?? []) drop(m); delete J.textures; delete J.images; delete J.samplers; if (J.extensionsRequired) J.extensionsRequired = J.extensionsRequired.filter(x => !/texture|basisu/i.test(x)); if (J.extensionsRequired && !J.extensionsRequired.length) delete J.extensionsRequired;
  let s = Buffer.from(JSON.stringify(J)); const pad = (4 - s.length % 4) % 4; s = Buffer.concat([s, Buffer.alloc(pad, 32)]); const h = Buffer.alloc(20); h.writeUInt32LE(0x46546C67, 0); h.writeUInt32LE(2, 4); h.writeUInt32LE(20 + s.length + rest.length, 8); h.writeUInt32LE(s.length, 12); h.writeUInt32LE(0x4E4F534A, 16);
  const o = Buffer.concat([h, s, rest]); return o.buffer.slice(o.byteOffset, o.byteOffset + o.byteLength);
}
const loader = new GLTFLoader(); export const glb = u => new Promise((ok, no) => { const f = disk(u); if (!fs.existsSync(f)) return no(new Error('no file ' + u)); loader.parse(bare(f), '', ok, no); });
const src = f => import(path.join(GAME, 'src', f));
export const DT = 1 / 120, MPH = .44704;
export async function openDriving({ seed = 1, people = true, frank = false } = {}) {
  const layout = await src('layout.js'), { Car } = await src('car.js'), { Collide, Shell, Parked, Loose } = await src('collide.js'), { Traffic } = await src('traffic.js'), { seeded } = await src('util.js'), { Eye } = await src('camera.js');
  const H = JSON.parse(fs.readFileSync(path.join(GAME, 'handling.json'), 'utf8')), ground = layout.ground;
  // the same lines as main.js start(): only the seeds are ours (23, 7 and 11 there)
  const W = new Collide(layout, H), car = new Car(H, ground); W.adopt(car, new Shell(H.car.dims)); W.parked = layout.PARKED.map(p => new Parked(p, H.parked[(p.model - 1) % H.parked.length], H.collide, ground));
  const traffic = new Traffic({ layout, handling: H, collide: W, ground, rnd: seeded(22 + seed) }); W.parked.push(...traffic.list); W.loose = layout.LOOSE.map(l => new Loose({ ...l, round: !l.hx }, ground));
  const eye = new Eye(H, ground, (...a) => W.ray(...a), (...a) => W.wallFace(...a)); eye.view = 0; const scene = new THREE.Scene(), D = { layout, H, W, car, traffic, eye, scene, ground, t: 0, ctx: {}, events: [], seeded };
  if (people) { const { People } = await src('people.js'); D.people = new People({ scene, loader, layout, collide: W, rnd: seeded(10 + seed), glb }); await D.people.load(loader); D.people.words = true; }
  if (frank) { // his own body, hands and doors: frank.js on the drawn car's joints (carview.js), in the order of main.js start()
    const { CarView } = await src('carview.js'), { Frank } = await src('frank.js'), [ext, int, fg, an] = await Promise.all(['/assets/car/car_ext.glb', '/assets/car/car_int.glb', '/assets/frank/frank.glb', '/assets/anims/frank_anims.glb'].map(glb)); D.rig = new CarView({ scene, ext: ext.scene, int: int.scene, shell: car.shell, K: H });
    const meta = JSON.parse(fs.readFileSync(disk('/assets/anims/anims.json'), 'utf8')); D.man = new Frank({ scene, gltf: fg, anims: { gltf: an, meta, ...meta }, layout, collide: W, rnd: seeded(6 + seed), loader }); D.boxes = { list: [] };
  }
  const P = layout.SPOTS; D.reset = () => { car.mend(); car.place(P.car.x, P.car.z, P.car.yaw); car.engineOn = false; car.driver = false; for (const p of W.parked) p.reset(); traffic.reset(); W.stand(); for (const o of W.loose) o.reset(); W.last.clear(); D.people?.reset(); car.shell.place(car.x, car.z, car.yaw); D.t = 0; eye.jump('car', car); }; D.reset();
  // Frank at the wheel, as far as the others read him: his state and where he is. (main.js: `man()` and frank.state). His body, his hands and getting in are frank.js and need the car's drawn doors.
  D.frank = { state: 'drive', pos: { x: car.x, y: car.y, z: car.z }, yaw: car.yaw, speed: 0, events: [] };
  const idle = { steer: 0, throttle: 0, brake: 0, handbrake: 1 };
  /** one step of 1/120 s in main.js's own order: car, traffic, collisions, people, camera */
  D.intent = { mx: 0, mz: 0, sprint: false, use: false, door: false }; const mctx = { car, rig: D.rig, people: D.people, boxes: D.boxes, t: 0, camYaw: 0, horn: false, unload: false };
  if (D.man) { D.frank = D.man; D.man.place(P.frank.x, P.frank.z, P.frank.yaw); D.rig.fresh = true; D.rig.snap(car); D.rig.snap(car); }
  D.step = (keys = idle) => {
    D.t += DT; const M = D.man; D.events.length = 0; if (M) { // Frank himself, before the car, as in main.js
      M.driveInput = { steerWheel: car.steerWheel, throttle: car.throttle, brake: car.brake, gearChange: car.shiftT > 0, gear: car.gear, look: { yaw: 0, back: false }, accelLat: car.latG, accelLong: car.lonG, crash: D.jolt || 0, speed: car.speed, reverse: car.rev, cranking: car.crankT > 0, handbrake: car.hand }; D.jolt = Math.max(0, (D.jolt || 0) - DT * 2.5); mctx.t = D.t; mctx.camYaw = eye.now.yaw; const was = M.state; M.step(DT, D.intent, mctx); D.intent.door = false; for (const e of M.events) { if (e.type === 'seat') car.startEngine(); D.events.push({ ...e, frank: true }); } if (was === 'drive' && M.state !== 'drive') car.stopEngine(); }
    const drive = D.frank.state === 'drive'; car.driver = drive; car.parked = !drive;
    car.step(DT, drive ? keys : idle); const carried = car.events.slice(); traffic.step(DT, { car, frank: D.frank, people: D.people, eye: eye.now, drive, horn: false }); W.step(DT);
    D.people?.step(DT, { car, frank: D.frank, t: D.t, horn: false, rig: null, traffic: traffic.list, eye: eye.now });
    if (D.people?.drag) { const d = D.people.drag; car.vx += (d.fx || 0) * DT / car.mass; car.vz += (d.fz || 0) * DT / car.mass; D.people.drag = null; }
    if (D.man) { for (const e of car.events) if (e.type === 'hit' && !e.light && e.kind !== 'other' && e.v > 1.5) D.jolt = Math.min(1, e.v / 9); } else if (drive) { D.frank.pos.x = car.x; D.frank.pos.y = car.y; D.frank.pos.z = car.z; D.frank.yaw = car.yaw; }
    eye.step(DT, { car, man: { x: D.frank.pos.x, y: D.frank.pos.y, z: D.frank.pos.z, yaw: D.frank.yaw, speed: D.frank.speed }, look: { x: 0, y: 0, dx: 0, dy: 0 }, back: false, seated: false });
    for (const e of car.events) D.events.push(e); for (const e of D.people?.events ?? []) D.events.push(e);
  };
  return D;
}
