// Builds: 5.3.1 (the terrace and shopfront kits) 5.12.5 (labels, grime and the period faces) 4.1.1 4.3.1
// (L04b, the fronts of Quay Street's buildings dressed the Saltline way, part 2 of 3). One call from the map town's
// building pass adds the density a Saltline prop carries: window cases standing proud so every sash sits in a real
// reveal of about 0.1 m (front_casing_proud_m), their inner cheeks and sills shadowed, glazing bars as geometry over
// the sash, net curtains, roller blinds, a few boarded or whitewashed panes; door cases with stone steps, fanlight
// bars, letter plates, knobs and enamel numbers; gutters on a dark timber eaves board with brackets, stop ends and
// outlets, bracketed downpipes with collars and shoes, a soil pipe at the back, chimney stacks with pots of varied
// height and lean, ridge tiles, aerials and a few dishes; air bricks, tie plates and stamps; and shopfronts whose
// fascia is a board standing 0.15 m off the wall, lettered from labels.js's atlas at the board's own shape, with
// beads and corbels, raised pilaster panels, a cill and plinth on the stall riser, an architrave that recesses the
// door, door hardware, lettering on the glass, window cards, mats on the steps, a roller shutter box or a sun blind
// on some, and a projecting sign (Mickey's first). A fly-poster goes on a front and on an exposed end wall.
//
// The method, from SALTLINE-SCENE-NOTE 2 and 7: one generator per kind, called once a building with its own seed
// (the plot's id), its pieces gathered per material and merged, never a one-off mesh. Saltline's builder and its
// per-material buckets are note 2.1; its bevel rule (12 mm, note 2.1) is the town's own bevel of look.bevel_m. Its
// label method is note 3 (text on a canvas, distress on the alpha, 3 mm proud, one atlas): the atlas lives in
// labels.js. Its gutter and downpipe recipe is note 7.2, its shopfront fascia, shutter and hardware are note 7.3,
// and its per-vertex grime (note 5) arrives through grimeBake in put() as every other town piece's does.
import { THREE, canvas, tex } from './core.js';
import { lookNum } from './look.js';
import {
  labelAtlas, labelFascia, labelGlass, labelNumber, labelPoster, labelNotice, labelHanging, labelGhost, preparePlateLabels,
} from './labels.js';

const N = (k) => lookNum('look.front_' + k);
const CASING_W = N('casing_w_m');
const CASING_P = N('casing_proud_m');
const BAR_W = N('bar_w_m');
const BAR_P = N('bar_proud_m');
const SHARE = {
  boarded: N('boarded_share'),
  whitewash: N('whitewash_share'),
  net: N('net_share'),
  blind: N('blind_share'),
  aerial: N('aerial_share'),
  shutter: N('shutter_share'),
  awning: N('awning_share'),
  quoins: N('quoins_share'),
  tie: N('tie_share'),
  poster: N('poster_share'),
  hanging: N('hanging_share'),
};
const STEP_RISE = N('step_rise_m');
const STEP_DEEP = N('step_deep_m');
const LETTER_Z = N('letterplate_z_m');
const HANDLE_Z = N('handle_z_m');
const GUTTER_M = N('gutter_bracket_m');
const PIPE_M = N('pipe_bracket_m');
const SOIL_R = N('soil_r_m');
const POT_R = N('pot_r_m');
const POT_H = N('pot_h_m');
const RIDGE_M = N('ridge_pitch_m');
const AERIAL_H = N('aerial_h_m');
const SHUTTER_DROP = N('shutter_drop_m');
const AWNING_OUT = N('awning_out_m');
const AWNING_DROP = N('awning_drop_m');
const FASCIA_P = N('fascia_proud_m');
const FASCIA_H = N('fascia_h_m');
const EAVE_H = N('eaves_fascia_h_m');
const SILL_SH = N('sill_shadow_h_m');
const STEP_NOSE = N('step_nosing_m');
const DISH_SHARE = N('dish_share');
const AIR_SHARE = N('airbrick_share');
const POT_LEAN = N('pot_lean_max');

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const hash = (s, salt = '') => {
  let h = 2166136261;
  for (const ch of String(s) + salt) {
    h ^= ch.charCodeAt(0);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0) / 4294967296;
};
const pickBy = (list, s, salt) => list[Math.floor(hash(s, salt) * list.length) % list.length];
// the trade word painted on a shop's glass (canon: nothing of drink or gambling, every name invented)
const TRADE = {
  cab_office: 'CABS', fishmonger: 'FISH', pawnbroker: 'PAWNBROKER', empty_shop: '', launderette: 'LAUNDRY',
  grocer: 'GROCERY', ship_chandler: 'SHIP CHANDLER', newsagent: 'NEWS AGENT', ironmonger: 'IRONMONGER',
  tea_room: 'TEAS', caff: 'CAFE', coin_shop: 'COINS', second_hand_shop: 'SECOND HAND', chip_shop: 'FISH AND CHIPS',
  store: 'STORES', boarding_house: 'ROOMS',
};
const POSTERS = ['market', 'ferry', 'band'];
// maptown's fascia palette and pick, so the fronts' joinery takes the shopboard's own paint
const FASCIAS = [['#1d2a5c', '#f3e9c6'], ['#5a1f1a', '#e9c96a'], ['#27402f', '#efe6c8'], ['#e8e2d0', '#1f4a6b'], ['#2b6f7c', '#fff6da'], ['#3a3a38', '#e6dcc0'], ['#6f4f1c', '#f4ecd2']];
const STREETS = ['QUAY STREET', 'QUAY ROAD', 'BACK PARADE', 'NORTH ROAD'];

// a bearing as the map gives door facings (maptown's bearing)
const bearing = (deg) => [Math.round(Math.sin((deg * Math.PI) / 180)), Math.round(Math.cos((deg * Math.PI) / 180))];

// house numbers on Quay Street, from data/map.json's rule: east side odd from Mickey's 1, west side even from
// Ada's 2, each side in door order up the street. Other streets carry no numbers (their numbering is owed in map.json).
let NUMBERS = null;
function numbersOf(MAP, WL) {
  if (NUMBERS) return NUMBERS;
  NUMBERS = new Map();
  const qs = MAP.roads.find((r) => r.id === 'quay_street');
  if (!qs) return NUMBERS;
  const x0 = qs.pts[0][0], east = [], west = [];
  for (const p of MAP.plots) {
    if (!p.building || p.street !== 'quay_street') continue;
    const fd = WL.doors.find((d) => d.building === p.id && d.kind === 'front');
    if (!fd) continue;
    (fd.x > x0 ? east : west).push({ id: p.id, y: fd.y });
  }
  east.sort((a, b) => a.y - b.y).forEach((q, i) => NUMBERS.set(q.id, 1 + 2 * i));
  west.sort((a, b) => a.y - b.y).forEach((q, i) => NUMBERS.set(q.id, 2 + 2 * i));
  return NUMBERS;
}

// ---------- small drawn textures for the soft things ----------
function netTex() {
  const c = canvas(128, 128), x = c.getContext('2d');
  x.clearRect(0, 0, 128, 128);
  for (let i = 0; i < 8; i++) {
    const px = i * 16;
    const g = x.createLinearGradient(px, 0, px + 16, 0);
    g.addColorStop(0, 'rgba(235,230,214,0.18)');
    g.addColorStop(0.5, 'rgba(240,236,222,0.55)');
    g.addColorStop(1, 'rgba(235,230,214,0.18)');
    x.fillStyle = g;
    x.fillRect(px, 0, 16, 128);
  }
  x.fillStyle = 'rgba(60,55,45,0.18)';
  for (let y = 24; y < 128; y += 24) x.fillRect(0, y, 128, 1);
  // the scalloped lower edge, just above the sill
  x.globalCompositeOperation = 'destination-out';
  x.beginPath();
  x.moveTo(0, 128);
  x.lineTo(0, 108);
  for (let i = 0; i < 8; i++) x.arc(i * 16 + 8, 108, 8, Math.PI, 0, true);
  x.lineTo(128, 128);
  x.fill();
  return tex(c, false);
}
function blindTex() {
  const c = canvas(128, 64), x = c.getContext('2d');
  x.fillStyle = '#d9d1b6';
  x.fillRect(0, 0, 128, 64);
  x.fillStyle = 'rgba(80,70,52,0.28)';
  for (let y = 8; y < 56; y += 8) x.fillRect(0, y, 128, 1.5);
  x.fillStyle = 'rgba(70,60,44,0.35)';
  x.fillRect(0, 58, 128, 4);
  x.fillStyle = 'rgba(255,250,235,0.18)';
  x.fillRect(0, 0, 128, 14);
  return tex(c, false);
}
// whitewash brushed over a pane: off-white with brush streaks, thin at the top, dirt gathering at the sill
function limeTex() {
  const c = canvas(64, 96), x = c.getContext('2d');
  x.fillStyle = '#cfc9b4';
  x.fillRect(0, 0, 64, 96);
  for (let i = 0; i < 26; i++) {
    x.strokeStyle = 'rgba(240,236,220,' + (0.1 + (i % 5) * 0.05) + ')';
    x.lineWidth = 1 + (i % 3);
    x.beginPath();
    x.moveTo((i * 11) % 64, 0);
    x.lineTo((i * 11 + 3) % 64, 96);
    x.stroke();
  }
  const g = x.createLinearGradient(0, 40, 0, 96);
  g.addColorStop(0, 'rgba(40,38,30,0)');
  g.addColorStop(1, 'rgba(40,38,30,0.35)');
  x.fillStyle = g;
  x.fillRect(0, 40, 64, 56);
  x.fillStyle = 'rgba(70,66,54,0.25)';
  for (let i = 0; i < 9; i++) x.fillRect((i * 13) % 58, 78 + ((i * 7) % 14), 9, 3);
  return tex(c, false);
}
function awningTex() {
  const c = canvas(256, 128), x = c.getContext('2d');
  x.fillStyle = '#e3d8b6';
  x.fillRect(0, 0, 256, 128);
  x.fillStyle = '#7d2a26';
  for (let i = 0; i < 8; i++) x.fillRect(i * 32, 0, 16, 102);
  x.fillStyle = 'rgba(60,50,34,0.2)';
  x.fillRect(0, 0, 256, 3);
  // the valance: scallops with clear air below
  x.clearRect(0, 102, 256, 26);
  x.fillStyle = '#7d2a26';
  for (let i = 0; i < 8; i++) x.fillRect(i * 32, 96, 16, 18);
  x.fillStyle = '#e3d8b6';
  for (let i = 0; i < 8; i++) x.fillRect(i * 32 + 16, 96, 16, 18);
  x.globalCompositeOperation = 'destination-out';
  for (let i = 0; i < 8; i++) {
    x.beginPath();
    x.arc(i * 32 + 16, 114, 15, 0, Math.PI);
    x.fill();
  }
  x.globalCompositeOperation = 'source-over';
  x.fillStyle = 'rgba(50,42,30,0.18)';
  x.fillRect(0, 94, 256, 3);
  return tex(c, false);
}

// a label's material: one atlas, one material for every quad on the street
let labelMat = null;

// ---------- the front itself ----------
// c is handed in by maptown.js's building pass: its group, its geometry helpers and materials, and the building's
// own measures. Nothing here reads game state or a clock.
export function dressFront(g, c) {
  const {
    put, at, bx, bbox, block, fq, cyl, along, n, r, hw, hd, Lv, H, gh, uh, kind, st, p, ds, fu, w, wallT, sash, slots,
    perFloor, M, L, paint, plain, texMat, inside, uOf, back, levelOf, kerbOf, doorW, doorH, K, MAP, WL, brick, rise,
  } = c;
  const seed = p.id;
  const nums = numbersOf(MAP, WL);
  preparePlateLabels(STREETS);
  const labelM = labelMat || (labelMat = L({ map: labelAtlas().t, transparent: true, alphaTest: 0.03, side: THREE.DoubleSide, depthWrite: false }));
  const sw = sash[0], sh = sash[1];

  // materials the fronts share with the town
  const white = paint('#e7e3d4'), stone = M.trim, iron = M.iron, terra = plain('#8e4c36'), brass = plain('#b9a66a'),
    dark = paint('#2f3230'), stepStone = plain('#5f5b51'), shadow = plain('#282620'), matM = plain('#463726');
  const netM = texMat('front-net', () => netTex(), { transparent: true, alphaTest: 0.05, side: THREE.DoubleSide, depthWrite: false });
  const blindM = texMat('front-blind', () => blindTex());
  const limeM = texMat('front-lime', () => limeTex());
  const awnM = texMat('front-awning', () => awningTex(), { transparent: true, alphaTest: 0.45, side: THREE.DoubleSide });

  const shopPaint = p.use === 'empty_shop' ? paint('#6f6a5e') : paint(pickBy(FASCIAS, p.id, 'fascia')[0]);
  const G = { white: [], stone: [], iron: [], terra: [], brass: [], dark: [], shop: [], board: [], lime: [], net: [], blind: [], awn: [], label: [], brick: [], step: [], shadow: [], mat: [] };

  const yaw = (face) => Math.atan2(n[0] * face, -n[1] * face);
  // a plate quad standing `proud` off the wall of `face`, rolled in its own plane by `roll`
  const plate = (qw, qh, t, roll, u, zc, proud, face) => {
    const geo = new THREE.BoxGeometry(qw, qh, t);
    if (roll) geo.rotateZ(roll);
    geo.rotateY(yaw(face));
    const [x, y] = at(u, face * (hd + proud));
    geo.translate(x, Lv + zc, -y);
    return geo;
  };
  // a disc on the wall face, its axis along the wall's normal
  const disc = (rad, t, u, zc, proud, face) => {
    const geo = new THREE.CylinderGeometry(rad, rad, t, 10);
    geo.rotateX(Math.PI / 2);
    geo.rotateY(yaw(face));
    const [x, y] = at(u, face * (hd + proud));
    geo.translate(x, Lv + zc, -y);
    return geo;
  };
  // a quad carrying an atlas label
  const labelQuad = (rect, qw, qh, u, zc, proud, face) => {
    if (!rect) return null;
    const geo = new THREE.PlaneGeometry(qw, qh), uv = geo.attributes.uv, [u0, v0, u1, v1] = labelAtlas().uv(rect);
    for (let i = 0; i < uv.count; i++) uv.setXY(i, u0 + (u1 - u0) * uv.getX(i), v0 + (v1 - v0) * uv.getY(i));
    geo.rotateY(yaw(face));
    const [x, y] = at(u, face * (hd + proud));
    geo.translate(x, Lv + zc, -y);
    return geo;
  };
  // a quad facing along the street (a projecting sign's board), `s` the side it is read from
  const sideQuad = (rect, qw, qh, u, v, zc, s) => {
    if (!rect) return null;
    const geo = new THREE.PlaneGeometry(qw, qh), uv = geo.attributes.uv, [u0, v0, u1, v1] = labelAtlas().uv(rect);
    for (let i = 0; i < uv.count; i++) uv.setXY(i, u0 + (u1 - u0) * uv.getX(i), v0 + (v1 - v0) * uv.getY(i));
    geo.rotateY(Math.atan2(r[0] * s, -r[1] * s));
    const [x, y] = at(u, v);
    geo.translate(x, Lv + zc, -y);
    return geo;
  };
  // a sloped or vertical quad through four map-frame corners: [u, v, z]
  const cornerQuad = (pts, uvs) => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pts.flatMap(([u, v, z]) => { const [x, y] = at(u, v); return [x, Lv + z, -y]; }), 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs.flat(), 2));
    geo.setIndex([0, 1, 2, 0, 2, 3]);
    geo.computeVertexNormals();
    return geo;
  };

  // ---------- windows: the case, the bars and what shows behind the glass ----------
  const wins = [];
  const addWin = (u, z, face) => wins.push({ u, z, face });
  if (kind === 'shop') for (let f = 1; f < st; f++) for (const u of slots(perFloor)) addWin(u, gh + (f - 1) * uh + 0.85, 1);
  else if (kind === 'house') for (let f = 0; f < st; f++) for (const u of slots(perFloor, f === 0 ? fu : null)) addWin(u, f * uh + 0.9, 1);
  else if (st > 1) for (const u of slots(perFloor)) addWin(u, uh + 0.9, 1);
  for (let f = 0; f < st; f++) {
    const bu = back ? clamp(-uOf(back) + (uOf(back) > 0 ? 1.9 : -1.9), -hw + 0.8, hw - 0.8) * -1 : hw / 2;
    addWin(bu, (f === 0 ? 0 : gh + (f - 1) * uh) + 1.0, -1);
  }
  wins.forEach((wv, i) => {
    const { u, z, face } = wv, zc = z + sh / 2;
    const stoneCase = hash(seed + i, 'case') < 0.35;
    const caseG = stoneCase ? G.stone : G.white;
    // the case: two cheek jambs standing a hair proud of the sash, so the sash sits 0.1 m back in a reveal
    for (const s of [-1, 1]) caseG.push(bx(CASING_W, 0.1, sh + 0.1, u + s * (sw / 2 + CASING_W / 2), face * (hd + CASING_P), z - 0.05));
    // the reveal's inner cheeks, dark, so the painted casing reads as joinery round an opening, not a floating frame
    for (const s of [-1, 1]) G.shadow.push(bx(0.006, 0.1, sh + 0.08, u + s * (sw / 2 + 0.004), face * (hd + CASING_P), z - 0.04));
    G.shadow.push(bx(sw + 0.016, 0.1, 0.008, u, face * (hd + CASING_P), z + sh + 0.03));
    // the sill's and the lintel's contact shadow: a narrow dark strip in the reveal, the darkest line on a wet front
    G.shadow.push(bx(sw + 0.26, 0.03, SILL_SH, u, face * (hd + 0.03), z - 0.16 - SILL_SH));
    G.shadow.push(bx(sw + 0.24, 0.035, 0.022, u, face * (hd + 0.04), z + sh - 0.022));
    const rr1 = hash(seed + i, 'wear1'), rr2 = hash(seed + i, 'wear2');
    if (rr1 < SHARE.boarded) {
      // four boards over the opening, each laid a little off square
      for (let b = 0; b < 4; b++) {
        const hh = (sh - 0.06) / 4;
        G.board.push(plate(sw + 0.06, hh - 0.01, 0.022, (hash(seed + i, 'b' + b) - 0.5) * 0.05, u, z + sh - hh * (b + 0.5), 0.062 + b * 0.002, face));
        for (const s of [-1, 1]) G.brass.push(disc(0.012, 0.012, u + s * (sw / 2 - 0.07), z + sh - hh * (b + 0.5) + hh * 0.28, 0.075, face));
      }
    } else if (rr1 < SHARE.boarded + SHARE.whitewash) {
      G.lime.push(fq(sw - 0.05, sh - 0.05, u, zc, 0.052, face));
    } else {
      if (rr2 < SHARE.net) G.net.push(fq(sw - 0.06, sh - 0.06, u, zc, 0.038, face));
      else if (rr2 < SHARE.net + SHARE.blind) G.blind.push(fq(sw - 0.06, sh * 0.44, u, z + sh * 0.78, 0.038, face));
      // glazing bars as real geometry over the sash texture
      G.white.push(bx(BAR_W, 0.012, sh - 0.02, u, face * (hd + BAR_P), z + 0.01));
      G.white.push(bx(sw - 0.02, 0.014, BAR_W, u, face * (hd + BAR_P), z + sh * 0.5));
    }
  });

  // ---------- door cases, steps and hardware ----------
  const frontShop = kind === 'shop';
  const shopHead = K('shopfront.head_m');
  for (const q of ds) {
    const b = bearing(q.facing == null ? 180 : q.facing);
    const face = b[0] === n[0] && b[1] === n[1] ? 1 : b[0] === -n[0] && b[1] === -n[1] ? -1 : 0;
    if (!face) continue;
    const big = q.kind === 'loading' || q.kind === 'garage' || q.kind === 'workshop';
    const dw = big ? 2.4 : doorW, dh = big ? 2.4 : doorH;
    const caseTop = frontShop && !big ? shopHead : dh;
    const u = clamp(uOf(q), -hw + dw / 2 + 0.12, hw - dw / 2 - 0.12);
    const dLvl = (q.lvl == null ? levelOf(p, q.y, q.x) : q.lvl) + (q.kind === 'front' ? kerbOf(p.street) : 0);
    const dz = dLvl - Lv + 0.02;
    // jambs and architrave, slimmer than a mullion and with their inner cheek darkened
    for (const s of [-1, 1]) {
      G.white.push(bx(0.06, 0.08, caseTop + 0.1, u + s * (dw / 2 + 0.03), face * (hd + 0.045), dz - 0.02));
      G.shadow.push(bx(0.006, 0.08, caseTop + 0.06, u + s * (dw / 2 + 0.004), face * (hd + 0.045), dz - 0.03));
    }
    G.white.push(bx(dw + 0.12, 0.08, 0.055, u, face * (hd + 0.045), dz + caseTop + 0.02));
    if (!big && !frontShop) {
      // a stone doorstep (its front edge worn dark) and a brass plate and knob, as the scene note 7.2 gives
      G.step.push(bbox(along ? STEP_DEEP : dw + 0.3, along ? dw + 0.3 : STEP_DEEP, STEP_RISE, ...at(u, face * (hd + STEP_DEEP / 2)), Lv + dz - STEP_RISE));
      G.shadow.push(bx(dw + 0.3, 0.06, STEP_NOSE, u, face * (hd + STEP_DEEP - 0.03), dz - STEP_NOSE));
      G.brass.push(bx(0.3, 0.016, 0.055, u, face * (hd + 0.068), dz + LETTER_Z));
      G.brass.push(disc(0.05, 0.012, u + dw * 0.34, dz + HANDLE_Z, 0.073, face));
      const knob = new THREE.SphereGeometry(0.032, 10, 8);
      const [kx, ky] = at(u + dw * 0.34, face * (hd + 0.085));
      knob.translate(kx, Lv + dz + HANDLE_Z, -ky);
      G.brass.push(knob);
    }
    if (!big && frontShop) {
      G.step.push(bbox(along ? STEP_DEEP : dw + 0.34, along ? dw + 0.34 : STEP_DEEP, STEP_RISE, ...at(u, face * (hd + STEP_DEEP / 2)), Lv + dz - STEP_RISE));
      G.shadow.push(bx(dw + 0.34, 0.06, STEP_NOSE, u, face * (hd + STEP_DEEP - 0.03), dz - STEP_NOSE));
      // a coir mat at the door, so the step reads as a place to come in, not a floating pale tile
      if (p.use !== 'empty_shop' && (p.id === 'qs_mickeys' || hash(seed, 'mat') < 0.6)) {
        G.mat.push(bx(0.78, 0.34, 0.014, u, face * (hd + 0.25), dz + 0.004));
        G.brass.push(bx(0.78, 0.02, 0.014, u, face * (hd + 0.06), dz + 0.004));
      }
      // the architrave stands 0.12 m proud, so the door leaf sits back in a real reveal
      for (const s of [-1, 1]) G.shop.push(bx(0.08, 0.12, doorH + 0.1, u + s * (dw / 2 + 0.04), face * (hd + 0.06), dz - 0.02));
      G.shop.push(bx(dw + 0.16, 0.12, 0.08, u, face * (hd + 0.06), dz + doorH + 0.02));
      // the door's hardware: push plate, letter plate, kick plate, closer and hinges
      G.brass.push(bx(0.10, 0.014, 0.28, u - dw * 0.32, face * (hd + 0.068), dz + 1.15));
      G.brass.push(bx(0.3, 0.016, 0.055, u + dw * 0.12, face * (hd + 0.068), dz + 1.02));
      G.iron.push(bx(dw * 0.74, 0.014, 0.24, u + dw * 0.05, face * (hd + 0.062), dz + 0.07));
      G.iron.push(bx(0.22, 0.05, 0.06, u - dw * 0.26, face * (hd + 0.075), dz + doorH - 0.14));
      for (const hz of [0.42, 1.02, doorH - 0.42]) G.brass.push(bx(0.022, 0.012, 0.12, u - dw / 2 + 0.035, face * (hd + 0.062), dz + hz));
      if (shopHead > doorH) {
        // the fanlight's bars stand in the fanlight's own plane (inside, the glass is at the inner face of the wall)
        const fp = inside ? -wallT / 2 + 0.02 : 0.045;
        for (const s of [-1, 0, 1]) G.white.push(bx(0.02, 0.012, shopHead - doorH, u + s * dw * 0.22, face * (hd + fp), dz + doorH));
      }
      const card = q.kind === 'front' ? (p.id === 'qs_mickeys' ? labelNotice(['CABS', 'WAITING ROOM'], 'cabs', seed) : labelNotice(['CLOSED', 'BACK AT TWO'], 'closed', seed)) : null;
      if (card) G.label.push(labelQuad(card, 0.26, 0.13, u, dz + 1.58, 0.058, face));
    }
    // the number from the map's own numbering: on the door glass of a shop, on the pier of a house
    if (q.kind === 'front' && nums.has(p.id)) {
      const rect = labelNumber(nums.get(p.id), seed);
      const nu = frontShop ? u + dw * 0.3 : clamp(u - (dw / 2 + 0.27), -hw + 0.12, hw - 0.12);
      const nz = frontShop ? dz + 1.82 : dz + 1.62;
      G.label.push(labelQuad(rect, 0.14, 0.14, nu, nz, frontShop ? 0.072 : 0.055, face));
    }
    // a small painted tradesman's plate beside a house door
    if (!frontShop && !big && q.kind === 'front' && hash(seed, 'plate') < 0.3) {
      const rect = labelNotice([pickBy(['J. SCOTT', 'ELIAS HARDY', 'M. PRICE'], seed, 'trade'), pickBy(['PAINTER', 'JOINER', 'GLAZIER'], seed, 'trade2')], 'deliveries', seed);
      G.label.push(labelQuad(rect, 0.32, 0.16, clamp(u + dw / 2 + 0.32, -hw + 0.2, hw - 0.2), dz + 1.5, 0.045, face));
    }
  }

  // ---------- the eaves, the rainwater goods and the back ----------
  const gut = (face) => {
    const z0 = H - 0.09;
    // a dark timber fascia board under the gutter: the strong shadow line along the eaves the frames lacked
    G.dark.push(bx(w, 0.035, EAVE_H, 0, face * (hd + 0.272), z0 - EAVE_H));
    for (let u = -hw + 0.35; u <= hw - 0.35; u += GUTTER_M) {
      G.iron.push(bx(0.045, 0.3, 0.025, u, face * (hd + 0.15), z0));
      G.iron.push(bx(0.04, 0.022, EAVE_H - 0.02, u, face * (hd + 0.3), z0 - EAVE_H + 0.01));
    }
    for (const u of [-hw / 3, 0, hw / 3]) G.iron.push(bx(0.12, 0.14, 0.12, u, face * (hd + 0.3), H - 0.12));
    for (const s of [-1, 1]) G.iron.push(bx(0.06, 0.11, 0.1, s * (hw - 0.03), face * (hd + 0.3), z0));
  };
  gut(1);
  gut(-1);
  // downpipe brackets, collars and the shoe at the foot, at the two front corners
  for (const s of [-1, 1]) {
    for (let z = 1.4; z < H - 0.4; z += PIPE_M) {
      G.iron.push(bx(0.14, 0.05, 0.045, s * (hw - 0.16), hd + 0.045, z));
      G.iron.push(bx(0.11, 0.11, 0.04, s * (hw - 0.16), hd + 0.07, z - 0.02));
    }
    G.iron.push(bx(0.1, 0.2, 0.12, s * (hw - 0.16), hd + 0.14, 0.02));
  }
  // the soil pipe at the back, clear of the back door
  {
    const su = clamp((back ? -uOf(back) : 0) + (hash(seed, 'soil') < 0.5 ? 1.0 : -1.0), -hw + 0.7, hw - 0.7);
    const [sx, sy] = at(su, -(hd + 0.08));
    G.iron.push(cyl(SOIL_R, SOIL_R, H - 0.25, sx, sy, Lv + 0.06, 10));
    for (let z = 1.1; z < H - 0.3; z += PIPE_M) G.iron.push(cyl(SOIL_R + 0.014, SOIL_R + 0.014, 0.05, sx, sy, Lv + z, 10));
    G.iron.push(bbox(0.28, 0.16, 0.34, ...at(su, -(hd + 0.16)), Lv + H - 0.42));
    G.iron.push(bx(0.12, 0.16, 0.1, su, -(hd + 0.06), H - 0.32));
  }

  // ---------- chimney stacks, cap, pots, ridge and aerials ----------
  const top = Lv + H;
  const second = (kind !== 'plain' || st > 1) && w >= 5.2;
  if (second) {
    // a second brick stack on the other party wall, its stone cap and pots
    const [cx2, cy2] = at(-hw + 0.4, 0);
    const stackGeo = new THREE.BoxGeometry(along ? 0.9 : 0.55, 1.5, along ? 0.55 : 0.9);
    stackGeo.translate(cx2, top + rise - 0.4 + 0.75, -cy2);
    G.brick.push(stackGeo);
    G.stone.push(bbox(along ? 1.02 : 0.66, along ? 0.66 : 1.02, 0.08, ...at(-hw + 0.4, 0), top + rise + 1.06));
    const pots = 2 + Math.floor(hash(seed, 'pots') * 3);
    for (let i = 0; i < pots; i++) {
      const v = -0.28 + (0.56 * i) / Math.max(1, pots - 1);
      const [px, py] = at(-hw + 0.4, v);
      // pots of different heights, some a little off plumb, as the critique asked
      const hh = POT_H * (0.78 + hash(seed, 'poth' + i) * 0.55);
      const lean = (hash(seed, 'potl' + i) - 0.5) * 2 * POT_LEAN;
      const pot = new THREE.CylinderGeometry(POT_R, POT_R + 0.012, hh, 8);
      pot.rotateZ(lean);
      pot.translate(px, top + rise + 1.14 + hh / 2, -py);
      G.terra.push(pot);
      const rim = new THREE.CylinderGeometry(POT_R + 0.02, POT_R + 0.02, 0.05, 8);
      rim.rotateZ(lean);
      rim.translate(px, top + rise + 1.14 + hh + 0.02, -py);
      G.terra.push(rim);
    }
  }
  // the existing party-wall stack gets a stone cap, so its pot bases read as pots in a stack, not pasted on
  if (kind !== 'plain' || st > 1) G.stone.push(bbox(along ? 1.02 : 0.66, along ? 0.66 : 1.02, 0.06, ...at(hw - 0.4, 0), top + rise + 1.08));
  // ridge tiles along the ridge, terracotta, pitch by the data
  for (let u = -hw + RIDGE_M / 2; u < hw - 0.05; u += RIDGE_M) {
    const len = Math.min(RIDGE_M - 0.015, hw - u);
    if (len < 0.08) break;
    G.terra.push(bbox(along ? 0.22 : len, along ? len : 0.22, 0.075, ...at(u + len / 2, 0), top + rise - 0.02));
  }
  // an aerial on a few roofs: a mast and four elements on a boom
  if (hash(seed, 'aerial') < SHARE.aerial) {
    const [ax, ay] = at(hw - 0.4, 0.12);
    G.iron.push(cyl(0.012, 0.012, AERIAL_H, ax, ay, top + rise + 1.1, 6));
    for (let i = 0; i < 4; i++) G.iron.push(bx(0.5, 0.016, 0.016, hw - 0.4, 0.12 + 0.14 + i * 0.16, H + rise + 1.1 + AERIAL_H - 0.5 + i * 0.09));
  }
  // a satellite dish on a few fronts, its bracket on the wall under the eaves
  if (hash(seed, 'dish') < DISH_SHARE) {
    const du = clamp((hash(seed, 'dishside') < 0.5 ? -1 : 1) * (hw - 1.3), -hw + 0.5, hw - 0.5);
    const dz = H - 0.55;
    G.iron.push(bx(0.05, 0.3, 0.06, du, hd + 0.15, dz - 0.03));
    const dish = new THREE.CylinderGeometry(0.26, 0.24, 0.025, 14);
    dish.rotateX(Math.PI / 2);
    dish.rotateY(yaw(1));
    const [ddx, ddy] = at(du, hd + 0.32);
    dish.translate(ddx, Lv + dz, -ddy);
    G.white.push(dish);
    G.iron.push(bx(0.02, 0.04, 0.3, du, hd + 0.42, dz - 0.1));
  }

  // ---------- the brick fronts' small things: string course, quoins, tie plates, a meter box ----------
  if (kind === 'shop') G.stone.push(block(w - 0.12, 0.12, 0, gh - 0.12, 0.065, 1));
  // quoins only at a front corner that no neighbour touches: a party wall between two houses has none
  const axisAligned = p.outline.length === 4 && p.outline.every((q, i) => {
    const c2 = p.outline[(i + 1) % 4];
    return Math.abs(q[0] - c2[0]) < 0.01 || Math.abs(q[1] - c2[1]) < 0.01;
  });
  const endExposed = (uEnd) => {
    if (!axisAligned) return false;
    const [ex, ey] = at(uEnd, hd);
    // the plot's own outline comes back from MAP.plots as an equal copy, so exclude by id, not by identity
    return !MAP.plots.some((q) => q.id !== p.id && q.building && q.outline.some(([x, y]) => Math.hypot(x - ex, y - ey) < 0.7));
  };
  if (hash(seed, 'quoins') < SHARE.quoins) {
    for (const s of [-1, 1]) {
      if (!endExposed(s * hw)) continue;
      let z = 0.22, k = 0;
      while (z < H - 0.3) {
        const qw = k % 2 ? 0.24 : 0.36;
        G.stone.push(block(qw, 0.15, s * (hw - qw / 2), z, 0.03, 1));
        z += 0.33;
        k++;
      }
    }
  }
  if (hash(seed, 'tie') < SHARE.tie) {
    const n2 = 2 + Math.floor(hash(seed, 'tien') * 3);
    for (let i = 0; i < n2; i++) {
      const u = -hw + 0.6 + hash(seed, 'tieu' + i) * (w - 1.2);
      const zc = 2.2 + hash(seed, 'tiez' + i) * Math.max(0.5, H - 3.0);
      G.iron.push(disc(0.085, 0.02, u, zc, 0.02, 1));
    }
  }
  // tie plates on an exposed end wall, so the big gable is not bare brick
  if (kind !== 'plain' && hash(seed, 'sidetie') < 0.7) {
    for (const s of [-1, 1]) {
      if (!endExposed(s * hw)) continue;
      for (let i = 0; i < 2; i++) {
        const v = -hd + 1.1 + hash(seed, 'sidetiev' + i) * (2 * hd - 2.2);
        const [x, y] = at(s * (hw + 0.008), v);
        const plate2 = new THREE.BoxGeometry(0.09, 0.09, 0.016);
        plate2.translate(x, Lv + 2.5 + i * 0.9, -y);
        G.iron.push(plate2);
      }
      break;
    }
  }
  if (!frontShop && hash(seed, 'meter') < 0.5) {
    const u = clamp(-hw + 0.55, -hw + 0.2, hw - 0.2);
    G.dark.push(bx(0.28, 0.14, 0.44, u, hd + 0.07, 1.05));
    G.iron.push(cyl(0.022, 0.022, 1.0, ...at(u, hd + 0.05), Lv + 0.06, 6));
  }
  // air bricks in the brickwork, clear of the door and the ground-floor windows
  if (!frontShop && hash(seed, 'air') < AIR_SHARE) {
    for (const s of [-1, 1]) {
      const u = s * (hw - 0.75);
      if (fu != null && Math.abs(u - fu) < doorW / 2 + 0.65) continue;
      if (wins.some((q) => q.face === 1 && Math.abs(q.u - u) < sw / 2 + 0.3)) continue;
      G.dark.push(bx(0.28, 0.02, 0.14, u, hd + 0.012, 0.34));
      for (let k = 0; k < 3; k++) G.stone.push(bx(0.24, 0.014, 0.018, u, hd + 0.022, 0.365 + k * 0.04));
    }
  }

  // ---------- the shopfront: cornice, capitals, riser, shutter or blind, glass lettering, sign ----------
  if (frontShop) {
    const pier = K('shopfront.pier_m'), riser = K('shopfront.riser_m'), head = K('shopfront.head_m');
    // the fascia board itself, standing 0.15 m off the wall (in front of the flat sign face maptown draws at
    // 0.09): a thin painted board, its lettering from the atlas, a bead above and below, and corbels under it
    const [fbg, ffg] = p.use === 'empty_shop' ? ['#6f6a5e', '#ded8c2'] : pickBy(FASCIAS, p.id, 'fascia');
    const shopName = p.use === 'empty_shop' ? 'TO LET' : (p.name || '').replace(/^the /, '').toUpperCase();
    const shopSub = p.use === 'empty_shop' ? 'APPLY WITHIN' : (p.use || '').replace(/_/g, ' ').toUpperCase();
    const bare = (t) => t.replace(/[^A-Z]/g, '');
    const subShown = !shopSub || bare(shopName).includes(bare(shopSub)) ? (p.use === 'empty_shop' ? shopSub : '') : shopSub;
    const bw = w - 0.08, bh = FASCIA_H, bz = head + 0.36;
    G.shop.push(bx(bw, 0.04, bh, 0, hd + 0.13, bz - bh / 2));
    const rect = labelFascia(shopName, subShown, seed, {
      bg: fbg, fg: ffg, wm: bw, hm: bh, kind: pickBy(['cab', 'slab', 'serif', 'round'], seed, 'ffont'),
    });
    G.label.push(labelQuad(rect, bw - 0.05, bh - 0.035, 0, bz, 0.152, 1));
    G.shop.push(bx(bw + 0.06, 0.07, 0.08, 0, hd + 0.155, bz + bh / 2 - 0.02));
    G.shop.push(bx(bw + 0.02, 0.06, 0.04, 0, hd + 0.145, bz - bh / 2 - 0.02));
    for (let u = -bw / 2 + 0.22; u <= bw / 2 - 0.2; u += 0.46) G.shop.push(bx(0.05, 0.09, 0.06, u, hd + 0.13, bz - bh / 2 - 0.07));
    // the pilasters' raised panels, capitals and plinths, so the shopfront has framed depth
    for (const s of [-1, 1]) {
      const pu = s * (hw - pier / 2);
      G.shop.push(bx(0.22, 0.035, head - 0.3, pu, hd + 0.125, 0.28));
      G.shop.push(bx(0.32, 0.06, 0.1, pu, hd + 0.13, head - 0.04));
      G.shop.push(bx(0.3, 0.055, 0.22, pu, hd + 0.125, 0.03));
    }
    // the stall riser: a cill at the top and a plinth at the foot, no seam-like battens
    G.shop.push(bx(w - 2 * pier - 0.04, 0.08, 0.05, 0, hd + 0.105, riser - 0.05));
    G.shop.push(bx(w - 2 * pier - 0.04, 0.03, 0.1, 0, hd + 0.11, 0.01));
    // the two glass spans either side of the door (the same split maptown draws)
    const a0 = -hw + pier, a1 = hw - pier, dl = fu == null ? null : fu - doorW / 2 - 0.08, dr = fu == null ? null : fu + doorW / 2 + 0.08;
    const spans = [];
    if (dl != null) {
      if (dl - a0 > 0.4) spans.push([a0, dl]);
      if (a1 - dr > 0.4) spans.push([dr, a1]);
    }
    const widest = spans.slice().sort((a, b) => b[1] - b[0] - (a[1] - a[0]))[0];
    // a roller shutter box over the glass, and a part-lowered shutter in some shops (the empty unit always)
    const shut = hash(seed, 'shutter') < SHARE.shutter || p.use === 'empty_shop';
    if (shut) {
      const bw = w - 2 * pier - 0.06;
      G.dark.push(bx(bw, 0.24, 0.28, 0, hd + 0.16, head + 0.01));
      for (let i = 0; i < 5; i++) G.iron.push(bx(bw - 0.02, 0.012, 0.016, 0, hd + 0.285, head + 0.055 + i * 0.045));
      G.brass.push(bx(0.16, 0.18, 0.16, hw - pier - 0.24, hd + 0.27, head + 0.05));
      if (p.use === 'empty_shop' || hash(seed, 'shutter2') < 0.3) {
        const drop = Math.min(SHUTTER_DROP, head - riser - 0.1);
        const slats = Math.max(6, Math.round(drop / 0.08));
        for (let i = 0; i < slats; i++) G.dark.push(bx(bw - 0.04, 0.035, 0.06, 0, hd + 0.12, head - 0.05 - i * (drop / slats)));
        G.brass.push(bx(0.12, 0.1, 0.1, 0, hd + 0.17, head - drop - 0.03));
      }
    }
    // a sun blind over the widest pane, striped canvas, its valance hanging at the outer edge
    if (!shut && widest && hash(seed, 'awning') < SHARE.awning) {
      const [s0, s1] = widest, out = AWNING_OUT, zTop = head - 0.02, zFar = zTop - AWNING_DROP;
      const mid0 = (s0 + s1) / 2 - Math.min(1.5, (s1 - s0) / 2 - 0.1), mid1 = (s0 + s1) / 2 + Math.min(1.5, (s1 - s0) / 2 - 0.1);
      G.awn.push(cornerQuad([[mid0, hd + 0.06, zTop], [mid1, hd + 0.06, zTop], [mid1, hd + out, zFar], [mid0, hd + out, zFar]], [[0, 1], [1, 1], [1, 0.27], [0, 0.27]]));
      G.awn.push(cornerQuad([[mid0, hd + out, zFar], [mid1, hd + out, zFar], [mid1, hd + out, zFar - 0.18], [mid0, hd + out, zFar - 0.18]], [[0, 0.27], [1, 0.27], [1, 0], [0, 0]]));
    }
    // the shop's name and trade on the glass, in the atlas's lettering, large enough to read from the pavement
    const word = TRADE[p.use] || '';
    const glassP = inside ? -wallT / 2 + 0.008 : 0.045;
    if (word && widest) {
      const [g0, g1] = widest;
      const gw = Math.min(1.7, g1 - g0 - 0.2), gh2 = 0.32;
      const rect = labelGlass(p.id === 'qs_mickeys' ? 'CABS' : word, seed, '#fbf6e6');
      G.label.push(labelQuad(rect, gw, gh2, (g0 + g1) / 2, riser + 0.56, glassP, 1));
      if (p.id === 'qs_mickeys') {
        const r2 = labelGlass('RADIO', seed + 'r', '#d8c98a');
        G.label.push(labelQuad(r2, 0.72, 0.145, (g0 + g1) / 2, riser + 0.3, glassP, 1));
      } else if (hash(seed, 'wincard') < 0.55) {
        // a printed card taped inside the window, the sort every counter kept: one more small label in the frame
        const card = labelNotice(['OPENING', 'HOURS'], 'open', seed);
        G.label.push(labelQuad(card, 0.24, 0.15, g0 + 0.3, riser + 1.08, glassP, 1));
      }
    }
    // the project sign, on a bracket: Mickey's first, and the rest by seed
    if (p.id === 'qs_mickeys' || hash(seed, 'hang') < SHARE.hanging) {
      const name = (p.name || '').replace(/^the /, '').toUpperCase();
      const sub = (p.use || '').replace(/_/g, ' ').toUpperCase();
      const rect = labelHanging(p.id === 'qs_mickeys' ? 'CABS' : name, p.id === 'qs_mickeys' ? 'CAB OFFICE' : sub, seed);
      const bu = clamp((fu == null ? 0 : fu) + doorW / 2 + 0.55, -hw + 0.5, hw - 0.5);
      const zB = 2.95, vB = hd + 0.82;
      const arm = new THREE.BoxGeometry(0.034, 0.034, 1.0);
      arm.rotateY(Math.atan2(n[0], -n[1]));
      const [bxA, byA] = at(bu, hd + 0.5);
      arm.translate(bxA, Lv + zB + 0.12, -byA);
      G.iron.push(arm);
      G.iron.push(bx(0.06, 0.08, 0.06, bu, hd + 0.04, zB + 0.06));
      for (const s of [-1, 1]) {
        const qd = sideQuad(rect, 0.72, 0.5, bu + s * 0.007, vB, zB - 0.1, s);
        if (qd) G.label.push(qd);
        G.iron.push(bx(0.018, 0.018, 0.05, bu, vB - s * 0.001, zB + 0.14));
      }
      G.iron.push(bx(0.022, 0.022, 0.09, bu, vB - 0.3, zB + 0.15));
      G.iron.push(bx(0.022, 0.022, 0.09, bu, vB + 0.3, zB + 0.15));
    }
  }

  // ---------- a fly-poster on a few fronts ----------
  if (kind !== 'plain' && hash(seed, 'poster') < SHARE.poster) {
    const zc = kind === 'shop' ? gh + 0.42 : 1.95;
    const cands = [-hw + 0.55, hw - 0.55, -hw + 1.3, hw - 1.3];
    let chosen = null;
    for (const u of cands) {
      if (fu != null && Math.abs(u - fu) < doorW / 2 + 0.45) continue;
      if (kind !== 'shop' && Math.abs(u - (-hw + 0.55)) < 0.5) continue;
      if (wins.some((q) => q.face === 1 && Math.abs(q.u - u) < sw / 2 + 0.35)) continue;
      chosen = u;
      break;
    }
    if (chosen == null) chosen = clamp(-hw + 0.62, -hw + 0.3, hw - 0.3);
    const pk = pickBy(POSTERS, seed, 'poster');
    const rect = labelPoster(pk, seed);
    G.label.push(labelQuad(rect, 0.42, 0.56, chosen, zc, 0.012, 1));
  }

  // ---------- a fly-poster on an exposed end wall, and the ghost sign of a business long gone above it ----------
  if (kind !== 'plain' && (p.id === 'qs_mickeys' || hash(seed, 'sideposter') < 0.55)) {
    for (const s of [-1, 1]) {
      if (!endExposed(s * hw)) continue;
      const rect = labelPoster(pickBy(POSTERS, seed, 'sideposter'), seed + 's');
      const v = clamp(hd - 1.5, -hd + 0.5, hd - 0.5);
      const qd = sideQuad(rect, 0.48, 0.64, s * (hw + 0.012), v, 1.9, s);
      if (qd) G.label.push(qd);
      break;
    }
  }
  if (kind !== 'plain' && H > 4.2 && (p.id === 'qs_mickeys' || hash(seed, 'ghost') < 0.35)) {
    for (const s of [-1, 1]) {
      if (!endExposed(s * hw)) continue;
      const rect = labelGhost(['MERIDIAN', 'COACHES'], seed + 'g');
      const qd = sideQuad(rect, 4.2, 1.15, s * (hw + 0.012), 0.4, Math.min(H - 1.3, 3.5), s);
      if (qd) G.label.push(qd);
      break;
    }
  }

  // ---------- merge, one mesh per material, ending the front's dressing ----------
  put(g, G.brick, brick, 'front second stack');
  put(g, G.white, white, 'front cases and trim');
  put(g, G.stone, stone, 'front stone');
  put(g, G.iron, iron, 'front rainwater and iron');
  put(g, G.terra, terra, 'front pots and ridge');
  put(g, G.brass, brass, 'front brass');
  put(g, G.dark, dark, 'front painted dark');
  put(g, G.shop, shopPaint, 'front shop joinery');
  put(g, G.board, M.planks, 'front boards');
  put(g, G.lime, limeM, 'front whitewash');
  put(g, G.net, netM, 'front nets');
  put(g, G.blind, blindM, 'front blinds');
  put(g, G.awn, awnM, 'front awnings');
  put(g, G.label, labelM, 'front labels');
  put(g, G.step, stepStone, 'front steps');
  put(g, G.shadow, shadow, 'front shadows');
  put(g, G.mat, matM, 'front mats');
  return g;
}
