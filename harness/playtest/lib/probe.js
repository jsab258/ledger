// The playtester's eyes inside the page. Installed before the game loads (an init script), it never sends input
// and never changes game state: input goes only through the game's test door (LEDGER.door). It reads what the
// game drew (the three.js scene the game exposes on window.LEDGER) and the game's own records (LEDGER.G), and it
// runs the machine checks:
//   - after every logic step (LEDGER.step wrapped): values finite and sane, the cab's wheels against the drawn
//     ground under them, the cab or Frank inside a solid, stuck while told to move, step time;
//   - after every drawn frame (requestAnimationFrame wrapped): the drawn cab and Frank against the drawn ground,
//     height jumps between drawn frames, the camera inside a solid, the camera's orbit round its target, the draw
//     time, a black picture, the words on screen naming the wrong buttons.
// Map frame: x east, y north, z up (data/map.json). Drawn world: x = map x, y = up, z = minus map y (+ offZ).
(() => {
  if (window.__pt) return;
  const now = performance.now.bind(performance);
  const rafOrig = window.requestAnimationFrame.bind(window);
  const PT = {
    cfg: {
      groundTolM: 0.15, // a wheel or foot more than this under the drawn ground is a fault (a kerb is 0.115 m)
      floatTolM: 0.6, // a cab more than this above the drawn ground at all four wheels is flying
      jumpM: 0.6, // drawn height change between two drawn frames
      camJumpM: 4.0,
      stuckSeconds: 3.0,
      stuckMoveM: 0.15,
      runawayMps: 60,
      blackShare: 0.985,
      darkShare: 0.55, // 17 Dec, his play: the walking lab 'very dark and hard to see'; review 12 measured 81% near black in Turns
      darkMeanLum: 40, // a picture whose mean brightness (0 to 255) stays under this is too dark to play
      stepSpikeMs: 50,
    },
    trips: [],
    steps: 0,
    draws: 0,
    stepMs: [],
    drawMs: [],
    expect: { moves: false, since: 0, from: null, label: '' },
    device: 'keyboard',
    ground: null,
    lastDraw: null,
    orbit: { last: null, total: 0, rel: 0 },
    plant: null,
  };
  window.__pt = PT;
  // drawn frames, counted at the GPU's door: every draw call of WebGL (a world frame makes hundreds)
  PT.gl = PT.glAsked = 0; // drawn, and asked for (the film skips some)
  for (const C of [window.WebGLRenderingContext, window.WebGL2RenderingContext]) {
    if (!C) continue;
    for (const m of ['drawElements', 'drawArrays', 'drawElementsInstanced', 'drawArraysInstanced', 'drawRangeElements']) {
      const f = C.prototype[m]; if (typeof f !== 'function') continue;
      C.prototype[m] = function () { PT.glAsked++; if (PT.glSkip) return; PT.gl++; return f.apply(this, arguments); };
    }
    // a frame that is not drawn must not wipe what the last drawn one left either: with the draws skipped and the clears
    // run, every target the next picture reads back (the eye's measure first) held nothing
    for (const m of ['clear', 'clearBufferfv', 'clearBufferiv', 'clearBufferuiv', 'clearBufferfi', 'blitFramebuffer', 'generateMipmap', 'invalidateFramebuffer', 'copyTexImage2D', 'copyTexSubImage2D']) {
      const f = C.prototype[m]; if (typeof f !== 'function') continue;
      C.prototype[m] = function () { if (PT.glSkip) return undefined; return f.apply(this, arguments); };
    }
  }
  const L = () => window.LEDGER;
  const trip = (kind, detail, extra = {}) => {
    if (PT.trips.length > 5000) return;
    PT.trips.push(Object.assign({ kind, detail, step: PT.steps, draw: PT.draws, t: now() }, extra));
  };
  const fin = (v) => typeof v === 'number' && Number.isFinite(v);
  const angDiff = (a, b) => { let d = (b - a) % (2 * Math.PI); if (d > Math.PI) d -= 2 * Math.PI; if (d < -Math.PI) d += 2 * Math.PI; return d; };

  // ---------- the drawn ground: every upward face of the meshes the game marks as ground or water ----------
  const CELL = 2;
  function buildGround() {
    const lg = L(); if (!lg || !lg.scene || !lg.THREE) return null;
    const T = lg.THREE, cells = new Map(), v = [new T.Vector3(), new T.Vector3(), new T.Vector3()];
    let tris = 0, meshes = 0;
    lg.scene.updateMatrixWorld(true);
    lg.scene.traverse((o) => {
      if (!o.isMesh || o.isSkinnedMesh || !o.geometry || !o.material) return;
      const ud = o.material.userData || {};
      const water = ud.kind === 'water';
      if (!ud.ground && !water) return;
      const g = o.geometry, p = g.attributes.position; if (!p) return;
      const idx = g.index ? g.index.array : null, n = idx ? idx.length : p.count;
      meshes++;
      for (let i = 0; i + 2 < n; i += 3) {
        for (let k = 0; k < 3; k++) v[k].fromBufferAttribute(p, idx ? idx[i + k] : i + k).applyMatrix4(o.matrixWorld);
        const ux = v[1].x - v[0].x, uy = v[1].y - v[0].y, uz = v[1].z - v[0].z, wx = v[2].x - v[0].x, wy = v[2].y - v[0].y, wz = v[2].z - v[0].z;
        const nx = uy * wz - uz * wy, ny = uz * wx - ux * wz, nz = ux * wy - uy * wx, nl = Math.hypot(nx, ny, nz) || 1;
        if (Math.abs(ny / nl) < 0.3) continue; // a wall face, not ground
        const t = [v[0].x, v[0].y, v[0].z, v[1].x, v[1].y, v[1].z, v[2].x, v[2].y, v[2].z, water ? 1 : 0, o.name || ''];
        const x0 = Math.floor(Math.min(t[0], t[3], t[6]) / CELL), x1 = Math.floor(Math.max(t[0], t[3], t[6]) / CELL);
        const z0 = Math.floor(Math.min(t[2], t[5], t[8]) / CELL), z1 = Math.floor(Math.max(t[2], t[5], t[8]) / CELL);
        if ((x1 - x0) * (z1 - z0) > 4000) continue; // one face over a whole district: the far backdrop
        for (let a = x0; a <= x1; a++) for (let b = z0; b <= z1; b++) { const key = a * 100003 + b; let c = cells.get(key); if (!c) cells.set(key, (c = [])); c.push(t); }
        tris++;
      }
    });
    return { cells, tris, meshes };
  }
  // the drawn ground's height at a world point (x, z): the highest face at or below `below` (world y), or null
  function groundAtWorld(x, z, below = Infinity) {
    if (!PT.ground) PT.ground = buildGround();
    const c = PT.ground && PT.ground.cells.get(Math.floor(x / CELL) * 100003 + Math.floor(z / CELL));
    if (!c) return null;
    let best = null;
    for (const t of c) {
      const ax = t[0], az = t[2], bx = t[3], bz = t[5], cx = t[6], cz = t[8];
      const d = (bz - cz) * (ax - cx) + (cx - bx) * (az - cz); if (Math.abs(d) < 1e-9) continue;
      const l1 = ((bz - cz) * (x - cx) + (cx - bx) * (z - cz)) / d, l2 = ((cz - az) * (x - cx) + (ax - cx) * (z - cz)) / d, l3 = 1 - l1 - l2;
      if (l1 < -1e-6 || l2 < -1e-6 || l3 < -1e-6) continue;
      const y = l1 * t[1] + l2 * t[4] + l3 * t[7];
      if (y > below) continue;
      if (!best || y > best.y) best = { y, water: !!t[9], mesh: t[10] };
    }
    return best;
  }
  PT.groundAtWorld = groundAtWorld;
  // map frame helpers (offZ fitted from the drawn cab against G.car whenever both exist)
  PT.offZ = 0;
  const wz = (my) => -my + PT.offZ;
  PT.groundAtMap = (mx, my, belowUp = Infinity) => { const g = groundAtWorld(mx, wz(my), belowUp); return g ? { z: g.y, water: g.water, mesh: g.mesh } : null; };
  // slopes and rises of the drawn ground in a box of the map: a grid scan (for the checklist's edges)
  PT.scanGround = (x0, y0, x1, y1, step = 2) => {
    const out = [];
    for (let x = x0; x <= x1; x += step) for (let y = y0; y <= y1; y += step) {
      const g = PT.groundAtMap(x, y, 50); if (!g || g.water) continue;
      const gx = PT.groundAtMap(x + step, y, 50), gy = PT.groundAtMap(x, y + step, 50);
      const sx = gx && !gx.water ? (gx.z - g.z) / step : 0, sy = gy && !gy.water ? (gy.z - g.z) / step : 0;
      out.push([x, y, +g.z.toFixed(3), +sx.toFixed(4), +sy.toFixed(4), g.mesh]);
    }
    return out;
  };

  // ---------- the drawn cab ----------
  let cabObj = null, wheelLocal = null;
  function findCab() {
    if (cabObj && cabObj.parent) return cabObj;
    cabObj = null;
    const lg = L(); if (!lg || !lg.scene) return null;
    lg.scene.traverse((o) => { if (!cabObj && o.name === 'cab' && o.children && o.children.some((c) => /^cab wheel/.test(c.name))) cabObj = o; });
    if (cabObj) {
      const w = cabObj.children.find((c) => /^cab wheel/.test(c.name));
      w.geometry.computeBoundingBox();
      const b = w.geometry.boundingBox; // local x forward, y up (wheels on y = 0), z to the right
      const ax = (b.max.x - b.min.x) / 2 - 0.3, az = (b.max.z - b.min.z) / 2 - 0.1, cx = (b.max.x + b.min.x) / 2;
      wheelLocal = [[cx + ax, az], [cx + ax, -az], [cx - ax, az], [cx - ax, -az]];
      let lo = [Infinity, Infinity], hi = [-Infinity, -Infinity];
      for (const m of cabObj.children) if (m.isMesh && m.geometry) { m.geometry.computeBoundingBox(); const bb = m.geometry.boundingBox; lo = [Math.min(lo[0], bb.min.x), Math.min(lo[1], bb.min.z)]; hi = [Math.max(hi[0], bb.max.x), Math.max(hi[1], bb.max.z)]; }
      PT.cabBox = { lo, hi };
    }
    return cabObj;
  }
  const shown = (o) => { for (let e = o; e; e = e.parent) if (e.visible === false) return false; return true; };
  // the cab's wheel contact points in the drawn world, from the drawn cab group's own transform
  function cabWheelsDrawn() {
    const c = findCab(); if (!c || !shown(c)) return null;
    const T = L().THREE; c.updateMatrixWorld(true);
    return wheelLocal.map(([x, z]) => new T.Vector3(x, 0, z).applyMatrix4(c.matrixWorld));
  }
  // the same points where the logic has the cab now (between drawn frames): drawn height of the last draw
  function cabWheelsLogic() {
    const G = L().G, c = G && G.car; if (!c || !findCab() || !wheelLocal) return null;
    const y = PT.lastDraw && fin(PT.lastDraw.cabY) ? PT.lastDraw.cabY : 0;
    const s = Math.sin(c.ang), co = Math.cos(c.ang);
    // map frame: forward (sin, cos), right (cos, -sin); local z is the car's right
    return wheelLocal.map(([fw, rt]) => ({ x: c.x + fw * s + rt * co, y: c.z + fw * co - rt * s, up: y }));
  }
  PT.cabWheelsLogic = cabWheelsLogic;
  // ---------- the cab's own model, looked over once: placeholder parts a player sees ----------
  // (a) plain boxes (eight corners, nothing else) inside the glass line, where a player looks through the windows;
  // (b) big flat near-black faces low at the cab's ends (a slab hanging under a bumper). Local frame: x forward, y up.
  PT.cabLooks = () => {
    const c = findCab(); if (!c) return null;
    const out = { boxes: [], slabs: [] };
    const glass = c.children.find((m) => /^cab glass/.test(m.name));
    if (glass) glass.geometry.computeBoundingBox();
    const gb = glass ? glass.geometry.boundingBox : null;
    const ends = PT.cabBox ? [PT.cabBox.lo[0], PT.cabBox.hi[0]] : [-2.1, 2.1];
    for (const m of c.children) {
      if (!m.isMesh || !m.geometry || /wheel|glass|plate|sign/.test(m.name)) continue;
      const g = m.geometry, p = g.attributes.position, col = g.attributes.color, idx = g.index ? g.index.array : null, n = idx ? idx.length : p.count;
      const key = (i) => Math.round(p.getX(i) * 1000) + ',' + Math.round(p.getY(i) * 1000) + ',' + Math.round(p.getZ(i) * 1000);
      const parent = new Map(); const find = (k) => { let r = k; while (parent.get(r) !== r) r = parent.get(r); return r; };
      const add = (k) => { if (!parent.has(k)) parent.set(k, k); };
      const tris = [];
      for (let i = 0; i + 2 < n; i += 3) {
        const a = idx ? idx[i] : i, b = idx ? idx[i + 1] : i + 1, cc = idx ? idx[i + 2] : i + 2;
        const ka = key(a), kb = key(b), kc = key(cc); add(ka); add(kb); add(kc);
        parent.set(find(kb), find(ka)); parent.set(find(kc), find(ka));
        tris.push([a, b, cc, ka]);
      }
      const comps = new Map();
      for (const k of parent.keys()) { const r = find(k); let q = comps.get(r); if (!q) comps.set(r, (q = { pts: new Set(), dark: 0, darkEnd: { rear: 0, front: 0 }, lo: [9, 9, 9], hi: [-9, -9, -9] })); q.pts.add(k); const v = k.split(',').map((x) => +x / 1000); for (let j = 0; j < 3; j++) { q.lo[j] = Math.min(q.lo[j], v[j]); q.hi[j] = Math.max(q.hi[j], v[j]); } }
      for (const [a, b, cc, ka] of tris) {
        const q = comps.get(find(ka));
        const v = [a, b, cc].map((i) => [p.getX(i), p.getY(i), p.getZ(i)]);
        const ux = v[1][0] - v[0][0], uy = v[1][1] - v[0][1], uz = v[1][2] - v[0][2], wx = v[2][0] - v[0][0], wy = v[2][1] - v[0][1], wz = v[2][2] - v[0][2];
        const nx = uy * wz - uz * wy, ny = uz * wx - ux * wz, nz = ux * wy - uy * wx, area = Math.hypot(nx, ny, nz) / 2;
        const lum = col ? Math.max(col.getX(a), col.getY(a), col.getZ(a)) : 1;
        if (lum < 0.08 && Math.abs(ny) / (2 * area || 1) < 0.3 && Math.abs(nx) > Math.abs(nz) && Math.max(v[0][1], v[1][1], v[2][1]) < 0.75 && Math.min(...v.map((x) => Math.min(Math.abs(x[0] - ends[0]), Math.abs(x[0] - ends[1])))) < 0.4) { q.dark += area; q.darkEnd[(v[0][0] + v[1][0] + v[2][0]) / 3 < 0 ? 'rear' : 'front'] += area; }
      }
      for (const q of comps.values()) {
        const sz = [0, 1, 2].map((j) => q.hi[j] - q.lo[j]);
        const corners = [...q.pts].every((k) => { const v = k.split(',').map((x) => +x / 1000); return [0, 1, 2].every((j) => Math.abs(v[j] - q.lo[j]) < 0.002 || Math.abs(v[j] - q.hi[j]) < 0.002); });
        const mid = [(q.lo[0] + q.hi[0]) / 2, (q.lo[1] + q.hi[1]) / 2, (q.lo[2] + q.hi[2]) / 2];
        const seen = gb && mid[0] > gb.min.x - 0.1 && mid[0] < gb.max.x + 0.1 && q.hi[1] > gb.min.y - 0.05 && Math.abs(mid[2]) < gb.max.z;
        if (corners && q.pts.size <= 8 && sz.every((v) => v > 0.08) && seen) out.boxes.push({ mesh: m.name, size: sz.map((v) => +v.toFixed(2)), at: mid.map((v) => +v.toFixed(2)) });
        for (const end of ['rear', 'front']) if (q.darkEnd[end] > 0.2) out.slabs.push({ mesh: m.name, areaM2: +q.darkEnd[end].toFixed(2), end, bottomM: +q.lo[1].toFixed(2), size: sz.map((v) => +v.toFixed(2)) });
      }
    }
    if (out.boxes.length >= 3) trip('placeholder-boxes', `${out.boxes.length} plain boxes (eight corners, no shape) stand inside the cab where a player sees them through the windows: ${out.boxes.slice(0, 6).map((b) => b.size.join(' x ') + ' m').join('; ')}`, { boxes: out.boxes, words: 'plain boxes inside the cab' });
    for (const end of ['rear', 'front']) { const l = out.slabs.filter((x) => x.end === end); if (!l.length) continue; const a = l.reduce((t, x) => t + x.areaM2, 0); trip('placeholder-slab', `flat near-black faces of ${a.toFixed(2)} m2 in all stand low at the cab's ${end}, down to ${Math.min(...l.map((x) => x.bottomM))} m above the ground (a slab under the bumper, not a shaped part)`, { slabs: l, words: 'the slab at the cab\'s ' + end }); }
    return out;
  };
  // ---------- the map's solids (set by the playtester from data/map.json: building plots, posts, boxes) ----------
  PT.solids = { polys: [], circles: [] };
  PT.setSolids = (s) => { PT.solids = s; return s.polys.length + s.circles.length; };
  const inPoly = (x, y, poly) => { let c = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) { const [xi, yi] = poly[i], [xj, yj] = poly[j]; if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c; } return c; };
  PT.solidAt = (x, y, grow = 0, up = 0) => {
    for (const p of PT.solids.polys) { if (x < p.bb[0] - grow || x > p.bb[2] + grow || y < p.bb[1] - grow || y > p.bb[3] + grow) continue; if (up > p.top) continue; if (inPoly(x, y, p.pts)) return p.name; }
    for (const c of PT.solids.circles) if (Math.hypot(x - c.x, y - c.y) < c.r + grow && up <= c.top) return c.name;
    return null;
  };

  // ---------- Frank as drawn (the top-level object holding a skinned mesh, standing where G.tom is) ----------
  let frankObj = null;
  function findFrank() {
    const lg = L(), t = lg && lg.G && lg.G.tom; if (!t) return null;
    const T = lg.THREE, p = new T.Vector3();
    if (frankObj && frankObj.parent && shown(frankObj)) { frankObj.getWorldPosition(p); if (Math.hypot(p.x - t.x, p.z - wz(t.z)) < 0.8) return frankObj; }
    frankObj = null;
    let best = 0.8;
    for (const o of lg.scene.children) {
      if (!shown(o)) continue;
      let skinned = false; o.traverse((q) => { if (q.isSkinnedMesh) skinned = true; });
      if (!skinned) continue;
      o.getWorldPosition(p); const d = Math.hypot(p.x - t.x, p.z - wz(t.z));
      if (d < best) { best = d; frankObj = o; }
    }
    return frankObj;
  }

  // ---------- the drawn camera's orbit round what it follows ----------
  function cameraNow() {
    const lg = L(); const cam = lg && lg.camera; if (!cam) return null;
    cam.updateMatrixWorld(true);
    const e = cam.matrixWorld.elements;
    const fwd = [-e[8], -e[9], -e[10]];
    return { x: e[12], y: e[13], z: e[14], fwdYaw: Math.atan2(fwd[0], -fwd[2]), fov: cam.fov };
  }
  function orbitStep() {
    const lg = L(), G = lg && lg.G; if (!G) return;
    const cam = cameraNow(); if (!cam) return;
    const inCar = !!(G.tom && G.tom.inCar);
    const tx = inCar ? G.car.x : G.tom.x, ty = inCar ? G.car.z : G.tom.z, head = inCar ? G.car.ang : null;
    // the camera's bearing as seen from the target, in the map frame (0 north, clockwise)
    const my = -(cam.z - PT.offZ);
    const bearing = Math.atan2(cam.x - tx, my - ty);
    const rel = head == null ? bearing : angDiff(head, bearing);
    const o = PT.orbit;
    if (o.last != null && o.inCar === inCar) { const d = angDiff(o.last, rel); o.total += d; o.abs += Math.abs(d); }
    o.last = rel; o.inCar = inCar; o.bearing = bearing; o.rel = rel; o.dist = Math.hypot(cam.x - tx, my - ty); o.camUp = cam.y;
  }
  PT.orbitReset = () => { PT.orbit = { last: null, total: 0, abs: 0, rel: 0 }; orbitStep(); return PT.orbit; };

  // ---------- the checks after each logic step ----------
  function afterStep(ms) {
    PT.steps++;
    PT.stepMs.push(ms);
    if (PT.stepMs.length > 200000) PT.stepMs.splice(0, 100000);
    const lg = L(), G = lg && lg.G; if (!G || !G.tom) return;
    const t = G.tom, c = G.car;
    if (ms > PT.cfg.stepSpikeMs && PT.steps > 30) trip('step-spike', `one logic step took ${ms.toFixed(0)} ms`, { value: ms, perf: true });
    for (const [n, v] of [['car.x', c && c.x], ['car.y', c && c.z], ['car.heading', c && c.ang], ['car.speed', c && c.v], ['frank.x', t.x], ['frank.y', t.z], ['frank.heading', t.ang], ['camera.yaw', lg.cam && lg.cam.yaw], ['camera.pitch', lg.cam && lg.cam.pitch]])
      if (v !== undefined && v !== null && !fin(v)) trip('nan', `${n} is not a number (${v})`);
    if (c && fin(c.v) && Math.abs(c.v) > PT.cfg.runawayMps) trip('runaway', `the cab's speed reads ${c.v.toFixed(1)} m/s`, { value: c.v });
    const inCar = !!t.inCar;
    // the cab's wheels against the drawn ground are checked at each drawn frame (afterDraw), the wheels where the
    // cab is drawn and the ground drawn in that same frame. (Till 18 Dec this ran each logic step with the car's
    // logic place and the last drawn frame's height: on a slope at speed the height lagged up to a second behind,
    // which read as sinking where the cab sat on the ground.)
    if (inCar && G.lab && G.lab.drive) {
      // the cab's inset footprint inside a solid of the map (a wall, a building)
      if (PT.cabBox) {
        const s = Math.sin(c.ang), co = Math.cos(c.ang), inset = 0.35;
        const pts = [[PT.cabBox.hi[0] - inset, PT.cabBox.hi[1] - inset], [PT.cabBox.hi[0] - inset, PT.cabBox.lo[1] + inset], [PT.cabBox.lo[0] + inset, PT.cabBox.hi[1] - inset], [PT.cabBox.lo[0] + inset, PT.cabBox.lo[1] + inset], [0, 0]];
        for (const [fw, rt] of pts) {
          const x = c.x + fw * s + rt * co, y = c.z + fw * co - rt * s;
          const what = PT.solidAt(x, y); if (what) { trip('cab-in-solid', `part of the cab stands inside ${what}`, { x, y }); break; }
        }
      }
    }
    if (!inCar && t.space === 'street') {
      const what = PT.solidAt(t.x, t.z, -0.05);
      if (what) trip('frank-in-solid', `Frank stands inside ${what}`, { x: t.x, y: t.z });
    }
    // stuck: the script says this stretch must move (input held), and nothing moved for stuckSeconds
    const e = PT.expect;
    if (e.moves) {
      const p = inCar ? [c.x, c.z] : [t.x, t.z];
      if (!e.from) { e.from = p; e.since = PT.steps; }
      if (Math.hypot(p[0] - e.from[0], p[1] - e.from[1]) > PT.cfg.stuckMoveM) { e.from = p; e.since = PT.steps; }
      else if (PT.steps - e.since > PT.cfg.stuckSeconds * 60) { trip('stuck', `held ${e.label || 'the controls'} for ${PT.cfg.stuckSeconds} s and ${inCar ? 'the cab' : 'Frank'} did not move`, { x: p[0], y: p[1] }); e.since = PT.steps; }
    }
    orbitStep();
    // the camera jumping: more than camJumpM in one logic step while what it follows moved under a metre
    const cam = cameraNow(), tgt = inCar ? [c.x, c.z] : [t.x, t.z], lc = PT.lastCam;
    // a cut the game itself makes (through a door into another room, a reset: player.js snapCam counts them in
    // LEDGER.cam.cuts) is not a jump
    const cuts = lg && lg.cam ? lg.cam.cuts || 0 : 0, cutNow = cuts !== (PT.lastCuts || 0);
    PT.lastCuts = cuts;
    if (cam && lc && !cutNow && !(PT.steps <= (PT.cutUntil || -1)) && Math.hypot(cam.x - lc.x, cam.y - lc.y, cam.z - lc.z) > 1.5 && Math.hypot(tgt[0] - lc.tx, tgt[1] - lc.ty) < 1) trip('camera-jump', `the camera jumped ${Math.hypot(cam.x - lc.x, cam.y - lc.y, cam.z - lc.z).toFixed(1)} m in one step while ${inCar ? 'the cab' : 'Frank'} hardly moved`, { x: tgt[0], y: tgt[1] });
    if (cam) PT.lastCam = { x: cam.x, y: cam.y, z: cam.z, tx: tgt[0], ty: tgt[1] };
    // test setup for the fist drills (lib/feel.mjs, as feel_numbers.py): the man struck stands still unless staggered
    if (PT.keepStill && lg.F && lg.F.foes) for (const f of lg.F.foes) if (f.st !== 'stagger' && f.st !== 'still') f.st = 'still';
    if (PT.feelOn && PT.feelRec.length < 20000) PT.feelRec.push(feelSample());
  }
  function wrapStep() {
    const lg = L(); if (!lg || lg.__ptWrapped) return false;
    const orig = lg.step;
    lg.step = function () { const t0 = now(); const r = orig.apply(this, arguments); try { afterStep(now() - t0); } catch (err) { trip('probe-error', String(err && err.message || err).slice(0, 200)); } return r; };
    lg.__ptWrapped = true;
    return true;
  }
  // ---------- his playtest of 21 Dec (lib/hisplay.mjs): what is drawn, part by part ----------
  const shownObj = (o) => { for (let e = o; e; e = e.parent) if (!e.visible) return false; return true; };
  const drivenGroup = () => {
    const lg = L(), c = (lg.G.lab && lg.G.lab.driving) || lg.G.car, T = lg.THREE; let best = null, bd = 4;
    lg.scene.updateMatrixWorld(true);
    lg.scene.traverse((o) => { if (!/^(cab|yard car|car)\b/.test(o.name || '') || !o.children || o.children.length < 3 || !shownObj(o)) return; const v = new T.Vector3().setFromMatrixPosition(o.matrixWorld), d = Math.hypot(v.x - c.x, v.z - wz(c.z)); if (d < bd) { bd = d; best = o; } });
    return best;
  };
  // the driver's hands: the hand bones of the figure nearest a point
  const handsNear = (x, y, z, within) => {
    const lg = L(), T = lg.THREE, out = []; const v = new T.Vector3(); let best = null, bd = within;
    lg.scene.traverse((o) => { if (!o.isBone || !/hand[._ ]?(l|r|left|right)$|^(left|right)[._ ]?hand$/i.test(o.name || '') || !shownObj(o)) return; v.setFromMatrixPosition(o.matrixWorld); const d = Math.hypot(v.x - x, v.z - z); if (d < within) out.push({ name: o.name, x: v.x, y: v.y, z: v.z, d }); });
    return out.sort((a, b) => a.d - b.d).slice(0, 2);
  };
  // the car he drives: its wheels and its steering wheel as parts of their own (a mesh or group named so, whose own
  // place turns it), and how far his hands are from the steering wheel's rim
  PT.carParts = () => {
    const lg = L(), T = lg.THREE, g = drivenGroup(); if (!g) return { car: null, wheels: [], steering: null, hands: [] };
    g.updateMatrixWorld(true); const wheels = []; let st = null;
    g.traverse((o) => {
      const n = (o.name || '').toLowerCase();
      if (/steering/.test(n)) { if (!st) st = o; return; }
      if (!/wheel/.test(n) || (o.parent && /wheel/.test((o.parent.name || '').toLowerCase()) && o.parent !== g)) return;
      const b = new T.Box3().setFromObject(o), w = b.max.x - b.min.x, d = b.max.z - b.min.z;
      if (Math.max(w, d) > 1.1) return; // all the wheels in one piece, not a wheel
      const e = new T.Euler().setFromQuaternion(o.quaternion, 'YXZ');
      wheels.push({ name: o.name, q: o.quaternion.toArray().concat(o.children.flatMap((c) => c.quaternion.toArray())).map((x) => +x.toFixed(4)), steer: Math.abs(e.y) });
    });
    const c = lg.G.car, res = { car: g.name, wheels, steering: null, hands: [] };
    if (st) {
      const b = new T.Box3().setFromObject(st), m = b.getCenter(new T.Vector3()), sz = b.getSize(new T.Vector3()), R = Math.max(sz.x, sz.y, sz.z) / 2;
      res.steering = { name: st.name, q: st.quaternion.toArray().map((x) => +x.toFixed(4)), radius: R };
      res.hands = handsNear(m.x, m.y, m.z, 1.2).map((h) => ({ name: h.name, gap: Math.abs(Math.hypot(h.x - m.x, h.y - m.y, h.z - m.z) - R) }));
    }
    return res;
  };
  // what he carries, and whether anything of a carried thing's size is drawn by his body
  PT.inHands = () => {
    const lg = L(), T = lg.THREE, t = lg.G.tom, carry = t.carry || null; let seen = null;
    lg.scene.updateMatrixWorld(true);
    const X = t.x, Z = wz(t.z), b = new T.Box3(), m = new T.Vector3(), s = new T.Vector3();
    lg.scene.traverse((o) => {
      if (seen || !o.isMesh || o.isSkinnedMesh || !o.geometry || !shownObj(o)) return;
      b.setFromObject(o); b.getCenter(m); b.getSize(s);
      const big = Math.max(s.x, s.y, s.z); if (big < 0.12 || big > 1.3 || s.y < 0.05) return;
      if (Math.hypot(m.x - X, m.z - Z) < 0.75 && m.y > 0.45 && m.y < 1.7) seen = o.name || 'a thing by his body';
    });
    return { carry, seen };
  };
  // everything drawn standing 0.35 to 2.5 m tall in a box of the map that the game would let him stand inside: the
  // drawn faces are laid on a 0.2 m grid, and each covered square is asked of the game's own test of where he can stand
  PT.walkThrough = (x0, y0, x1, y1) => {
    const lg = L(), T = lg.THREE; if (!lg.standable) return [];
    const S = 0.2, W = Math.ceil((x1 - x0) / S), H = Math.ceil((y1 - y0) / S), top = new Float32Array(W * H), who = new Array(W * H);
    const v = [new T.Vector3(), new T.Vector3(), new T.Vector3()], t = lg.G.tom;
    lg.scene.updateMatrixWorld(true);
    lg.scene.traverse((o) => {
      if (!o.isMesh || o.isSkinnedMesh || o.isInstancedMesh || !o.geometry || !o.material || !shownObj(o)) return;
      const ms = Array.isArray(o.material) ? o.material : [o.material], ud = ms[0].userData || {};
      if (ud.ground || ud.kind === 'water' || ms.every((m) => m.transparent && m.opacity < 0.2) || /shadow|sky|light|glow|rain|beam/i.test(o.name || '')) return;
      const p = o.geometry.attributes.position; if (!p) return;
      const idx = o.geometry.index ? o.geometry.index.array : null, n = idx ? idx.length : p.count;
      for (let i = 0; i + 2 < n; i += 3) {
        for (let k = 0; k < 3; k++) v[k].fromBufferAttribute(p, idx ? idx[i + k] : i + k).applyMatrix4(o.matrixWorld);
        const mx = Math.min(v[0].x, v[1].x, v[2].x), Mx = Math.max(v[0].x, v[1].x, v[2].x), mz = Math.min(v[0].z, v[1].z, v[2].z), Mz = Math.max(v[0].z, v[1].z, v[2].z);
        if (Mx < x0 || mx > x1 || Mz < wz(y1) || mz > wz(y0) || Mx - mx > 30 || Mz - mz > 30) continue;
        const e1 = v[0].distanceTo(v[1]), e2 = v[0].distanceTo(v[2]), e3 = v[1].distanceTo(v[2]), N = Math.max(1, Math.min(160, Math.ceil(Math.max(e1, e2, e3) / (S * 0.7))));
        for (let a = 0; a <= N; a++) for (let c = 0; c <= N - a; c++) {
          const u = a / N, w = c / N, q = 1 - u - w, x = v[0].x * q + v[1].x * u + v[2].x * w, y = v[0].y * q + v[1].y * u + v[2].y * w, z = v[0].z * q + v[1].z * u + v[2].z * w;
          const gx = Math.floor((x - x0) / S), my = -(z - PT.offZ), gy = Math.floor((my - y0) / S); if (gx < 0 || gy < 0 || gx >= W || gy >= H) continue;
          const g = groundAtWorld(x, z, y + 0.05), up = g ? y - g.y : null; if (up == null || up < 0.35 || up > 2.5) continue;
          const j = gy * W + gx; if (up > top[j]) { top[j] = up; who[j] = o.name || (o.parent && o.parent.name) || ''; }
        }
      }
    });
    const bad = new Uint8Array(W * H);
    for (let gy = 0; gy < H; gy++) for (let gx = 0; gx < W; gx++) { const j = gy * W + gx; if (!top[j]) continue; const x = x0 + (gx + 0.5) * S, y = y0 + (gy + 0.5) * S; if (Math.hypot(x - t.x, y - t.z) < 1) continue; if (lg.standable(x, y)) bad[j] = 1; }
    const out = [], seen = new Uint8Array(W * H);
    for (let j = 0; j < W * H; j++) {
      if (!bad[j] || seen[j]) continue;
      const st = [j]; seen[j] = 1; let a0 = W, a1 = 0, b0 = H, b1 = 0, n = 0, h = 0; const names = {};
      while (st.length) { const k = st.pop(), gx = k % W, gy = (k / W) | 0; n++; h = Math.max(h, top[k]); names[who[k]] = (names[who[k]] || 0) + 1; a0 = Math.min(a0, gx); a1 = Math.max(a1, gx); b0 = Math.min(b0, gy); b1 = Math.max(b1, gy);
        for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, -1], [1, -1], [-1, 1]]) { const X = gx + dx, Y = gy + dy; if (X < 0 || Y < 0 || X >= W || Y >= H) continue; const m = Y * W + X; if (bad[m] && !seen[m]) { seen[m] = 1; st.push(m); } } }
      if (n < 3) continue;
      out.push({ x: x0 + ((a0 + a1 + 1) / 2) * S, y: y0 + ((b0 + b1 + 1) / 2) * S, w: (a1 - a0 + 1) * S, d: (b1 - b0 + 1) * S, h, n, name: Object.entries(names).sort((p, q) => q[1] - p[1])[0][0] });
    }
    return out.sort((p, q) => q.n - p.n);
  };
  // ---------- feel: one sample a logic step while a feel drill records (lib/feel.mjs measures them; the
  // measures are tools/lane/gate/feel_numbers.py's, read from positions step to step, never from a speed variable) ----------
  PT.feelOn = false; PT.feelRec = [];
  function feelSample() {
    const lg = L(), G = lg.G, t = G.tom, c = G.car, F = lg.F || {}, k = lg.cam || {}, cam = lg.camera, T = lg.THREE;
    const cn = cameraNow();
    const P = F.on && F.T ? F.T : null, foe = P && F.foes ? F.foes.find((f) => f.P === P) : null;
    let inF = null, feetF = null;
    if (P && cam && T) {
      const v = new T.Vector3(P.x, 1.2, wz(P.z)).project(cam), w = new T.Vector3(P.x, 0.05, wz(P.z)).project(cam);
      inF = Math.abs(v.x) <= 1 && Math.abs(v.y) <= 1 && v.z < 1; feetF = Math.abs(w.x) <= 1 && Math.abs(w.y) <= 1 && w.z < 1;
    }
    let foot = null;
    if (!t.inCar) { const g = groundAtWorld(t.x, wz(t.z), (t.y || 0) + 1.5); foot = g ? g.y : null; }
    return { step: PT.steps, tx: t.x, tz: t.z, tang: t.ang, inCar: !!t.inCar, run: !!t.run, slow: !!t.slow, space: t.space,
      cx: c.x, cz: c.z, cang: c.ang, cv: c.v,
      camx: cn ? cn.x : null, camy: cn ? cn.y : null, camz: cn ? -(cn.z - PT.offZ) : null, foot,
      lookx: k.tx, looky: k.ty, lookz: k.tz, yaw: k.yaw, pitch: k.pitch, vfov: cam ? cam.fov : null, aspect: cam ? cam.aspect : null,
      fight: !!F.on, st: F.st || null, stop: F.stop || 0, foeHurt: P ? P.hurt : null, foeSt: foe ? foe.st : null, inFrame: inF, feetInFrame: feetF,
      eng: PT.sound.engHz, engOn: PT.sound.engOn, dips: PT.sound.dips.length };
  }
  PT.feelStart = () => { PT.feelRec = []; PT.feelOn = true; return true; };
  PT.feelTake = () => { const r = PT.feelRec; PT.feelRec = []; return r; };
  PT.feelStop = () => { PT.feelOn = false; return PT.feelTake(); };
  // ---------- the sound the game asks for: its oscillators named by ledgerSound (car_engine, car_gear_dip) and
  // the frequencies set on them. A read of what the game sends to the mix, so it works with the audio context
  // suspended too (the page's own analyser read is the harness's reads.js, not installed: see README) ----------
  PT.sound = { engHz: null, engOn: false, dips: [], oscs: [] };
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) {
      const mk = AC.prototype.createOscillator;
      AC.prototype.createOscillator = function () {
        const o = mk.apply(this, arguments);
        PT.sound.oscs.push(o);
        if (PT.sound.oscs.length > 400) PT.sound.oscs.splice(0, 200);
        const f = o.frequency, set = (v) => {
          if (o.ledgerSound === 'car_engine') PT.sound.engHz = v;
          return v;
        };
        for (const m of ['setTargetAtTime', 'setValueAtTime']) {
          const g = f[m].bind(f);
          f[m] = function (v) { set(v); return g.apply(null, arguments); };
        }
        const st = o.start.bind(o);
        o.start = function () { if (o.ledgerSound === 'car_gear_dip') PT.sound.dips.push({ step: PT.steps, hz: o.frequency.value }); if (o.ledgerSound === 'car_engine') PT.sound.engOn = true; return st.apply(null, arguments); };
        return o;
      };
    }
  } catch (e) { /* no audio in this page */ }
  PT.install = () => {
    wrapStep();
    PT.ground = null;
    const lg = L();
    if (lg && lg.G && lg.G.car && findCab()) { const c = findCab(); c.updateMatrixWorld(true); const e = c.matrixWorld.elements; PT.offZ = e[14] + lg.G.car.z; if (!PT.looked) { PT.looked = true; try { PT.cabLooks(); } catch (err) { trip('probe-error', 'cabLooks: ' + String(err && err.message || err).slice(0, 160)); } } }
    return { ground: PT.ground ? PT.ground.tris : 0, offZ: PT.offZ };
  };

  // ---------- the words as drawn, and the picture's darkness (the playtester's own reads, so the harness's reads.js
  // need not be installed: it taps every sound node and its sampler walks them all every 20 ms; see README) ----------
  const seen = (el) => {
    if (!el || !el.isConnected) return false;
    if (el.checkVisibility && !el.checkVisibility({ opacityProperty: true, visibilityProperty: true })) return false;
    let op = 1;
    for (let e = el; e && e.nodeType === 1; e = e.parentElement) { const cs = getComputedStyle(e); if (cs.display === 'none' || cs.visibility === 'hidden') return false; op *= parseFloat(cs.opacity || '1'); }
    if (op < 0.05) return false;
    const r = el.getBoundingClientRect();
    return r.width >= 1 && r.height >= 1 && r.right > 0 && r.bottom > 0 && r.left < innerWidth && r.top < innerHeight;
  };
  const wordsOf = (el) => (el && seen(el) ? (el.innerText || '').replace(/\s+/g, ' ').trim() : '');
  const allSeen = (sel) => Array.from(document.querySelectorAll(sel)).filter(seen);
  PT.black = 0;
  PT.screen = () => {
    const prompts = allSeen('[data-door="prompt"]').map((el) => { const k = el.querySelector('[data-door="key"]'); const control = wordsOf(k); let text = wordsOf(el); if (control && text.startsWith(control)) text = text.slice(control.length).trim(); return { control, text }; }).filter((p) => p.text);
    const panels = allSeen('[data-door="panel"]').map((el) => { const t = el.querySelector('[data-door="title"]'); const title = wordsOf(t); let text = wordsOf(el); if (title && text.startsWith(title)) text = text.slice(title.length).trim(); return { title, text: text.slice(0, 4000) }; }).filter((p) => p.text || p.title);
    const subtitles = allSeen('[data-door="subtitle"]').map((el) => ({ text: wordsOf(el).slice(0, 400) })).filter((x) => x.text);
    return { prompts, panels, subtitles, nearBlackShare: PT.black, meanLum: PT.meanLum };
  };
  let smallCv = null;
  function readBlack() {
    const c = document.querySelector('canvas'); if (!c || !c.width) return;
    try {
      if (!smallCv) { smallCv = document.createElement('canvas'); smallCv.width = 64; smallCv.height = 36; }
      const g = smallCv.getContext('2d', { willReadFrequently: true }); g.drawImage(c, 0, 0, 64, 36);
      const d = g.getImageData(0, 0, 64, 36).data; let dark = 0;
      let lum = 0;
      for (let i = 0; i < d.length; i += 4) { if (Math.max(d[i], d[i + 1], d[i + 2]) <= 24) dark++; lum += 0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2]; }
      PT.black = dark / (64 * 36);
      PT.meanLum = lum / (64 * 36);
    } catch (e) { /* a canvas that cannot be read: leave the last reading */ }
  }
  // a fixed view for a picture, by the game's own camera override (window.LEDGER_CAM, read when a frame is drawn)
  PT.view = (v) => {
    if (!v) { window.LEDGER_CAM = null; return { ok: true }; }
    // LEDGER_CAM is in the camera's own parent's frame (main.js: scene-local z is minus the map's y less OLD.z)
    const lg = L(), T = lg.THREE, cam = lg.camera;
    const loc = (x, y, up) => { const p = new T.Vector3(x, up, -y + PT.offZ); if (cam && cam.parent) { cam.parent.updateMatrixWorld(true); cam.parent.worldToLocal(p); } return p; };
    const e = loc(v.eye[0], v.eye[1], v.eye[2]), l = loc(v.look[0], v.look[1], v.look[2]);
    window.LEDGER_CAM = [e.x, e.y, e.z, l.x, l.y, l.z, v.fovDeg || 50];
    return { ok: true };
  };
  // ---------- the checks after each drawn frame ----------
  const KEYBOARD_WORDS = /\b(?:press|hold|tap)\s+(?:[A-Z]|space|shift|enter|esc|escape|tab|ctrl)\b|\[[A-Z0-9]\]|\bpad\s+[ABXY]\b|\b(?:RT|LT|RB|LB)\b|\bxbox\b|\b[ABXY] button\b/i;
  const PAD_GLYPHS = /[\u2715\u25cb\u25a1\u25b3]|\b(?:L1|R1|L2|R2|L3|R3|cross|circle|square|triangle|options|create)\b/i;
  function wordsCheck() {
    const s = PT.screen();
    PT.lastScreen = s;
    const texts = [];
    for (const p of s.prompts || []) texts.push({ where: 'prompt', control: p.control, text: (p.control ? p.control + ' ' : '') + p.text });
    const bar = document.querySelector('#labbar, [data-door="labbar"], .labbar');
    const body = (document.body && document.body.innerText) || '';
    for (const line of body.split('\n')) if (line.trim() && line.length < 200) texts.push({ where: 'words', text: line.trim() });
    for (const x of texts) {
      const keyChip = x.where === 'prompt' && /^[A-Z0-9]$|^(?:Space|Shift|Enter|Esc|Tab)$/i.test(x.control || '');
      if (PT.device === 'pad' && (keyChip || KEYBOARD_WORDS.test(x.text))) trip('prompt-wrong-buttons', `on the pad, the screen says "${x.text.slice(0, 90)}" (a keyboard key or an Xbox button, not the DualSense's)`, { words: x.text.slice(0, 120) });
      else if (/\bpad\s+[ABXY]\b|\b(?:RT|LT|RB|LB)\b|\bxbox\b|\b[ABXY] button\b/i.test(x.text)) trip('prompt-wrong-buttons', `the screen names an Xbox button: "${x.text.slice(0, 90)}" (the player's pad is a PS5 DualSense)`, { words: x.text.slice(0, 120) });
      else if (PT.device === 'keyboard' && x.where === 'prompt' && PAD_GLYPHS.test(x.control || '')) trip('prompt-wrong-buttons', `on the keyboard, the prompt shows a pad button: "${x.text.slice(0, 90)}"`, { words: x.text.slice(0, 120) });
    }
    // the words' boxes: off the screen or over one another (ported from the prototype's playtester, layout_faults)
    const boxes = [];
    const vis = (el) => { const cs = getComputedStyle(el); return cs.display !== 'none' && cs.visibility !== 'hidden' && +cs.opacity > 0.05; };
    for (const el of document.querySelectorAll('[data-door="prompt"], [data-door="subtitle"], [data-door="panel"]')) {
      if (!vis(el) || !el.textContent.trim()) continue;
      if (boxes.some((o) => o.el.contains(el) || el.contains(o.el))) continue;
      const r = el.getBoundingClientRect(); if (r.width < 2 || r.height < 2) continue;
      boxes.push({ el, x: r.x, y: r.y, w: r.width, h: r.height, text: el.textContent.trim().slice(0, 60), spill: el.scrollWidth > el.clientWidth + 2 && getComputedStyle(el).overflowX === 'visible' });
    }
    for (const b of boxes) {
      if (b.x < -2 || b.y < -2 || b.x + b.w > innerWidth + 2 || b.y + b.h > innerHeight + 2) trip('words-off-screen', `words run off the screen: "${b.text}"`, { words: b.text });
      if (b.spill) trip('words-spill', `words spill out of their box: "${b.text}"`, { words: b.text });
    }
    for (let i = 0; i < boxes.length; i++) for (let j = i + 1; j < boxes.length; j++) {
      const p = boxes[i], q = boxes[j];
      const ox = Math.min(p.x + p.w, q.x + q.w) - Math.max(p.x, q.x), oy = Math.min(p.y + p.h, q.y + q.h) - Math.max(p.y, q.y);
      if (ox > 4 && oy > 4) trip('words-overlap', `words lie over other words: "${p.text.slice(0, 40)}" and "${q.text.slice(0, 40)}"`, { words: p.text + ' | ' + q.text });
    }
    // the owner's list: words that must never show (checks/<lab>.txt "never-say")
    for (const n of PT.never || []) { const re = new RegExp(n.re, 'i'); if (n.when !== 'always' && n.when !== PT.device) continue; for (const x of texts) if (re.test(x.text)) trip('list-never-say', `${n.why}: the screen says "${x.text.slice(0, 90)}"`, { words: x.text.slice(0, 120), rule: n.line }); }
    // a black picture: three drawn frames in a row at least 98.5% near-black (one dark frame can be the eye still adapting)
    PT.blackRun = s.nearBlackShare >= PT.cfg.blackShare ? (PT.blackRun || 0) + 1 : 0;
    // too dark to play (not black): most of the picture near black, or a dim picture overall, for three drawn frames in a row
    PT.darkRun = (s.nearBlackShare >= PT.cfg.darkShare || (s.meanLum != null && s.meanLum < PT.cfg.darkMeanLum)) && s.nearBlackShare < PT.cfg.blackShare ? (PT.darkRun || 0) + 1 : 0;
    if (PT.darkRun === 3 && PT.draws > 5) trip('too-dark', `the picture stayed too dark to play for three drawn frames: ${Math.round(s.nearBlackShare * 100)}% near black, mean brightness ${Math.round(s.meanLum || 0)} of 255`, { value: s.nearBlackShare, meanLum: s.meanLum });
    if (PT.blackRun >= 3 && PT.draws > 5) trip('black-frame', `the picture stayed ${Math.round(s.nearBlackShare * 100)}% black for three drawn frames`, { value: s.nearBlackShare });
  }
  function afterDraw(ms) {
    PT.draws++;
    PT.drawMs.push(ms);
    if (PT.drawMs.length > 100000) PT.drawMs.splice(0, 50000);
    const lg = L(), G = lg && lg.G; if (!G || !G.tom || !G.story || G.story.phase !== 'play') return;
    if (!PT.looked && G.car && findCab()) PT.install();
    const d = { cabY: null, frankY: null, cam: cameraNow(), step: PT.steps };
    const ws = G.tom.inCar ? cabWheelsDrawn() : null;
    if (ws) {
      d.cabY = ws.reduce((a, w) => a + w.y, 0) / 4;
      if (G.lab && G.lab.drive) {
        let worst = null, above = 0, none = 0;
        for (const w of ws) {
          const g = groundAtWorld(w.x, w.z, w.y + 2.5);
          if (!g) { none++; continue; }
          if (!worst || g.y - w.y > worst.under) worst = { under: g.y - w.y, mesh: g.mesh, x: w.x, z: w.z };
          if (w.y - g.y > PT.cfg.floatTolM) above++;
        }
        if (worst && worst.under > PT.cfg.groundTolM) trip('cab-under-ground', `a wheel of the cab is ${worst.under.toFixed(2)} m under the drawn ground (${worst.mesh})`, { value: worst.under, x: worst.x, y: -(worst.z - PT.offZ), drawn: true });
        if (above === 4) trip('cab-floating', `all four wheels of the cab are over ${PT.cfg.floatTolM} m above the drawn ground`, { x: G.car.x, y: G.car.z });
        if (none === 4) trip('cab-off-ground', 'no drawn ground at all under the cab', { x: G.car.x, y: G.car.z });
      }
    }
    if (!G.tom.inCar && G.tom.space === 'street') {
      const f = findFrank();
      if (f) {
        const p = f.getWorldPosition(new lg.THREE.Vector3()); d.frankY = p.y;
        const g = groundAtWorld(p.x, p.z, p.y + 1.2);
        if (g && g.y - p.y > PT.cfg.groundTolM) trip('frank-under-ground', `Frank's feet are ${(g.y - p.y).toFixed(2)} m under the drawn ground (${g.mesh})`, { value: g.y - p.y, x: G.tom.x, y: G.tom.z });
        else if (g && p.y - g.y > PT.cfg.floatTolM && !G.tom.climb) trip('frank-floating', `Frank's feet are ${(p.y - g.y).toFixed(2)} m above the drawn ground`, { value: p.y - g.y, x: G.tom.x, y: G.tom.z });
      }
    }
    const l = PT.lastDraw;
    if (l && l.step !== d.step) {
      if (d.cabY != null && l.cabY != null && Math.abs(d.cabY - l.cabY) > PT.cfg.jumpM) trip('height-jump', `the cab's drawn height jumped ${(d.cabY - l.cabY).toFixed(2)} m between two frames`, { value: d.cabY - l.cabY });
      if (d.frankY != null && l.frankY != null && Math.abs(d.frankY - l.frankY) > PT.cfg.jumpM && Math.abs(d.frankY - l.frankY) > 0.5 * Math.hypot(G.tom.x - (l.fx || 0), G.tom.z - (l.fy || 0))) trip('height-jump', `Frank's drawn height jumped ${(d.frankY - l.frankY).toFixed(2)} m between two frames`, { value: d.frankY - l.frankY, x: G.tom.x, y: G.tom.z });

    }
    // the camera inside a solid of the map, below roof height
    if (d.cam && G.tom.space === 'street') { const my = -(d.cam.z - PT.offZ); const what = PT.solidAt(d.cam.x, my, 0, d.cam.y); if (what) trip('camera-in-solid', `the camera stands inside ${what}`, { x: d.cam.x, y: my }); }
    d.fx = G.tom.x; d.fy = G.tom.z;
    PT.lastDraw = d;
    wordsCheck();
  }
  PT.wordsCheck = wordsCheck;
  window.requestAnimationFrame = function (cb) {
    return rafOrig((ts) => {
      const t0 = now();
      const r = cb(ts);
      const ms = now() - t0;
      try { const f = PT.gl; if (PT.frameSeen === undefined) PT.frameSeen = f; else if (f - PT.frameSeen > 20) { PT.frameSeen = f; readBlack(); afterDraw(ms); } } catch (err) { trip('probe-error', String(err && err.message || err).slice(0, 200)); }
      return r;
    });
  };
  PT.afterTick = () => { try { const f = PT.gl; if (PT.frameSeen !== undefined && f - PT.frameSeen > 20) { PT.frameSeen = f; afterDraw(0); } } catch (err) { trip('probe-error', String(err && err.message || err).slice(0, 200)); } const x = PT.trips; PT.trips = []; return x; };
  PT.peekFrame = () => PT.gl;
  // ---------- film at true speed ----------
  // The game moves its people by the time since its last drawn frame, 0.05 s at most. Drawn three times a second on a
  // slow renderer, a man's legs then run at a sixth of their speed: the first two players of 21 Dec, and the clips of
  // the trial that day, saw him "slide like a statue", which was this tool's doing and not the game's. On film the
  // page's frame clock is the tool's own: PT.pump(ms) runs one frame of the game that much later, and with `draw`
  // false every step of the frame is done but the GPU's drawing, so the frames between two pictures cost little.
  PT.film = null;
  PT.filmOn = () => {
    if (PT.film) return true;
    const real = performance.now.bind(performance);
    PT.film = { v: real(), q: [], id: 0 };
    window.LEDGER_NORENDER = false;
    window.requestAnimationFrame = (cb) => { PT.film.q.push(cb); return ++PT.film.id; };
    performance.now = () => PT.film.v - 1e5; // far enough back that the stepped clock's rest between drawn frames never holds a frame
    // the last real frames may take seconds on a slow renderer: the tool's clock starts past them, or the game, whose last
    // frame is then in this clock's future, rests through the first film frames
    return new Promise((ok) => rafOrig(() => rafOrig(() => { PT.film.v = real() + 2000; PT.settle(); ok(PT.film.q.length); })));
  };
  // One frame of the game. On the stepped clock the game rests for up to 0.8 s of its frame clock after a drawn frame
  // (tech.stepped_clock_draw_gap_ms, idle_draw_ms), and moves its people by the frame clock, 0.05 s at most a frame. So
  // the clock takes a hair's step (the rest frame, which draws and moves nothing), then a leap past the rest, which the
  // game's own cap makes 0.05 s: three logic steps, the length of the frame every caller ticks by.
  PT.turn = (ms) => { const F = PT.film; F.v += ms; const q = F.q; F.q = []; for (const cb of q) cb(F.v); return q.length; };
  // Every film frame starts from a game that drew in its last one (so the hair's step rests and the leap draws). At the
  // start of a film it may have drawn long ago or a moment ago: frames are run undrawn until one has drawn.
  PT.settle = () => { PT.glSkip = true; try { for (let i = 0; i < 4; i++) { const a = PT.glAsked; PT.turn(1000); if (PT.glAsked - a > 20) return; } } finally { PT.glSkip = false; } };
  PT.pump = (draw) => {
    PT.glSkip = true; let g = 0;
    try { PT.turn(0.01); PT.glSkip = !draw; g = PT.gl; PT.turn(1000); } finally { PT.glSkip = false; }
    if (draw) { try { readBlack(); afterDraw(0); } catch (err) { trip('probe-error', String(err && err.message || err).slice(0, 200)); } }
    return PT.gl - g;
  };

  // ---------- the readout a judge sees beside a picture ----------
  // the drawn ground under a place on the map: its height, or null where nothing is drawn to stand on (the edge of the world)
  PT.groundUnder = (x, y, below) => { const g = groundAtWorld(x, wz(y), below == null ? Infinity : below); return g ? +g.y.toFixed(3) : null; };
  PT.readout = () => {
    const lg = L(), G = lg && lg.G; if (!G) return {};
    const t = G.tom, c = G.car, s = PT.screen();
    const r = (v, n = 1) => (fin(v) ? +v.toFixed(n) : v);
    return {
      step: PT.steps, inCar: !!t.inCar, space: t.space,
      cab: c ? { x: r(c.x), y: r(c.z), headingDeg: r((c.ang * 180) / Math.PI, 0), speedMph: r(c.v / 0.44704, 0) } : null,
      frank: { x: r(t.x), y: r(t.z), headingDeg: r((t.ang * 180) / Math.PI, 0), speed: r(t.v) },
      camera: { orbitDeg: r((PT.orbit.rel * 180) / Math.PI, 0), dist: r(PT.orbit.dist), up: r(PT.orbit.camUp) },
      device: PT.device,
      prompts: (s.prompts || []).map((p) => (p.control ? '[' + p.control + '] ' : '') + p.text),
      panels: (s.panels || []).map((p) => ((p.title || '') + ': ' + (p.text || '')).slice(0, 160)),
      subtitles: (s.subtitles || []).map((x) => x.text.slice(0, 120)),
      lab: G.lab && G.lab.drill ? { drill: G.lab.drill.name, done: !!G.lab.done } : null,
    };
  };
  // ---------- a planted fault (the proof that the judge's chain reports what it is shown) ----------
  PT.plantFault = (text) => {
    const d = document.createElement('div');
    d.setAttribute('data-door', 'prompt');
    d.style.cssText = 'position:fixed;left:40%;top:45%;padding:18px 26px;background:#ff00ff;color:#000;font:bold 28px monospace;z-index:99999';
    d.innerHTML = '<kbd data-door="key">?</kbd>' + text;
    document.body.appendChild(d);
    PT.plant = text;
  };
})();
