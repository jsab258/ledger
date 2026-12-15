// ---------------------------------------------------------------------------------------------------------
// The street's things: lamp columns, bollards, ladders, the kiosk, the pillar box, bins, benches, crates, fish
// boxes, boards, bicycles, litter and leaves, parked cars, boats. Each is a generator with a seed; where they
// stand comes from the map (its lamp, bollard, furniture and prop rows) or from the short authored lists here.
// ---------------------------------------------------------------------------------------------------------
// a skin over rings of points (each ring a list of [x, y, z]), smooth all over: car bodies and hulls
Builder.prototype.loft = function (m, secs, col, o = {}) {
  const bk = this.bucket(m), ni = secs.length, nj = secs[0].length, id = [], closed = o.closed !== false;
  const at = (i, j) => secs[clamp(i, 0, ni - 1)][closed ? ((j % nj) + nj) % nj : clamp(j, 0, nj - 1)];
  for (let i = 0; i < ni; i++) { const row = []; for (let j = 0; j <= (closed ? nj : nj - 1); j++) {
    const p = at(i, j), a = at(i + 1, j), b = at(i - 1, j), c = at(i, j + 1), d = at(i, j - 1);
    const ux = a[0] - b[0], uy = a[1] - b[1], uz = a[2] - b[2], vx = c[0] - d[0], vy = c[1] - d[1], vz = c[2] - d[2];
    let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx; const l = (Math.hypot(nx, ny, nz) || 1) * (o.flip ? -1 : 1);
    row.push(this.v(bk, p[0], p[1], p[2], nx / l, ny / l, nz / l, typeof col === 'function' ? col(p, i, j) : col, i / ni, j / nj)); } id.push(row); }
  for (let i = 0; i < ni - 1; i++) for (let j = 0; j < id[0].length - 1; j++) { const a = id[i][j], b = id[i + 1][j], c = id[i + 1][j + 1], d = id[i][j + 1]; if (o.flip) { bk.idx(a, c, b); bk.idx(a, d, c); } else { bk.idx(a, b, c); bk.idx(a, c, d); } }
};
// a road wheel on a cross axle (local y): tread, walls and a pressed steel trim
Builder.prototype.wheel = function (x, y, z, R, wd, side, hub) {
  const n = 18, t = this.bucket('rubber'), tc = hex('#121212');
  const ring = (rr, yy, nyv, col, bk) => { const a = []; for (let i = 0; i <= n; i++) { const an = (i / n) * TAU; a.push(this.v(bk, x + Math.cos(an) * rr, y + yy, z + Math.sin(an) * rr, nyv ? 0 : Math.cos(an), nyv, nyv ? 0 : Math.sin(an), col, i / n, 0)); } return a; };
  const band = (a, b, bk, flip) => { for (let i = 0; i < n; i++) flip ? (bk.idx(a[i], b[i], b[i + 1]), bk.idx(a[i], b[i + 1], a[i + 1])) : (bk.idx(a[i], b[i + 1], b[i]), bk.idx(a[i], a[i + 1], b[i + 1])); };
  band(ring(R, -wd / 2, 0, tc, t), ring(R, wd / 2, 0, tc, t), t, true);
  const o = side * wd / 2, hb = this.bucket('metal'), hc = hub || hex('#9a9c9c');
  band(ring(R, o, side, tc, t), ring(R * 0.62, o, side, tc, t), t, side > 0);
  band(ring(R * 0.62, o + side * 0.004, side, hc, hb), ring(R * 0.2, o + side * 0.02, side, mulc(hc, 1.1), hb), hb, side > 0);
  band(ring(R * 0.2, o + side * 0.02, side, mulc(hc, 0.6), hb), ring(0.001, o + side * 0.022, side, mulc(hc, 0.6), hb), hb, side > 0);
};
function groundAt(x, y) {
  if (y < -HALF_QR) return 0;
  if (Math.abs(y) <= HALF_QR) return -0.03;
  if (Math.abs(x - QSX) < HALF_QS && y > QY0) return hill(y) - 0.03;
  return landZ(x, y) + (y <= QY0 + PAVE + 1.2 || Math.abs(x - QSX) <= HALF_QS + PAVE + 0.13 ? KERB : 0.06);
}
function onCarriageway(x, y) {
  if (Math.abs(y) < HALF_QR + 0.05) return true;
  if (Math.abs(x - QSX) < HALF_QS + 0.05 && y > 0 && y < 66) return true;
  for (const [cx, sx] of [[QSX + HALF_QS + PAVE, 1], [QSX - HALF_QS - PAVE, -1]]) if ((x - cx) * sx < 0 && (x - cx) * sx > -PAVE && y < QY0 + PAVE && Math.hypot(x - cx, y - QY0 - PAVE) > PAVE - 0.05) return true;
  return false;
}
const CONCRETE_COL = hex('#b3b0a6');
function lampColumn(B, x, y, tx, ty) { // a concrete column with a sodium lantern on its bracket, reaching (tx, ty)'s way
  const z = groundAt(x, y), yaw = Math.atan2(ty, tx);
  B.at(x, y, z, yaw, () => {
    B.dirt = 1; B.g0 = z;
    B.lathe('concrete', 0, 0, 0, [[0.15, -0.05], [0.15, 0.85], [0.13, 0.95], [0.11, 1.15], [0.078, 4.7], [0.072, 5.0]], 8, CONCRETE_COL);
    B.box('metal', 0.1, -0.06, 0.35, 0.155, 0.06, 0.72, hex('#6d7173'), { bevel: 0.006 });
    B.g0 = null; B.dirt = 0.7;
    B.tube('concrete', [[0, 0, 4.85], [0, 0, 5.08], [0.16, 0, 5.24], [0.55, 0, 5.3], [0.95, 0, 5.3]], (t) => 0.06 - 0.02 * t, 8, CONCRETE_COL);
    B.box('metal', 0.72, -0.1, 5.2, 1.4, 0.1, 5.3, hex('#5b5f60'), { bevel: 0.03 });                      // the lantern's canopy
    B.box('matt', 0.78, -0.075, 5.13, 1.36, 0.075, 5.2, hex('#c9b98a'), { bevel: 0.03, skip: 'Z' });       // its bowl, straw coloured when unlit
  });
  B.dirt = 1;
}
function mooringBollard(B, x, y, seed) {
  const r = rng(seed), z = 0.05;
  B.dirt = 1; B.g0 = z;
  const col = (px, py, h) => { const n = vnoise3(px * 11 + seed, py * 11, h * 9); return mixc(IRON, RUST, sstep(0.5, 0.75, n) * 0.8 + (h > 0.5 ? 0.25 : 0)); };
  B.cyl('paint', x, y, z - 0.03, z + 0.03, 0.3, 0.3, 14, mixc(IRON, RUST, 0.4));
  B.lathe('paint', x, y, z + 0.03, [[0.2, 0], [0.19, 0.04], [0.15, 0.09], [0.14, 0.4], [0.165, 0.47], [0.25, 0.52], [0.26, 0.59], [0.2, 0.66], [0.08, 0.7], [0, 0.705]], 14, col);
  for (let i = 0; i < 6; i++) { const a = (i / 6) * TAU; B.cyl('metal', x + Math.cos(a) * 0.25, y + Math.sin(a) * 0.25, z + 0.03, z + 0.055, 0.02, 0.02, 6, RUST); }
  if (r() < 0.45) { // a mooring line dropped over it, its tail left on the cope
    const pts = [], rc = hex('#9a8a62'); for (let t = 0; t <= 26; t++) { const a = t * 0.5; pts.push([x + Math.cos(a) * 0.185, y + Math.sin(a) * 0.185, z + 0.14 + t * 0.006]); }
    for (let t = 1; t <= 8; t++) pts.push([x + 0.2 + t * 0.12, y - 0.05 * t + Math.sin(t) * 0.05, Math.max(z + 0.03, z + 0.28 - t * 0.05)]);
    B.tube('fabric', pts, 0.022, 6, mulc(rc, 0.7 + 0.3 * r()));
  }
  B.g0 = null;
}
function laneBollard(B, x, y) {
  const z = groundAt(x, y); B.dirt = 1; B.g0 = z;
  B.lathe('paint', x, y, z, [[0.1, 0], [0.1, 0.1], [0.075, 0.15], [0.062, 0.78], [0.082, 0.82], [0.082, 0.89], [0.055, 0.95], [0, 0.98]], 10, (px, py, h) => (h > 0.55 && h < 0.7 ? hex('#cfcabb') : IRON));
  B.g0 = null;
}
function quayLadder(B, x) {
  B.dirt = 1;
  for (const s of [-0.22, 0.22]) B.tube('paint', [[x + s, EDGE_Y - 0.07, -DROP - 0.6], [x + s, EDGE_Y - 0.07, 0.75], [x + s, EDGE_Y + 0.12, 0.95], [x + s, EDGE_Y + 0.4, 0.8], [x + s, EDGE_Y + 0.5, 0.06]], 0.022, 6, mixc(IRON, RUST, 0.5));
  for (let z = -DROP + 0.1; z < 0.1; z += 0.3) B.tube('paint', [[x - 0.22, EDGE_Y - 0.07, z], [x + 0.22, EDGE_Y - 0.07, z]], 0.014, 5, mixc(IRON, RUST, 0.6));
}
function kiosk(B, sheet, x, y) { // the KX100: an open-footed box of anodised frame and glass, a dark cap lettered TELEPHONE
  const z = groundAt(x, y), fr = hex('#7b8183');
  B.at(x, y, z, 0, () => {
    B.dirt = 0.6; B.g0 = z;
    B.cbox('concrete', 0, 0, -0.02, 0.96, 0.96, 0.07, CONCRETE_COL, { bevel: 0.01 });
    for (const [sx, sy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) B.cbox('metal', sx * 0.43, sy * 0.43, 0.05, 0.06, 0.06, 2.07, fr, { bevel: 0.006 });
    B.g0 = null;
    B.cbox('matt', 0, 0, 2.1, 0.98, 0.98, 0.17, hex('#23282c'), { bevel: 0.02 });
    const uv = sheet.ask('kx', 300, 48, (c, w, h, rr) => drawBoard(c, w, h, rr, { bg: '#22313f', fg: '#eceae0', wear: 0.2, lines: [['TELEPHONE', 0.7, F_SANS, 'bold', '#eceae0', 0.12]] }));
    labelQuad(B, 'label', uv, [-0.43, -0.492, 2.125], [0.43, -0.492, 2.125], 0.12); labelQuad(B, 'label', uv, [0.43, 0.492, 2.125], [-0.43, 0.492, 2.125], 0.12); labelQuad(B, 'label', uv, [-0.492, 0.43, 2.125], [-0.492, -0.43, 2.125], 0.12); labelQuad(B, 'label', uv, [0.492, -0.43, 2.125], [0.492, 0.43, 2.125], 0.12);
    for (const zz of [0.2, 1.05, 2.05]) { B.box('metal', -0.43, -0.45, zz, 0.43, -0.41, zz + 0.04, fr); B.box('metal', -0.43, 0.41, zz, 0.43, 0.45, zz + 0.04, fr); B.box('metal', -0.45, -0.43, zz, -0.41, 0.43, zz + 0.04, fr); B.box('metal', 0.41, -0.43, zz, 0.45, 0.43, zz + 0.04, fr); }
    B.dirt = 0.1;
    B.quad('glasst', [-0.4, -0.43, 0.24], [0.4, -0.43, 0.24], [0.4, -0.43, 2.05], [-0.4, -0.43, 2.05]); B.quad('glasst', [0.4, 0.43, 0.24], [-0.4, 0.43, 0.24], [-0.4, 0.43, 2.05], [0.4, 0.43, 2.05]); B.quad('glasst', [-0.43, 0.4, 0.24], [-0.43, -0.4, 0.24], [-0.43, -0.4, 2.05], [-0.43, 0.4, 2.05]);
    B.dirt = 0.5; B.box('matt', 0.36, -0.3, 0.5, 0.41, 0.3, 1.9, hex('#3a4046')); B.box('matt', 0.2, -0.16, 1.05, 0.36, 0.16, 1.55, hex('#1b1d1f'), { bevel: 0.01 }); B.box('metal', 0.1, -0.2, 0.98, 0.36, 0.2, 1.0, fr);
  });
  B.dirt = 1;
}
function pillarBox(B, sheet, x, y) {
  const z = groundAt(x, y), red = hex('#8f1b17'); B.dirt = 0.7; B.g0 = z;
  B.lathe('paint', x, y, z, [[0.275, 0], [0.275, 0.11], [0.245, 0.13], [0.245, 1.42], [0.27, 1.45], [0.295, 1.47], [0.295, 1.52], [0.26, 1.57], [0.15, 1.65], [0.04, 1.68], [0, 1.68]], 18, (px, py, h) => (h < 0.125 ? IRON : red));
  B.g0 = null; B.box('matt', x - 0.26, y - 0.11, z + 1.22, x - 0.235, y + 0.11, z + 1.26, hex('#0c0c0c'));
  const uv = sheet.ask('post', 90, 120, (c, w, h, rr) => drawBoard(c, w, h, rr, { bg: '#e9e6da', fg: '#17191a', wear: 0.3, lines: [['NEXT', 0.2, F_SANS, 'bold'], ['COLLECTION', 0.15, F_SANS, 'bold'], ['4.45 PM', 0.26, F_SANS, 'bold'], ['MON TO FRI', 0.14, F_SANS, 'normal']] }));
  labelQuad(B, 'label', uv, [x - 0.25, y + 0.075, z + 0.88], [x - 0.25, y - 0.075, z + 0.88], 0.2);
  B.dirt = 1;
}
function dustbin(B, x, y, seed, o = {}) {
  const r = rng(seed), z = groundAt(x, y), galv = o.rubber ? hex('#1a1a1a') : mulc(hex('#a9aeb0'), 0.85 + 0.25 * r()), m = o.rubber ? 'rubber' : 'metal';
  B.dirt = 1; B.g0 = z;
  B.lathe(m, x, y, z, [[0.2, 0], [0.205, 0.02], [0.215, 0.2], [0.222, 0.21], [0.215, 0.22], [0.228, 0.45], [0.235, 0.46], [0.228, 0.47], [0.24, 0.68], [0.25, 0.7]], 16, galv);
  const tilt = r() < 0.3;
  B.at(x + (tilt ? 0.03 : 0), y, z + 0.7, r() * 6, () => B.lathe(m, 0, 0, 0, [[0.262, -0.02], [0.262, 0.02], [0.2, 0.065], [0.06, 0.1], [0.05, 0.14], [0.02, 0.15], [0, 0.15]], 16, mulc(galv, 0.92)));
  for (const s of [-1, 1]) B.box(m, x + s * 0.245, y - 0.05, z + 0.5, x + s * 0.27, y + 0.05, z + 0.53, mulc(galv, 0.8));
  B.g0 = null;
}
function bench(B, x, y, yaw) {
  const z = groundAt(x, y), gr = hex('#2f4a38');
  B.at(x, y, z, yaw, () => {
    B.dirt = 1; B.g0 = z;
    for (const s of [-0.75, 0.75]) { B.box('paint', s - 0.025, -0.22, 0, s + 0.025, -0.16, 0.42, IRON); B.box('paint', s - 0.025, 0.2, 0, s + 0.025, 0.26, 0.86, IRON); B.box('paint', s - 0.025, -0.22, 0.38, s + 0.025, 0.26, 0.43, IRON); B.box('paint', s - 0.03, -0.24, 0.58, s + 0.03, 0.22, 0.62, IRON); }
    B.g0 = null;
    for (let i = 0; i < 5; i++) B.box('paint', -0.85, -0.21 + i * 0.09, 0.43, 0.85, -0.14 + i * 0.09, 0.46, mulc(gr, 0.8 + 0.3 * vnoise2(i * 3.1, x)), { bevel: 0.006 });
    for (let i = 0; i < 3; i++) B.box('paint', -0.85, 0.2 + i * 0.012, 0.55 + i * 0.11, 0.85, 0.23 + i * 0.012, 0.63 + i * 0.11, mulc(gr, 0.8 + 0.3 * vnoise2(i * 5.3, y)), { bevel: 0.006 });
  });
}
function gritBin(B, sheet, x, y, yaw) {
  const z = groundAt(x, y), yl = hex('#b99a1c');
  B.at(x, y, z, yaw, () => { B.dirt = 1; B.g0 = z; B.box('matt', -0.45, -0.3, 0, 0.45, 0.3, 0.5, yl, { bevel: 0.03, skip: 'z' }); B.g0 = null;
    B.extrude('matt', [[-0.33, 0.5], [0.33, 0.5], [0.33, 0.56], [-0.2, 0.7], [-0.33, 0.62]], -0.47, 0.47, mulc(yl, 0.9));
    const uv = sheet.ask('grit', 150, 60, (c, w, h, rr) => drawBoard(c, w, h, rr, { bg: '#b99a1c', fg: '#1a1a1a', wear: 0.6, lines: [['GRIT', 0.8, F_SANS, 'bold', '#1a1a1a', 0.2]] })); labelQuad(B, 'label', uv, [-0.2, -0.302, 0.2], [0.2, -0.302, 0.2], 0.16); });
}
function crate(B, x, y, z, yaw, seed, o = {}) { // a slatted wooden box, every board its own tint
  const r = rng(seed), L = o.L || 0.6, W = o.W || 0.4, H = o.H || 0.3, wc = hex('#b89868');
  B.at(x, y, z, yaw, () => {
    B.dirt = 1;
    const t = () => mulc(wc, 0.62 + 0.38 * r());
    for (let i = 0; i < 4; i++) B.box('wood', -L / 2 + i * L / 4 + 0.004, -W / 2, 0, -L / 2 + (i + 1) * L / 4 - 0.004, W / 2, 0.012, t());
    for (const s of [-1, 1]) for (let k = 0; k < 3; k++) { const z0 = 0.012 + k * (H - 0.012) / 3; B.box('wood', -L / 2, s * W / 2 - (s > 0 ? 0.012 : 0), z0 + 0.008, L / 2, s * W / 2 + (s > 0 ? 0 : 0.012), z0 + (H - 0.012) / 3 - 0.008, t()); B.box('wood', s * L / 2 - (s > 0 ? 0.012 : 0), -W / 2 + 0.012, z0 + 0.008, s * L / 2 + (s > 0 ? 0 : 0.012), W / 2 - 0.012, z0 + (H - 0.012) / 3 - 0.008, t()); }
    for (const sx of [-1, 1]) for (const sy of [-1, 1]) B.box('wood', sx * (L / 2 - 0.035) - 0.018, sy * (W / 2 - 0.03) - 0.012, 0.012, sx * (L / 2 - 0.035) + 0.018, sy * (W / 2 - 0.03) + 0.012, H, t());
    if (o.fill) { const fc = hex(o.fill); for (let i = 0; i < 14; i++) { const px = (r() - 0.5) * (L - 0.12), py = (r() - 0.5) * (W - 0.1), s = 0.045 + r() * 0.02; B.lathe('matt', px, py, H - 0.1 + r() * 0.04, [[0, 0], [s * 0.8, s * 0.3], [s, s], [s * 0.7, s * 1.7], [0, s * 1.9]], 6, mulc(fc, 0.7 + 0.5 * r())); } }
  });
}
function fishBoxes(B, x, y, z, yaw, seed, n) { // stacked plastic fish boxes, the top one iced
  const r = rng(seed), cols = [hex('#8fb3c4'), hex('#c9cdc6'), hex('#9aa7ad'), hex('#c98a3a'), hex('#7fa0a6')], base = cols[Math.floor(r() * cols.length)];
  for (let i = 0; i < n; i++) B.at(x + (r() - 0.5) * 0.05, y + (r() - 0.5) * 0.04, z + i * 0.21, yaw + (r() - 0.5) * 0.12 + (r() < 0.15 ? Math.PI / 2 : 0), () => {
    B.dirt = 1; B.g0 = i === 0 ? z : null; const c = mulc(r() < 0.75 ? base : cols[Math.floor(r() * cols.length)], 0.75 + 0.3 * r());
    B.box('matt', -0.39, -0.23, 0, 0.39, 0.23, 0.2, c, { bevel: 0.02, skip: 'Z' }); B.box('matt', -0.41, -0.25, 0.17, 0.41, 0.25, 0.21, mulc(c, 0.9), { bevel: 0.012, skip: 'Zz' });
    B.quad('matt', [-0.37, -0.21, i === n - 1 ? 0.15 : 0.2], [0.37, -0.21, i === n - 1 ? 0.15 : 0.2], [0.37, 0.21, i === n - 1 ? 0.15 : 0.2], [-0.37, 0.21, i === n - 1 ? 0.15 : 0.2], i === n - 1 && r() < 0.6 ? hex('#dfe6e8') : mulc(c, 0.45), 'g');
    for (const s of [-1, 1]) B.box('matt', s * 0.39 - 0.015, -0.08, 0.1, s * 0.39 + 0.015, 0.08, 0.14, mulc(c, 0.5));
    B.g0 = null;
  });
}
function tub(B, x, y, z, seed, planter) {
  const r = rng(seed); B.dirt = 1; B.g0 = z;
  if (planter) { // half a barrel with soil and a few hardy plants, by a cottage door
    B.lathe('timber', x, y, z, [[0.25, 0], [0.3, 0.15], [0.31, 0.3], [0.3, 0.36], [0.27, 0.36], [0.27, 0.3]], 14, hex('#5a4630')); for (const h of [0.08, 0.28]) B.lathe('metal', x, y, z + h, [[0.292 + h * 0.06, 0], [0.292 + h * 0.06, 0.03]], 14, RUST);
    B.cyl('matt', x, y, z + 0.28, z + 0.3, 0.27, 0.27, 12, hex('#2a2018')); B.g0 = null; B.dirt = 0.3;
    for (let i = 0; i < 9; i++) { const a = r() * TAU, d = r() * 0.2, s = 0.06 + r() * 0.07; B.lathe('matt', x + Math.cos(a) * d, y + Math.sin(a) * d, z + 0.3, [[0, 0], [s, s * 0.6], [s * 0.9, s * 1.5], [0, s * 2.2]], 6, mulc(hex(r() < 0.25 ? '#8a5a4a' : '#3f5a34'), 0.7 + 0.5 * r())); }
  } else { const c = mulc(hex(r() < 0.5 ? '#3f6f78' : '#4a5a66'), 0.8 + 0.3 * r()); B.lathe('matt', x, y, z, [[0.27, 0], [0.31, 0.02], [0.34, 0.3], [0.36, 0.31], [0.36, 0.34], [0.32, 0.34], [0.3, 0.06], [0, 0.05]], 16, c); B.g0 = null; }
  B.dirt = 1;
}
function aBoard(B, sheet, x, y, yaw, key, draw) {
  const z = groundAt(x, y), uv = sheet.ask('ab' + key, 220, 340, draw);
  B.at(x, y, z, yaw, () => { B.dirt = 0.8; B.g0 = z;
    for (const s of [-1, 1]) { B.quad('wood', [-s * 0.3, -s * 0.2, 0], [s * 0.3, -s * 0.2, 0], [s * 0.3, -s * 0.03, 0.95], [-s * 0.3, -s * 0.03, 0.95], hex('#3a2c1c')); labelQuad(B, 'label', uv, [-s * 0.27, -s * 0.2 - s * 0.004, 0.06], [s * 0.27, -s * 0.2 - s * 0.004, 0.06], 0.86, { lean: [0, s * 0.163] }); }
    B.box('wood', -0.31, -0.035, 0.93, 0.31, 0.035, 0.97, hex('#3a2c1c')); B.g0 = null; });
}
function bicycle(B, x, y, yaw, lean, seed) {
  const r = rng(seed), z = groundAt(x, y), fc = hex(['#2f4a6a', '#6a2a24', '#2f5a3c', '#1a1a1a'][Math.floor(r() * 4)]), R = 0.33, st = hex('#9a9c9c');
  B.at(x, y, z, yaw, () => {
    B.dirt = 0.6; const L = Math.sin(lean), P = (px, pz) => [px, pz * L, pz * Math.cos(lean)];
    for (const wx of [-0.52, 0.52]) { const ring = []; for (let i = 0; i <= 18; i++) { const a = (i / 18) * TAU; ring.push(P(wx + Math.cos(a) * R, R + Math.sin(a) * R)); } B.tube('rubber', ring, 0.016, 5, hex('#151515')); for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI; B.tube('metal', [P(wx + Math.cos(a) * R, R + Math.sin(a) * R), P(wx - Math.cos(a) * R, R - Math.sin(a) * R)], 0.003, 3, st); } }
    const T = (a, b, rr = 0.014, c = fc, m = 'paint') => B.tube(m, [P(a[0], a[1]), P(b[0], b[1])], rr, 6, c);
    T([-0.52, R], [-0.12, 0.3]); T([-0.12, 0.3], [-0.2, 0.85]); T([-0.2, 0.85], [-0.52, R], 0.009); T([-0.12, 0.3], [0.36, 0.8]); T([-0.18, 0.82], [0.36, 0.8]); T([0.52, R], [0.34, 0.88], 0.012); T([0.34, 0.88], [0.3, 1.0], 0.012, st, 'metal');
    B.tube('metal', [[0.3, -0.22 + 1.0 * L, Math.cos(lean)], [0.3, 0.22 + 1.0 * L, Math.cos(lean)]], 0.011, 5, st); T([-0.2, 0.85], [-0.22, 0.93], 0.011, st, 'metal');
    B.box('rubber', -0.34, 0.93 * L - 0.06, 0.93 * Math.cos(lean), -0.1, 0.93 * L + 0.06, 0.93 * Math.cos(lean) + 0.04, hex('#2a1c14'), { bevel: 0.015 });
  });
}
// wet paper, cartons and October's leaves, blown to the foot of walls and along the gutters
function litter(B, x, y, seed, o = {}) {
  const r = rng(seed), n = o.n || 5, sp = o.spread || 0.5;
  B.dirt = 0.3;
  for (let i = 0; i < n; i++) {
    const px = x + (r() - 0.5) * sp * 2, py = y + (r() - 0.5) * sp * 2; if (onCarriageway(px, py) && !o.road) continue;
    const z = groundAt(px, py) + 0.006 + r() * 0.004, a = r() * TAU, k = r();
    B.at(px, py, z, a, () => {
      if (k < 0.3 && !o.leaves) { const s = 0.09 + r() * 0.1, c = mulc(hex(['#cfc8b4', '#d9d2c0', '#b9b3a0', '#c9b98a'][Math.floor(r() * 4)]), 0.6 + 0.3 * r()); B.quad('matt', [-s, -s * 0.7, 0], [s, -s * 0.7, 0.004], [s, s * 0.7, 0.012], [-s, s * 0.7, 0.002], c); }
      else if (k < 0.38 && !o.leaves) B.box('matt', -0.05, -0.03, 0, 0.05, 0.03, 0.035 + r() * 0.04, mulc(hex(['#a53a2c', '#2c5a8a', '#d9d2c0'][Math.floor(r() * 3)]), 0.6), { bevel: 0.008 });
      else { const s = 0.025 + r() * 0.03, c = mulc(hex(['#8a6a2a', '#6a4a22', '#a57a2c', '#5a3a1e', '#7a5a2a'][Math.floor(r() * 5)]), 0.5 + 0.5 * r()); B.quad('matt', [-s, 0, 0.001], [0, -s * 0.6, 0.004], [s, 0, 0.001], [0, s * 0.6, 0.006], c); }
    });
  }
  B.dirt = 1;
}
// a parked car of the game's own invented makes: a lofted three box shell, glass house, wheels, lamps, plates
function car(B, sheet, x, y, yaw, o = {}) {
  const z = groundAt(x, y), col = hex(o.colour || '#9ea3a6'), L = (o.length || 4.4) / 4.4, hatch = o.kind === 'hatch', r = rng(strSeed(o.plate || 'x'));
  B.at(x, y, z, yaw, () => {
    B.dirt = 0.25; B.g0 = null;
    const st = hatch ? [[-1.92, 0.36, 0.86, 0.79], [-1.89, 0.3, 0.92, 0.81], [-1.76, 0.22, 0.95, 0.83], [-1.15, 0.2, 0.93, 0.85], [-0.3, 0.2, 0.9, 0.85], [0.75, 0.2, 0.9, 0.85], [1.3, 0.2, 0.865, 0.84], [1.88, 0.22, 0.81, 0.83], [2.02, 0.27, 0.785, 0.81], [2.06, 0.34, 0.74, 0.79]]
      : [[-2.2, 0.36, 0.84, 0.79], [-2.17, 0.3, 0.9, 0.81], [-2.02, 0.22, 0.935, 0.83], [-1.15, 0.2, 0.95, 0.85], [-0.3, 0.2, 0.9, 0.85], [0.75, 0.2, 0.9, 0.85], [1.3, 0.2, 0.865, 0.84], [2.02, 0.22, 0.81, 0.83], [2.16, 0.27, 0.785, 0.81], [2.2, 0.34, 0.74, 0.79]];
    const ring = ([sx, zb, zt, yw]) => { const X = sx * L, zm = (zb + zt) / 2; return [[X, 0, zb], [X, yw * 0.9, zb], [X, yw, zb + 0.1], [X, yw * 1.0, zm], [X, yw * 0.98, zt - 0.08], [X, yw * 0.9, zt - 0.012], [X, yw * 0.45, zt + 0.012], [X, 0, zt + 0.018], [X, -yw * 0.45, zt + 0.012], [X, -yw * 0.9, zt - 0.012], [X, -yw * 0.98, zt - 0.08], [X, -yw, zm], [X, -yw, zb + 0.1], [X, -yw * 0.9, zb]]; };
    const secs = st.map(ring), grime = (p) => mulc(col, p[2] < 0.42 ? 0.5 + 0.5 * sstep(0.2, 0.42, p[2]) : 1);
    B.loft('carpaint', secs, grime, { flip: true });
    for (const [s, e] of [[secs[0], -1], [secs[secs.length - 1], 1]]) { const c = [s[0][0], 0, (s[0][2] + s[7][2]) / 2]; for (let j = 0; j < s.length; j++) { const a = s[j], b = s[(j + 1) % s.length]; e > 0 ? B.tri('carpaint', c, a, b, col) : B.tri('carpaint', c, b, a, col); } }
    // the glass house: screens and side glass, pillars and a roof with rolled edges
    const gb = hatch ? [-1.72, 0.78] : [-1.22, 0.78], gt = hatch ? [-1.5, 0.2] : [-0.78, 0.22], yb = 0.77, yt = 0.61, zb = 0.9, zt = 1.36, gu = winCell(sheet, 0), GU = [[gu[0], gu[1]], [gu[2], gu[1]], [gu[2], gu[3]], [gu[0], gu[3]]];
    const G = (a, b, c, d) => { const dd = B.dirt; B.dirt = 0.1; B.quad('glass', a, b, c, d, WHITE, GU); B.dirt = dd; };
    G([gb[1] * L, -yb, zb], [gb[1] * L, yb, zb], [gt[1] * L, yt, zt], [gt[1] * L, -yt, zt]); G([gb[0] * L, yb, zb], [gb[0] * L, -yb, zb], [gt[0] * L, -yt, zt], [gt[0] * L, yt, zt]);
    for (const s of [-1, 1]) { const a = [gb[0] * L, s * yb, zb], b = [gb[1] * L, s * yb, zb], c = [gt[1] * L, s * yt, zt], d = [gt[0] * L, s * yt, zt]; s > 0 ? G(b, a, d, c) : G(a, b, c, d);
      const P = (t, u, out) => { const lo = [lerp(a[0], b[0], t), s * (yb + out), zb], hi = [lerp(d[0], c[0], t), s * (yt + out), zt]; return [lerp(lo[0], hi[0], u), lerp(lo[1], hi[1], u), lerp(lo[2], hi[2], u)]; };
      const strip = (t0, t1) => (s > 0 ? B.quad('carpaint', P(t1, 0, 0.004), P(t0, 0, 0.004), P(t0, 1, 0.004), P(t1, 1, 0.004), col) : B.quad('carpaint', P(t0, 0, 0.004), P(t1, 0, 0.004), P(t1, 1, 0.004), P(t0, 1, 0.004), col));
      strip(0, 0.045); strip(0.955, 1); strip(hatch ? 0.6 : 0.5, hatch ? 0.64 : 0.54); if (hatch) strip(0.22, 0.26);
    }
    B.box('carpaint', gt[0] * L - 0.03, -yt - 0.012, zt - 0.03, gt[1] * L + 0.03, yt + 0.012, zt + 0.022, col, { bevel: 0.02, skip: 'z' });
    // bumpers, a rubbing strip, shut lines, handles, mirrors
    B.dirt = 0.5; const bl = hex('#1b1c1d'), fx = st[st.length - 1][0] * L, rx = st[0][0] * L;
    B.box('rubber', fx - 0.1, -0.8, 0.34, fx + 0.06, 0.8, 0.5, bl, { bevel: 0.03 }); B.box('rubber', rx - 0.06, -0.8, 0.36, rx + 0.1, 0.8, 0.52, bl, { bevel: 0.03 });
    for (const s of [-1, 1]) { B.box('rubber', -1.7 * L, s * 0.853 - 0.006, 0.52, 1.85 * L, s * 0.853 + 0.006, 0.56, bl); for (const dx of [0.72, -0.2, hatch ? -1.1 : -1.08]) B.box('rubber', dx * L - 0.004, s * 0.851 - 0.003, 0.26, dx * L + 0.004, s * 0.851 + 0.003, 0.88, hex('#0b0b0b')); for (const dx of [0.4, -0.5]) B.box('chrome', dx * L - 0.06, s * 0.853 - 0.008, 0.72, dx * L + 0.06, s * 0.853 + 0.008, 0.745, hex('#b0b2b2')); B.box('rubber', 0.72 * L, s * 0.84, 0.9, 0.86 * L, s * 0.97, 0.99, bl, { bevel: 0.02 }); }
    // lamps, grille and plates
    B.dirt = 0.2; for (const s of [-1, 1]) { B.box('chrome', fx - 0.03, s * 0.42 - 0.2, 0.54, fx + 0.012, s * 0.42 + 0.2, 0.66, hex('#c9cccc'), { bevel: 0.01 }); B.box('matt', fx - 0.03, s * 0.72 - 0.07, 0.54, fx + 0.008, s * 0.72 + 0.07, 0.66, hex('#b86a1c')); B.box('matt', rx - 0.012, s * 0.5 - 0.24, 0.62, rx + 0.03, s * 0.5 + 0.24, 0.76, hex('#7a1614'), { bevel: 0.008 }); B.box('matt', rx - 0.014, s * 0.69 - 0.05, 0.62, rx + 0.03, s * 0.69 + 0.05, 0.76, hex('#b86a1c')); }
    B.box('rubber', fx - 0.02, -0.2, 0.54, fx + 0.006, 0.2, 0.66, hex('#0c0c0c'));
    const plate = o.plate || 'G' + (100 + Math.floor(r() * 899)) + ' KAT';
    const pf = sheet.ask('plf' + plate, 220, 50, (c, w, h) => { c.fillStyle = '#e8e8e2'; c.fillRect(0, 0, w, h); c.fillStyle = '#111'; c.font = 'bold 38px ' + F_SANS; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(plate, w / 2, h / 2 + 2); }), pr = sheet.ask('plr' + plate, 220, 50, (c, w, h) => { c.fillStyle = '#d9b62a'; c.fillRect(0, 0, w, h); c.fillStyle = '#111'; c.font = 'bold 38px ' + F_SANS; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(plate, w / 2, h / 2 + 2); });
    labelQuad(B, 'label', pf, [fx + 0.062, 0.26, 0.36], [fx + 0.062, -0.26, 0.36], 0.115); labelQuad(B, 'label', pr, [rx - 0.062, -0.26, 0.385], [rx - 0.062, 0.26, 0.385], 0.115);
    if (o.door) { const ud = sheet.ask('cardoor' + o.door, 300, 110, (c, w, h) => { c.clearRect(0, 0, w, h); c.fillStyle = 'rgba(30,34,60,0.95)'; c.textAlign = 'center'; c.font = 'bold 40px ' + F_SERIF; c.fillText(o.door, w / 2, 44); c.font = 'bold 34px ' + F_SANS; c.fillText(DATA.mickeys_phone, w / 2, 90); }); for (const s of [-1, 1]) B.quad('labelc', [(s > 0 ? 0.62 : -0.1) * L, s * 0.856, 0.56], [(s > 0 ? -0.1 : 0.62) * L, s * 0.856, 0.56], [(s > 0 ? -0.1 : 0.62) * L, s * 0.856, 0.84], [(s > 0 ? 0.62 : -0.1) * L, s * 0.856, 0.84], WHITE, [[ud[0], ud[1]], [ud[2], ud[1]], [ud[2], ud[3]], [ud[0], ud[3]]]); }
    if (o.roof) { const ur = sheet.ask('roof' + o.roof, 200, 60, (c, w, h, rr) => drawBoard(c, w, h, rr, { bg: '#e6c23a', fg: '#151515', wear: 0.1, lines: [[o.roof, 0.8, F_SANS, 'bold', '#151515', 0.14]] })); B.box('matt', -0.42 * L, -0.3, zt + 0.02, -0.26 * L, 0.3, zt + 0.16, hex('#d9b62a'), { bevel: 0.02 }); labelQuad(B, 'label', ur, [-0.258 * L, 0.27, zt + 0.04], [-0.258 * L, -0.27, zt + 0.04], 0.1); labelQuad(B, 'label', ur, [-0.422 * L, -0.27, zt + 0.04], [-0.422 * L, 0.27, zt + 0.04], 0.1); }
    // wheels in their arches
    B.dirt = 0.6; for (const wx of [1.32 * L, (hatch ? -1.12 : -1.28) * L]) for (const s of [-1, 1]) { const n = 12, arc = []; for (let i = 0; i <= n; i++) { const a = (i / n) * Math.PI; arc.push([wx + Math.cos(a) * 0.37, s * 0.8525, 0.29 + Math.sin(a) * 0.37]); } for (let i = 0; i < n; i++) s > 0 ? B.tri('rubber', [wx, s * 0.8525, 0.29], arc[i + 1], arc[i], hex('#050505')) : B.tri('rubber', [wx, s * 0.8525, 0.29], arc[i], arc[i + 1], hex('#050505')); B.wheel(wx, s * 0.775, 0.29, 0.29, 0.17, s); }
    B.tube('metal', [[1.0 * L, 0.6, 0.9], [0.8 * L, 0.62, 1.5]], 0.004, 4, hex('#8a8c8c'));
  });
  B.dirt = 1;
}
// a small boat on a mooring: a lofted hull, thwarts or a wheelhouse, a mast; riding on the harbour
function boat(B, x, y, yaw, o = {}) {
  const Ln = o.length || 6, bm = o.beam || 2, fb = o.freeboard || 0.7, hc = hex(o.hull || '#1f3a4a'), z = -DROP - 0.05, r = rng(o.seed || 1);
  B.at(x, y, z, yaw, () => {
    B.dirt = 0.9; B.g0 = null; const N = 11, secs = [];
    for (let i = 0; i <= N; i++) { const t = i / N, X = (t - 0.5) * Ln, wf = Math.pow(Math.sin(Math.PI * clamp(t * 0.92 + 0.08, 0, 1)), 0.6) * (t > 0.75 ? 1 - Math.pow((t - 0.75) / 0.25, 2) * 0.98 : 1), hb = bm / 2 * Math.max(wf, 0.02), sheer = fb + 0.35 * Math.pow(Math.abs(t - 0.4) / 0.6, 2) * (t > 0.4 ? 1.6 : 0.6);
      secs.push([[X, 0, -0.35], [X, hb * 0.55, -0.3], [X, hb * 0.92, 0.05], [X, hb, sheer], [X, hb * 0.93, sheer + 0.03], [X, hb * 0.9, sheer - 0.04], [X, 0, sheer - 0.3], [X, -hb * 0.9, sheer - 0.04], [X, -hb * 0.93, sheer + 0.03], [X, -hb, sheer], [X, -hb * 0.92, 0.05], [X, -hb * 0.55, -0.3]]); }
    B.loft('paint', secs, (p, i, j) => (j === 5 || j === 6 || j === 7 ? hex(o.deck || '#6a6254') : p[2] < 0.12 ? hex('#3a1f1a') : j === 3 || j === 4 || j === 8 || j === 9 ? mulc(hex(o.rail || '#c9c4b0'), 0.9) : hc), { flip: true });
    const sh = (t) => fb + 0.35 * Math.pow(Math.abs(t - 0.4) / 0.6, 2) * (t > 0.4 ? 1.6 : 0.6);
    if (o.ferry) { // the Meridian Ferry's boat: a long white cabin with a row of lights, a wheelhouse on its roof, a buff funnel
      const dz = sh(0.45) - 0.3, cw = bm * 0.36, wht = hex('#d6d3c5'), blue = hex('#1c3350'), gu = winCell(B.sheet, 0), GQ = [[gu[0], gu[1]], [gu[2], gu[1]], [gu[2], gu[3]], [gu[0], gu[3]]];
      B.dirt = 0.6; B.box('paint', -6.4, -cw, dz - 0.3, 2.2, cw, dz + 2.05, wht, { bevel: 0.04, skip: 'z' }); B.box('paint', -6.42, -cw - 0.012, dz - 0.3, 2.22, cw + 0.012, dz + 0.55, blue, { skip: 'zZ' });
      B.box('paint', -6.7, -cw - 0.14, dz + 2.05, 2.5, cw + 0.14, dz + 2.13, hex('#7d817d'), { bevel: 0.02 });
      for (const s of [-1, 1]) { for (let i = 0; i < 9; i++) { const a = [-5.9 + i * 0.88, s * (cw + 0.006), dz + 1.0], b = [a[0] + 0.6, a[1], a[2]]; const d0 = B.dirt; B.dirt = 0.1; s > 0 ? B.quad('glass', b, a, [a[0], a[1], dz + 1.52], [b[0], b[1], dz + 1.52], WHITE, GQ) : B.quad('glass', a, b, [b[0], b[1], dz + 1.52], [a[0], a[1], dz + 1.52], WHITE, GQ); B.dirt = d0; B.box('paint', a[0] - 0.04, s * cw - 0.02, dz + 0.94, b[0] + 0.04, s * cw + 0.02, dz + 0.99, mulc(wht, 0.8)); }
        const uv = B.sheet.ask('ferryside', 520, 60, (c, w, h, rr) => drawBoard(c, w, h, rr, { bg: '#1c3350', fg: '#e8e2cc', wear: 0.3, lines: [['MERIDIAN FERRY', 0.74, F_SERIF, 'bold', '#e8e2cc', 0.16]] }));
        s > 0 ? labelQuad(B, 'label', uv, [0.4, cw + 0.016, dz + 1.66], [-3.6, cw + 0.016, dz + 1.66], 0.3) : labelQuad(B, 'label', uv, [-3.6, -cw - 0.016, dz + 1.66], [0.4, -cw - 0.016, dz + 1.66], 0.3);
        const ring = []; for (let i = 0; i <= 14; i++) { const a = (i / 14) * TAU; ring.push([-4.6 + Math.cos(a) * 0.27, s * (cw + 0.07), dz + 1.75 + Math.sin(a) * 0.27]); } B.tube('matt', ring, 0.05, 6, (t) => (Math.floor(t * 8) % 2 ? hex('#d9d4c2') : hex('#b8441c')));
        rail(B, [-Ln * 0.47, s * bm * 0.3, dz + 0.05], [-6.5, s * bm * 0.4, dz + 0.02], { h: 1.0, pitch: 1.2, col: wht }); rail(B, [2.4, s * bm * 0.42, dz + 0.05], [Ln * 0.36, s * bm * 0.2, sh(0.86) - 0.28], { h: 0.95, pitch: 1.3, col: wht });
      }
      rail(B, [-Ln * 0.47, -bm * 0.3, dz + 0.05], [-Ln * 0.47, bm * 0.3, dz + 0.05], { h: 1.0, pitch: 1.1, col: wht });
      for (const yy of [-0.9, 0.9]) B.box('timber', -8.6, yy - 0.22, dz, -6.9, yy + 0.22, dz + 0.45, hex('#6a5038'), { bevel: 0.02 });
      B.box('paint', 0.3, -1.15, dz + 2.13, 2.1, 1.15, dz + 4.0, wht, { bevel: 0.04, skip: 'z' }); B.box('paint', 0.1, -1.3, dz + 4.0, 2.35, 1.3, dz + 4.08, hex('#7d817d'), { bevel: 0.02 });
      B.dirt = 0.1; B.box('glass', 2.1, -1.0, dz + 3.0, 2.108, 1.0, dz + 3.6, hex('#10161a'), { skip: 'xyYzZ' }); for (const s of [-1, 1]) B.quad('matt', [s > 0 ? 1.95 : 0.5, s * 1.156, dz + 3.0], [s > 0 ? 0.5 : 1.95, s * 1.156, dz + 3.0], [s > 0 ? 0.5 : 1.95, s * 1.156, dz + 3.6], [s > 0 ? 1.95 : 0.5, s * 1.156, dz + 3.6], hex('#10161a'));
      B.dirt = 0.6; B.lathe('paint', -1.7, 0, dz + 2.13, [[0.46, 0], [0.44, 1.5], [0.45, 1.52], [0.45, 1.95], [0.4, 1.95]], 14, (px, py, h) => (h > 1.5 ? hex('#141414') : hex('#b3935a')));
      B.tube('paint', [[2.25, 0, dz + 4.05], [2.25, 0, dz + 6.4]], 0.045, 6, wht); B.tube('paint', [[2.25, -0.7, dz + 5.6], [2.25, 0.7, dz + 5.6]], 0.02, 5, wht); B.tube('paint', [[-Ln * 0.47, 0, dz + 0.9], [-Ln * 0.47 - 0.5, 0, dz + 2.6]], 0.02, 5, wht);
      for (const fx of [-6, -2.5, 1, 4.5]) tyre(B, fx, bm * 0.5 + 0.12, sh((fx / Ln) + 0.5) - 0.85, 0, true);
    } else if (o.house) { const hx = -Ln * 0.22, hw = bm * 0.3, hz = sh(0.3) - 0.3; B.box('paint', hx - 1.1, -hw, hz, hx + 1.0, hw, hz + 1.95, hex('#d9d4c2'), { bevel: 0.03 }); B.box('paint', hx - 1.2, -hw - 0.08, hz + 1.95, hx + 1.15, hw + 0.08, hz + 2.03, hex('#3a3d3b'), { bevel: 0.02 });
      const gu = winCell(B.sheet, 0); for (const s of [-1, 1]) for (const dx of [-0.6, 0.1]) { const a = [hx + dx, s * (hw + 0.004), hz + 1.2], b = [hx + dx + 0.5, s * (hw + 0.004), hz + 1.2]; s > 0 ? B.quad('glass', b, a, [a[0], a[1], hz + 1.7], [b[0], b[1], hz + 1.7], WHITE, [[gu[0], gu[1]], [gu[2], gu[1]], [gu[2], gu[3]], [gu[0], gu[3]]]) : B.quad('glass', a, b, [b[0], b[1], hz + 1.7], [a[0], a[1], hz + 1.7], WHITE, [[gu[0], gu[1]], [gu[2], gu[1]], [gu[2], gu[3]], [gu[0], gu[3]]]); }
      B.quad('glass', [hx + 1.004, hw - 0.1, hz + 1.2], [hx + 1.004, -hw + 0.1, hz + 1.2], [hx + 1.004, -hw + 0.1, hz + 1.7], [hx + 1.004, hw - 0.1, hz + 1.7], WHITE, [[gu[0], gu[1]], [gu[2], gu[1]], [gu[2], gu[3]], [gu[0], gu[3]]]);
      B.tube('paint', [[hx + 1.6, 0, hz + 0.3], [hx + 1.6, 0, hz + 6.2]], 0.07, 8, hex('#6a4a2a')); B.tube('paint', [[hx + 1.6, 0, hz + 2.2], [hx + 4.6, 0, hz + 4.4]], 0.05, 6, hex('#6a4a2a')); B.tube('metal', [[hx + 1.6, 0, hz + 6.1], [Ln * 0.48, 0, sh(0.98) + 0.2]], 0.008, 4, hex('#2a2a2a')); B.tube('metal', [[hx + 1.6, 0, hz + 6.1], [hx - 1.0, 0, hz + 2.0]], 0.008, 4, hex('#2a2a2a'));
      B.box('paint', -Ln * 0.46, -bm * 0.3, sh(0.05) - 0.2, -Ln * 0.4, bm * 0.3, sh(0.05) + 1.6, hex('#2a2d2c')); for (let i = 0; i < 4; i++) fishBoxes(B, Ln * 0.12 + i * 0.9, (i % 2 - 0.5) * 0.8, sh(0.6) - 0.3, 0.1 * i, o.seed + i, 2);
    } else { for (const t of [0.3, 0.52, 0.72]) B.box('timber', (t - 0.5) * Ln - 0.11, -bm * 0.42, sh(t) - 0.22, (t - 0.5) * Ln + 0.11, bm * 0.42, sh(t) - 0.18, hex('#7a6a50')); B.box('paint', -Ln * 0.5 - 0.04, -0.2, 0.05, -Ln * 0.5 + 0.02, 0.2, sh(0) + 0.25, hex('#3a2c1c')); }
  });
  B.dirt = 1;
}
// a heap of net with its floats: a lumpy sheet thrown over hidden lumps (the tarpaulin method)
function netHeap(B, x, y, seed, o = {}) {
  const r = rng(seed), z = groundAt(x, y), nx = 12, ny = 10, W = o.w || 1.7, D = o.d || 1.2, lumps = [], secs = [];
  for (let i = 0; i < 4; i++) lumps.push([(r() - 0.5) * W * 0.6, (r() - 0.5) * D * 0.6, 0.25 + r() * 0.3]);
  const c0 = hex(o.col || '#2f4a44');
  for (let j = 0; j <= ny; j++) { const row = []; for (let i = 0; i <= nx; i++) { const px = (i / nx - 0.5) * W, py = (j / ny - 0.5) * D; let h = 0.02; for (const l of lumps) { const dd = Math.hypot(px - l[0], py - l[1]); h = Math.max(h, l[2] - 0.5 * dd - 0.6 * dd * dd); } const e = Math.min(i, nx - i, j, ny - j) / 2; h = h * clamp(e, 0, 1) + 0.03 * vnoise2(px * 9 + seed, py * 9); row.push([px, py, Math.max(0.012, h)]); } secs.push(row); }
  B.at(x, y, z, r() * 3, () => { B.dirt = 0.6; B.g0 = z; B.loft('fabric', secs, (p) => mulc(c0, 0.6 + 0.6 * vnoise2(p[0] * 14 + seed, p[1] * 14)), { closed: false, flip: true });
    for (let i = 0; i < 7; i++) { const l = lumps[i % 4], a = r() * TAU, dd = r() * 0.35; B.lathe('matt', l[0] + Math.cos(a) * dd, l[1] + Math.sin(a) * dd, Math.max(0.03, l[2] - 0.5 * dd - 0.6 * dd * dd), [[0, 0], [0.05, 0.02], [0.065, 0.07], [0.05, 0.12], [0, 0.14]], 8, hex(r() < 0.6 ? '#b8541c' : '#d9d4c2')); } B.g0 = null; });
  B.dirt = 1;
}
function drum(B, x, y, seed) { // a steel drum with rolling hoops, dented paint
  const r = rng(seed), z = groundAt(x, y), c = hex(['#2f4a6a', '#6a2a24', '#3a5a3a', '#5a2f1a', '#40464a'][Math.floor(r() * 5)]);
  B.dirt = 1; B.g0 = z; B.lathe('paint', x, y, z, [[0, 0], [0.285, 0], [0.29, 0.02], [0.285, 0.04], [0.285, 0.29], [0.297, 0.3], [0.285, 0.31], [0.285, 0.58], [0.297, 0.59], [0.285, 0.6], [0.285, 0.85], [0.29, 0.87], [0.285, 0.885], [0.27, 0.885], [0.27, 0.86], [0, 0.86]], 18, (px, py, h) => mixc(c, RUST, sstep(0.5, 0.8, vnoise3(px * 9 + seed, py * 9, h * 7)) * 0.7 + (h > 0.84 ? 0.3 : 0))); B.g0 = null;
}
