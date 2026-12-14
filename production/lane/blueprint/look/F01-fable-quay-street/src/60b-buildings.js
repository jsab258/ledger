// ---------------------------------------------------------------------------------------------------------
// The fronts. One generator builds a terrace unit on its plot from the kit's measures: a carcass with real
// reveals, sash windows, a door or a timber shopfront, a slate roof laid in courses, gutter, downpipe and stack.
// Each unit is built in its own frame: x along the front (left to right seen from the street), y into the
// building, z up from its floor.
// ---------------------------------------------------------------------------------------------------------
const CREAM = hex('#e4dfcf'), SASH_WHITE = hex('#e6e2d6'), LEAD = hex('#5b6066'), TERRACOTTA = hex('#9a5236'), BUFFPOT = hex('#b59a6c'), BRASS = hex('#9c7a32');
const SMOKES = [];   // pots with a fire under them: where each one's smoke starts (map frame)
const DOOR_COLOURS = ['#27402f', '#5a1f1a', '#1d2a5c', '#3b2a1c', '#15181a', '#6b6b61', '#7a2a24', '#1f4a55'];
// a wall in the plane y = 0 facing the street, from x 0 to w and z0 to z1, with holes cut; each hole gets reveals
function wallHoles(B, m, w, z0, z1, holes, col, x0 = 0) {
  const xs = [x0, w], zs = [z0, z1];
  for (const h of holes) { xs.push(clamp(h.u0, x0, w), clamp(h.u1, x0, w)); zs.push(clamp(h.z0, z0, z1), clamp(h.z1, z0, z1)); }
  const ux = [...new Set(xs.map((v) => +v.toFixed(4)))].sort((a, b) => a - b), uz = [...new Set(zs.map((v) => +v.toFixed(4)))].sort((a, b) => a - b);
  for (let j = 0; j < uz.length - 1; j++) {
    let run = null;
    for (let i = 0; i < ux.length - 1; i++) {
      const cx = (ux[i] + ux[i + 1]) / 2, cz = (uz[j] + uz[j + 1]) / 2, inHole = holes.some((h) => cx > h.u0 && cx < h.u1 && cz > h.z0 && cz < h.z1);
      if (!inHole) { if (run === null) run = ux[i]; }
      if ((inHole || i === ux.length - 2) && run !== null) { const e = inHole ? ux[i] : ux[i + 1]; B.quad(m, [run, 0, uz[j]], [e, 0, uz[j]], [e, 0, uz[j + 1]], [run, 0, uz[j + 1]], col); run = null; }
    }
  }
  for (const h of holes) {
    const r = h.r === undefined ? 0.1 : h.r; if (r <= 0) continue;
    const a = h.u0, b = h.u1, c = h.z0, d = h.z1, rc = h.rcol || col, rm = h.rm || m;
    B.quad(rm, [a, 0, c], [a, r, c], [a, r, d], [a, 0, d], rc); B.quad(rm, [b, r, c], [b, 0, c], [b, 0, d], [b, r, d], rc);
    B.quad(rm, [a, 0, d], [a, r, d], [b, r, d], [b, 0, d], rc); if (c > z0 + 0.01) B.quad(rm, [a, r, c], [a, 0, c], [b, 0, c], [b, r, c], rc);
  }
}
// what shows behind an upstairs pane: nets, curtains, a blind, a dark room. Drawn once each on the sheet.
const WIN_KINDS = 10;
function winCell(sheet, k) {
  return sheet.ask('win' + k, 128, 208, (x, w, h, r) => {
    const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#39444a'); g.addColorStop(0.45, '#161c20'); g.addColorStop(1, '#0c1012'); x.fillStyle = g; x.fillRect(0, 0, w, h);
    const net = (y0, a) => { x.fillStyle = 'rgba(214,210,196,' + a + ')'; x.fillRect(0, y0, w, h - y0); x.strokeStyle = 'rgba(160,156,142,0.5)'; x.lineWidth = 1; for (let i = 3; i < w; i += 7) { x.beginPath(); x.moveTo(i, y0); x.lineTo(i + Math.sin(i) * 2, h); x.stroke(); } x.fillStyle = 'rgba(120,116,104,0.35)'; for (let i = 0; i < w; i += 14) { x.beginPath(); x.arc(i + 7, h - 4, 7, Math.PI, 0); x.fill(); } };
    const drapes = (col, open) => { x.fillStyle = col; x.fillRect(0, 0, w * open, h); x.fillRect(w * (1 - open), 0, w * open, h); x.strokeStyle = 'rgba(0,0,0,0.25)'; x.lineWidth = 2; for (let i = 4; i < w * open; i += 9) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i, h); x.stroke(); x.beginPath(); x.moveTo(w - i, 0); x.lineTo(w - i, h); x.stroke(); } };
    if (k === 1) net(0, 0.82); else if (k === 2) net(h * 0.5, 0.85); else if (k === 3) { drapes('#7a5a48', 0.3); net(0, 0.5); } else if (k === 4) drapes('#5d6b58', 0.5);
    else if (k === 5) { x.fillStyle = '#c9c2a8'; x.fillRect(0, 0, w, h * 0.55); x.fillStyle = 'rgba(0,0,0,0.3)'; x.fillRect(0, h * 0.55 - 5, w, 5); x.strokeStyle = '#9a947e'; x.beginPath(); x.moveTo(w / 2, h * 0.55); x.lineTo(w / 2, h * 0.62); x.stroke(); }
    else if (k === 6) { drapes('#8a3a34', 0.22); x.fillStyle = 'rgba(255,214,150,0.16)'; x.fillRect(w * 0.22, 0, w * 0.56, h); }
    else if (k === 7) { net(0, 0.6); x.fillStyle = 'rgba(40,36,30,0.6)'; x.fillRect(w * 0.3, h * 0.72, w * 0.4, h * 0.2); x.fillStyle = '#7a8a5a'; x.beginPath(); x.arc(w * 0.5, h * 0.66, 16, 0, 7); x.fill(); }
    else if (k === 8) { x.fillStyle = '#8f7f5c'; x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(60,50,30,0.5)'; x.lineWidth = 2; x.strokeRect(2, 2, w - 4, h - 4); for (let i = 0; i < 40; i++) { x.fillStyle = 'rgba(70,58,36,' + r() * 0.3 + ')'; x.fillRect(r() * w, r() * h, 30 * r(), 2); } }
    else if (k === 9) { x.fillStyle = 'rgba(225,225,215,0.9)'; x.fillRect(0, 0, w, h); for (let i = 0; i < 30; i++) { x.strokeStyle = 'rgba(190,190,180,0.6)'; x.lineWidth = 6 + r() * 10; x.beginPath(); x.arc(r() * w, r() * h, 20 + r() * 40, r() * 6, r() * 6 + 2); x.stroke(); } }
    // the day's dull sky in the glass, and rain on it
    const s = x.createLinearGradient(0, 0, w, h); s.addColorStop(0, 'rgba(190,200,210,0.16)'); s.addColorStop(0.5, 'rgba(190,200,210,0.02)'); s.addColorStop(1, 'rgba(190,200,210,0.1)'); x.fillStyle = s; x.fillRect(0, 0, w, h);
  });
}
// a two over two sash in a hole whose reveal is r deep: frame, two sashes on their own planes, glass, stone sill and lintel
function sash(B, sheet, u0, z0, ww, wh, o = {}) {
  const r = o.r === undefined ? 0.1 : o.r, u1 = u0 + ww, z1 = z0 + wh, fc = o.frame || SASH_WHITE, sc = o.stone || CREAM, uv = winCell(sheet, o.kind || 0);
  B.dirt = 0.7;
  B.box('stone', u0 - 0.1, -0.055, z0 - 0.15, u1 + 0.1, r + 0.02, z0, sc, { bevel: 0.012 });
  if (o.lintel !== false) B.box('stone', u0 - 0.13, -0.022, z1, u1 + 0.13, 0.06, z1 + 0.21, sc, { bevel: 0.01 });
  if (o.simple) { B.dirt = 0.3; const U = sheet.ask('sw' + (o.kind || 0), 128, 208, (x, w, h, rr) => { x.fillStyle = '#e6e2d6'; x.fillRect(0, 0, w, h); x.fillStyle = ['#161c20', '#c9c5b6', '#5d6b58', '#8a8474'][(o.kind || 0) % 4]; for (const [px, py] of [[9, 9], [66, 9], [9, 107], [66, 107]]) x.fillRect(px, py, 53, 92); x.fillStyle = 'rgba(190,200,210,0.12)'; x.fillRect(0, 0, w, h * 0.5); });
    B.quad('glass', [u0, r, z0], [u1, r, z0], [u1, r, z1], [u0, r, z1], WHITE, [[U[0], U[1]], [U[2], U[1]], [U[2], U[3]], [U[0], U[3]]]); B.dirt = 1; return; }
  B.dirt = 0.5;
  const f = 0.05, y0 = r, mid = z0 + wh / 2;
  B.box('paint', u0, y0, z0, u0 + f, y0 + 0.11, z1, fc); B.box('paint', u1 - f, y0, z0, u1, y0 + 0.11, z1, fc); B.box('paint', u0 + f, y0, z1 - f, u1 - f, y0 + 0.11, z1, fc); B.box('paint', u0 + f, y0, z0, u1 - f, y0 + 0.13, z0 + 0.03, fc);
  const one = (za, zb, yy, v0, v1, bot) => {
    const a = u0 + f, b = u1 - f, s = 0.045;
    B.box('paint', a, yy, za, a + s, yy + 0.035, zb, fc); B.box('paint', b - s, yy, za, b, yy + 0.035, zb, fc); B.box('paint', a + s, yy, zb - s, b - s, yy + 0.035, zb, fc); B.box('paint', a + s, yy, za, b - s, yy + 0.035, za + bot, fc);
    B.box('paint', (a + b) / 2 - 0.011, yy + 0.004, za + bot, (a + b) / 2 + 0.011, yy + 0.03, zb - s, fc);
    const d = B.dirt; B.dirt = 0.15; B.quad('glass', [a + s, yy + 0.02, za + bot], [b - s, yy + 0.02, za + bot], [b - s, yy + 0.02, zb - s], [a + s, yy + 0.02, zb - s], WHITE, [[uv[0], lerp(uv[1], uv[3], v0)], [uv[2], lerp(uv[1], uv[3], v0)], [uv[2], lerp(uv[1], uv[3], v1)], [uv[0], lerp(uv[1], uv[3], v1)]]); B.dirt = d;
  };
  const lift = o.open || 0;
  one(mid - 0.02, z1 - f, y0 + 0.015, 0.5, 1, 0.045); one(z0 + 0.03 + lift, mid + 0.025 + lift, y0 + 0.058, 0, 0.5, 0.075);
  B.dirt = 1;
}
// a four panel street door in its reveal, a fanlight over it, a stone step, brass furniture
function houseDoor(B, sheet, u, o = {}) {
  const w = K['door.width_m'], h = K['door.height_m'], a = u - w / 2, b = u + w / 2, r = 0.13, col = hex(o.col || '#27402f'), fc = o.frame || SASH_WHITE;
  B.dirt = 0.6;
  B.box('paint', a, r, 0, a + 0.05, r + 0.08, h + 0.36, fc); B.box('paint', b - 0.05, r, 0, b, r + 0.08, h + 0.36, fc); B.box('paint', a + 0.05, r, h, b - 0.05, r + 0.08, h + 0.05, fc); B.box('paint', a + 0.05, r, h + 0.31, b - 0.05, r + 0.08, h + 0.36, fc);
  B.box('paint', a + 0.05, r + 0.03, 0.01, b - 0.05, r + 0.075, h, col);
  for (const [px, pz, pw, ph] of [[0.12, 0.2, 0.28, 0.62], [0.5, 0.2, 0.28, 0.62], [0.12, 0.98, 0.28, 0.84], [0.5, 0.98, 0.28, 0.84]]) B.box('paint', a + px, r + 0.018, pz, a + px + pw, r + 0.032, pz + ph, mulc(col, 0.85), { bevel: 0.006, skip: 'Y' });
  B.box('metal', u - 0.11, r + 0.022, 0.9, u + 0.11, r + 0.032, 0.95, BRASS); B.lathe('metal', b - 0.14, r + 0.005, 1.02, [[0, -0.03], [0.022, -0.022], [0.03, 0], [0.022, 0.022], [0, 0.03]], 8, BRASS);
  const uv = sheet.ask('fan' + (o.num || 0), 160, 56, (x, ww, hh) => { const g = x.createLinearGradient(0, 0, 0, hh); g.addColorStop(0, '#39444a'); g.addColorStop(1, '#12171a'); x.fillStyle = g; x.fillRect(0, 0, ww, hh); if (o.num) { x.fillStyle = 'rgba(226,214,170,0.9)'; x.font = 'bold 38px ' + F_SERIF; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(String(o.num), ww / 2, hh / 2 + 2); } });
  B.dirt = 0.15; B.quad('glass', [a + 0.05, r + 0.04, h + 0.05], [b - 0.05, r + 0.04, h + 0.05], [b - 0.05, r + 0.04, h + 0.31], [a + 0.05, r + 0.04, h + 0.31], WHITE, [[uv[0], uv[1]], [uv[2], uv[1]], [uv[2], uv[3]], [uv[0], uv[3]]]);
  B.dirt = 0.9; B.box('stone', a - 0.12, -0.3, -0.25, b + 0.12, r, 0.0, o.stone || CREAM, { bevel: 0.015 }); B.box('stone', a - 0.14, -0.024, h + 0.36, b + 0.14, 0.06, h + 0.58, o.stone || CREAM, { bevel: 0.01 });
  B.dirt = 1;
}
// the slate roof of one unit, laid in courses so every tail casts its own line; ridge tiles; lead at the verges
function roof(B, w, d, H, pitch, o = {}) {
  const t = Math.tan(pitch), ov = 0.22, cs = Math.cos(pitch), sn = Math.sin(pitch), r = rng(o.seed || 1), gauge = 0.2;
  const side = (front) => {
    const L = (d / 2 + ov) / cs, n = Math.round(L / gauge), g = L / n;
    for (let k = 0; k < n; k++) {
      const s0 = k * g, s1 = (k + 1) * g + 0.03, lift = 0.014;
      const P = (s, x, up) => { const yy = -ov + s * cs, zz = H - ov * t + s * sn; return front ? [x, yy - up * sn, zz + up * cs] : [w - x, d - yy + up * sn, zz + up * cs]; };
      const c = mulc(WHITE, 0.9 + 0.16 * r());
      B.quad('slate', P(s0, -0.04, lift), P(s0, w + 0.04, lift), P(s1, w + 0.04, 0.002), P(s1, -0.04, 0.002), c, [[0, k * gauge], [w + 0.08, k * gauge], [w + 0.08, (k + 1) * gauge], [0, (k + 1) * gauge]].map((q) => [q[0] + (o.uo || 0), q[1]]));
      B.quad('slate', P(s0, -0.04, 0), P(s0, w + 0.04, 0), P(s0, w + 0.04, lift), P(s0, -0.04, lift), mulc(c, 0.68), [[0, 0], [1, 0], [1, 0.01], [0, 0.01]]);
    }
  };
  B.dirt = 0.5; side(true); side(false);
  const rz = H + (d / 2) * t;
  // ridge tiles, half round, each a touch out of line with the next
  B.dirt = 0.8; const rc = o.ridge || hex('#3b3431');
  for (let x = 0; x < w - 0.01; x += 0.46) { const x1 = Math.min(w, x + 0.455), dz = (r() - 0.5) * 0.008; B.box('matt', x, d / 2 - 0.13, rz - 0.07 + dz, x1, d / 2 + 0.13, rz + 0.07 + dz, mulc(rc, 0.85 + 0.3 * r()), { bevel: 0.055, skip: 'z' }); }
  // the verge at each gable: a mortar fillet under the slates' edge
  for (const x of [-0.045, w + 0.005]) { B.quad('stone', [x, -ov, H - ov * t - 0.05], [x + 0.04, -ov, H - ov * t - 0.05], [x + 0.04, d / 2, rz - 0.04], [x, d / 2, rz - 0.04], mulc(CREAM, 0.6)); B.quad('stone', [x + 0.04, d + ov, H - ov * t - 0.05], [x, d + ov, H - ov * t - 0.05], [x, d / 2, rz - 0.04], [x + 0.04, d / 2, rz - 0.04], mulc(CREAM, 0.6)); }
  // eaves: a painted fascia board, a half round gutter on brackets, at the front and the back
  const gc = o.iron || IRON;
  for (const [yy, s] of [[-ov, -1], [d + ov, 1]]) {
    const ez = H - ov * t; B.dirt = 0.8;
    B.box('paint', 0, Math.min(yy, yy - s * 0.022), ez - 0.17, w, Math.max(yy, yy - s * 0.022), ez - 0.015, o.fascia || mulc(gc, 1.4));
    const gy = yy + s * 0.07, gz = ez - 0.085, pr = []; for (let i = 0; i <= 8; i++) { const a = Math.PI + (i / 8) * Math.PI; pr.push([gy + Math.cos(a) * 0.06, gz + Math.sin(a) * 0.06]); }
    for (let i = 8; i >= 0; i--) { const a = Math.PI + (i / 8) * Math.PI; pr.push([gy + Math.cos(a) * 0.052, gz + Math.sin(a) * 0.052 + 0.004]); }
    B.extrude('paint', pr, -0.02, w + 0.02, gc, { caps: false });
    for (let x = 0.3; x < w; x += 0.9) B.box('paint', x - 0.012, Math.min(yy, gy), gz - 0.07, x + 0.012, Math.max(yy, gy), gz - 0.055, gc);
  }
  B.dirt = 1;
  return rz;
}
// a downpipe from the gutter to a shoe at the ground, clipped to the wall
function downpipe(B, x, H, o = {}) {
  const c = o.col || IRON, zt = H - 0.22 * Math.tan(K['roof.pitch_deg'] * RAD) - 0.14, zb = o.zb === undefined ? 0.12 : o.zb;
  B.dirt = 0.9; B.g0 = zb - 0.12;
  B.tube('paint', [[x, -0.29, zt + 0.02], [x, -0.29, zt - 0.06], [x, -0.06, zt - 0.3], [x, -0.06, zb + 0.12], [x, -0.14, zb]], 0.036, 8, c);
  B.cyl('paint', x, -0.29, zt - 0.04, zt + 0.03, 0.05, 0.062, 8, c);
  for (let z = zb + 0.5; z < zt - 0.4; z += 1.5) { B.box('paint', x - 0.06, -0.075, z - 0.02, x + 0.06, 0.0, z + 0.02, c); B.cyl('paint', x, -0.06, z - 0.03, z + 0.03, 0.043, 0.043, 8, c, false); }
  B.g0 = null; B.dirt = 1;
}
// a brick stack on the party wall with oversailing courses, flaunching and clay pots; now and then an aerial
function chimney(B, x, d, rz, m, col, o = {}) {
  const r = rng(o.seed || 3), sx = 0.56, sy = 0.92, z0 = rz - 0.45, h = o.h || 1.55, zt = z0 + h;
  B.dirt = 1; B.box(m, x - sx / 2, d / 2 - sy / 2, z0, x + sx / 2, d / 2 + sy / 2, zt, mulc(col, 0.8));
  B.box(m, x - sx / 2 - 0.035, d / 2 - sy / 2 - 0.035, zt - 0.23, x + sx / 2 + 0.035, d / 2 + sy / 2 + 0.035, zt - 0.15, mulc(col, 0.72));
  B.box(m, x - sx / 2 - 0.07, d / 2 - sy / 2 - 0.07, zt - 0.15, x + sx / 2 + 0.07, d / 2 + sy / 2 + 0.07, zt, mulc(col, 0.72));
  B.box('stone', x - sx / 2 - 0.05, d / 2 - sy / 2 - 0.05, zt, x + sx / 2 + 0.05, d / 2 + sy / 2 + 0.05, zt + 0.07, mulc(CREAM, 0.5), { bevel: 0.03, skip: 'z' });
  // lead where the stack meets the slates
  B.box('metal', x - sx / 2 - 0.02, d / 2 - sy / 2 - 0.16, rz - 0.42, x + sx / 2 + 0.02, d / 2 + sy / 2 + 0.16, rz - 0.3, LEAD, { skip: 'z' });
  const n = o.pots || 2 + Math.floor(r() * 2);
  for (let i = 0; i < n; i++) {
    const py = d / 2 + (n === 1 ? 0 : lerp(-0.26, 0.26, i / (n - 1))), tall = r() > 0.7 ? 0.25 : 0, c = r() > 0.35 ? TERRACOTTA : BUFFPOT;
    B.lathe('matt', x + (r() - 0.5) * 0.04, py, zt + 0.05, [[0.105, 0], [0.12, 0.03], [0.1, 0.07], [0.085, 0.3 + tall], [0.1, 0.33 + tall], [0.1, 0.37 + tall], [0.078, 0.37 + tall], [0.07, 0.2]], 10, mulc(c, 0.75 + 0.3 * r()));
  }
  if (o.smoke) { const T = B.T; SMOKES.push([T.x + (x * T.c - (d / 2) * T.s), T.y + (x * T.s + (d / 2) * T.c), T.z + zt + 0.45]); }
  if (o.aerial) { // a television aerial on its pole, strapped to the stack
    const ax = x - sx / 2 - 0.03, ay = d / 2 + 0.2, top = zt + 1.9, yaw = o.aerial;
    B.dirt = 0.4; B.tube('metal', [[ax, ay, zt - 0.6], [ax, ay, top]], 0.016, 6, hex('#8a8c8c'));
    B.at(ax, ay, top - 0.12, yaw, () => { B.tube('metal', [[-0.25, 0, 0], [1.0, 0, 0]], 0.011, 5, hex('#8a8c8c')); for (let i = 0; i < 9; i++) { const px = -0.18 + i * 0.14, l = 0.26 - i * 0.012; B.tube('metal', [[px, -l, 0], [px, l, 0]], 0.005, 4, hex('#9a9c9c')); } B.tube('metal', [[-0.25, -0.2, -0.12], [-0.25, 0.2, -0.12], [-0.25, 0.2, 0.12], [-0.25, -0.2, 0.12], [-0.25, -0.2, -0.12]], 0.005, 4, hex('#9a9c9c')); });
  }
  B.dirt = 1;
}
