// ---------------------------------------------------------------------------------------------------------
// The street put together: the map's plots, furniture and props each in its place, the short authored lists
// (the landing's clutter, what stands outside each shop, the parked cars), and what the street looks onto.
// ---------------------------------------------------------------------------------------------------------
function towardRoad(x, y, id) { // the unit vector from a thing to the nearest point of its road's line
  const r = road(id) || QR; let best = 1e9, v = [0, -1];
  for (let s = 0; s < r.pts.length - 1; s++) { const [ax, ay] = r.pts[s], [bx, by] = r.pts[s + 1], l2 = (bx - ax) ** 2 + (by - ay) ** 2, f = clamp(((x - ax) * (bx - ax) + (y - ay) * (by - ay)) / l2, 0, 1), px = ax + (bx - ax) * f, py = ay + (by - ay) * f, d = Math.hypot(px - x, py - y); if (d < best && d > 0.01) { best = d; v = [(px - x) / d, (py - y) / d]; } }
  return v;
}
function shelterAt(B, sheet, p) { // the landing's shelter: iron posts, panels to the waist, glass above, a flat roof, a bench; open to the road
  const xs = p.o.map((q) => q[0]), ys = p.o.map((q) => q[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys), h = K['shelter.height_m'], gr = hex('#243a30');
  B.dirt = 0.9; B.g0 = 0;
  for (const [x, y] of [[x0, y0], [x1, y0], [x0, y1], [x1, y1], [(x0 + x1) / 2, y0]]) B.cbox('paint', x, y, 0, 0.09, 0.09, h, gr, { bevel: 0.01 });
  B.g0 = null; B.box('paint', x0 - 0.2, y0 - 0.2, h, x1 + 0.2, y1 + 0.3, h + 0.1, mulc(gr, 0.8), { bevel: 0.02 }); B.box('metal', x0 - 0.22, y1 + 0.28, h - 0.05, x1 + 0.22, y1 + 0.34, h + 0.06, hex('#4a4d4c'));
  B.box('paint', x0, y0 - 0.025, 0.05, x1, y0 + 0.025, 0.95, gr); B.box('paint', x0 - 0.025, y0, 0.05, x0 + 0.025, y1, 0.95, gr); B.box('paint', x1 - 0.025, y0, 0.05, x1 + 0.025, y1, 0.95, gr);
  B.dirt = 0.1; B.quad('glasst', [x1, y0, 0.95], [x0, y0, 0.95], [x0, y0, h], [x1, y0, h]); B.quad('glasst', [x0, y0, 0.95], [x1, y0, 0.95], [x1, y0, h], [x0, y0, h]); B.quad('glasst', [x0, y0, 0.95], [x0, y1, 0.95], [x0, y1, h], [x0, y0, h]); B.quad('glasst', [x1, y1, 0.95], [x1, y0, 0.95], [x1, y0, h], [x1, y1, h]);
  B.dirt = 0.8; B.box('timber', x0 + 0.2, y0 + 0.1, 0.42, x1 - 0.2, y0 + 0.5, 0.47, hex('#5a4630'), { bevel: 0.01 }); for (const x of [x0 + 0.4, x1 - 0.4]) B.box('paint', x - 0.03, y0 + 0.12, 0, x + 0.03, y0 + 0.46, 0.42, IRON);
  const uv = sheet.ask('timetable', 220, 300, (c, w, hh, rr) => { c.fillStyle = '#e9e4d2'; c.fillRect(0, 0, w, hh); c.fillStyle = '#123040'; c.fillRect(0, 0, w, 54); c.fillStyle = '#e9e4d2'; c.font = 'bold 24px ' + F_SERIF; c.textAlign = 'center'; c.fillText('MERIDIAN FERRY', w / 2, 36); c.fillStyle = '#222'; c.font = '15px ' + F_SANS; c.textAlign = 'left'; ['Weekdays', '6.40  7.20  8.00  8.40', '9.20  10.40  12.00', '1.20  2.40  4.00  4.40', '5.20  6.00  7.20  9.20', 'Sundays', '9.20  12.00  4.00  7.20'].forEach((t, i) => { c.font = (t.length < 10 ? 'bold ' : '') + '15px ' + F_SANS; c.fillText(t, 16, 86 + i * 30); }); distress(c, w, hh, rr, 0.4, 'rgba(90,80,60,0.3)'); });
  labelQuad(B, 'label', uv, [x0 + 1.2, y0 + 0.03, 1.05], [x0 + 1.9, y0 + 0.03, 1.05], 0.95);
  B.dirt = 1;
}
function gull(B, x, y, z, yaw, flying) {
  B.at(x, y, z, yaw, () => { B.dirt = 0; const w = hex('#d9d9d4'), g = hex('#7d8389');
    if (flying) { for (const s of [-1, 1]) { B.quad('fabric', [-0.07, 0, 0], [0.09, 0, 0], [0.05, s * 0.33, 0.08], [-0.1, s * 0.3, 0.07], g); B.quad('fabric', [-0.1, s * 0.3, 0.07], [0.05, s * 0.33, 0.08], [-0.02, s * 0.62, 0.0], [-0.12, s * 0.6, -0.01], mulc(g, 0.7)); } B.lathe('matt', 0, 0, -0.03, [[0, 0], [0.04, 0.02], [0.03, 0.07], [0, 0.08]], 6, w, { sx: 3.5 }); }
    else { B.lathe('matt', 0, 0, 0.05, [[0, 0], [0.055, 0.04], [0.06, 0.1], [0.035, 0.17], [0, 0.19]], 8, w, { sx: 1.9 }); B.lathe('matt', 0.1, 0, 0.2, [[0, 0], [0.03, 0.02], [0.03, 0.05], [0, 0.07]], 6, w); B.box('matt', -0.16, -0.05, 0.1, 0.06, 0.05, 0.15, g, { bevel: 0.02 }); B.box('matt', 0.13, -0.008, 0.215, 0.18, 0.008, 0.23, hex('#b89a2a')); for (const s of [-0.02, 0.02]) B.box('matt', 0.0, s - 0.004, 0, 0.008, s + 0.004, 0.06, hex('#b88a6a')); }
  });
}
function buildStreet(THREE, world, sheet, Q) {
  const B = new Builder(); B.sheet = sheet;
  const r = rng(DATA.prop_seed);
  buildGround(B); buildLanding(B, sheet);
  // ---- every building plot of the map, the near ones in full ----
  const placed = {};
  for (const p of DATA.plots) {
    if (!p.b) continue;
    if (p.use === 'shelter') { shelterAt(B, sheet, p); continue; }
    if (p.use === 'hut') { const xs = p.o.map((q) => q[0]), ys = p.o.map((q) => q[1]); B.dirt = 1; B.g0 = 0; B.box('timber', Math.min(...xs), Math.min(...ys), 0, Math.max(...xs), Math.max(...ys), 2.4, hex('#4a4034')); B.g0 = null; continue; }
    placed[p.id] = terrace(B, sheet, p, { simple: !p.id.startsWith('qs_') });
  }
  yards(B);
  // ---- the map's own street furniture ----
  for (const c of DATA.lamps) { const t = towardRoad(c.x, c.y, c.road); lampColumn(B, c.x, c.y, Math.round(t[0]), Math.round(t[1])); }
  DATA.bollards.forEach((q, i) => {
    if (q.kind === 'mooring_bollard') return q.edge === 'edge_sea_west' && q.x > XW && q.x < XE ? mooringBollard(B, q.x, q.y, 100 + i) : null;
    let x = q.x, y = q.y; // the map stands a foot way's end bollards on the way's own end point, which for two ways is in a carriageway: they are drawn at the pavement's back instead
    if (onCarriageway(x, y)) { if (Math.abs(y) < HALF_QR + 0.1) y = QY0 + 0.5; else x = x < QSX ? QSX - HALF_QS - PAVE + 0.25 : QSX + HALF_QS + PAVE - 0.25; }
    laneBollard(B, x, y);
  });
  for (const q of DATA.ladders) if (q.edge === 'edge_sea_west' && q.x > XW && q.x < XE) quayLadder(B, q.x);
  for (const q of DATA.phones) kiosk(B, sheet, q.x, q.y);
  for (const q of DATA.furniture) {
    if (q.kind === 'pillar_box') pillarBox(B, sheet, q.x, q.y); else if (q.kind === 'dustbin') dustbin(B, q.x, q.y, 5); else if (q.kind === 'bench') bench(B, q.x, q.y, 0);
    else if (q.kind === 'bus_stop') { const z = groundAt(q.x, q.y); B.dirt = 1; B.g0 = z; B.cyl('metal', q.x, q.y, z, z + 2.6, 0.03, 0.03, 8, hex('#7d8183')); B.g0 = null; const uv = sheet.ask('bus', 128, 128, (c, w, h, rr) => drawBoard(c, w, h, rr, { bg: '#e9e4d2', fg: '#1f3a2a', border: '#1f3a2a', wear: 0.4, lines: [['BUS', 0.36, F_SANS, 'bold'], ['STOP', 0.36, F_SANS, 'bold']] })); labelQuad(B, 'label', uv, [q.x + 0.031, q.y - 0.2, z + 2.15], [q.x + 0.031, q.y + 0.2, z + 2.15], 0.4); labelQuad(B, 'label', uv, [q.x - 0.031, q.y + 0.2, z + 2.15], [q.x - 0.031, q.y - 0.2, z + 2.15], 0.4); }
  }
  for (const q of DATA.plates) { // street name plates: white enamel, black capitals, 1.5 m in from the corner
    const t = towardRoad(q.x, q.y, q.road), tx = Math.round(t[0]), ty = Math.round(t[1]), z = groundAt(q.x, q.y) + 2.45, wx = q.x - tx * 0.085, wy = q.y - ty * 0.085;
    const uv = sheet.ask('plate' + q.text, 420, 92, (c, w, h, rr) => drawBoard(c, w, h, rr, { bg: '#e9e6da', fg: '#17191a', border: '#17191a', wear: 0.35, lines: [[q.text, 0.6, F_SERIF, 'bold', '#17191a', 0.1]] }));
    B.dirt = 0.4; labelQuad(B, 'label', uv, [wx + ty * 0.55, wy - tx * 0.55, z], [wx - ty * 0.55, wy + tx * 0.55, z], 0.24);
  }
  // ---- the map's props, each grown into a small cluster; any the scatter left on a carriageway is dropped ----
  const PK = DATA.prop_kinds, BOARDS = [
    [125.1, 16.5, ['FRESH', 'TODAY', 'COD', 'HADDOCK', 'KIPPERS'], '#1c5562', '#f1ead2'], [125.1, 22.5, ['CASH PAID', 'GOLD', 'WATCHES', 'RADIOS'], '#1b2140', '#e3bf58'], [125.1, 34.5, ['SERVICE', 'WASH', 'OPEN', '8 TILL 11'], '#e1dbc6', '#1f4a6b'],
    [125.1, 40.5, ['POTATOES', '5 LB 40p', 'EGGS', 'BREAD'], '#243d2d', '#efe6c8'], [125.1, 47.5, ['ROPE', 'BY THE', 'FATHOM'], '#272c30', '#d9cfae'], [114.9, 31.5, ['THE PILOT', 'FERRY', 'FARES', 'TO RISE'], '#e9e4d2', '#17191a'],
    [114.9, 37.5, ['KEYS CUT', 'WHILE', 'YOU WAIT'], '#292927', '#e6dcc0'], [114.9, 43.5, ['HOT', 'DINNERS', 'TEAS', '30p'], '#6a4a1a', '#f4ecd2'], [125.1, 10.5, ['CARS', 'DAY &', 'NIGHT', DATA.mickeys_phone], '#551d22', '#e8c46a'], [51.7, 6.6, ['ALL DAY', 'BREAKFAST', '£1.80'], '#7a1f1c', '#f4ecd2']];
  const QUAY_BOARDS = [['DANGER', 'DEEP', 'WATER'], ['NO', 'PARKING', 'ON QUAY'], ['FERRY', 'TICKETS', 'AT THE', 'LANDING']];
  DATA.props.forEach(([k, x, y], i) => {
    if (onCarriageway(x, y) || x < XW + 2 || x > XE - 2) return;
    const kind = PK[k], seed = DATA.prop_seed + i * 7919, q = rng(seed), z = groundAt(x, y), onQuay = y < -HALF_QR, onQS = Math.abs(x - QSX) < HALF_QS + PAVE + 0.2 && y > QY0 + PAVE;
    const wallYaw = onQS ? Math.PI / 2 : 0, wx = onQS ? (x < QSX ? QSX - HALF_QS - PAVE + 0.3 : QSX + HALF_QS + PAVE - 0.3) : x;
    if (kind === 'bench') bench(B, x, y, onQuay ? 0 : onQS ? (x < QSX ? -Math.PI / 2 : Math.PI / 2) : Math.PI);
    else if (kind === 'bicycle') onQS ? bicycle(B, wx, y, wallYaw, (x < QSX ? 1 : -1) * 0.2, seed) : bicycle(B, x, y, q() * 3, 0.1, seed);
    else if (kind === 'crates') { const n = 2 + Math.floor(q() * 3), ya = q() * 0.5; for (let j = 0; j < n; j++) { const st = j < 2; crate(B, x + (st ? 0 : 0.55 + q() * 0.2) * Math.cos(wallYaw), y + (st ? 0 : 0.55 + q() * 0.2) * Math.sin(wallYaw), z + (st ? j * 0.3 : 0), ya + (q() - 0.5) * 0.3, seed + j, { fill: onQS && x > QSX && y > 37 && y < 44 ? ['#8a2a1e', '#b8922e', '#4a6a34'][j % 3] : null }); } }
    else if (kind === 'dustbin') { dustbin(B, x, y, seed, { rubber: q() < 0.3 }); if (q() < 0.6) dustbin(B, x + 0.56 * Math.cos(wallYaw + 0.2), y + 0.56 * Math.sin(wallYaw + 0.2), seed + 1); if (q() < 0.5) litter(B, x, y, seed + 2, { n: 4, spread: 0.6 }); }
    else if (kind === 'fish_boxes') { fishBoxes(B, x, y, z, wallYaw + q() * 0.4, seed, 2 + Math.floor(q() * 4)); fishBoxes(B, x + 0.9 * Math.cos(wallYaw), y + 0.9 * Math.sin(wallYaw) + (q() - 0.5) * 0.2, z, wallYaw + q() * 0.4, seed + 3, 1 + Math.floor(q() * 3)); if (q() < 0.5) tub(B, x - 0.8 * Math.cos(wallYaw), y - 0.8 * Math.sin(wallYaw), z, seed + 4, false); }
    else if (kind === 'grit_bin') gritBin(B, sheet, x, y, onQS ? (x < QSX ? -Math.PI / 2 : Math.PI / 2) : onQuay ? Math.PI : 0);
    else if (kind === 'litter') { litter(B, x, y, seed, { n: 7, spread: 0.7 }); litter(B, x, y, seed + 9, { n: 12, spread: 0.9, leaves: true }); }
    else if (kind === 'tub') tub(B, x, y, z, seed, onQS && x < QSX && y < 26);
    else if (kind === 'sign') {
      let bd = null, best = 9; for (const b of BOARDS) { const d = Math.hypot(b[0] - x, b[1] - y); if (d < best) { best = d; bd = b; } }
      const lines = bd ? bd[2] : QUAY_BOARDS[i % 3], bg = bd ? bd[3] : '#e9e4d2', fg = bd ? bd[4] : '#8a1c1c';
      aBoard(B, sheet, x, y, onQS ? 0.15 * (q() - 0.5) : Math.PI / 2 + 0.3 * (q() - 0.5), lines.join(''), (c, w, h, rr) => drawBoard(c, w, h, rr, { bg, fg, border: fg, wear: 0.5, lines: lines.map((t) => [t, 0.8 / lines.length, F_SANS, 'bold']) }));
    }
  });
  // ---- authored: the landing's clutter, in clusters along its rails and at its head ----
  B.dirt = 1;
  const DECK = [['fish', 6.2, -10.5, 0.1, 4], ['fish', 7.1, -10.3, 0.3, 2], ['fish', 5.6, -12.2, 1.6, 3], ['tub', 6.9, -11.7], ['crate', 5.5, -15.8, 0.2, 2], ['crate', 6.3, -16.1, 0.9, 1], ['rope', 7.4, -17.6], ['fish', 24.3, -11.5, 0.05, 5], ['fish', 24.4, -12.6, 1.5, 3], ['fish', 23.3, -11.2, 0.4, 2], ['tub', 23.2, -13.1],
    ['rope', 22.6, -15.9], ['pots', 24.0, -18.6], ['pots', 23.1, -19.9], ['crate', 24.3, -21.8, 0.3, 2], ['rope', 9.2, -24.6], ['fish', 5.9, -22.4, 0.2, 3], ['fish', 5.8, -23.5, 1.4, 2], ['tub', 7.0, -23.0], ['bin', 12.4, -8.6], ['bench', 19.6, -26.4, Math.PI], ['bench', 9.8, -26.4, Math.PI], ['bike', 23.6, -24.6, 1.57], ['trolley', 16.9, -10.6], ['cases', 17.6, -11.9]];
  for (const d of DECK) {
    const [kind, x, y, a, n] = d;
    if (kind === 'fish') fishBoxes(B, x, y, 0, a, Math.round(x * 31 + y * 7), n); else if (kind === 'tub') tub(B, x, y, 0, Math.round(x * 13), false); else if (kind === 'crate') for (let j = 0; j < n; j++) crate(B, x, y, j * 0.3, a + j * 0.2, Math.round(x * 17 + j));
    else if (kind === 'bin') dustbin(B, x, y, 9); else if (kind === 'bench') bench(B, x, y, a); else if (kind === 'bike') bicycle(B, x, y, a, 0.16, 41);
    else if (kind === 'rope') { const pts = [], q = rng(Math.round(x * 91)); for (let t = 0; t <= 90; t++) { const an = t * 0.42, rr = 0.42 - (t % 15) * 0.012 - Math.floor(t / 15) * 0.02; pts.push([x + Math.cos(an) * rr, y + Math.sin(an) * rr, 0.03 + Math.floor(t / 15) * 0.045]); } for (let t = 1; t < 9; t++) pts.push([x + 0.42 + t * 0.16, y + Math.sin(t * 0.9) * 0.14, 0.03]); B.g0 = 0; B.tube('fabric', pts, 0.024, 6, mulc(hex('#a08a5c'), 0.7 + 0.3 * q()), { vs: 0.1 }); B.g0 = null; }
    else if (kind === 'pots') { // a lobster pot: a net cage on hoops with a slatted base, a float beside it
      B.at(x, y, 0, x * 1.3, () => { B.g0 = 0; for (let i = 0; i < 6; i++) B.box('timber', -0.34, -0.24 + i * 0.085, 0, 0.34, -0.19 + i * 0.085, 0.02, hex('#6a5a40')); for (const hx of [-0.32, 0, 0.32]) { const pts = []; for (let i = 0; i <= 10; i++) { const an = (i / 10) * Math.PI; pts.push([hx, Math.cos(an) * 0.24, 0.02 + Math.sin(an) * 0.3]); } B.tube('timber', pts, 0.012, 5, hex('#5a4a34')); }
        for (let i = 1; i < 10; i += 1) { const an = (i / 10) * Math.PI; B.tube('fabric', [[-0.32, Math.cos(an) * 0.24, 0.02 + Math.sin(an) * 0.3], [0.32, Math.cos(an) * 0.24, 0.02 + Math.sin(an) * 0.3]], 0.004, 3, hex('#3a5a4a')); } B.lathe('matt', 0.55, 0.1, 0, [[0, 0], [0.1, 0.03], [0.13, 0.13], [0.1, 0.23], [0, 0.26]], 10, hex('#b8541c')); B.g0 = null; });
    } else if (kind === 'trolley') { B.at(x, y, 0, 0.5, () => { B.g0 = 0; B.box('metal', -0.3, -0.03, 0.12, 0.3, 0.0, 1.25, hex('#4a5a66')); B.box('metal', -0.3, -0.32, 0.1, 0.3, 0.0, 0.13, hex('#4a5a66')); for (const s of [-0.34, 0.34]) { const ring = []; for (let i = 0; i <= 12; i++) { const an = (i / 12) * TAU; ring.push([s, 0.03 + Math.cos(an) * 0.1, 0.1 + Math.sin(an) * 0.1]); } B.tube('rubber', ring, 0.022, 5, hex('#151515')); } B.g0 = null; }); }
    else if (kind === 'cases') { B.g0 = 0; B.at(x, y, 0, 0.3, () => { B.box('matt', -0.35, -0.11, 0, 0.35, 0.11, 0.5, hex('#5a3a24'), { bevel: 0.03 }); B.box('matt', -0.25, 0.16, 0, 0.3, 0.6, 0.2, hex('#3a4a3a'), { bevel: 0.03 }); B.box('metal', -0.08, -0.02, 0.5, 0.08, 0.02, 0.54, BRASS); }); B.g0 = null; }
  }
  for (const [x, i, a] of [[4.1, 3, 2.0], [4.1, 6, 0.6], [25.9, 4, 3.6], [25.9, 9, 5.2]]) gull(B, x, -7.925 + (-27.9 + 7.925) * i / 10, 1.27, a, false);
  gull(B, 17.5, -7.025, 0.785, 1.2, false);
  for (const [x, y, z, a] of [[28, -44, 9, 0.4], [41, -60, 14, 0.9], [8, -70, 11, 2.6], [130, -30, 16, 0.2], [146, -52, 22, 1.4], [171, -38, 13, 5.2], [150, 30, 24, 3.3], [96, -64, 19, 4.1], [-12, -40, 7, 1.1]]) gull(B, x, y, z, a, true);
  // ---- authored: the working quay east of the landing, in clusters between the bollards ----
  for (const [x0, n] of [[113.2, 3], [126.4, 2], [141.2, 2], [156.6, 2], [171.0, 1], [92.0, 2], [66.0, 1], [40.5, 2]]) {
    const sd = Math.round(x0 * 7); fishBoxes(B, x0, -6.2, 0, 0.15, sd, 2 + n); fishBoxes(B, x0 + 0.95, -6.35, 0, 1.5, sd + 1, n); netHeap(B, x0 + 2.4, -5.8, sd + 2, { col: n > 2 ? '#2f4a44' : '#3a4a5a' }); drum(B, x0 + 4.0, -6.35, sd + 3); if (n > 1) drum(B, x0 + 4.62, -6.1, sd + 4); if (n > 2) { drum(B, x0 + 4.2, -5.6, sd + 5); crate(B, x0 + 5.5, -6.2, 0, 0.3, sd + 6); crate(B, x0 + 5.55, -6.22, 0.3, 0.5, sd + 7); tub(B, x0 - 0.9, -5.7, 0, sd + 8, false); }
  }
  boat(B, 128, -17, 0.35, { length: 6.2, beam: 2.0, hull: '#22455a', seed: 21 }); boat(B, 143, -25, 2.3, { length: 5.4, beam: 1.9, hull: '#7a2a24', seed: 23 }); boat(B, 117, -31, 1.1, { length: 5.8, beam: 2.0, hull: '#cfc9b4', rail: '#2a4a6a', seed: 25 }); boat(B, 158, -19, 5.9, { length: 6.6, beam: 2.1, hull: '#2f4a3a', seed: 27 });
  for (const [x, y, c] of [[124, -22, '#b8541c'], [136, -31, '#b8541c'], [150, -27, '#c9c4b0'], [110, -24, '#8a2a24'], [166, -30, '#b8541c']]) { B.dirt = 0.5; B.lathe('matt', x, y, -DROP - 0.12, [[0, 0], [0.22, 0.05], [0.3, 0.25], [0.22, 0.45], [0, 0.5]], 10, hex(c)); }
  // ---- authored: outside the shops ----
  { const g = placed.qs_grocer; if (g) for (let i = 0; i < 4; i++) { const u = 0.9 + i * 0.75, px = g.O[0] + g.Ux * u + g.nx * 0.45, py = g.O[1] + g.Uy * u + g.ny * 0.45, z = groundAt(px, py); crate(B, px, py, z, Math.PI / 2 + 0.05 * i, 300 + i, {}); crate(B, px, py, z + 0.3, Math.PI / 2 + 0.1 - 0.05 * i, 310 + i, { fill: ['#8a2a1e', '#b8922e', '#4a6a34', '#a55a2c'][i] }); }
    const im = placed.qs_ironmonger; if (im) { const bx = (u, v) => [im.O[0] + im.Ux * u + im.nx * v, im.O[1] + im.Uy * u + im.ny * v]; for (let i = 0; i < 4; i++) { const [px, py] = bx(im.du + 0.75 + (i % 2) * 0.3, 0.3 + Math.floor(i / 2) * 0.32), z = groundAt(px, py); B.dirt = 0.7; B.g0 = z; B.lathe('metal', px, py, z, [[0.1, 0], [0.105, 0.01], [0.14, 0.26], [0.15, 0.27], [0.15, 0.285], [0.135, 0.285], [0.1, 0.03], [0, 0.02]], 12, hex('#8b9092')); B.g0 = null; } const [dx, dy] = bx(im.du - 0.8, 0.35); dustbin(B, dx, dy, 77); }
    // Mickey's corner: a bin and bags by the gable, a bicycle under the window
    const mk = placed.qs_mickeys; if (mk) { const bx = (u, v) => [mk.O[0] + mk.Ux * u + mk.nx * v, mk.O[1] + mk.Uy * u + mk.ny * v]; let [px, py] = bx(1.6, 0.28); bicycle(B, px, py, mk.yaw, -0.19, 12); [px, py] = bx(mk.w + 0.5, -0.6); dustbin(B, px, py, 31); dustbin(B, px + 0.6, py + 0.05, 32, { rubber: true }); litter(B, px, py - 0.3, 88, { n: 9, spread: 1.0, leaves: true }); }
  }
  // leaves and grit in the channels by the kerbs, and the road's own iron: gullies and covers
  for (let y = 8; y < 56; y += 3.1) for (const s of [-1, 1]) litter(B, QSX + s * (HALF_QS - 0.2), y + r(), Math.round(y * 91 + s), { n: 8, spread: 0.22, leaves: true, road: true });
  for (let x = 96; x < 150; x += 3.3) if (Math.abs(x - QSX) > HALF_QS + PAVE) litter(B, x + r(), QY0 - 0.2, Math.round(x * 71), { n: 8, spread: 0.22, leaves: true, road: true });
  B.dirt = 0.8;
  for (const [x, y, ya] of [[QSX - HALF_QS + 0.24, 12.6, 0], [QSX + HALF_QS - 0.24, 19.0, 0], [QSX - HALF_QS + 0.24, 30.5, 0], [QSX + HALF_QS - 0.24, 41.0, 0], [108.0, QY0 - 0.24, Math.PI / 2], [131.0, QY0 - 0.24, Math.PI / 2], [86.0, QY0 - 0.24, Math.PI / 2], [152.0, QY0 - 0.24, Math.PI / 2], [10, QY0 - 0.24, Math.PI / 2], [22, QY0 - 0.24, Math.PI / 2]]) {
    const z = groundAt(x, y) - 0.012; B.at(x, y, z, ya, () => { B.box('paint', -0.17, -0.23, 0, 0.17, 0.23, 0.012, mixc(IRON, RUST, 0.35), { skip: 'z' }); for (let i = 0; i < 6; i++) B.box('rubber', -0.12, -0.2 + i * 0.07, 0.004, 0.12, -0.17 + i * 0.07, 0.014, hex('#030303'), { skip: 'z' }); });
  }
  for (const [x, y] of [[120.6, 2.2], [119.2, 24.0], [104.0, -1.6], [138.0, 1.4], [14.0, 0.6], [120.9, 44.0]]) { const z = (Math.abs(y) < HALF_QR ? -0.045 * (y / HALF_QR) ** 2 : hill(y) - 0.036 * ((x - QSX) / HALF_QS) ** 2) + 0.003; B.cyl('paint', x, y, z - 0.01, z + 0.006, 0.3, 0.3, 18, (px, py, h) => mixc(hex('#2a2826'), RUST, 0.3)); B.cyl('paint', x, y, z + 0.002, z + 0.009, 0.2, 0.2, 14, hex('#1d1c1b')); }
  // ---- Mickey's yard (rooms.json): the shed, the closet in the corner, a firm's car in its bay ----
  { const yd = DATA.rooms.find((q) => q.id === 'mickeys_yard'), wc = DATA.rooms.find((q) => q.id === 'mickeys_wc'); B.dirt = 1;
    if (yd) for (const ob of yd.objs) { if (ob.k === 'shed') { B.g0 = 0.06; B.box('timber', ob.x - ob.w / 2, ob.y - ob.d / 2, 0, ob.x + ob.w / 2, ob.y + ob.d / 2, 1.9, hex('#4a3b28')); B.box('matt', ob.x - ob.w / 2 - 0.12, ob.y - ob.d / 2 - 0.12, 1.9, ob.x + ob.w / 2 + 0.12, ob.y + ob.d / 2 + 0.12, 1.97, hex('#26282a'), { bevel: 0.02 }); B.g0 = null; } else if (ob.k === 'bin') dustbin(B, ob.x, ob.y, 61); }
    if (wc) { const xs = wc.o.map((q) => q[0]), ys = wc.o.map((q) => q[1]); B.g0 = 0.06; B.box('brick_dark', Math.min(...xs), Math.min(...ys), 0, Math.max(...xs), Math.max(...ys), wc.h, WHITE); B.box('matt', Math.min(...xs) - 0.1, Math.min(...ys) - 0.1, wc.h, Math.max(...xs) + 0.1, Math.max(...ys) + 0.1, wc.h + 0.08, hex('#2f3336'), { bevel: 0.02 }); B.g0 = null; }
  }
  // ---- parked cars (the game's invented makes and its plate style): the firm's car on its rank, others at the kerb ----
  const CC = DATA.car_colours;
  car(B, sheet, QSX + HALF_QS - 0.3 - 0.85, 12.05, -Math.PI / 2, { colour: CC[3], plate: 'G418 KAT', door: "MICKEY'S CARS" });
  car(B, sheet, 137.1, 11.0, Math.PI / 2, { colour: CC[2], plate: 'F207 BWL', door: "MICKEY'S CARS" });
  car(B, sheet, QSX - HALF_QS + 0.28 + 0.83, 22.4, Math.PI / 2, { colour: CC[1], plate: 'D731 WAG', kind: 'hatch', length: 3.9 });
  car(B, sheet, QSX - HALF_QS + 0.3 + 0.85, 33.1, Math.PI / 2, { colour: CC[5], plate: 'B482 EBT' });
  car(B, sheet, 8.1, -3.45, Math.PI, { colour: '#1a1c1f', plate: 'E655 NAT', roof: 'TAXI' });
  // ---- boats on their moorings; a trawler alongside the quay east of the street ----
  boat(B, 36, -21, 0.5, { length: 6.4, beam: 2.1, hull: '#274a5a', seed: 3 }); boat(B, -3.5, -25, 2.9, { length: 5.6, beam: 1.9, hull: '#7a2a24', seed: 5 }); boat(B, 44, -35, 1.2, { length: 5.0, beam: 1.8, hull: '#d9d4c2', rail: '#2a4a6a', seed: 7 });
  boat(B, 176, -10.6, 0.02, { length: 17, beam: 5.2, freeboard: 1.7, hull: '#1d3a5c', rail: '#c9c4b0', house: true, seed: 11 });
  boat(B, 208, -11.2, 3.1, { length: 13, beam: 4.4, freeboard: 1.5, hull: '#6a2420', rail: '#d9d4c2', house: true, seed: 13 });
  for (const x of [170, 181]) tyre(B, x, EDGE_Y - 0.14, -1.0, Math.PI / 2, true);
  for (const [x, y, c] of [[30, -30, '#b8541c'], [52, -42, '#b8541c'], [-8, -34, '#c9c4b0'], [70, -24, '#b8541c'], [95, -38, '#8a2a24']]) { B.dirt = 0.5; B.lathe('matt', x, y, -DROP - 0.12, [[0, 0], [0.22, 0.05], [0.3, 0.25], [0.22, 0.45], [0, 0.5]], 10, hex(c)); }
  // the ferry lying at the lower stage, made fast fore and aft
  boat(B, 15.4, -41.0, 0, { length: 19.5, beam: 5.6, freeboard: 1.55, hull: '#16222e', rail: '#d6d3c5', deck: '#5f5a50', ferry: true, seed: 31 });
  for (const [ax, bx] of [[8.4, 11.3], [23.0, 20.0]]) { const pts = []; for (let i = 0; i <= 8; i++) { const t = i / 8; pts.push([lerp(ax, bx, t), lerp(-38.3, -37.3, t), lerp(-1.6, -0.6, t) - 0.25 * Math.sin(t * Math.PI)]); } B.dirt = 0.5; B.tube('fabric', pts, 0.025, 5, hex('#9a8a62')); }
  backdrop(B);
  B.meshes(THREE, MATS, world);
  return B.count();
}
// ---------------------------------------------------------------------------------------------------------
// What the street looks onto: the far bank and its works across the harbour, the dock to the east with one faded
// crane, the town climbing behind. Flat coloured geometry with the colour in the vertices; the far kind sinks
// each piece into the horizon's own tone by a share that grows with distance (carried in aux).
// ---------------------------------------------------------------------------------------------------------
function backdrop(B) {
  const r = rng(1990), hz = (d) => clamp(0.4 + d / 2700, 0, 0.92);
  B.dirt = 0; B.g0 = null;
  const F = (d) => { B.aux = hz(d); };
  // the far bank, the better part of a kilometre over the water: a low shore, sheds, tanks, stacks
  const by = -900;
  F(900); B.box('far', -2400, by - 500, -DROP - 1, 3200, by, 1.5, hex('#3a4034'));
  for (let x = -2300; x < 3100; ) { const w = 30 + r() * 110, h = 5 + r() * 13, d = 900 + r() * 200, c = hex(['#5a4a40', '#4a4f52', '#6a665c', '#3f4448', '#5f574a'][Math.floor(r() * 5)]); F(d); if (r() < 0.7) { B.box('far', x, -d - 30, 1, x + w, -d, 1 + h, c); if (r() < 0.5) B.extrude('far', [[-d - 30, 1 + h], [-d, 1 + h], [-d - 15, 1 + h + 3 + r() * 3]], x, x + w, mulc(c, 0.8)); } x += w + r() * 60; }
  F(1050); for (const [x, h] of [[-640, 46], [-170, 58], [330, 40], [760, 64], [1500, 52], [-1500, 44]]) B.cyl('far', x, -1040, 1, h, 2.6, 1.8, 10, (px, py, z) => (z > h - 8 && z < h - 5 ? hex('#7a3a30') : hex('#5a5550')));
  F(1300); for (const x of [1180, 1280]) B.lathe('far', x, -1250, 1, [[30, 0], [24, 18], [19.5, 38], [19, 50], [21, 66]], 20, hex('#6a6c6e'));
  F(1000); for (let i = 0; i < 7; i++) B.cyl('far', -1150 + i * 44, -980, 1, 12 + (i % 3) * 3, 15, 15, 16, hex('#73767a'));
  { F(1100); const d = 1000, c = hex('#3f474d'), x = 560; for (const s of [-9, 9]) B.box('far', x + s - 1, -d - 1, 1, x + s + 1, -d + 1, 40, c); B.box('far', x - 12, -d - 2, 38, x + 12, -d + 2, 42, c); B.bar('far', [x - 30, -d, 42], [x + 48, -d, 54], 2.0, 2.0, c); B.bar('far', [x, -d, 56], [x + 48, -d, 54], 0.8, 0.8, c); B.box('far', x - 2, -d - 1, 42, x + 2, -d + 1, 58, c); }
  F(950); B.box('far', 96, by - 60, 1, 110, by - 46, 26, hex('#5a5852')); B.extrude('far', [[by - 60, 26], [by - 46, 26], [by - 53, 44]], 96, 110, hex('#4a4a48'));
  // low hills behind the far bank
  { F(2400); const pts = []; for (let x = -3000; x <= 3800; x += 100) pts.push([x, 16 + 44 * fbm2(x * 0.0011, 3.1, 3)]); for (let i = 0; i < pts.length - 1; i++) B.quad('far', [pts[i][0], -2100, 0], [pts[i + 1][0], -2100, 0], [pts[i + 1][0], -2100, pts[i + 1][1]], [pts[i][0], -2100, pts[i][1]], hex('#4a5448')); }
  // east: the basin bridge's parapets, the dock beyond with its sheds, one gantry crane faded on the skyline, a coaster at the fish dock
  B.aux = 0;
  for (const sp of QR.spans || []) for (const y of [HALF_QR + 2.0, -HALF_QR - 2.0]) { B.dirt = 0.8; B.box('concrete', sp.from_x, y - 0.2, -0.5, sp.to_x, y + 0.2, 1.1, hex('#77746c')); B.dirt = 0; }
  F(430); B.box('far', 552, -40, 0, 640, 60, 13, hex('#6a5548')); B.extrude('far', [[-40, 13], [60, 13], [10, 21]], 552, 640, hex('#3f4448'));
  for (let i = 0; i < 8; i++) { const zz = 2.5 + (i % 2) * 5.2; B.box('far', 551.6, -32 + i * 11, zz, 552, -27 + i * 11, zz + 3.2, hex('#1f2428')); }
  for (let i = 0; i < 6; i++) { const y = 70 + i * 48; F(450 + i * 30); B.box('far', 548, y, 0, 600, y + 40, 12 + (i % 2) * 3, hex(i % 2 ? '#5f574a' : '#4f4a44')); B.extrude('far', [[y, 12 + (i % 2) * 3], [y + 40, 12 + (i % 2) * 3], [y + 20, 19 + (i % 2) * 3]], 548, 600, hex('#3a3d40')); }
  { F(1200); const x = 760, y = 150, c = hex('#3f474d'); for (const [dx, dy] of [[-7, -5], [7, -5], [-7, 5], [7, 5]]) B.box('far', x + dx - 0.8, y + dy - 0.8, 0, x + dx + 0.8, y + dy + 0.8, 36, c); B.box('far', x - 9, y - 6, 34, x + 9, y + 6, 38, c); B.bar('far', [x - 30, y, 39], [x + 44, y - 30, 52], 1.8, 1.8, c); B.bar('far', [x, y, 54], [x + 44, y - 30, 52], 0.6, 0.6, c); B.box('far', x - 1.5, y - 1.5, 38, x + 1.5, y + 1.5, 56, c); }
  { F(520); const c = hex('#2a2d30'), x = 600, y = -26; B.box('far', x, y - 6, -DROP, x + 78, y + 6, 3.4, c); B.box('far', x + 4, y - 5, 3.4, x + 20, y + 5, 10, hex('#b9b6ac')); B.cyl('far', x + 12, y, 10, 15, 1.4, 1.2, 8, hex('#7a3a30')); for (const mx of [x + 34, x + 62]) B.box('far', mx - 0.3, y - 0.3, 3.4, mx + 0.3, y + 0.3, 17, c); }
  // north: the town on its hill, row on row, with a chapel's little spire, the school's block, a gas holder and a mill stack
  { const g = hex('#4a5040'); for (let i = 0; i < 12; i++) { const y0 = 150 + i * 40, y1 = y0 + 40, z0 = 3 + i * 1.6, z1 = z0 + 1.6; F(y0 * 0.9); B.quad('far', [-500, y0, z0], [900, y0, z0], [900, y1, z1], [-500, y1, z1], g); } }
  const rows = [96, 118, 146, 178, 214, 256, 300, 350, 410];
  rows.forEach((y, k) => {
    const z = Math.max(0, (y - 70) * 0.038) + (y < 150 ? 2.4 : 0), len = 5.6, hw = 4.2, ht = 5.6 + (k % 2) * 0.6, m = 'far';
    B.aux = clamp((y - 60) / 520, 0.08, 0.7);
    for (let x = -220 + (k % 3) * 7; x < 520; x += len) {
      if (Math.abs(x - 160) < 9 || (y < 150 && x > 60 && x < 190) || r() < 0.06) continue;
      const c = hex(['#7a4a3a', '#6a4436', '#8a5a44', '#6f6a5e', '#7f5240', '#9a938a'][Math.floor(r() * 6)]), rc = hex('#3a3f46');
      B.box(m, x, y - hw, z - 3, x + len - 0.05, y + hw, z + ht, c, { skip: 'zZ' });
      B.quad(m, [x, y - hw - 0.2, z + ht], [x + len, y - hw - 0.2, z + ht], [x + len, y, z + ht + 2.6], [x, y, z + ht + 2.6], rc); B.quad(m, [x + len, y + hw + 0.2, z + ht], [x, y + hw + 0.2, z + ht], [x, y, z + ht + 2.6], [x + len, y, z + ht + 2.6], mulc(rc, 0.9));
      if (y < 260) { B.box(m, x + len - 0.75, y - 0.45, z + ht + 2.0, x + len - 0.15, y + 0.45, z + ht + 3.7, mulc(c, 0.8)); for (const wy of [1.4, 4.0]) { B.box(m, x + wy - 0.45, y - hw - 0.03, z + 1.0, x + wy + 0.45, y - hw, z + 2.5, hex('#1c2226')); B.box(m, x + wy - 0.45, y - hw - 0.03, z + 3.6, x + wy + 0.45, y - hw, z + 5.0, hex('#c9c5b6')); } }
    }
  });
  { F(300); const c = hex('#5a5650'); B.box('far', -14, 270, 6, 8, 292, 17, c); B.extrude('far', [[270, 17], [292, 17], [281, 25]], -14, 8, hex('#3a3f46')); B.box('far', -17, 277, 6, -11, 284, 24, c); B.lathe('far', -14, 280.5, 24, [[3.6, 0], [0.2, 14]], 4, hex('#3a3f46'));
    F(250); const s = hex('#6a4a3c'); B.box('far', 12, 226, 5, 52, 246, 17, s); B.extrude('far', [[226, 17], [246, 17], [236, 22]], 12, 52, hex('#3a3f46'));
    F(420); const gc = hex('#4a5a5c'); B.cyl('far', 330, 340, 8, 24, 15, 15, 20, gc); for (let i = 0; i < 12; i++) { const a = (i / 12) * TAU; B.box('far', 330 + Math.cos(a) * 16.2 - 0.25, 340 + Math.sin(a) * 16.2 - 0.25, 8, 330 + Math.cos(a) * 16.2 + 0.25, 340 + Math.sin(a) * 16.2 + 0.25, 36, mulc(gc, 0.7)); } for (const z of [22, 29, 35.5]) { const pts = []; for (let i = 0; i <= 24; i++) { const a = (i / 24) * TAU; pts.push([330 + Math.cos(a) * 16.2, 340 + Math.sin(a) * 16.2, z]); } B.tube('far', pts, 0.22, 4, mulc(gc, 0.7)); }
    F(250); B.cyl('far', 70, 236, 6, 52, 2.4, 1.5, 10, hex('#6a4438')); }
  B.aux = 0;
}
