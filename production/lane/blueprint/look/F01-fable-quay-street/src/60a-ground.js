// ---------------------------------------------------------------------------------------------------------
// The street's ground from the game's road plan: carriageways, kerb stones, flags, setts, the quay and its cope,
// the ferry landing. Places, widths and levels are read from DATA (map.json and the kit rows of tune.json).
// ---------------------------------------------------------------------------------------------------------
const K = DATA.kit, LOOK = DATA.look;
const road = (id) => DATA.roads.find((r) => r.id === id);
const QR = road('quay_road'), QS = road('quay_street');
const QSX = QS.pts[0][0], QY0 = QS.pts[1][1], HALF_QS = QS.carriageway_m / 2, HALF_QR = QR.carriageway_m / 2, KERB = QS.kerb_upstand_m, PAVE = QS.left.width_m;
const FLAT_END = QY0 + K['quay_street.flat_m'], TOP_Y = QY0 + QS.built.length_m;
// the made ground's height (the same rule the shaders use): flat 12 m, then 1 in 12 to the top, easing on beyond
const hill = (y) => clamp((y - FLAT_END) / (TOP_Y - FLAT_END), 0, 1) * QS.built.climb_m + clamp((y - TOP_Y) / 140, 0, 1) * 2.6;
const reach = (x) => clamp(1 - (Math.abs(x - QSX) - K['hill.full_m']) / (K['hill.zero_m'] - K['hill.full_m']), 0, 1);
const landZ = (x, y) => hill(y) * reach(x);
const EDGE_Y = DATA.quay_edges[0].pts[0][1], DROP = DATA.quay_edges[0].drop_to_water_m, COPE = DATA.quay_edges[0].cope_m;
const XW = -60, XE = 250;                      // how far west and east the quay road is laid in full
const BEV = LOOK.bevel_m;
// granite greys for kerbs, copes and setts
const GRANITE = [hex('#8a8985'), hex('#7d7f84'), hex('#948c85'), hex('#84827c'), hex('#9a9690')];
const YELLOW = hex('#c9a528'), WHITE_PAINT = hex('#d6d4c8');

function buildGround(B) {
  const r = rng(DATA.prop_seed);
  B.dirt = 0; B.g0 = null;
  const camber = (t) => -0.045 * t * t;      // t: -1 at one channel, 1 at the other
  // ---- the quay road's carriageway, in cross strips so the gutters hold water ----
  {
    const ys = [-HALF_QR, -HALF_QR + 0.45, -2.3, 0, 2.3, HALF_QR - 0.45, HALF_QR], ax = [0.75, 0.45, 0, 0, 0, 0.6, 1];
    for (let x = XW; x < 560; x += (x < XE ? 2 : 20)) {
      const x1 = x + (x < XE ? 2 : 20);
      for (let j = 0; j < ys.length - 1; j++) {
        // the mouth of Quay Street takes the north channel's water away
        const mouth = x >= QSX - HALF_QS - PAVE && x1 <= QSX + HALF_QS + PAVE, a0 = mouth && j >= 4 ? 0.1 : ax[j], a1 = mouth && j >= 4 ? 0.1 : ax[j + 1];
        const P = (px, k, a) => { B.aux = a; return [px, ys[k], camber(ys[k] / HALF_QR)]; };
        const bk = B.bucket('asphalt'), col = WHITE;
        const i0 = (B.aux = a0, B.v(bk, x, ys[j], camber(ys[j] / HALF_QR), 0, 0, 1, col, x, ys[j])), i1 = B.v(bk, x1, ys[j], camber(ys[j] / HALF_QR), 0, 0, 1, col, x1, ys[j]);
        B.aux = a1; const i2 = B.v(bk, x1, ys[j + 1], camber(ys[j + 1] / HALF_QR), 0, 0, 1, col, x1, ys[j + 1]), i3 = B.v(bk, x, ys[j + 1], camber(ys[j + 1] / HALF_QR), 0, 0, 1, col, x, ys[j + 1]);
        bk.idx(i0, i1, i2); bk.idx(i0, i2, i3);
      }
    }
    B.aux = 0;
  }
  // ---- Quay Street's carriageway, climbing ----
  {
    const xs = [-HALF_QS, -HALF_QS + 0.4, -1.5, 0, 1.5, HALF_QS - 0.4, HALF_QS], ax = [1, 0.6, 0, 0, 0, 0.6, 1], bk = B.bucket('asphalt');
    for (let y = QY0; y < 70; y += 1) {
      const y1 = y + 1, row = (yy) => xs.map((dx, k) => { B.aux = ax[k] * (yy < QY0 + 1.5 ? 0.3 : 1); return B.v(bk, QSX + dx, yy, hill(yy) + camber(dx / HALF_QS) * 0.8, 0, 0, 1, WHITE, QSX + dx, yy); });
      const a = row(y), b = row(y1);
      for (let k = 0; k < xs.length - 1; k++) { bk.idx(a[k], a[k + 1], b[k + 1]); bk.idx(a[k], b[k + 1], b[k]); }
    }
    B.aux = 0;
  }
  // ---- the two corners where Quay Street meets the quay road: a two metre radius, the pavement's own width ----
  const corner = (cx, sx) => { // cx: the pavement's back corner; sx: +1 for the east corner, -1 for the west
    const cy = QY0 + PAVE, R = PAVE, n = 10, arc = [];
    for (let i = 0; i <= n; i++) { const t = (i / n) * Math.PI / 2; arc.push([cx - sx * R * Math.sin(t), cy - R * Math.cos(t)]); } // from due south of the centre round to due west (or east)
    const up = (m, a, b, c, z, aux) => { const cr = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]); B.aux = aux || 0; const A = [a[0], a[1], z], Bb = [b[0], b[1], z], C = [c[0], c[1], z]; cr > 0 ? B.tri(m, A, Bb, C, WHITE, [a, b, c]) : B.tri(m, A, C, Bb, WHITE, [a, c, b]); B.aux = 0; };
    for (let i = 0; i < n; i++) {
      up('asphalt', [cx - sx * R, QY0], arc[i], arc[i + 1], -0.045, 0.9);                                                   // the carriageway's spandrel
      const k = (R - 0.15) / R, a = [cx + (arc[i][0] - cx) * k, cy + (arc[i][1] - cy) * k], b = [cx + (arc[i + 1][0] - cx) * k, cy + (arc[i + 1][1] - cy) * k];
      up('flags', [cx, cy], a, b, KERB);                                                                                   // the pavement's quarter round
      // a short kerb stone on the radius
      const mx = (arc[i][0] + arc[i + 1][0]) / 2, my = (arc[i][1] + arc[i + 1][1]) / 2, ang = Math.atan2(arc[i + 1][1] - arc[i][1], arc[i + 1][0] - arc[i][0]), len = Math.hypot(arc[i + 1][0] - arc[i][0], arc[i + 1][1] - arc[i][1]);
      const g = GRANITE[Math.floor(r() * GRANITE.length)];
      B.dirt = 0.6; B.at(mx, my, 0, ang, () => B.box('stone', -len / 2 + 0.004, sx > 0 ? -0.145 : -0.005, -0.12, len / 2 - 0.004, sx > 0 ? 0.005 : 0.145, KERB + (r() - 0.5) * 0.006, mulc(g, 0.8 + 0.25 * r()), { bevel: BEV, skip: 'z' })); B.dirt = 0;
    }
  };
  corner(QSX + HALF_QS + PAVE, 1); corner(QSX - HALF_QS - PAVE, -1);
  // ---- kerb stones: three feet of granite each, laid along every pavement edge ----
  const kerbRun = (ax, ay, bx, by, side) => { // side: which hand of the run the pavement lies on (+1 left)
    const L = Math.hypot(bx - ax, by - ay), n = Math.max(1, Math.round(L / 0.915)), ang = Math.atan2(by - ay, bx - ax), dx = (bx - ax) / n, dy = (by - ay) / n;
    for (let i = 0; i < n; i++) {
      const x0 = ax + dx * i, y0 = ay + dy * i, x1 = x0 + dx, y1 = y0 + dy, z0 = landZ(x0, y0), z1 = landZ(x1, y1), g = mulc(GRANITE[Math.floor(r() * GRANITE.length)], 0.78 + 0.28 * r()), len = L / n;
      B.dirt = 0.6;
      if (Math.abs(z1 - z0) < 0.002) B.at(x0, y0, z0, ang, () => B.box('stone', 0.004, side > 0 ? 0 : -0.15, -0.12, len - 0.004, side > 0 ? 0.15 : 0, KERB + (r() - 0.5) * 0.006, g, { bevel: BEV, skip: 'z' }));
      else { const ox = -Math.sin(ang) * 0.075 * side, oy = Math.cos(ang) * 0.075 * side; B.bar('stone', [x0 + ox + dx * 0.004, y0 + oy + dy * 0.004, z0 + KERB / 2 - 0.06], [x1 + ox - dx * 0.004, y1 + oy - dy * 0.004, z1 + KERB / 2 - 0.06], 0.15, KERB + 0.12, g); }
      B.dirt = 0;
    }
  };
  const QW = QSX - HALF_QS, QE = QSX + HALF_QS;
  kerbRun(XW, QY0, QW - PAVE, QY0, 1); kerbRun(QE + PAVE, QY0, XE, QY0, 1);
  kerbRun(QW, QY0 + PAVE, QW, 66, 1); kerbRun(QE, QY0 + PAVE, QE, 66, -1);
  // ---- flags: the quay road's north pavement and Quay Street's two ----
  const strip = (m, x0, y0, x1, y1, lift, stepx, stepy, aux = 0) => {
    const bk = B.bucket(m), nx = Math.max(1, Math.round((x1 - x0) / stepx)), ny = Math.max(1, Math.round((y1 - y0) / stepy)), rows = [];
    for (let j = 0; j <= ny; j++) { const row = []; for (let i = 0; i <= nx; i++) { const x = x0 + (x1 - x0) * i / nx, y = y0 + (y1 - y0) * j / ny; B.aux = typeof aux === 'function' ? aux(x, y) : aux; row.push(B.v(bk, x, y, landZ(x, y) + lift, 0, 0, 1, WHITE, x, y)); } rows.push(row); }
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { bk.idx(rows[j][i], rows[j][i + 1], rows[j + 1][i + 1]); bk.idx(rows[j][i], rows[j + 1][i + 1], rows[j + 1][i]); }
    B.aux = 0;
  };
  const backAux = (x, y) => 0.25;
  strip('flags', XW, QY0 + 0.15, QW - PAVE, QY0 + PAVE, KERB, 4, 2, backAux); strip('flags', QE + PAVE, QY0 + 0.15, XE, QY0 + PAVE, KERB, 4, 2, backAux);
  strip('flags', QW - PAVE - 0.125, QY0 + PAVE, QW - 0.15, 66, KERB, 2, 1, backAux); strip('flags', QE + 0.15, QY0 + PAVE, QE + PAVE + 0.125, 66, KERB, 2, 1, backAux);
  // the strip of setts between the quay road's flags and the walls, and the land under everything
  strip('setts', XW, QY0 + PAVE, QW - PAVE - 0.125, QY0 + PAVE + 1.2, KERB - 0.01, 6, 1.2, 0.5); strip('setts', QE + PAVE + 0.125, QY0 + PAVE, XE, QY0 + PAVE + 1.2, KERB - 0.01, 6, 1.2, 0.5);
  strip('earth', XW - 40, QY0 + PAVE + 1.2, XE + 60, 150, -0.09, 5, 4);
  // ---- the foot ways: the gap between the cottages and the shops, and the yards' lane ----
  strip('setts', 77.6, 25.5, QW - PAVE - 0.125, 28.5, 0.1, 4, 1.5, 0.4);
  strip('setts', 148.75, 8, 151.25, 66, 0.06, 1.25, 2, 0.4); strip('setts', 151.25, QY0 + PAVE, 160.5, 8.6, 0.06, 3, 1, 0.4);
  // ---- the quay's own strip: a flush channel course, setts to the cope, the cope stones, the wall ----
  strip('setts', XW, EDGE_Y + COPE, XE, -HALF_QR - 0.3, 0, 4, 1.2, (x, y) => (y < -6.6 ? 0.15 : 0.5));
  strip('setts', XE, EDGE_Y + COPE, 560, -HALF_QR - 0.3, 0, 30, 2.4, 0.3);
  B.quad('setts', [560, -HALF_QR - 0.3, -0.06], [XW, -HALF_QR - 0.3, -0.06], [XW, -HALF_QR - 0.3, 0], [560, -HALF_QR - 0.3, 0], mulc(WHITE, 0.6));
  for (let x = XW; x < XE; x += 0.915) { const g = mulc(GRANITE[Math.floor(r() * GRANITE.length)], 0.7 + 0.25 * r()); B.dirt = 0.5; B.box('stone', x + 0.004, -HALF_QR - 0.3, -0.2, x + 0.911, -HALF_QR, -0.043 + (r() - 0.5) * 0.004, g, { skip: 'zxXyY' }); B.dirt = 0; }
  const proud = K['quay.cope_proud_m'], deep = K['quay.cope_deep_m'];
  for (let x = XW; x < 560; ) {
    const len = x < XE ? 1.1 + r() * 0.5 : 12, g = mulc(GRANITE[Math.floor(r() * GRANITE.length)], 0.72 + 0.3 * r());
    B.dirt = 0.7; B.box('stone', x + 0.006, EDGE_Y, proud - deep, x + len - 0.006, EDGE_Y + COPE, proud + (r() - 0.5) * 0.008, g, { bevel: x < XE ? 0.03 : 0 }); B.dirt = 0; x += len;
  }
  // the wall: coursed blocks, darker and greener toward the water where the tide wets it
  {
    const zs = [proud - deep, -1.0, -1.9, -2.6, -DROP - 0.1, -DROP - 3], cs = [hex('#6f6c66'), hex('#5a5852'), hex('#3d3f38'), hex('#2a2f27'), hex('#1c211c'), hex('#101310')];
    B.dirt = 0.9;
    for (let x = XW - 200; x < 760; x += 12) for (let j = 0; j < zs.length - 1; j++) B.quad('concrete', [x, EDGE_Y, zs[j + 1]], [x + 12, EDGE_Y, zs[j + 1]], [x + 12, EDGE_Y, zs[j]], [x, EDGE_Y, zs[j]], (p) => (p[2] === zs[j] ? cs[j] : cs[j + 1]));
    B.dirt = 0;
  }
  // ---- road paint ----
  const mark = (pts, w, col, lift = 0.004) => { // a painted line along points, w wide, lying on the made ground
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / L * w / 2, ny = (b[0] - a[0]) / L * w / 2;
      const z = (p) => (Math.abs(p[1]) <= HALF_QR + 0.01 ? camber(p[1] / HALF_QR) : landZ(p[0], p[1]) + camber((p[0] - QSX) / HALF_QS) * 0.8) + lift;
      const q = [[a[0] - nx, a[1] - ny], [b[0] - nx, b[1] - ny], [b[0] + nx, b[1] + ny], [a[0] + nx, a[1] + ny]].map((p) => [p[0], p[1], z(p)]);
      B.aux = a[2] === undefined ? 0 : a[2];
      B.quad('marking', q[0], q[1], q[2], q[3], col, 'g');
    }
    B.aux = 0;
  };
  const dashed = (a, b, on, off, w, col, aux) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]), ux = (b[0] - a[0]) / L, uy = (b[1] - a[1]) / L; for (let s = 0; s < L; s += on + off) { const e = Math.min(L, s + on); mark([[a[0] + ux * s, a[1] + uy * s, aux], [a[0] + ux * e, a[1] + uy * e, aux]], w, col); } };
  const line = (a, b, w, col, aux, seg = 2) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(L / seg)), pts = []; for (let i = 0; i <= n; i++) pts.push([a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n, aux]); mark(pts, w, col); };
  // double yellow lines by the kerbs (the Hook sheet's street has them), round both corners
  for (const off of [0.28, 0.46]) {
    line([XW, QY0 - off], [QW - PAVE, QY0 - off], 0.075, YELLOW, 0.8); line([QE + PAVE, QY0 - off], [XE, QY0 - off], 0.075, YELLOW, 0.8);
    line([QW + off, QY0 + PAVE], [QW + off, 17.6], 0.075, YELLOW, 0.8, 1); line([QE - off, 15.2], [QE - off, 60], 0.075, YELLOW, 0.8, 1);
    for (const [cx, sx] of [[QE + PAVE, 1], [QW - PAVE, -1]]) { const pts = []; for (let i = 0; i <= 10; i++) { const t = (i / 10) * Math.PI / 2, R = PAVE + off; pts.push([cx - sx * R * Math.sin(t), QY0 + PAVE - R * Math.cos(t), 0.8]); } mark(pts, 0.075, YELLOW); }
  }
  line([QE - 0.28, QY0 + PAVE], [QE - 0.28, 9.2], 0.075, YELLOW, 0.8, 1); line([QE - 0.46, QY0 + PAVE], [QE - 0.46, 9.2], 0.075, YELLOW, 0.8, 1);
  // the quay road's broken white centre line, close-set where it passes the junction
  dashed([XW, 0], [QSX - 26, 0], 2, 7, 0.1, WHITE_PAINT, 0); dashed([QSX - 26, 0], [QSX + 26, 0], 4, 2, 0.1, WHITE_PAINT, 0); dashed([QSX + 26, 0], [XE, 0], 2, 7, 0.1, WHITE_PAINT, 0);
  // give way at the mouth of Quay Street
  dashed([QSX + 0.1, QY0 + 0.25], [QE - 0.1, QY0 + 0.25], 0.6, 0.3, 0.2, WHITE_PAINT, 0.2); dashed([QSX + 0.1, QY0 + 0.6], [QE - 0.1, QY0 + 0.6], 0.6, 0.3, 0.2, WHITE_PAINT, 0.2); dashed([QW + 0.1, QY0 + 0.42], [QSX - 0.1, QY0 + 0.42], 0.6, 0.3, 0.1, WHITE_PAINT, 0.2);
  // the ranks: a broken yellow bay; the public rank at the landing lettered TAXIS (Mickey's cars are not taxis, so its bay is plain)
  const STROKES = { T: [[0, 1, 1, 1], [0.5, 1, 0.5, 0]], A: [[0, 0, 0.5, 1], [0.5, 1, 1, 0], [0.22, 0.38, 0.78, 0.38]], X: [[0, 0, 1, 1], [0, 1, 1, 0]], I: [[0.5, 0, 0.5, 1]], S: [[1, 1, 0, 1], [0, 1, 0, 0.5], [0, 0.5, 1, 0.5], [1, 0.5, 1, 0], [1, 0, 0, 0]] };
  for (const rk of DATA.ranks) {
    const [[ax, ay], [bx, by]] = rk.pts, hw = K['rank.width_m'] / 2;
    if (rk.id === 'rank_ferry') {
      const y0 = Math.max(ay - hw, -HALF_QR + 0.12), y1 = ay + hw;
      dashed([ax, y1], [bx, y1], 1.0, 0.5, 0.1, YELLOW, 0.3); dashed([ax, y0], [ax, y1], 0.6, 0.3, 0.1, YELLOW, 0.5); dashed([bx, y0], [bx, y1], 0.6, 0.3, 0.1, YELLOW, 0.5);
      // tall road letters, read from the carriageway
      const word = 'TAXIS', lw = 0.62, lh = 1.5, gap = 0.3, x0 = (ax + bx) / 2 + (word.length * (lw + gap) - gap) / 2, yb = ay + hw - 0.35;
      [...word].forEach((ch, i) => { for (const s of STROKES[ch]) line([x0 - i * (lw + gap) - s[0] * lw, yb - s[1] * lh], [x0 - i * (lw + gap) - s[2] * lw, yb - s[3] * lh], 0.11, YELLOW, 0.3, 0.5); });
    } else if (rk.id === 'rank_mickeys') {
      const x0 = ax - hw, x1 = QE - 0.62;
      dashed([x0, ay], [x0, by], 1.0, 0.5, 0.1, YELLOW, 0.2); dashed([x0, ay], [x1, ay], 0.6, 0.3, 0.1, YELLOW, 0.4); dashed([x0, by], [x1, by], 0.6, 0.3, 0.1, YELLOW, 0.4);
    }
  }
}

// ---------------------------------------------------------------------------------------------------------
// The ferry landing on its plot: boards on piles, iron rails, the gates at its head, the gangway down to the
// lower stage, the shelter. Sizes from map.json's plots and the kit's rows.
// ---------------------------------------------------------------------------------------------------------
const IRON = hex('#16181a'), IRON_BLUE = hex('#1d2b33'), RUST = hex('#5a2f1a'), TARRED = hex('#1a1612');
function rail(B, a, b, o = {}) { // posts and two rails between a and b (map points with z)
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(L / (o.pitch || 2))), h = o.h || 1.1, col = o.col || IRON_BLUE;
  for (let i = 0; i <= n; i++) {
    const t = i / n, x = lerp(a[0], b[0], t), y = lerp(a[1], b[1], t), z = lerp(a[2], b[2], t);
    if ((i === 0 && o.noFirst) || (i === n && o.noLast)) continue;
    B.g0 = z; B.cbox('paint', x, y, z, 0.06, 0.06, h, col, { bevel: 0.008 }); B.cbox('paint', x, y, z, 0.16, 0.16, 0.012, col); B.lathe('paint', x, y, z + h, [[0.03, 0], [0.042, 0.02], [0.03, 0.05], [0, 0.06]], 8, col);
  }
  B.g0 = null;
  for (const k of [0.5, 0.97]) B.tube('paint', [[a[0], a[1], a[2] + h * k], [b[0], b[1], b[2] + h * k]], 0.021, 6, col);
  if (o.mesh) for (let i = 0; i < n; i++) for (let j = 1; j < 8; j++) { const t = (i + j / 8) / n, x = lerp(a[0], b[0], t), y = lerp(a[1], b[1], t), z = lerp(a[2], b[2], t); B.tube('paint', [[x, y, z + 0.08], [x, y, z + h * 0.5]], 0.008, 4, col); }
}
function buildLanding(B, sheet) {
  const p = DATA.plots.find((q) => q.id === 'ferry_landing'), xs = p.o.map((q) => q[0]), ys = p.o.map((q) => q[1]);
  const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys), cx = (x0 + x1) / 2, gap = K['landing.gangway_m'] / 2, r = rng(15);
  B.dirt = 0;
  // the deck: boards running out to sea, in bays with a cross joint over each row of piles
  { const bk = B.bucket('deck'), nx = 11, ny = 10, rows = [];
    for (let j = 0; j <= ny; j++) { const row = []; for (let i = 0; i <= nx; i++) { const x = lerp(x0, x1, i / nx), y = lerp(y0, y1, j / ny); B.aux = 0.25 * vnoise2(x * 0.3, y * 0.3); row.push(B.v(bk, x, y, 0, 0, 0, 1, WHITE, y, x)); } rows.push(row); }
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { bk.idx(rows[j][i], rows[j][i + 1], rows[j + 1][i + 1]); bk.idx(rows[j][i], rows[j + 1][i + 1], rows[j + 1][i]); } B.aux = 0; }
  B.dirt = 1;
  const wood = hex('#4a3f33'), dark = hex('#241e18');
  // the edge beams and the underside
  B.box('timber', x0, y0, -0.3, x1, y0 + 0.2, 0.0, wood, { skip: 'Z' }); B.box('timber', x0, y0, -0.3, x0 + 0.2, y1, 0.0, wood, { skip: 'Z' }); B.box('timber', x1 - 0.2, y0, -0.3, x1, y1, 0.0, wood, { skip: 'Z' });
  B.quad('timber', [x0, y1, -0.3], [x1, y1, -0.3], [x1, y0, -0.3], [x0, y0, -0.3], dark);
  // a kerb timber round the open edges, bolted down
  for (const [ax, ay, bx, by] of [[x0, y0, x0 + 0.16, y1], [x1 - 0.16, y0, x1, y1], [x0, y0, cx - gap, y0 + 0.16], [cx + gap, y0, x1, y0 + 0.16]]) B.box('timber', ax, ay, 0, bx, by, 0.11, mulc(wood, 1.15), { bevel: 0.015 });
  // piles and their walings, tarred, green at the tide line
  for (let x = x0 + 1; x <= x1 - 1 + 0.01; x += 4) for (let y = y0 + 1; y <= y1 - 1 + 0.01; y += 4.5) {
    B.cyl('timber', x, y, -DROP - 2.5, -0.3, 0.2, 0.17, 10, (px, py, z) => (z < 2.9 ? hex('#1f2a1e') : z < 3.7 ? hex('#2b2a22') : dark));
    if (y + 4.5 <= y1) B.box('timber', x - 0.09, y, -1.0, x + 0.09, y + 4.5, -0.78, dark);
  }
  for (let y = y0 + 1; y <= y1 - 1 + 0.01; y += 4.5) B.box('timber', x0 + 1, y - 0.08, -0.62, x1 - 1, y + 0.08, -0.4, dark);
  // rails on three sides, the seaward side open at the gangway
  rail(B, [x0 + 0.1, y1 - 0.3, 0.11], [x0 + 0.1, y0 + 0.1, 0.11], {}); rail(B, [x1 - 0.1, y1 - 0.3, 0.11], [x1 - 0.1, y0 + 0.1, 0.11], {});
  rail(B, [x0 + 0.1, y0 + 0.1, 0.11], [cx - gap - 0.08, y0 + 0.1, 0.11], { noFirst: true }); rail(B, [cx + gap + 0.08, y0 + 0.1, 0.11], [x1 - 0.1, y0 + 0.1, 0.11], { noLast: true });
  // the gangway: six metres down to the lower stage, cleated boards and a hand rail each side
  const gz = -1.2, gy = y0 - 6;
  { const n = 12; for (let i = 0; i < n; i++) { const ya = lerp(y0, gy, i / n), yb = lerp(y0, gy, (i + 1) / n), za = lerp(0, gz, i / n), zb = lerp(0, gz, (i + 1) / n); B.dirt = 0; B.quad('deck', [cx - gap, yb, zb], [cx + gap, yb, zb], [cx + gap, ya, za], [cx - gap, ya, za], WHITE, [[yb, cx - gap], [yb, cx + gap], [ya, cx + gap], [ya, cx - gap]]); B.dirt = 1; B.box('timber', cx - gap + 0.1, ya - 0.03, za - 0.01, cx + gap - 0.1, ya + 0.03, za + 0.03, mulc(wood, 0.8)); }
    B.quad('timber', [cx - gap, y0, -0.25], [cx + gap, y0, -0.25], [cx + gap, gy, gz - 0.25], [cx - gap, gy, gz - 0.25], dark);
    for (const s of [-1, 1]) { B.bar('timber', [cx + s * gap, y0, -0.12], [cx + s * gap, gy, gz - 0.12], 0.1, 0.26, wood); rail(B, [cx + s * (gap - 0.05), y0 - 0.1, 0.0], [cx + s * (gap - 0.05), gy + 0.1, gz], { pitch: 1.5, h: 1.05 }); } }
  // the lower stage, on its own piles, with a tyre or two along the berth and steps on into the water
  { const sx0 = cx - 5, sx1 = cx + 5, sy0 = gy - 3.6, sy1 = gy;
    B.dirt = 0; B.quad('deck', [sx0, sy0, gz], [sx1, sy0, gz], [sx1, sy1, gz], [sx0, sy1, gz], WHITE, [[sy0, sx0], [sy0, sx1], [sy1, sx1], [sy1, sx0]]); B.dirt = 1;
    B.box('timber', sx0, sy0, gz - 0.3, sx1, sy1, gz - 0.001, wood, { skip: 'Z' });
    for (const x of [sx0 + 0.4, cx - 1.7, cx + 1.7, sx1 - 0.4]) for (const y of [sy0 + 0.3, sy1 - 0.3]) B.cyl('timber', x, y, -DROP - 2.5, gz + (y < sy0 + 1 ? 0.9 : -0.3), 0.19, 0.16, 10, (px, py, z) => (z < 2.9 ? hex('#1f2a1e') : dark));
    rail(B, [sx0 + 0.1, sy1 - 0.1, gz], [cx - gap - 0.1, sy1 - 0.1, gz], { pitch: 1.6 }); rail(B, [cx + gap + 0.1, sy1 - 0.1, gz], [sx1 - 0.1, sy1 - 0.1, gz], { pitch: 1.6 });
    rail(B, [sx0 + 0.1, sy1 - 0.1, gz], [sx0 + 0.1, sy0 + 0.1, gz], { pitch: 1.7, noFirst: true }); rail(B, [sx1 - 0.1, sy1 - 0.1, gz], [sx1 - 0.1, sy0 + 0.1, gz], { pitch: 1.7, noFirst: true });
    for (const x of [sx0 + 1.5, cx - 2.6, cx, cx + 2.6, sx1 - 1.5]) tyre(B, x, sy0 - 0.14, gz - 0.5, Math.PI / 2, true);
    for (let i = 0; i < 7; i++) B.box('concrete', sx1 - 0.02, sy0 + 0.2, gz - 0.28 * (i + 1), sx1 + 0.35 * (i + 1), sy0 + 1.6, gz - 0.28 * i, hex(i > 3 ? '#232b22' : '#4a4a44'));
  }
  // the gates at the landing's head: a pair of barred iron leaves hung on posts, standing open onto the deck
  const gd = DATA.doors.find((d) => d.id === 'd_landing_gangway');
  for (const s of [-1, 1]) {
    const px = gd.x + s * 1.55, py = gd.y - 0.12;
    B.g0 = 0; B.cbox('paint', px, py, 0, 0.14, 0.14, 1.5, IRON, { bevel: 0.012 }); B.lathe('paint', px, py, 1.5, [[0.07, 0], [0.085, 0.03], [0.05, 0.08], [0.06, 0.13], [0, 0.17]], 8, IRON); B.g0 = null;
    B.at(px, py, 0.06, -Math.PI / 2 + s * 0.32, () => { // each leaf swung back over the boards
      const L = 1.42; B.bar('paint', [0, 0, 0.14], [L, 0, 0.14], 0.035, 0.05, IRON); B.bar('paint', [0, 0, 1.2], [L, 0, 1.2], 0.035, 0.05, IRON); B.bar('paint', [L, 0, 0.1], [L, 0, 1.26], 0.04, 0.04, IRON);
      for (let i = 1; i < 9; i++) B.tube('paint', [[L * i / 9, 0, 0.14], [L * i / 9, 0, 1.2 + (i % 2 ? 0.1 : 0.16)]], 0.011, 5, IRON);
      B.bar('paint', [0, 0, 0.14], [L, 0, 1.2], 0.02, 0.03, IRON);
    });
  }
  // the company's board over the gate, on its own two posts at the landward edge
  { const bx = gd.x + 4.2, by = gd.y + 0.45;
    for (const s of [-1.1, 1.1]) { B.g0 = 0; B.cbox('paint', bx + s, by, 0, 0.08, 0.08, 3.0, IRON, { bevel: 0.008 }); B.g0 = null; }
    const uvA = sheet.ask('ferry-board', 620, 250, (x, w, h, rr) => drawBoard(x, w, h, rr, { bg: '#123040', fg: '#e8e2cc', border: '#e8e2cc', wear: 0.5, lines: [['MERIDIAN FERRY', 0.32, F_SERIF, 'bold'], ['PASSENGERS · PARCELS · CYCLES', 0.15, F_SANS, 'bold'], ['SAILINGS AS CHALKED BELOW', 0.13, F_SANS, 'normal']] }));
    B.dirt = 0.4; B.box('paint', bx - 1.25, by - 0.03, 2.05, bx + 1.25, by + 0.03, 3.0, hex('#123040'));
    labelQuad(B, 'label', uvA, [bx + 1.2, by + 0.035, 2.08], [bx - 1.2, by + 0.035, 2.08], 0.88);
    // the chalked board: the next boat
    const uvC = sheet.ask('ferry-chalk', 300, 200, (x, w, h, rr) => { x.fillStyle = '#20241f'; x.fillRect(0, 0, w, h); x.strokeStyle = '#7a6a4a'; x.lineWidth = 10; x.strokeRect(5, 5, w - 10, h - 10); x.fillStyle = 'rgba(232,230,214,0.82)'; x.font = 'italic 34px ' + F_SERIF; x.textAlign = 'center'; x.fillText('NEXT BOAT', w / 2, 62); x.font = 'bold 76px ' + F_SERIF; x.fillText('9.20', w / 2, 142); x.font = 'italic 22px ' + F_SERIF; x.fillText('weather permitting', w / 2, 178); distress(x, w, h, rr, 0.3, 'rgba(200,200,190,0.12)'); });
    B.box('timber', bx - 0.5, by - 0.03, 1.15, bx + 0.5, by + 0.03, 1.85, hex('#3a2c1c')); labelQuad(B, 'label', uvC, [bx + 0.47, by + 0.035, 1.18], [bx - 0.47, by + 0.035, 1.18], 0.64);
    B.dirt = 1;
  }
}
// a quad lettered from the sheet: a is its lower left corner and b its lower right, seen from the front; h its height
function labelQuad(B, m, uv, a, b, h, o = {}) {
  const d = B.dirt; B.dirt = o.dirt === undefined ? 0.25 : o.dirt;
  const top = o.lean ? [o.lean[0], o.lean[1]] : [0, 0];
  B.quad(m, a, b, [b[0] + top[0], b[1] + top[1], b[2] + h], [a[0] + top[0], a[1] + top[1], a[2] + h], o.col || WHITE, [[uv[0], uv[1]], [uv[2], uv[1]], [uv[2], uv[3]], [uv[0], uv[3]]]);
  B.dirt = d;
}
// an old tyre: lying, or hung as a fender
function tyre(B, x, y, z, yaw = 0, hung = false, R = 0.31) {
  const col = hex('#141414'), n = 14, m = 8, bk = B.bucket('rubber'), rows = [];
  B.at(x, y, z, yaw, () => {
    for (let i = 0; i <= n; i++) { const a = (i / n) * TAU, row = []; for (let j = 0; j <= m; j++) { const b = (j / m) * TAU, rr = R - 0.1 + 0.1 * Math.cos(b), h = 0.09 * Math.sin(b) * 1.1; const px = rr * Math.cos(a), py = rr * Math.sin(a); const P = hung ? [px, h, py + R] : [px, py, h + 0.1]; const N = hung ? [Math.cos(b) * Math.cos(a), Math.sin(b), Math.cos(b) * Math.sin(a)] : [Math.cos(b) * Math.cos(a), Math.cos(b) * Math.sin(a), Math.sin(b)]; row.push(B.v(bk, P[0], P[1], P[2], N[0], N[1], N[2], col, i / n, j / m)); } rows.push(row); }
    for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const a = rows[i][j], b = rows[i + 1][j], c = rows[i + 1][j + 1], d = rows[i][j + 1]; if (hung) { bk.idx(a, c, b); bk.idx(a, d, c); } else { bk.idx(a, b, c); bk.idx(a, c, d); } }
  });
}
