// The harness's own screen() and mix() (BUILD-METHOD 4.12; TECH-PLAN 8). Injected into the page before
// the game loads (harness/door-record.mjs installReads), so it sees every render call and every sound
// from the first frame. It never asks the game what it drew or played:
//   - words come from the page as drawn: only elements a player can see (laid out, inside the frame,
//     not transparent, not hidden) count, read with innerText;
//   - people come from the skinned meshes the renderer was actually handed, their head bone projected
//     through the camera it was handed, and facesCamera from that head bone's own axis (never the mind);
//   - nearBlackShare is the share of near-black pixels in a 64 by 36 read-back of the drawn canvas;
//   - a sound is in mix() only while its own output, at the last point of the audio graph that carries
//     only that sound, holds energy above the floor; heardMs is how long it has done so without a break.
// The game's part is two calls: window.__ledgerReads.attach(renderer) once, after making its three.js
// renderer, and naming each sound source (source.ledgerSound = 'door.creak'). Everything else is
// measured here. Frozen with harness/: only a verifier amends it, with an audit line.
// Amended 9 Dec 2026 by verifier hb-20261208-2343-verify for A4a's fixed cameras (audit line in build/DECISIONS.md):
//   - view({eye, look, fovDeg}) draws the scene the game last handed its renderer from a fixed camera the harness
//     places, in map.json's frame (x east, y north, z up, metres; to the drawn world, right-handed with y up:
//     world x = map x, world y = map z, world z = minus map y, so north is world -z and the map is not mirrored;
//     amended 9 Dec 2026 by hb-20261209-0143-verify, B-070's flag); view(null) gives the game's own camera back. It changes no
//     game state: it swaps only the camera handed to the attached renderer's render call.
//   - drawn({outline, minTop, maxSpan, centreGrow}) reads the visible meshes of the world scene (skinned people left
//     out): the share of a 1 m grid over the outline (map frame) covered by the world bounds of meshes whose top is
//     at least minTop m, no wider than maxSpan m, and whose centre lies within the outline's bounds grown by
//     centreGrow m.
//   - doors() lists the visible objects the game marks as doors (object.userData.ledgerDoor = the whitelist id),
//     each with its world centre in map frame. Marking each door so is the game's third part, from A4a on.
(() => {
  if (window.__ledgerReads) return;
  const CONFIG = {
    floorDb: -60,            // a sound below this at its last own node is not heard
    sampleMs: 20,            // how often the sound sampler measures
    keepMs: 500,             // an ended or broken sound stays listed this long, so a 4 a second log never misses it
    blackLevel: 24,          // a pixel is near-black when its brightest channel is at or under this (0 to 255)
    blackEveryFrames: 6,     // read back the canvas every sixth drawn frame
    headBone: [/^(mixamorig:?)?head$/i, /head(?!top|_end|end|front)/i],
    headForward: [0, 0, 1],  // the head bone's local axis that points out of the face (the rigs in use)
    facesCos: 0.5,           // facing within 60 degrees of the camera counts as facing it
    labelReach: 0.12,        // a drawn name belongs to the nearest drawn head within this screen distance
  };
  // Keep our own handles on the timers, so a game that replaces them cannot starve the sampler.
  const setIntervalOrig = window.setInterval.bind(window);
  const nowOrig = performance.now.bind(performance);
  const rafOrig = window.requestAnimationFrame ? window.requestAnimationFrame.bind(window) : null;

  // ---------- drawn frames ----------
  const st = { frame: 0, renders: new Map(), canvas: null, black: 1, blackFrame: -1, pendingRead: false, view: null };
  function readBlack() {
    st.pendingRead = false;
    const c = st.canvas;
    if (!c || !c.width || !c.height) { st.black = 1; return; }
    try {
      const small = document.createElement('canvas'); small.width = 64; small.height = 36;
      const g = small.getContext('2d', { willReadFrequently: true });
      g.drawImage(c, 0, 0, 64, 36);
      const d = g.getImageData(0, 0, 64, 36).data;
      let dark = 0;
      for (let i = 0; i < d.length; i += 4) if (Math.max(d[i], d[i + 1], d[i + 2]) <= CONFIG.blackLevel) dark++;
      st.black = dark / (64 * 36); st.blackFrame = st.frame;
    } catch (e) { st.black = 1; }
  }
  function attach(renderer) {
    if (!renderer || typeof renderer.render !== 'function' || renderer.__ledgerAttached) return false;
    const orig = renderer.render;
    renderer.__ledgerAttached = true;
    st.canvas = renderer.domElement || null;
    renderer.render = function (scene, camera) {
      if (st.view && camera && camera.isPerspectiveCamera && typeof camera.clone === 'function') {
        const v = st.view, c = camera.clone();
        c.fov = v.fovDeg; c.near = 0.1; c.far = Math.max(camera.far || 0, 2000);
        c.position.set(v.eye[0], v.eye[2], -v.eye[1]); c.up.set(0, 1, 0); c.lookAt(v.look[0], v.look[2], -v.look[1]);
        c.updateProjectionMatrix(); c.updateMatrixWorld(true);
        camera = c; arguments[1] = c;
      }
      const r = orig.apply(this, arguments);
      st.renders.set(scene, { camera, t: nowOrig(), frame: st.frame });
      if (!st.pendingRead && (st.blackFrame < 0 || st.frame - st.blackFrame >= CONFIG.blackEveryFrames)) {
        st.pendingRead = true;
        queueMicrotask(readBlack); // same task as the render: the drawing buffer is still whole
      }
      return r;
    };
    return true;
  }
  if (rafOrig) { const tickFrame = () => { st.frame++; rafOrig(tickFrame); }; rafOrig(tickFrame); }

  // ---------- words as drawn ----------
  const vw = () => window.innerWidth || 1, vh = () => window.innerHeight || 1;
  function seen(el) {
    if (!el || !el.isConnected) return false;
    if (el.checkVisibility && !el.checkVisibility({ opacityProperty: true, visibilityProperty: true, contentVisibilityAuto: true })) return false;
    let op = 1;
    for (let e = el; e && e.nodeType === 1; e = e.parentElement) {
      const cs = getComputedStyle(e);
      if (cs.display === 'none' || cs.visibility === 'hidden') return false;
      op *= parseFloat(cs.opacity || '1');
    }
    if (op < 0.05) return false;
    const cs = getComputedStyle(el);
    const m = /rgba?\(([^)]+)\)/.exec(cs.color || '');
    if (m) { const p = m[1].split(',').map(Number); if (p.length === 4 && p[3] < 0.05) return false; }
    if (parseFloat(cs.fontSize || '16') < 6) return false;
    const r = el.getBoundingClientRect();
    if (r.width < 1 || r.height < 1) return false;
    if (r.right <= 0 || r.bottom <= 0 || r.left >= vw() || r.top >= vh()) return false;
    return true;
  }
  const words = (el) => (el && seen(el) ? (el.innerText || '').replace(/\s+/g, ' ').trim() : '');
  const all = (sel) => Array.from(document.querySelectorAll(sel)).filter(seen);
  function readWords() {
    const subtitles = all('[data-door="subtitle"]').map((el) => {
      const sp = el.querySelector('[data-door="speaker"]');
      const ln = el.querySelector('[data-door="line"]');
      const speaker = words(sp) || null;
      let text = ln ? words(ln) : words(el);
      if (!ln && speaker && text.startsWith(speaker)) text = text.slice(speaker.length).replace(/^[\s:]+/, '');
      return { speaker: speaker ? speaker.slice(0, 80) : null, text: text.slice(0, 2000) };
    }).filter((s) => s.text).slice(0, 8);
    const prompts = all('[data-door="prompt"]').map((el) => {
      const k = el.querySelector('[data-door="key"]');
      const control = words(k);
      let text = words(el);
      if (control && text.startsWith(control)) text = text.slice(control.length).trim();
      return { control: control.slice(0, 40), text: text.slice(0, 2000) };
    }).filter((p) => p.text).slice(0, 12);
    const panels = all('[data-door="panel"]').map((el) => {
      const t = el.querySelector('[data-door="title"]');
      const title = words(t);
      let text = words(el);
      if (title && text.startsWith(title)) text = text.slice(title.length).trim();
      return title ? { title: title.slice(0, 200), text: text.slice(0, 20000) } : { text: text.slice(0, 20000) };
    }).filter((p) => p.text || p.title).slice(0, 8);
    const ledgerOpen = all('[data-door="ledger"]').length > 0;
    const labels = all('[data-door="label"]').map((el) => {
      const r = el.getBoundingClientRect();
      return { text: words(el), x: (r.left + r.width / 2) / vw(), y: (r.top + r.height / 2) / vh(), used: false };
    }).filter((l) => l.text);
    return { subtitles, prompts, panels, ledgerOpen, labels };
  }

  // ---------- people as drawn ----------
  function headOf(mesh) {
    const bones = (mesh.skeleton && mesh.skeleton.bones) || [];
    for (const re of CONFIG.headBone) { const b = bones.find((x) => re.test(x.name || '')); if (b) return b; }
    return null;
  }
  function shown(o) { for (let e = o; e; e = e.parent) if (e.visible === false) return false; return true; }
  function project(cam, x, y, z) {
    const v = cam.matrixWorldInverse.elements, p = cam.projectionMatrix.elements;
    const ex = v[0] * x + v[4] * y + v[8] * z + v[12], ey = v[1] * x + v[5] * y + v[9] * z + v[13];
    const ez = v[2] * x + v[6] * y + v[10] * z + v[14], ew = v[3] * x + v[7] * y + v[11] * z + v[15];
    const cx = p[0] * ex + p[4] * ey + p[8] * ez + p[12] * ew, cy = p[1] * ex + p[5] * ey + p[9] * ez + p[13] * ew;
    const cz = p[2] * ex + p[6] * ey + p[10] * ez + p[14] * ew, cw = p[3] * ex + p[7] * ey + p[11] * ez + p[15] * ew;
    if (cw <= 1e-6) return null;
    const nx = cx / cw, ny = cy / cw, nz = cz / cw;
    if (nx < -1 || nx > 1 || ny < -1 || ny > 1 || nz < -1 || nz > 1) return null;
    return { x: (nx + 1) / 2, y: (1 - ny) / 2 };
  }
  function readPeople(labels) {
    const people = [];
    const now = nowOrig();
    for (const [scene, r] of st.renders) {
      if (now - r.t > 1000) continue; // not drawn in the last second: not on screen (skipped, never deleted: amended 15 Dec 2026, hb-20261215-1013-verify; a delete here took the world scene from camera() and boxes() when a stepped frame on a loaded machine came over a real second apart)
      const cam = r.camera; if (!cam || !cam.matrixWorldInverse || !cam.projectionMatrix) continue;
      const cw = cam.matrixWorld.elements, camPos = [cw[12], cw[13], cw[14]];
      const seenMeshes = new Set();
      scene.traverse((o) => {
        if (!o.isSkinnedMesh || !shown(o)) return;
        const head = headOf(o); if (!head || seenMeshes.has(head)) return;
        seenMeshes.add(head);
        const m = head.matrixWorld.elements, hp = [m[12], m[13], m[14]];
        const at = project(cam, hp[0], hp[1], hp[2]); if (!at) return;
        const f = CONFIG.headForward;
        let fx = m[0] * f[0] + m[4] * f[1] + m[8] * f[2], fy = m[1] * f[0] + m[5] * f[1] + m[9] * f[2], fz = m[2] * f[0] + m[6] * f[1] + m[10] * f[2];
        let tx = camPos[0] - hp[0], ty = camPos[1] - hp[1], tz = camPos[2] - hp[2];
        const fl = Math.hypot(fx, fy, fz) || 1, tl = Math.hypot(tx, ty, tz) || 1;
        const facesCamera = (fx * tx + fy * ty + fz * tz) / (fl * tl) >= CONFIG.facesCos;
        people.push({ label: null, at: { x: +at.x.toFixed(4), y: +at.y.toFixed(4) }, facesCamera });
      });
    }
    // Each drawn name goes to the nearest drawn head within reach; a person with no drawn name keeps null.
    for (const l of labels) {
      let best = null, bd = CONFIG.labelReach;
      for (const p of people) { if (p.label !== null) continue; const d = Math.hypot(p.at.x - l.x, p.at.y - l.y); if (d <= bd) { bd = d; best = p; } }
      if (best) best.label = l.text.slice(0, 80);
    }
    return people.slice(0, 200);
  }

  // ---------- the fixed camera and the scene as drawn (A4a) ----------
  function view(spec) {
    if (spec == null) { st.view = null; return { ok: true, view: null }; }
    const num3 = (a) => Array.isArray(a) && a.length === 3 && a.every((n) => Number.isFinite(n));
    if (!num3(spec.eye) || !num3(spec.look)) return { ok: false, error: 'view needs eye and look as [x, y, z] in map frame' };
    st.view = { eye: spec.eye.slice(), look: spec.look.slice(), fovDeg: Number.isFinite(spec.fovDeg) ? spec.fovDeg : 50 };
    return { ok: true, view: st.view, attached: !!st.canvas };
  }
  // The world scene: of the scenes the renderer has been handed (the stepped clock draws only when stepped, so no age
  // limit), the one drawn through a perspective camera with the most objects (a post-processing pass draws its own
  // small scene through an orthographic camera, last).
  function worldScene() {
    let best = null, bn = -1;
    for (const [scene, r] of st.renders) {
      if (!r.camera || !r.camera.isPerspectiveCamera) continue;
      let n = 0; scene.traverse(() => { n++; });
      if (n > bn) { bn = n; best = scene; }
    }
    return best;
  }
  function meshBoxes() {
    const out = [];
    const scene = worldScene();
    if (!scene) return null;
    scene.updateMatrixWorld(true);
    scene.traverse((o) => {
      if (!o.isMesh || o.isSkinnedMesh || !shown(o) || !o.geometry) return;
      const g = o.geometry; if (!g.boundingBox && g.computeBoundingBox) g.computeBoundingBox();
      const b = g.boundingBox; if (!b) return;
      const e = o.matrixWorld.elements; let lo = [Infinity, Infinity, Infinity], hi = [-Infinity, -Infinity, -Infinity];
      for (const x of [b.min.x, b.max.x]) for (const y of [b.min.y, b.max.y]) for (const z of [b.min.z, b.max.z]) {
        const w = [e[0] * x + e[4] * y + e[8] * z + e[12], e[1] * x + e[5] * y + e[9] * z + e[13], e[2] * x + e[6] * y + e[10] * z + e[14]];
        for (let i = 0; i < 3; i++) { lo[i] = Math.min(lo[i], w[i]); hi[i] = Math.max(hi[i], w[i]); }
      }
      if (!lo.every(Number.isFinite) || !hi.every(Number.isFinite)) return;
      // map frame: x = world x, y = minus world z, z = world y
      out.push({ x0: lo[0], x1: hi[0], y0: -hi[2], y1: -lo[2], z0: lo[1], top: hi[1], span: Math.max(hi[0] - lo[0], hi[2] - lo[2]) });
    });
    return out;
  }
  function inPoly(pt, poly) {
    let c = false;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const [xi, yi] = poly[i], [xj, yj] = poly[j];
      if ((yi > pt[1]) !== (yj > pt[1]) && pt[0] < ((xj - xi) * (pt[1] - yi)) / (yj - yi) + xi) c = !c;
    }
    return c;
  }
  function drawn(spec) {
    const boxes = meshBoxes();
    if (!boxes) return { ok: false, error: 'no scene drawn through an attached renderer', share: 0, cells: 0 };
    const poly = spec && spec.outline, minTop = spec && Number.isFinite(spec.minTop) ? spec.minTop : -Infinity;
    const maxSpan = spec && Number.isFinite(spec.maxSpan) ? spec.maxSpan : Infinity;
    if (!Array.isArray(poly) || poly.length < 3) return { ok: false, error: 'drawn needs an outline', share: 0, cells: 0 };
    const xs = poly.map((p) => p[0]), ys = poly.map((p) => p[1]);
    let cells = 0, hit = 0;
    // centreGrow: only meshes whose own centre lies within the outline's bounds grown by this many metres count, so
    // a building drawn off its plot, or a neighbour's or the ground's, never covers it
    const g = spec && Number.isFinite(spec.centreGrow) ? spec.centreGrow : Infinity;
    const bx0 = Math.min(...xs) - g, bx1 = Math.max(...xs) + g, by0 = Math.min(...ys) - g, by1 = Math.max(...ys) + g;
    const use = boxes.filter((b) => { const cx = (b.x0 + b.x1) / 2, cy = (b.y0 + b.y1) / 2; return b.top >= minTop && b.span <= maxSpan && cx >= bx0 && cx <= bx1 && cy >= by0 && cy <= by1; });
    for (let x = Math.min(...xs) + 0.5; x < Math.max(...xs); x += 1) for (let y = Math.min(...ys) + 0.5; y < Math.max(...ys); y += 1) {
      if (!inPoly([x, y], poly)) continue;
      cells++;
      if (use.some((b) => x >= b.x0 && x <= b.x1 && y >= b.y0 && y <= b.y1)) hit++;
    }
    return { ok: true, share: cells ? +(hit / cells).toFixed(4) : 0, cells, meshes: boxes.length };
  }
  function doors() {
    const scene = worldScene();
    if (!scene) return { ok: false, error: 'no scene drawn through an attached renderer', doors: [] };
    const list = [];
    scene.updateMatrixWorld(true);
    scene.traverse((o) => {
      const id = o.userData && o.userData.ledgerDoor; if (!id || !shown(o)) return;
      const e = o.matrixWorld.elements;
      list.push({ id: String(id).slice(0, 64), x: +e[12].toFixed(3), y: +(-e[14]).toFixed(3), z: +e[13].toFixed(3) });
    });
    return { ok: true, doors: list.slice(0, 2000) };
  }

  function screen() {
    const w = readWords();
    return {
      frame: st.frame, subtitles: w.subtitles, prompts: w.prompts, panels: w.panels, ledgerOpen: w.ledgerOpen,
      people: readPeople(w.labels), nearBlackShare: +Math.min(1, Math.max(0, st.black)).toFixed(4),
    };
  }

  // ---------- sounds as played ----------
  const A = window.AudioNode, edges = new Map(), sources = new Set(), taps = new Map(), harnessNodes = new WeakSet();
  const isDest = (n) => typeof AudioDestinationNode !== 'undefined' && n instanceof AudioDestinationNode;
  const isSource = (n) => (typeof AudioScheduledSourceNode !== 'undefined' && n instanceof AudioScheduledSourceNode) ||
    (typeof MediaElementAudioSourceNode !== 'undefined' && n instanceof MediaElementAudioSourceNode) ||
    (typeof MediaStreamAudioSourceNode !== 'undefined' && n instanceof MediaStreamAudioSourceNode);
  const heard = new Map(); // source -> {name, heardMs, levelDb, lastAbove, startedAbove}
  if (A && A.prototype.connect) {
    const connectOrig = A.prototype.connect, disconnectOrig = A.prototype.disconnect;
    function tap(node) {
      if (taps.has(node)) return taps.get(node);
      const ctx = node.context;
      const an = ctx.createAnalyser(); an.fftSize = 1024;
      const sink = ctx.createGain(); sink.gain.value = 0; // keeps the analyser pulled, adds nothing to the mix
      harnessNodes.add(an); harnessNodes.add(sink);
      connectOrig.call(node, an); connectOrig.call(an, sink); connectOrig.call(sink, ctx.destination);
      const t = { an, buf: new Float32Array(an.fftSize) };
      taps.set(node, t); return t;
    }
    A.prototype.connect = function (dest, ...rest) {
      const r = connectOrig.call(this, dest, ...rest);
      if (!harnessNodes.has(this) && dest instanceof A) {
        if (!edges.has(this)) edges.set(this, new Set());
        edges.get(this).add(dest);
        if (isSource(this)) { sources.add(this); this.addEventListener && this.addEventListener('ended', () => { this.__ledgerEnded = nowOrig(); }); }
        tap(this); if (!isDest(dest)) tap(dest);
      }
      return r;
    };
    A.prototype.disconnect = function (dest, ...rest) {
      if (!harnessNodes.has(this)) {
        if (dest instanceof A) { const s = edges.get(this); if (s) s.delete(dest); }
        else if (dest === undefined) edges.delete(this);
      }
      // A full disconnect also drops the harness tap; put it back so the level stays measurable.
      const r = disconnectOrig.call(this, dest, ...rest);
      if (dest === undefined && taps.has(this) && !harnessNodes.has(this)) { const t = taps.get(this); connectOrig.call(this, t.an); }
      return r;
    };
  }
  function down(n) { return edges.get(n) || new Set(); }
  function reachesDest(n, seenSet = new Set()) {
    if (isDest(n)) return true; if (seenSet.has(n)) return false; seenSet.add(n);
    for (const d of down(n)) if (reachesDest(d, seenSet)) return true;
    return false;
  }
  function upstreamSources(target) {
    const out = new Set();
    for (const s of sources) {
      const stack = [s], seenSet = new Set();
      while (stack.length) { const n = stack.pop(); if (n === target) { out.add(s); break; } if (seenSet.has(n)) continue; seenSet.add(n); for (const d of down(n)) stack.push(d); }
    }
    return out;
  }
  function levelDb(node) {
    const t = taps.get(node); if (!t) return -Infinity;
    t.an.getFloatTimeDomainData(t.buf);
    let s = 0; for (let i = 0; i < t.buf.length; i++) s += t.buf[i] * t.buf[i];
    const rms = Math.sqrt(s / t.buf.length);
    return rms > 0 ? 20 * Math.log10(rms) : -Infinity;
  }
  // A sound's level at the listener: the power summed over the last nodes on its way out that carry it alone
  // (past them it is mixed with others). Gains, panners and filters on its own path are all counted.
  function soundLevel(src) {
    if (!reachesDest(src)) return -Infinity;
    const own = new Set(), stack = [src], seenSet = new Set(), frontier = [];
    while (stack.length) {
      const n = stack.pop(); if (seenSet.has(n) || isDest(n)) continue; seenSet.add(n);
      const up = upstreamSources(n);
      if (up.size === 1 && up.has(src)) { own.add(n); for (const d of down(n)) stack.push(d); }
    }
    for (const n of own) { let edge = false; for (const d of down(n)) if (!own.has(d) && reachesDest(d)) edge = true; if (edge) frontier.push(n); }
    let p = 0; for (const n of frontier) { const db = levelDb(n); if (db > -Infinity) p += Math.pow(10, db / 10); }
    return p > 0 ? 10 * Math.log10(p) : -Infinity;
  }
  let lastSample = nowOrig();
  function sample() {
    const now = nowOrig(), dt = now - lastSample; lastSample = now;
    for (const s of sources) {
      const db = s.__ledgerEnded ? -Infinity : soundLevel(s);
      let h = heard.get(s);
      if (db > CONFIG.floorDb) {
        if (!h || h.lastAbove < now - CONFIG.sampleMs * 3) h = { heardMs: 0, levelDb: db, lastAbove: now };
        else { h.heardMs += dt; h.levelDb = db; h.lastAbove = now; }
        heard.set(s, h);
      } else if (h && now - h.lastAbove > CONFIG.keepMs) heard.delete(s);
      if (s.__ledgerEnded && now - s.__ledgerEnded > CONFIG.keepMs + 100) { sources.delete(s); heard.delete(s); edges.delete(s); }
    }
  }
  setIntervalOrig(sample, CONFIG.sampleMs);
  const soundName = (s) => {
    const n = s.ledgerSound || (s.buffer && s.buffer.ledgerSound) || (s.mediaElement && s.mediaElement.dataset && s.mediaElement.dataset.ledgerSound) || 'unnamed';
    return String(n).toLowerCase().replace(/[^a-z0-9_.-]/g, '_').slice(0, 80) || 'unnamed';
  };
  // ---------- the game's own camera and the solid meshes (A4: the camera never enters a wall, body or car) ----------
  // camera(): where the world scene was last drawn from, in map frame (x east, y north, z up), with the frame it was
  // drawn in; null before any world drawing. A fixed view(spec) camera is the harness's, never reported here.
  function camera() {
    const scene = worldScene();
    if (!scene) return { ok: false, error: 'no scene drawn through an attached renderer' };
    const r = st.renders.get(scene);
    const c = r && r.camera;
    if (!c || !c.isPerspectiveCamera) return { ok: false, error: 'no perspective camera drew the world' };
    if (st.view) return { ok: false, error: 'a fixed harness view is in place (view(null) first)' };
    c.updateMatrixWorld(true);
    const e = c.matrixWorld.elements;
    return { ok: true, x: +e[12].toFixed(3), y: +(-e[14]).toFixed(3), z: +e[13].toFixed(3), frame: r.frame, fovDeg: c.fov };
  }
  // boxes(): the world boxes of the shown, unskinned meshes (as drawn() counts them), map frame, at most 20,000.
  function boxes() {
    const b = meshBoxes();
    if (!b) return { ok: false, error: 'no scene drawn through an attached renderer', boxes: [] };
    return { ok: true, boxes: b.slice(0, 20000).map((m) => ({ x0: +m.x0.toFixed(3), x1: +m.x1.toFixed(3), y0: +m.y0.toFixed(3), y1: +m.y1.toFixed(3), z0: +m.z0.toFixed(3), top: +m.top.toFixed(3), span: +m.span.toFixed(3) })) };
  }

  function mix() {
    const sounds = [];
    for (const [s, h] of heard) sounds.push({ name: soundName(s), levelDb: +Math.max(-120, Math.min(20, h.levelDb)).toFixed(1), heardMs: Math.round(h.heardMs) });
    return { frame: st.frame, sounds: sounds.slice(0, 128) };
  }

  Object.defineProperty(window, '__ledgerReads', {
    value: Object.freeze({ attach, screen, mix, view, drawn, doors, camera, boxes, config: Object.freeze({ ...CONFIG }) }), writable: false, configurable: false,
  });
})();
