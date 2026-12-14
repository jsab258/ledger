// ---------------------------------------------------------------------------------------------------------
// Shopfronts, and the unit that puts walls, windows, door or shopfront, roof and stack together on a plot.
// Names, trades and landmarks come from the game's data (map.json plots, places.json); every name is the
// game's own invention. Nothing is lettered that touches drink or gambling.
// ---------------------------------------------------------------------------------------------------------
const SHOP_USES = new Set(['cab_office', 'fishmonger', 'pawnbroker', 'empty_shop', 'launderette', 'grocer', 'ship_chandler', 'newsagent', 'ironmonger', 'tea_room', 'caff', 'coin_shop', 'second_hand_shop', 'chip_shop', 'shop_shuttered']);
const HOUSE_USES = new Set(['home', 'boarding_house']);
// the authored fronts: wall, colours, lettering. bg and fg are the fascia's paint and its letters.
const FRONTS = {
  qs_mickeys: { gable: true, wall: 'brick_red', shop: { name: "MICKEY'S", sub: 'RADIO CARS  ·  960 418', bg: '#551d22', fg: '#e8c46a', room: 'office', hang: 'CARS' }, stone: '#d8d2c0', kinds: [2, 5], aerial: 0.4 },
  qs_laveracks: { smoke: true, wall: 'render', wcol: '#d5cfbd', shop: { name: "LAVERACK'S", sub: 'WET FISH  ·  SMOKED ON THE QUAY', bg: '#1c5562', fg: '#f1ead2', awning: '#2b5c86', room: 'fish' }, stone: '#e6e1d2', kinds: [1, 3] },
  qs_ritas: { wall: 'brick_red', shop: { name: "RITA'S", sub: 'PAWNBROKER  ·  JEWELLERY BOUGHT', bg: '#1b2140', fg: '#e3bf58', balls: true, room: 'pawn' }, stone: '#1d1f22', kinds: [4, 1], aerial: 2.2 },
  qs_empty_unit: { wall: 'brick_red', shop: { name: '', sub: '', bg: '#6a6558', fg: '#3a352c', room: 'empty', tolet: true }, stone: '#b9b3a0', kinds: [8, 0] },
  qs_launderette: { wall: 'pebble', wcol: '#cdc6b2', shop: { name: 'WASHETERIA', sub: 'SELF SERVICE LAUNDERETTE', bg: '#e1dbc6', fg: '#1f4a6b', room: 'wash' }, stone: '#e6e1d2', kinds: [1, 6] },
  qs_grocer: { smoke: true, wall: 'brick_red', shop: { name: 'HOOK STORES', sub: 'GROCER  ·  PROVISIONS', bg: '#243d2d', fg: '#efe6c8', room: 'grocer' }, stone: '#d8d2c0', kinds: [3, 2], aerial: 5.1 },
  qs_chandler: { wall: 'brick_buff', shop: { name: 'CHANDLERY', sub: "ROPE  ·  LAMPS  ·  SHIPS' STORES", bg: '#272c30', fg: '#d9cfae', room: 'rope' }, stone: '#8f8a7c', kinds: [0, 5] },
  qs_ada: { smoke: true, wall: 'brick_red', door: '#27402f', stone: '#e6e1d2', kinds: [1, 1], tub: true },
  qs_cottage_4: { wall: 'render', wcol: '#c9c3b0', door: '#5a1f1a', stone: '#2a2c2e', kinds: [3, 2] },
  qs_cottage_6: { smoke: true, wall: 'brick_brown', door: '#1d2a5c', stone: '#d8d2c0', kinds: [4, 7], aerial: 1.1 },
  qs_pearts: { wall: 'brick_brown', shop: { name: "PEART'S", sub: 'NEWSAGENT  ·  TOBACCONIST', bg: '#721a1a', fg: '#f4ecd2', room: 'news' } },
  qs_ironmonger: { wall: 'brick_red', shop: { name: 'IRONMONGER', sub: 'KEYS CUT  ·  TOOLS  ·  PARAFFIN', bg: '#292927', fg: '#e6dcc0', room: 'tools' } },
  qs_copper_kettle: { smoke: true, wall: 'render', wcol: '#e0dac8', shop: { name: 'THE COPPER KETTLE', sub: 'TEAS  ·  LUNCHEONS', bg: '#6a4a1a', fg: '#f4ecd2', room: 'tea' } },
  qs_corner_store: { wall: 'brick_dark' },
  quay_smokehouse: { wall: 'brick_dark' }, quay_snooker: { wall: 'brick_brown', board: 'SNOOKER HALL  ·  UPSTAIRS' }, quay_regent: { wall: 'render', wcol: '#d8d0bc', board: 'REGENT HOUSE' },
  quay_caff: { wall: 'brick_red', shop: { name: "RINALDI'S", sub: 'BREAKFASTS  ·  DINNERS  ·  TEAS', bg: '#7a1f1c', fg: '#f4ecd2', room: 'tea' } },
  quay_metcalfes: { smoke: true, wall: 'render', wcol: '#d9d4c6', shop: { name: "METCALFE'S", sub: 'COINS  ·  MEDALS', bg: '#30343a', fg: '#d9cfae', room: 'pawn' } },
  quay_secondhand: { wall: 'brick_brown', shop: { name: 'SECOND HAND', sub: 'RADIOS  ·  COATS  ·  BOUGHT AND SOLD', bg: '#2f5a3c', fg: '#efe6c8', room: 'pawn' } },
  quay_chandler_store: { wall: 'brick_red', board: "CHANDLER'S STORE" }, quay_ships_stores: { wall: 'brick_buff', shop: { name: "SHIP'S STORES", sub: '', bg: '#3a3d3b', fg: '#a9a48f', room: 'shut' } },
  quay_boxing: { wall: 'brick_brown', board: 'BOXING CLUB' },
};
// a timber shopfront for a bay w wide: pilasters and consoles, stall riser, mullioned glass, glazed door and
// fanlight, a canted fascia lettered from the sheet, a cornice with lead on it; and what stands behind the glass
function shopfront(B, sheet, w, du, S, id) {
  const pier = K['shopfront.pier_m'], riser = K['shopfront.riser_m'], head = K['shopfront.head_m'], dw = K['door.width_m'], dh = K['door.height_m'];
  const fb = hex(S.bg), fd = mulc(fb, 0.7), top = head + 0.62, r = rng(strSeed(id));
  B.dirt = 0.8; B.g0 = -0.04;
  for (const x of [0, w - pier]) {
    B.box('paint', x + 0.025, -0.05, 0, x + pier - 0.025, 0.03, head, fb, { bevel: 0.01 }); B.box('paint', x, -0.075, 0, x + pier, 0.03, 0.3, fd, { bevel: 0.012 });
    B.box('paint', x + 0.06, -0.062, 0.42, x + pier - 0.06, -0.05, head - 0.25, fd, { bevel: 0.005 });
    B.box('paint', x - 0.01, -0.08, head - 0.07, x + pier + 0.01, 0.03, head, fb, { bevel: 0.012 });
    B.box('paint', x + 0.02, -0.17, head, x + pier - 0.02, 0.03, top + 0.03, fb, { bevel: 0.035 }); B.box('paint', x + 0.06, -0.2, head + 0.08, x + pier - 0.06, -0.17, top - 0.12, fd, { bevel: 0.02 });
  }
  const a0 = pier, a1 = w - pier, dl = du - dw / 2 - 0.07, dr = du + dw / 2 + 0.07, spans = [];
  if (dl - a0 > 0.35) spans.push([a0, dl]); if (a1 - dr > 0.35) spans.push([dr, a1]);
  const dark = S.room === 'shut';
  for (const [a, b] of spans) {
    B.box('paint', a, 0.03, 0, b, 0.14, riser, fb); B.box('paint', a - 0.005, -0.015, riser, b + 0.005, 0.15, riser + 0.06, fb, { bevel: 0.014 });
    const np = Math.max(1, Math.round((b - a) / 0.75)); for (let i = 0; i < np; i++) { const pa = a + (b - a) * i / np + 0.07, pb = a + (b - a) * (i + 1) / np - 0.07; B.box('paint', pa, 0.012, 0.1, pb, 0.03, riser - 0.08, fd, { bevel: 0.008, skip: 'Y' }); }
    if (dark) { // shuttered: a roller shutter down over the glass
      const n = Math.round((head - riser) / 0.075), sc = hex('#6d7173'); for (let i = 0; i < n; i++) { const z = riser + 0.06 + i * (head - riser - 0.06) / n; B.box('metal', a + 0.03, 0.045, z, b - 0.03, 0.075, z + (head - riser - 0.06) / n - 0.012, mulc(sc, 0.8 + 0.3 * r()), { skip: 'Yxz' }); }
      B.box('metal', a, 0.02, head - 0.02, b, 0.14, head + 0.2, hex('#55595b')); continue;
    }
    const nm = Math.max(1, Math.round((b - a) / 1.3)), tz = 2.03, f = 0.055, y0 = 0.04, y1 = 0.12;
    for (let i = 0; i <= nm; i++) { const x = a + (b - a) * i / nm; B.box('paint', clamp(x - f / 2, a, b - f), y0, riser + 0.06, clamp(x + f / 2, a + f, b), y1, head, fb); }
    B.box('paint', a, y0, tz, b, y1, tz + 0.05, fb); B.box('paint', a, y0, head - 0.05, b, y1, head, fb);
    B.dirt = 0.1; B.quad('glasst', [a, 0.08, riser + 0.06], [b, 0.08, riser + 0.06], [b, 0.08, head], [a, 0.08, head], WHITE); B.dirt = 0.8;
  }
  // the door: frame, a leaf glazed above a kicked panel, brass, a fanlight with the street number on it
  B.box('paint', dl, 0.03, 0, dl + 0.07, 0.14, head, fb); B.box('paint', dr - 0.07, 0.03, 0, dr, 0.14, head, fb); B.box('paint', dl, 0.03, dh + 0.02, dr, 0.14, dh + 0.08, fb);
  { const a = dl + 0.07, b = dr - 0.07, yy = 0.075, dc = dark ? hex('#3a3d3b') : fd;
    B.box('paint', a, yy, 0.02, b, yy + 0.045, 0.82, dc); B.box('paint', a, yy, 0.82, a + 0.1, yy + 0.045, dh + 0.02, dc); B.box('paint', b - 0.1, yy, 0.82, b, yy + 0.045, dh + 0.02, dc); B.box('paint', a + 0.1, yy, dh - 0.1, b - 0.1, yy + 0.045, dh + 0.02, dc);
    B.box('paint', a + 0.1, yy - 0.012, 0.1, b - 0.1, yy, 0.72, mulc(dc, 0.8), { bevel: 0.008, skip: 'Y' }); B.box('metal', a + 0.12, yy - 0.01, 0.02, b - 0.12, yy, 0.09, BRASS);
    B.box('metal', b - 0.085, yy - 0.03, 0.95, b - 0.06, yy, 1.25, BRASS, { bevel: 0.008 }); B.box('metal', du - 0.12, yy - 0.008, 0.76, du + 0.12, yy, 0.81, BRASS);
    B.dirt = 0.1; if (dark) B.quad('paint', [a + 0.1, yy + 0.02, 0.82], [b - 0.1, yy + 0.02, 0.82], [b - 0.1, yy + 0.02, dh - 0.1], [a + 0.1, yy + 0.02, dh - 0.1], hex('#7a6f55')); else B.quad('glasst', [a + 0.1, yy + 0.02, 0.82], [b - 0.1, yy + 0.02, 0.82], [b - 0.1, yy + 0.02, dh - 0.1], [a + 0.1, yy + 0.02, dh - 0.1], WHITE);
    B.quad('glasst', [a, 0.09, dh + 0.08], [b, 0.09, dh + 0.08], [b, 0.09, head], [a, 0.09, head], WHITE); B.dirt = 0.8;
    B.box('stone', dl - 0.05, -0.12, -0.2, dr + 0.05, 0.14, 0.02, mulc(CREAM, 0.7), { bevel: 0.015 });
  }
  // the fascia, canted forward, between the consoles; the cornice over it
  const fa = pier - 0.02, fbx = w - pier + 0.02, lean = -0.11;
  B.quad('paint', [fa, 0.0, head], [fbx, 0.0, head], [fbx, lean, top], [fa, lean, top], fb);
  if (S.name) {
    const pxw = Math.round(1024 * Math.min(1, (fbx - fa) / 5.3)), uv = sheet.ask('fascia' + id, pxw, 120, (x, ww, hh, rr) => drawBoard(x, ww, hh, rr, { bg: S.bg, fg: S.fg, wear: 0.35, shadow: 'rgba(0,0,0,0.35)', lines: S.sub ? [[S.name, 0.6, F_SERIF, 'bold', S.fg, 0.1], [S.sub, 0.22, F_SANS, 'bold', S.fg, 0.14]] : [[S.name, 0.66, F_SERIF, 'bold', S.fg, 0.1]] }));
    labelQuad(B, 'label', uv, [fa + 0.05, -0.014, head + 0.03], [fbx - 0.05, -0.014, head + 0.03], 0.56, { lean: [0, lean * 0.9] });
  }
  const cz = top, prof = [[0.02, cz - 0.02], [-0.13, cz - 0.02], [-0.15, cz + 0.02], [-0.19, cz + 0.035], [-0.2, cz + 0.08], [-0.24, cz + 0.095], [-0.24, cz + 0.13], [0.02, cz + 0.15]];
  B.extrude('paint', prof, -0.03, w + 0.03, fb); B.box('metal', -0.03, -0.245, cz + 0.128, w + 0.03, 0.03, cz + 0.155, LEAD, { skip: 'zY' });
  B.g0 = null;
  // extras: a blind out over the pavement, a hanging board, the pawnbroker's three balls, a TO LET board
  if (S.awning) { const ac = hex(S.awning), out = 1.25, zt = head - 0.02, zb = head - 0.55; B.dirt = 0.6;
    B.box('paint', a0, -0.1, head - 0.1, a1, 0.0, head, fd);
    for (let i = 0; i < 9; i++) { const xa = lerp(a0, a1, i / 9), xb = lerp(a0, a1, (i + 1) / 9), c = i % 2 ? mulc(ac, 1.0) : hex('#d8d2bf'); B.quad('fabric', [xa, -out, zb], [xb, -out, zb], [xb, -0.06, zt], [xa, -0.06, zt], c); B.quad('fabric', [xa, -out, zb - 0.2], [xb, -out, zb - 0.2], [xb, -out, zb], [xa, -out, zb], c); }
    for (const x of [a0 + 0.03, a1 - 0.03]) B.tube('paint', [[x, 0.0, zb - 0.9], [x, -out, zb]], 0.012, 5, IRON);
  }
  if (S.hang) { const hx = du + dw / 2 + 0.35, hz = head + 0.75; B.dirt = 0.5;
    B.tube('paint', [[hx, 0.0, hz + 0.6], [hx, -0.85, hz + 0.6]], 0.016, 6, IRON); B.tube('paint', [[hx, 0.0, hz + 0.25], [hx, -0.45, hz + 0.6]], 0.012, 5, IRON);
    const uv = sheet.ask('hang' + id, 240, 180, (x, ww, hh, rr) => drawBoard(x, ww, hh, rr, { bg: '#e8dfc2', fg: S.bg, border: S.bg, wear: 0.4, lines: [[S.hang, 0.5, F_SERIF, 'bold'], ['DAY & NIGHT', 0.2, F_SANS, 'bold']] }));
    B.box('paint', hx - 0.02, -0.82, hz, hx + 0.02, -0.14, hz + 0.52, fb); labelQuad(B, 'label', uv, [hx - 0.022, -0.16, hz + 0.02], [hx - 0.022, -0.8, hz + 0.02], 0.48); labelQuad(B, 'label', uv, [hx + 0.022, -0.8, hz + 0.02], [hx + 0.022, -0.16, hz + 0.02], 0.48);
  }
  if (S.balls) { const hx = w - pier - 0.5, hz = head + 1.5, gold = hex('#b8922e'); B.dirt = 0.3;
    B.tube('paint', [[hx, 0.0, hz + 0.3], [hx, -0.6, hz + 0.3]], 0.014, 6, IRON); B.tube('paint', [[hx, 0.0, hz + 0.02], [hx, -0.35, hz + 0.3]], 0.01, 5, IRON);
    for (const [dx, dz] of [[-0.17, -0.2], [0.17, -0.2], [0, -0.42]]) { B.tube('paint', [[hx + dx * 0.4, -0.55, hz + 0.3], [hx + dx, -0.55, hz + dz + 0.12]], 0.006, 4, IRON); const sp = []; for (let i = 0; i <= 8; i++) { const t = (i / 8) * Math.PI; sp.push([Math.sin(t) * 0.085, -Math.cos(t) * 0.085]); } B.lathe('metal', hx + dx, -0.55, hz + dz + 0.03, sp, 12, gold); }
  }
  if (S.tolet) { const uv = sheet.ask('tolet', 300, 220, (x, ww, hh, rr) => drawBoard(x, ww, hh, rr, { bg: '#e9e4d2', fg: '#a01c1c', border: '#1f2a44', wear: 0.5, lines: [['TO LET', 0.42, F_SANS, 'bold', '#a01c1c'], ['AGAR & CO', 0.24, F_SERIF, 'bold', '#1f2a44'], ['960 233', 0.2, F_SANS, 'bold', '#1f2a44']] }));
    B.dirt = 0.5; B.box('timber', w / 2 - 0.62, -0.06, head + 1.2, w / 2 + 0.62, -0.02, head + 2.1, hex('#cfc8b0')); labelQuad(B, 'label', uv, [w / 2 - 0.6, -0.064, head + 1.22], [w / 2 + 0.6, -0.064, head + 1.22], 0.86); }
  shopRoom(B, sheet, w, du, S, id, spans);
  B.dirt = 1;
}
// what stands behind the plate glass. Mickey's is the office itself (rooms.json): counter, bench, the cars'
// board, the radio desk, tubes lit overhead. The others are a window bed and a painted back with a few goods.
function shopRoom(B, sheet, w, du, S, id, spans) {
  const pier = K['shopfront.pier_m'], riser = K['shopfront.riser_m'], head = K['shopfront.head_m'], r = rng(strSeed(id) + 7), D = B.dirt; B.dirt = 0;
  const k = S.room === 'office' ? 0.62 : 0.45, wall = mulc(hex('#a89a78'), k), deep = S.room === 'office' ? 5.2 : 1.3, top = S.room === 'office' ? 2.9 : head;
  const P = (m, a, b, c, d, col) => B.quad(m, a, b, c, d, col);
  // the box of the room: back, sides, ceiling, floor (all faces look inward)
  P('inside', [pier, deep, 0], [w - pier, deep, 0], [w - pier, deep, top], [pier, deep, top], wall);
  P('inside', [pier, 0.14, 0], [pier, deep, 0], [pier, deep, top], [pier, 0.14, top], mulc(wall, 0.9)); P('inside', [w - pier, deep, 0], [w - pier, 0.14, 0], [w - pier, 0.14, top], [w - pier, deep, top], mulc(wall, 0.9));
  P('inside', [pier, deep, top], [w - pier, deep, top], [w - pier, 0.14, top], [pier, 0.14, top], mulc(hex('#c9c2aa'), k)); P('inside', [pier, 0.14, 0.01], [w - pier, 0.14, 0.01], [w - pier, deep, 0.01], [pier, deep, 0.01], mulc(hex('#3a2a22'), k));
  if (S.room === 'office') {
    const M = (x0, y0, z0, x1, y1, z1, c, o) => B.box('inside', x0, y0, z0, x1, y1, z1, mulc(hex(c), 0.75), o);
    // lx runs south from the north wall, ly east from the glass (rooms.json mickeys_office, turned into this frame)
    M(0.25, 2.3, 0, 4.85, 2.8, 1.0, '#4a3424'); M(0.2, 2.25, 1.0, 4.9, 2.85, 1.05, '#7a6040', { bevel: 0.01 });
    for (const dx of [0.8, 2.6, 4.7]) { M(dx - 0.5, deep - 0.05, 0, dx + 0.5, deep - 0.005, 2.05, '#5a4630'); M(dx - 0.4, deep - 0.07, 0.15, dx + 0.4, deep - 0.05, 1.95, '#3f3022'); }   // the three doors in the back wall
    M(pier, deep - 0.03, 0, w - pier, deep - 0.005, 0.12, '#2a2019'); M(1.9, deep - 0.06, 2.2, 2.3, deep - 0.01, 2.6, '#d9d4c2');   // skirting, the clock        // the counter and its top
    M(4.85, 2.3, 0, 5.65, 2.8, 0.98, '#5a4430');                                                                        // the flap
    M(5.3, 0.6, 0, 5.7, 2.2, 0.45, '#5a2a24'); M(5.62, 0.6, 0.45, 5.7, 2.2, 0.95, '#5a2a24');                           // the bench by the door
    M(0.8, 0.16, 0, 4.2, 0.6, riser + 0.02, '#6a5a44');                                                                 // the window board
    M(1.7, 3.4, 0, 3.3, 3.95, 0.75, '#5d4a34'); M(2.2, 3.45, 0.75, 2.75, 3.8, 1.02, '#2b2e2c'); M(1.8, 3.5, 0.75, 2.0, 3.7, 0.9, '#c9c4ac');   // the radio desk and its sets
    M(2.2, 4.15, 0, 2.8, 4.65, 0.46, '#3a3a36'); M(2.2, 4.57, 0.46, 2.8, 4.65, 0.95, '#3a3a36');                         // Mickey's chair
    M(4.9, 3.1, 0, 5.6, 4.5, 1.32, '#6f7673', { bevel: 0.01 }); M(3.8, 4.2, 0, 5.0, 4.8, 0.75, '#5d4a34');               // cabinets, Sheila's desk
    M(2.25, 2.4, 1.05, 2.5, 2.65, 1.17, '#d6d0bc'); M(3.3, 2.38, 1.05, 3.7, 2.7, 1.09, '#7a2a24');                       // the telephone, the fare book
    for (const y of [1.5, 3.9]) { B.box('inside', 1.2, y - 0.09, top - 0.07, 4.6, y + 0.09, top - 0.005, mulc(hex('#d8d6cc'), 0.8)); B.box('glow', 1.25, y - 0.03, top - 0.1, 4.55, y + 0.03, top - 0.07, [3.4, 3.7, 3.3]); }   // the tubes
    const ub = sheet.ask('carsboard', 360, 240, (x, ww, hh) => { x.fillStyle = '#1f2a25'; x.fillRect(0, 0, ww, hh); x.strokeStyle = '#6b5236'; x.lineWidth = 10; x.strokeRect(5, 5, ww - 10, hh - 10); x.strokeStyle = 'rgba(232,230,214,0.8)'; x.fillStyle = 'rgba(232,230,214,0.85)'; x.font = 'bold 22px ' + F_SANS; x.fillText('CARS', 24, 40); x.lineWidth = 2; for (let i = 0; i < 9; i++) { const y = 62 + i * 19; x.font = '15px ' + F_SANS; x.fillText(String(i + 1), 24, y + 5); x.beginPath(); x.moveTo(48, y + 7); x.lineTo(ww - 24, y + 7); x.stroke(); if (i < 2) { x.font = 'italic 16px ' + F_SERIF; x.fillText(i ? 'ferry rank' : 'in', 60, y + 3); } } });
    labelQuad(B, 'insidel', ub, [pier + 0.01, 3.1, 1.15], [pier + 0.01, 4.3, 1.15], 0.8, { col: mulc(WHITE, 0.9), dirt: 0 });      // the cars' board on the north wall
    const un = sheet.ask('notices', 256, 128, (x, ww, hh) => { x.fillStyle = '#a07f4f'; x.fillRect(0, 0, ww, hh); for (const [px, py, pw, ph, c] of [[14, 12, 70, 96, '#e9e4d2'], [92, 10, 54, 40, '#d9d3b8'], [92, 58, 60, 56, '#efe9d6'], [160, 14, 82, 50, '#e2ddc8'], [166, 72, 60, 44, '#cfd6c9']]) { x.fillStyle = c; x.fillRect(px, py, pw, ph); x.fillStyle = 'rgba(40,40,40,0.5)'; for (let l = 0; l < Math.floor(ph / 9) - 1; l++) x.fillRect(px + 5, py + 7 + l * 9, pw - 10 - ((l * 7) % 15), 2); } });
    labelQuad(B, 'insidel', un, [w - pier - 0.01, 3.9, 1.2], [w - pier - 0.01, 2.9, 1.2], 0.6, { col: mulc(WHITE, 0.9), dirt: 0 });
    // lettering on the glass
    const ug = sheet.ask('glass-mickeys', 420, 210, (x, ww, hh) => { x.clearRect(0, 0, ww, hh); x.fillStyle = 'rgba(236,226,190,0.92)'; x.textAlign = 'center'; x.font = 'bold 64px ' + F_SERIF; x.fillText("MICKEY'S", ww / 2, 70); x.font = 'bold 40px ' + F_SANS; x.fillText('RADIO CARS', ww / 2, 122); x.font = 'bold 44px ' + F_SERIF; x.fillText('960 418', ww / 2, 180); });
    const sp = spans.reduce((a, b) => (b[1] - b[0] > a[1] - a[0] ? b : a), spans[0]), mx = (sp[0] + sp[1]) / 2;
    B.quad('labelc', [mx - 0.85, 0.076, 1.05], [mx + 0.85, 0.076, 1.05], [mx + 0.85, 0.076, 1.9], [mx - 0.85, 0.076, 1.9], WHITE, [[ug[0], ug[1]], [ug[2], ug[1]], [ug[2], ug[3]], [ug[0], ug[3]]]);
  } else if (S.room !== 'shut') {
    // a window bed at the riser's height and a painted back; a few solid goods so the glass has depth behind it
    B.box('inside', pier, 0.14, riser - 0.06, w - pier, deep - 0.02, riser + 0.02, mulc(hex(S.room === 'fish' ? '#d9d9d2' : '#7a6a54'), 0.6));
    const ub = sheet.ask('back-' + S.room, 512, 256, (x, ww, hh, rr) => {
      const g = x.createLinearGradient(0, 0, 0, hh); g.addColorStop(0, '#4a463c'); g.addColorStop(1, '#221f19'); x.fillStyle = g; x.fillRect(0, 0, ww, hh);
      const cols = { fish: ['#cfd6d8', '#9aa7ad', '#e6e6de'], pawn: ['#b8a070', '#7d8a8c', '#a55a40', '#8a6a8a', '#c9b24a'], grocer: ['#c9b24a', '#a5402c', '#5f7a55', '#d8d0b8', '#b86a2c'], rope: ['#b89a64', '#8a8f8a', '#b8922e'], news: ['#d8d0b8', '#a5402c', '#2c5a8a', '#c9b24a', '#5f7a55'], tools: ['#8a8f92', '#5a6a72', '#a55a40', '#b8a070'], tea: ['#d8d0b8', '#b8a070', '#8a6a5a'], wash: ['#e6e6e0', '#c9cdd0'], empty: ['#5a564a'] }[S.room] || ['#b8a070'];
      if (S.room === 'wash') { for (let i = 0; i < 6; i++) { const px = 14 + i * 83; x.fillStyle = '#dcdcd4'; x.fillRect(px, 96, 72, 150); x.fillStyle = '#2a3238'; x.beginPath(); x.arc(px + 36, 176, 24, 0, 7); x.fill(); x.strokeStyle = '#9aa0a2'; x.lineWidth = 5; x.stroke(); x.fillStyle = '#8a8f92'; x.fillRect(px + 8, 106, 56, 14); } x.fillStyle = '#c9c2a8'; x.fillRect(0, 60, ww, 8); }
      else if (S.room === 'empty') { x.fillStyle = '#6a5f48'; x.fillRect(30, 150, 120, 100); x.fillStyle = '#857456'; x.fillRect(300, 180, 160, 70); }
      else for (let row = 0; row < 3; row++) { x.fillStyle = 'rgba(210,190,150,0.3)'; x.fillRect(8, 84 + row * 58, ww - 16, 4); for (let i = 0; i < 20; i++) { const hh2 = 16 + rr() * 34, ww2 = 14 + rr() * 14; x.fillStyle = cols[Math.floor(rr() * cols.length)]; x.globalAlpha = 0.85; x.fillRect(14 + i * 25, 84 + row * 58 - hh2, ww2, hh2); } x.globalAlpha = 1; }
    });
    labelQuad(B, 'insidel', ub, [pier, deep - 0.01, riser], [w - pier, deep - 0.01, riser], head - riser, { col: mulc(WHITE, 0.6), dirt: 0 });
    const zb = riser + 0.02, it = (x, y) => [lerp(pier + 0.3, w - pier - 0.3, x), 0.3 + y * 0.8];
    if (S.room === 'fish') { for (let i = 0; i < 26; i++) { const [x, y] = it(r(), r()), a = r() * 0.8 - 0.4; B.at(x, y, zb + 0.02, a, () => B.box('metal', -0.16, -0.035, 0, 0.16, 0.035, 0.035, mulc(hex(r() > 0.5 ? '#aab4b8' : '#7d8a90'), 0.7), { bevel: 0.015 })); } for (let i = 0; i < 6; i++) { const [x, y] = it(r(), r()); B.cbox('inside', x, y, zb, 0.09, 0.012, 0.1, mulc(hex('#e9e4d2'), 0.6)); } }
    else if (S.room === 'grocer' || S.room === 'news') { for (let i = 0; i < 7; i++) { const [x, y] = it((i + 0.5) / 7, 0.5 * r()), n = 1 + Math.floor(r() * 3), c = mulc(hex(['#a5402c', '#c9b24a', '#5f7a55', '#2c5a8a', '#d8d0b8'][i % 5]), 0.55); for (let j = 0; j < n; j++) for (let q = 0; q < n - j; q++) B.cyl('inside', x + (q - (n - j - 1) / 2) * 0.09, y, zb + j * 0.11, zb + j * 0.11 + 0.105, 0.04, 0.04, 8, c); } }
    else if (S.room === 'rope') { for (let i = 0; i < 3; i++) { const [x, y] = it(0.2 + i * 0.3, 0.3), pts = []; for (let t = 0; t <= 60; t++) { const a = t * 0.5, rr2 = 0.2 - (t % 13) * 0.004; pts.push([x + Math.cos(a) * rr2, y + Math.sin(a) * rr2, zb + 0.03 + t * 0.003]); } B.tube('fabric', pts, 0.016, 5, mulc(hex('#b89a64'), 0.6)); } const [lx, ly] = it(0.85, 0.2); B.lathe('metal', lx, ly, zb, [[0.09, 0], [0.1, 0.03], [0.05, 0.08], [0.07, 0.2], [0.08, 0.3], [0.03, 0.36], [0, 0.4]], 10, mulc(BRASS, 0.8)); }
    else if (S.room === 'pawn' || S.room === 'tools' || S.room === 'tea') { for (let i = 0; i < 9; i++) { const [x, y] = it((i + 0.5) / 9, r() * 0.7), s = 0.12 + r() * 0.2; B.cbox('inside', x, y, zb, s, s * 0.7, s * (0.5 + r()), mulc(hex(['#3a2c1c', '#8a8f92', '#b8922e', '#2a2d2c', '#6a3a2a'][i % 5]), 0.6), { bevel: 0.01 }); } }
    if (S.room === 'empty') { // whitewash swirled on the inside of the glass, a blind fallen in the bed
      const uw = winCell(sheet, 9); for (const [a, b] of spans) B.quad('labelc', [a + 0.05, 0.1, riser + 0.1], [b - 0.05, 0.1, riser + 0.1], [b - 0.05, 0.1, head - 0.1], [a + 0.05, 0.1, head - 0.1], mulc(WHITE, 0.75), [[uw[0], uw[1]], [uw[2], uw[1]], [uw[2], uw[3]], [uw[0], uw[3]]]);
    }
  }
  B.dirt = D;
}
// one unit on its plot
function terrace(B, sheet, p, o = {}) {
  const F = FRONTS[p.id] || {}, out = p.o, cx = out.reduce((s, q) => s + q[0], 0) / out.length, cy = out.reduce((s, q) => s + q[1], 0) / out.length;
  const door = DATA.doors.find((d) => d.p === p.id && d.k === 'front') || DATA.doors.find((d) => d.p === p.id);
  // the front is the edge its front door stands on; failing a door, the edge nearest its street
  let fi = 0, best = 1e9;
  out.forEach((a, i) => { const c = out[(i + 1) % out.length], mx = (a[0] + c[0]) / 2, my = (a[1] + c[1]) / 2; const d = door ? Math.hypot(mx - door.x, my - door.y) : (p.st === 'quay_road' ? my : Math.abs(mx - QSX)); if (d < best) { best = d; fi = i; } });
  const a = out[fi], c = out[(fi + 1) % out.length], mx = (a[0] + c[0]) / 2, my = (a[1] + c[1]) / 2;
  let nx = mx - cx, ny = my - cy; const nl = Math.hypot(nx, ny); nx /= nl; ny /= nl;
  const Ux = -ny, Uy = nx, w = Math.hypot(c[0] - a[0], c[1] - a[1]), d = nl * 2, O = [mx - Ux * w / 2, my - Uy * w / 2], yaw = Math.atan2(Uy, Ux);
  const kind = SHOP_USES.has(p.use) && F.shop ? 'shop' : HOUSE_USES.has(p.use) ? 'house' : 'plain', st = p.s || 1;
  const gh = SHOP_USES.has(p.use) ? K['parade.ground_m'] : K['terrace.storey_m'], uh = SHOP_USES.has(p.use) ? K['parade.upper_m'] : K['terrace.storey_m'], H = gh + (st - 1) * uh;
  const dz = door ? [door.x, door.y] : [mx, my], lvl = landZ(dz[0], dz[1]) + (p.st === 'quay_road' || p.st === 'quay_street' || p.st === 'back_parade' || p.st === 'north_road' ? KERB : 0) + (kind === 'house' ? 0.15 : 0.04);
  const du = door ? clamp((door.x - O[0]) * Ux + (door.y - O[1]) * Uy, K['shopfront.pier_m'] + 0.55, w - K['shopfront.pier_m'] - 0.55) : null;
  const simple = !!o.simple, r = rng(strSeed(p.id)), m = F.wall || 'brick_brown', wc = F.wcol ? hex(F.wcol) : WHITE, sc = F.stone ? hex(F.stone) : CREAM;
  const pitch = Math.atan(Math.min(Math.tan(K['roof.pitch_deg'] * RAD), 3.4 / (d / 2))), sw = K['window.width_m'], sh = K['window.height_m'];
  B.at(O[0], O[1], lvl, yaw, () => {
    B.uo = (strSeed(p.id) % 97) * 0.119; B.dirt = 0.35; B.g0 = null;
    const Z0 = -1.6, holes = [], wins = [], per = Math.max(1, Math.round(w / 3));
    const slots = (avoid) => { const s = []; for (let i = 0; i < per; i++) { const u = w * (i + 0.5) / per; if (avoid == null || Math.abs(u - avoid) > sw / 2 + 0.45 + 0.25) s.push(u); } return s; };
    if (kind === 'shop') {
      holes.push({ u0: K['shopfront.pier_m'], u1: w - K['shopfront.pier_m'], z0: 0, z1: K['shopfront.head_m'] + 0.6, r: 0.14 });
      for (let f = 1; f < st; f++) for (const u of slots(null)) wins.push([u, gh + (f - 1) * uh + 0.85]);
    } else if (kind === 'house') {
      for (let f = 0; f < st; f++) for (const u of slots(f === 0 ? du : null)) wins.push([u, f * uh + 0.9]);
      if (du != null) holes.push({ u0: du - 0.45, u1: du + 0.45, z0: 0, z1: 2.36, r: 0.13 });
    } else {
      if (du != null) holes.push({ u0: du - 1.2, u1: du + 1.2, z0: 0, z1: 2.5, r: 0.12 });
      for (let f = 1; f < st; f++) for (const u of slots(null)) wins.push([u, f * uh + 0.9]);
      if (st === 1 && w > 7) for (const u of slots(du)) if (Math.abs(u - (du || -9)) > 2) wins.push([u, 1.3]);
    }
    for (const [u, z] of wins) holes.push({ u0: u - sw / 2, u1: u + sw / 2, z0: z, z1: z + sh * (kind === 'plain' && st === 1 ? 0.6 : 1), r: simple ? 0.06 : 0.1 });
    // the carcass: front with its holes, back, the two gables
    wallHoles(B, m, w, Z0, H, holes, wc);
    const rise = (d / 2) * Math.tan(pitch);
    B.at(w, d, 0, Math.PI, () => { const bh = []; for (let f = 0; f < st; f++) bh.push({ u0: w * 0.55, u1: w * 0.55 + sw, z0: (f === 0 ? 0 : gh + (f - 1) * uh) + 1.0, z1: (f === 0 ? 0 : gh + (f - 1) * uh) + 1.0 + sh, r: 0.06 }); wallHoles(B, m, w, Z0, H, bh, wc); for (const h of bh) sash(B, sheet, h.u0, h.z0, sw, sh, { simple: true, r: 0.06, kind: Math.floor(r() * 4), stone: sc }); B.box('paint', w * 0.2, 0.0, 0, w * 0.2 + 0.85, 0.03, 2.0, hex('#3b3327')); });
    for (const [ox, oy, ya] of [[0, d, -Math.PI / 2], [w, 0, Math.PI / 2]]) B.at(ox, oy, 0, ya, () => { B.quad(m, [0, 0, Z0], [d, 0, Z0], [d, 0, H], [0, 0, H], wc); B.tri(m, [0, 0, H], [d, 0, H], [d / 2, 0, H + rise], wc); });
    if (F.gable) B.at(w, 0, 0, Math.PI / 2, () => { // the firm's name painted on the gable long ago, flaking; two iron tie plates
      const ug = sheet.ask('gable' + p.id, 640, 380, (x, ww, hh, rr) => { x.clearRect(0, 0, ww, hh); x.fillStyle = 'rgba(226,220,200,0.92)'; x.textAlign = 'center'; x.font = 'bold 118px ' + F_SERIF; x.fillText("MICKEY'S", ww / 2, 118); x.font = 'bold 72px ' + F_SANS; x.fillText('RADIO CARS', ww / 2, 218); x.font = 'bold 96px ' + F_SERIF; x.fillText(DATA.mickeys_phone, ww / 2, 330); distress(x, ww, hh, rr, 3.6); });
      const gw = d - 3.4, gh2 = gw * 380 / 640; B.dirt = 0.25; B.quad('labelc', [1.7, -0.006, 3.45], [1.7 + gw, -0.006, 3.45], [1.7 + gw, -0.006, 3.45 + gh2], [1.7, -0.006, 3.45 + gh2], mulc(WHITE, 0.6), [[ug[0], ug[1]], [ug[2], ug[1]], [ug[2], ug[3]], [ug[0], ug[3]]]);
      B.dirt = 0.9; for (const tx of [1.1, d - 1.1]) { B.bar('paint', [tx - 0.17, -0.02, 2.75], [tx + 0.17, -0.02, 3.09], 0.03, 0.05, mixc(IRON, RUST, 0.4)); B.bar('paint', [tx - 0.17, -0.02, 3.09], [tx + 0.17, -0.02, 2.75], 0.03, 0.05, mixc(IRON, RUST, 0.4)); }
    });
    // a tarred plinth on some, a dentil course of brick under the eaves on brick fronts
    B.dirt = 0.8;
    if (kind !== 'shop' && (F.wall === 'render' || r() > 0.5)) B.box('matt', -0.012, -0.014, Z0, w + 0.012, 0, 0.32, hex('#1c1b1a'), { skip: 'zY' });
    if (m.startsWith('brick')) { B.box(m, 0, -0.045, H - 0.2, w, 0, H - 0.1, mulc(wc, 0.8)); if (!simple) for (let x = 0.06; x < w - 0.1; x += 0.238) B.box(m, x, -0.075, H - 0.1, x + 0.11, 0, H - 0.02, mulc(wc, 0.75)); B.box(m, 0, -0.085, H - 0.02, w, 0, H + 0.03, mulc(wc, 0.8)); }
    // windows
    wins.forEach(([u, z], i) => { const kd = F.kinds ? F.kinds[i % F.kinds.length] : Math.floor(r() * 8); if (kind === 'plain' && st === 1) return void B.box('paint', u - sw / 2, 0.06, z, u + sw / 2, 0.09, z + sh * 0.6, hex('#2a2d2c')); sash(B, sheet, u - sw / 2, z, sw, sh, { simple, kind: kd, stone: sc, r: simple ? 0.06 : 0.1 }); });
    // door or shopfront
    if (kind === 'shop') shopfront(B, sheet, w, du, F.shop, p.id);
    else if (kind === 'house' && du != null) houseDoor(B, sheet, du, { col: F.door || DOOR_COLOURS[Math.floor(r() * DOOR_COLOURS.length)], num: p.n, stone: sc });
    else if (du != null) { // a store's pair of plank doors, tarred, on strap hinges
      B.dirt = 0.9; const tc = hex(p.use === 'smoke_house' ? '#16130f' : '#2f3a33');
      for (const s of [-1, 1]) { B.box('paint', du + (s < 0 ? -1.2 : 0.01), 0.07, 0.02, du + (s < 0 ? -0.01 : 1.2), 0.12, 2.5, tc); for (let i = 1; i < 8; i++) B.box('paint', du + s * i * 0.15 - 0.004, 0.062, 0.02, du + s * i * 0.15 + 0.004, 0.07, 2.5, mulc(tc, 0.5)); for (const z of [0.4, 2.1]) B.box('metal', du + s * 0.25, 0.055, z, du + s * 1.18, 0.07, z + 0.06, hex('#1a1a1a')); }
      B.box('stone', du - 1.35, -0.02, 2.5, du + 1.35, 0.06, 2.75, sc, { bevel: 0.01 });
    }
    if (F.board) { const uv = sheet.ask('board' + p.id, 640, 90, (x, ww, hh, rr) => drawBoard(x, ww, hh, rr, { bg: '#e8e2d0', fg: '#2a2a28', border: '#2a2a28', wear: 0.5, lines: [[F.board, 0.6, F_SERIF, 'bold']] })); const bw = Math.min(w - 1, 5); B.dirt = 0.4; labelQuad(B, 'label', uv, [w / 2 - bw / 2, -0.02, gh + 0.25], [w / 2 + bw / 2, -0.02, gh + 0.25], bw * 0.14); }
    // roof, stack, rainwater goods
    const rz = roof(B, w, d, H, pitch, { seed: strSeed(p.id), uo: B.uo, iron: F.shop && !simple ? mulc(hex(F.shop.bg), 0.8) : IRON });
    if (kind !== 'plain' || st > 1) chimney(B, w - 0.32, d, rz, m.startsWith('brick') ? m : 'brick_brown', WHITE, { seed: strSeed(p.id), aerial: F.aerial, smoke: F.smoke });
    if (!simple) downpipe(B, 0.17, H, { zb: -lvl + landZ(O[0], O[1]) + KERB + 0.06 });
    B.uo = 0; B.dirt = 1;
  });
  return { O, yaw, w, d, lvl, H, du, Ux, Uy, nx, ny };
}
// yard walls: two metres of brick with a coping, a plank gate where the map has a gate
function yards(B) {
  const done = new Set(), built = DATA.plots.filter((p) => p.b), wh = K['yard.wall_m'], gw = K['yard.gate_m'], r = rng(23);
  const inB = (x, y) => built.some((p) => { const xs = p.o.map((q) => q[0]), ys = p.o.map((q) => q[1]); return x >= Math.min(...xs) - 0.02 && x <= Math.max(...xs) + 0.02 && y >= Math.min(...ys) - 0.02 && y <= Math.max(...ys) + 0.02; });
  for (const p of DATA.plots) {
    if (p.b || p.use !== 'yard') continue;
    const gates = DATA.doors.filter((d) => d.p === p.id), vault = DATA.vaults.find((v) => v.id === 'vault_mickeys_fence');
    p.o.forEach((a, i) => {
      const c = p.o[(i + 1) % p.o.length], L = Math.hypot(c[0] - a[0], c[1] - a[1]); if (L < 0.3) return;
      const key = [a, c].map((q) => q.map((v) => v.toFixed(2)).join(',')).sort().join('|'); if (done.has(key)) return; done.add(key);
      if (inB((a[0] + c[0]) / 2, (a[1] + c[1]) / 2)) return;
      const ux = (c[0] - a[0]) / L, uy = (c[1] - a[1]) / L, ang = Math.atan2(uy, ux);
      const gaps = gates.map((g) => ({ t: (g.x - a[0]) * ux + (g.y - a[1]) * uy, off: Math.abs((g.x - a[0]) * uy - (g.y - a[1]) * ux) })).filter((g) => g.off < 0.3 && g.t > 0 && g.t < L).map((g) => [g.t - gw / 2, g.t + gw / 2]).sort((p1, p2) => p1[0] - p2[0]);
      const isFence = p.id === 'qs_mickeys_yard' && vault && Math.abs(a[0] - vault.x) < 0.1 && Math.abs(c[0] - vault.x) < 0.1;
      let s0 = 0;
      for (const [g0, g1] of [...gaps, [L, L]]) {
        for (let s = s0; s < g0 - 0.05; s += 3) { // in three metre lengths, each stepped to its own ground
          const e = Math.min(g0, s + 3), mxp = a[0] + ux * (s + e) / 2, myp = a[1] + uy * (s + e) / 2, z = landZ(mxp, myp);
          B.at(a[0] + ux * s, a[1] + uy * s, z, ang, () => {
            B.dirt = 0.6; B.g0 = z;
            if (isFence) { for (let x = 0; x < e - s - 0.01; x += 0.15) B.box('timber', x + 0.005, -0.012, -0.3, Math.min(e - s, x + 0.145), 0.012, vault.height_m + (r() - 0.5) * 0.03, mulc(hex('#4a3b28'), 0.8 + 0.3 * r())); B.box('timber', 0, 0.012, 0.25, e - s, 0.05, 0.33, hex('#3a2e20')); B.box('timber', 0, 0.012, 0.8, e - s, 0.05, 0.88, hex('#3a2e20')); }
            else { B.box('brick_dark', 0, -0.11, -0.8, e - s, 0.11, wh, WHITE); B.box('stone', -0.005, -0.15, wh, e - s + 0.005, 0.15, wh + 0.07, mulc(CREAM, 0.62), { bevel: BEV }); if (s === s0 || e === g0) { const px = s === s0 ? 0 : e - s - 0.34; B.box('brick_dark', px, -0.17, -0.8, px + 0.34, 0.17, wh + 0.05, WHITE); B.box('stone', px - 0.03, -0.2, wh + 0.05, px + 0.37, 0.2, wh + 0.14, mulc(CREAM, 0.62), { bevel: BEV }); } }
            B.g0 = null;
          });
        }
        if (g0 < L) { // the gate: ledged planks, a touch ajar by day at Mickey's
          const z = landZ(a[0] + ux * (g0 + g1) / 2, a[1] + uy * (g0 + g1) / 2), open = p.id === 'qs_mickeys_yard' ? 0.5 : 0;
          B.at(a[0] + ux * g0, a[1] + uy * g0, z, ang + open, () => { B.dirt = 0.9; const gc = hex('#2f3a33'); B.box('paint', 0.02, -0.02, 0.05, gw - 0.02, 0.02, wh - 0.15, gc); for (let i = 1; i < 10; i++) B.box('paint', i * 0.16 - 0.004, -0.028, 0.05, i * 0.16 + 0.004, -0.02, wh - 0.15, mulc(gc, 0.5)); for (const zz of [0.3, 1.5]) B.box('paint', 0.02, -0.05, zz, gw - 0.02, -0.02, zz + 0.1, mulc(gc, 0.9)); });
        }
        s0 = g1;
      }
    });
  }
  B.dirt = 1;
}
