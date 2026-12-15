// Builds: 5.3.1 4.1.1 (LOOK-1: the fronts of the map town as F01 builds them).
// One generator builds a terrace unit on its plot from the kit's measures: a carcass with real reveals, two over
// two sashes on two planes with stone sills and lintels, a four panel door with fanlight and step or a timber
// shopfront (pilasters, consoles, panelled stall riser, mullions and transom, glazed door, canted fascia lettered
// from the sheet, moulded cornice with lead, blind, hanging board), a dentil course, a slate roof laid in courses,
// ridge tiles, verge fillets, fascia board, half round gutter on brackets, downpipe, a stack with oversailing
// courses and pots, and a room behind the glass. The generators are F01's (production/lane/blueprint/look/
// F01-fable-quay-street/src/60b-buildings.js: wallHoles, winCell, sash, houseDoor, roof, downpipe, chimney;
// 60c-fronts.js: shopfront, shopRoom, terrace, yards; 60d-things.js: lampColumn, mooringBollard, laneBollard,
// quayLadder, kiosk, pillarBox), set on the game's own kit, map and whitelist. Each unit is built in its own frame:
// x along the front (left to right seen from the street), y into the building, z up from its floor.
// What hangs high over a pavement (the roof and its gutters, the cornice, a hanging board, a blind) goes into
// buckets marked '^', so each such mesh has its own small bounds (1.1.2: nothing a camera can stand inside).
// Names, trades and colours of a front are the rows of data/street-dress.json fronts. Nothing is lettered that
// touches drink or gambling. Presentation only: no clock, and chance only from each plot's own id.
import { rng, strSeed, hex, mulc, mixc, clamp, lerp, TAU, WHITE, vnoise3, sstep } from './dressbuilder.js';
import { drawBoard, distress, face, F_SERIF, F_SANS } from './bake.js';

const CREAM = hex('#e4dfcf'), SASH_WHITE = hex('#e6e2d6'), LEAD = hex('#5b6066'), TERRACOTTA = hex('#9a5236'), BUFFPOT = hex('#b59a6c'), BRASS = hex('#9c7a32');
const IRON = hex('#16181a'), RUST = hex('#5a2f1a'), CONCRETE_COL = hex('#b3b0a6');
const DOOR_COLOURS = ['#27402f', '#5a1f1a', '#1d2a5c', '#3b2a1c', '#15181a', '#6b6b61', '#7a2a24', '#1f4a55'];
const RAD = Math.PI / 180;

// a quad lettered from the sheet: a is its lower left corner and b its lower right, seen from the front; h its height
export function labelQuad(B, m, uv, a, b, h, o = {}) {
  const d = B.dirt;
  B.dirt = o.dirt === undefined ? 0.25 : o.dirt;
  const top = o.lean ? [o.lean[0], o.lean[1]] : [0, 0];
  B.quad(m, a, b, [b[0] + top[0], b[1] + top[1], b[2] + h], [a[0] + top[0], a[1] + top[1], a[2] + h], o.col || WHITE, [[uv[0], uv[1]], [uv[2], uv[1]], [uv[2], uv[3]], [uv[0], uv[3]]]);
  B.dirt = d;
}
// a wall in the plane y = 0 facing the street, from x 0 to w and z0 to z1, with holes cut; each hole gets reveals
function wallHoles(B, m, w, z0, z1, holes, col, x0 = 0) {
  const xs = [x0, w], zs = [z0, z1];
  for (const h of holes) {
    xs.push(clamp(h.u0, x0, w), clamp(h.u1, x0, w));
    zs.push(clamp(h.z0, z0, z1), clamp(h.z1, z0, z1));
  }
  const ux = [...new Set(xs.map((v) => +v.toFixed(4)))].sort((a, b) => a - b), uz = [...new Set(zs.map((v) => +v.toFixed(4)))].sort((a, b) => a - b);
  for (let j = 0; j < uz.length - 1; j++) {
    let run = null;
    for (let i = 0; i < ux.length - 1; i++) {
      const cx = (ux[i] + ux[i + 1]) / 2, cz = (uz[j] + uz[j + 1]) / 2, inHole = holes.some((h) => cx > h.u0 && cx < h.u1 && cz > h.z0 && cz < h.z1);
      if (!inHole && run === null) run = ux[i];
      if ((inHole || i === ux.length - 2) && run !== null) {
        const e = inHole ? ux[i] : ux[i + 1];
        B.quad(m, [run, 0, uz[j]], [e, 0, uz[j]], [e, 0, uz[j + 1]], [run, 0, uz[j + 1]], col);
        run = null;
      }
    }
  }
  for (const h of holes) {
    const r = h.r === undefined ? 0.1 : h.r;
    if (r <= 0) continue;
    const a = h.u0, b = h.u1, c = h.z0, d = h.z1, rc = h.rcol || col, rm = h.rm || m;
    B.quad(rm, [a, 0, c], [a, r, c], [a, r, d], [a, 0, d], rc);
    B.quad(rm, [b, r, c], [b, 0, c], [b, 0, d], [b, r, d], rc);
    B.quad(rm, [a, 0, d], [a, r, d], [b, r, d], [b, 0, d], rc);
    if (c > z0 + 0.01) B.quad(rm, [a, r, c], [a, 0, c], [b, 0, c], [b, r, c], rc);
  }
}
// what shows behind an upstairs pane: nets, curtains, a blind, a dark room. Drawn once each on the sheet, and once
// more lit from within for the evening (the same room with its lamp on).
export const WIN_KINDS = 10;
function winCell(sheet, k, lit = false) {
  return sheet.ask('win' + k + (lit ? 'L' : ''), 128, 208, (x, w, h, r) => {
    const g = x.createLinearGradient(0, 0, 0, h);
    if (lit) {
      g.addColorStop(0, '#e2b877');
      g.addColorStop(0.5, '#c9964e');
      g.addColorStop(1, '#8a5a2a');
    } else {
      g.addColorStop(0, '#39444a');
      g.addColorStop(0.45, '#161c20');
      g.addColorStop(1, '#0c1012');
    }
    x.fillStyle = g;
    x.fillRect(0, 0, w, h);
    const net = (y0, a) => {
      x.fillStyle = (lit ? 'rgba(248,232,196,' : 'rgba(214,210,196,') + a + ')';
      x.fillRect(0, y0, w, h - y0);
      x.strokeStyle = lit ? 'rgba(190,150,96,0.5)' : 'rgba(160,156,142,0.5)';
      x.lineWidth = 1;
      for (let i = 3; i < w; i += 7) {
        x.beginPath();
        x.moveTo(i, y0);
        x.lineTo(i + Math.sin(i) * 2, h);
        x.stroke();
      }
      x.fillStyle = 'rgba(120,116,104,0.35)';
      for (let i = 0; i < w; i += 14) {
        x.beginPath();
        x.arc(i + 7, h - 4, 7, Math.PI, 0);
        x.fill();
      }
    };
    const drapes = (col, open) => {
      x.fillStyle = col;
      x.fillRect(0, 0, w * open, h);
      x.fillRect(w * (1 - open), 0, w * open, h);
      x.strokeStyle = 'rgba(0,0,0,0.25)';
      x.lineWidth = 2;
      for (let i = 4; i < w * open; i += 9) {
        x.beginPath();
        x.moveTo(i, 0);
        x.lineTo(i, h);
        x.stroke();
        x.beginPath();
        x.moveTo(w - i, 0);
        x.lineTo(w - i, h);
        x.stroke();
      }
    };
    if (k === 1) net(0, 0.82);
    else if (k === 2) net(h * 0.5, 0.85);
    else if (k === 3) {
      drapes(lit ? '#a8643c' : '#7a5a48', 0.3);
      net(0, 0.5);
    } else if (k === 4) drapes(lit ? '#7d8a5c' : '#5d6b58', 0.5);
    else if (k === 5) {
      x.fillStyle = lit ? '#ecd9a8' : '#c9c2a8';
      x.fillRect(0, 0, w, h * 0.55);
      x.fillStyle = 'rgba(0,0,0,0.3)';
      x.fillRect(0, h * 0.55 - 5, w, 5);
      x.strokeStyle = '#9a947e';
      x.beginPath();
      x.moveTo(w / 2, h * 0.55);
      x.lineTo(w / 2, h * 0.62);
      x.stroke();
    } else if (k === 6) {
      drapes(lit ? '#b0503c' : '#8a3a34', 0.22);
      x.fillStyle = 'rgba(255,214,150,0.16)';
      x.fillRect(w * 0.22, 0, w * 0.56, h);
    } else if (k === 7) {
      net(0, 0.6);
      x.fillStyle = 'rgba(40,36,30,0.6)';
      x.fillRect(w * 0.3, h * 0.72, w * 0.4, h * 0.2);
      x.fillStyle = '#7a8a5a';
      x.beginPath();
      x.arc(w * 0.5, h * 0.66, 16, 0, 7);
      x.fill();
    } else if (k === 8) {
      x.fillStyle = '#8f7f5c';
      x.fillRect(0, 0, w, h);
      x.strokeStyle = 'rgba(60,50,30,0.5)';
      x.lineWidth = 2;
      x.strokeRect(2, 2, w - 4, h - 4);
      for (let i = 0; i < 40; i++) {
        x.fillStyle = 'rgba(70,58,36,' + r() * 0.3 + ')';
        x.fillRect(r() * w, r() * h, 30 * r(), 2);
      }
    } else if (k === 9) {
      x.fillStyle = 'rgba(225,225,215,0.9)';
      x.fillRect(0, 0, w, h);
      for (let i = 0; i < 30; i++) {
        x.strokeStyle = 'rgba(190,190,180,0.6)';
        x.lineWidth = 6 + r() * 10;
        x.beginPath();
        x.arc(r() * w, r() * h, 20 + r() * 40, r() * 6, r() * 6 + 2);
        x.stroke();
      }
    }
    if (!lit) {
      // the day's dull sky in the glass
      const s = x.createLinearGradient(0, 0, w, h);
      s.addColorStop(0, 'rgba(190,200,210,0.16)');
      s.addColorStop(0.5, 'rgba(190,200,210,0.02)');
      s.addColorStop(1, 'rgba(190,200,210,0.1)');
      x.fillStyle = s;
      x.fillRect(0, 0, w, h);
    }
  });
}
// a two over two sash in a hole whose reveal is r deep: frame, two sashes on their own planes, glass, stone sill
// and lintel. o.lit: the room behind has its lamp on by night (its panes go to the lit kind of glass).
function sash(B, sheet, u0, z0, ww, wh, o = {}) {
  const r = o.r === undefined ? 0.1 : o.r, u1 = u0 + ww, z1 = z0 + wh, fc = o.frame || SASH_WHITE, sc = o.stone || CREAM, gm = o.lit ? 'glasslit' : 'glass';
  const uv = winCell(sheet, o.kind || 0), uvL = o.lit ? winCell(sheet, o.kind || 0, true) : null;
  B.dirt = 0.7;
  B.box('stone', u0 - 0.1, -0.055, z0 - 0.15, u1 + 0.1, r + 0.02, z0, sc, { bevel: 0.012 });
  if (o.lintel !== false) B.box('stone', u0 - 0.13, -0.022, z1, u1 + 0.13, 0.06, z1 + 0.21, sc, { bevel: 0.01 });
  if (o.simple) {
    B.dirt = 0.3;
    const U = sheet.ask('sw' + ((o.kind || 0) % 4), 128, 208, (x, w, h) => {
      x.fillStyle = '#e6e2d6';
      x.fillRect(0, 0, w, h);
      x.fillStyle = ['#161c20', '#c9c5b6', '#5d6b58', '#8a8474'][(o.kind || 0) % 4];
      for (const [px, py] of [[9, 9], [66, 9], [9, 107], [66, 107]]) x.fillRect(px, py, 53, 92);
      x.fillStyle = 'rgba(190,200,210,0.12)';
      x.fillRect(0, 0, w, h * 0.5);
    });
    B.quad('glass', [u0, r, z0], [u1, r, z0], [u1, r, z1], [u0, r, z1], WHITE, [[U[0], U[1]], [U[2], U[1]], [U[2], U[3]], [U[0], U[3]]]);
    B.dirt = 1;
    return;
  }
  B.dirt = 0.5;
  const f = 0.05, y0 = r, mid = z0 + wh / 2;
  B.box('paint', u0, y0, z0, u0 + f, y0 + 0.11, z1, fc);
  B.box('paint', u1 - f, y0, z0, u1, y0 + 0.11, z1, fc);
  B.box('paint', u0 + f, y0, z1 - f, u1 - f, y0 + 0.11, z1, fc);
  B.box('paint', u0 + f, y0, z0, u1 - f, y0 + 0.13, z0 + 0.03, fc);
  const one = (za, zb, yy, v0, v1, bot) => {
    const a = u0 + f, b = u1 - f, s = 0.045;
    B.box('paint', a, yy, za, a + s, yy + 0.035, zb, fc);
    B.box('paint', b - s, yy, za, b, yy + 0.035, zb, fc);
    B.box('paint', a + s, yy, zb - s, b - s, yy + 0.035, zb, fc);
    B.box('paint', a + s, yy, za, b - s, yy + 0.035, za + bot, fc);
    B.box('paint', (a + b) / 2 - 0.011, yy + 0.004, za + bot, (a + b) / 2 + 0.011, yy + 0.03, zb - s, fc);
    const d = B.dirt;
    B.dirt = 0.15;
    const q = uvL || uv;
    B.quad(gm, [a + s, yy + 0.02, za + bot], [b - s, yy + 0.02, za + bot], [b - s, yy + 0.02, zb - s], [a + s, yy + 0.02, zb - s], WHITE, [[q[0], lerp(q[1], q[3], v0)], [q[2], lerp(q[1], q[3], v0)], [q[2], lerp(q[1], q[3], v1)], [q[0], lerp(q[1], q[3], v1)]]);
    B.dirt = d;
  };
  const lift = o.open || 0;
  one(mid - 0.02, z1 - f, y0 + 0.015, 0.5, 1, 0.045);
  one(z0 + 0.03 + lift, mid + 0.025 + lift, y0 + 0.058, 0, 0.5, 0.075);
  B.dirt = 1;
}

// K: the kit's measures by their keys (data/tune.json group kit). sheet: the one label sheet. FRONTS: the authored
// fronts by plot id (data/street-dress.json fronts). smokes: where each lit fire's smoke starts (map frame).
export function makeFronts(K, sheet, FRONTS, smokes) {
  const dw = K['door.width_m'], dh = K['door.height_m'];
  // a four panel street door in its reveal, a fanlight over it, a stone step, brass furniture. The leaf goes to L
  // (its own builder: the door a whitelist names is its own piece), the frame and stone to B.
  function houseDoor(B, L, u, o = {}) {
    const w = dw, h = dh, a = u - w / 2, b = u + w / 2, r = 0.13, col = hex(o.col || '#27402f'), fc = o.frame || SASH_WHITE;
    B.dirt = 0.6;
    B.box('paint', a, r, 0, a + 0.05, r + 0.08, h + 0.36, fc);
    B.box('paint', b - 0.05, r, 0, b, r + 0.08, h + 0.36, fc);
    B.box('paint', a + 0.05, r, h, b - 0.05, r + 0.08, h + 0.05, fc);
    B.box('paint', a + 0.05, r, h + 0.31, b - 0.05, r + 0.08, h + 0.36, fc);
    L.dirt = 0.6;
    L.box('paint', a + 0.05, r + 0.03, 0.01, b - 0.05, r + 0.075, h, col);
    for (const [px, pz, pw, ph] of [[0.12, 0.2, 0.28, 0.62], [0.5, 0.2, 0.28, 0.62], [0.12, 0.98, 0.28, 0.84], [0.5, 0.98, 0.28, 0.84]]) L.box('paint', a + px, r + 0.018, pz, a + px + pw, r + 0.032, pz + ph, mulc(col, 0.85), { bevel: 0.006, skip: 'Y' });
    L.box('paint', u - 0.11, r + 0.022, 0.9, u + 0.11, r + 0.032, 0.95, BRASS);
    L.lathe('paint', b - 0.14, r + 0.005, 1.02, [[0, -0.03], [0.022, -0.022], [0.03, 0], [0.022, 0.022], [0, 0.03]], 8, BRASS);
    const uv = sheet.ask('fan' + (o.num || 0), 160, 56, (x, ww, hh) => {
      const g = x.createLinearGradient(0, 0, 0, hh);
      g.addColorStop(0, '#39444a');
      g.addColorStop(1, '#12171a');
      x.fillStyle = g;
      x.fillRect(0, 0, ww, hh);
      if (o.num) {
        x.fillStyle = 'rgba(226,214,170,0.9)';
        x.font = face(F_SERIF, 38);
        x.textAlign = 'center';
        x.textBaseline = 'middle';
        x.fillText(String(o.num), ww / 2, hh / 2 + 2);
      }
    });
    B.dirt = 0.15;
    B.quad('glass', [a + 0.05, r + 0.04, h + 0.05], [b - 0.05, r + 0.04, h + 0.05], [b - 0.05, r + 0.04, h + 0.31], [a + 0.05, r + 0.04, h + 0.31], WHITE, [[uv[0], uv[1]], [uv[2], uv[1]], [uv[2], uv[3]], [uv[0], uv[3]]]);
    B.dirt = 0.9;
    B.box('stone', a - 0.12, -0.3, -0.25, b + 0.12, r, 0.0, o.stone || CREAM, { bevel: 0.015 });
    B.box('stone', a - 0.14, -0.024, h + 0.36, b + 0.14, 0.06, h + 0.58, o.stone || CREAM, { bevel: 0.01 });
    B.dirt = 1;
  }
  // the slate roof of one unit, laid in courses so every tail casts its own line; ridge tiles; mortar at the verges
  function roof(B, w, d, H, pitch, o = {}) {
    const t = Math.tan(pitch), ov = 0.22, cs = Math.cos(pitch), sn = Math.sin(pitch), r = rng(o.seed || 1), gauge = 0.2;
    B.sfx = '^';
    const side = (front) => {
      const L = (d / 2 + ov) / cs, n = Math.round(L / gauge), g = L / n;
      for (let k = 0; k < n; k++) {
        const s0 = k * g, s1 = (k + 1) * g + 0.03, lift = 0.014;
        const P = (s, x, up) => {
          const yy = -ov + s * cs, zz = H - ov * t + s * sn;
          return front ? [x, yy - up * sn, zz + up * cs] : [w - x, d - yy + up * sn, zz + up * cs];
        };
        const c = mulc(WHITE, 0.9 + 0.16 * r());
        B.quad('slate', P(s0, -0.04, lift), P(s0, w + 0.04, lift), P(s1, w + 0.04, 0.002), P(s1, -0.04, 0.002), c, [[0, k * gauge], [w + 0.08, k * gauge], [w + 0.08, (k + 1) * gauge], [0, (k + 1) * gauge]].map((q) => [q[0] + (o.uo || 0), q[1]]));
        B.quad('slate', P(s0, -0.04, 0), P(s0, w + 0.04, 0), P(s0, w + 0.04, lift), P(s0, -0.04, lift), mulc(c, 0.68), [[0, 0], [1, 0], [1, 0.01], [0, 0.01]]);
      }
    };
    B.dirt = 0.5;
    side(true);
    side(false);
    const rz = H + (d / 2) * t;
    // ridge tiles, half round, each a touch out of line with the next
    B.dirt = 0.8;
    const rc = o.ridge || hex('#3b3431');
    for (let x = 0; x < w - 0.01; x += 0.46) {
      const x1 = Math.min(w, x + 0.455), dz = (r() - 0.5) * 0.008;
      B.box('matt', x, d / 2 - 0.13, rz - 0.07 + dz, x1, d / 2 + 0.13, rz + 0.07 + dz, mulc(rc, 0.85 + 0.3 * r()), { bevel: 0.055, skip: 'z' });
    }
    // the verge at each gable: a mortar fillet under the slates' edge
    for (const x of [-0.045, w + 0.005]) {
      B.quad('stone', [x, -ov, H - ov * t - 0.05], [x + 0.04, -ov, H - ov * t - 0.05], [x + 0.04, d / 2, rz - 0.04], [x, d / 2, rz - 0.04], mulc(CREAM, 0.6));
      B.quad('stone', [x + 0.04, d + ov, H - ov * t - 0.05], [x, d + ov, H - ov * t - 0.05], [x, d / 2, rz - 0.04], [x + 0.04, d / 2, rz - 0.04], mulc(CREAM, 0.6));
    }
    // eaves: a painted fascia board, a half round gutter on brackets, at the front and the back
    const gc = o.iron || IRON;
    for (const [yy, s] of [[-ov, -1], [d + ov, 1]]) {
      const ez = H - ov * t;
      B.dirt = 0.8;
      B.box('paint', 0, Math.min(yy, yy - s * 0.022), ez - 0.17, w, Math.max(yy, yy - s * 0.022), ez - 0.015, o.fascia || mulc(gc, 1.4));
      const gy = yy + s * 0.07, gz = ez - 0.085, pr = [];
      for (let i = 0; i <= 8; i++) {
        const a = Math.PI + (i / 8) * Math.PI;
        pr.push([gy + Math.cos(a) * 0.06, gz + Math.sin(a) * 0.06]);
      }
      for (let i = 8; i >= 0; i--) {
        const a = Math.PI + (i / 8) * Math.PI;
        pr.push([gy + Math.cos(a) * 0.052, gz + Math.sin(a) * 0.052 + 0.004]);
      }
      B.extrude('paint', pr, -0.02, w + 0.02, gc, { caps: false });
      for (let x = 0.3; x < w; x += 0.9) B.box('paint', x - 0.012, Math.min(yy, gy), gz - 0.07, x + 0.012, Math.max(yy, gy), gz - 0.055, gc);
    }
    B.sfx = '';
    B.dirt = 1;
    return rz;
  }
  // a downpipe from the gutter to a shoe at the ground, clipped to the wall
  function downpipe(B, x, H, o = {}) {
    const c = o.col || IRON, zt = H - 0.22 * Math.tan(K['roof.pitch_deg'] * RAD) - 0.14, zb = o.zb === undefined ? 0.12 : o.zb;
    B.dirt = 0.9;
    const g0 = B.g0;
    B.g0 = (g0 === null ? 0 : g0) + zb - 0.12;
    B.sfx = '^';
    B.tube('paint', [[x, -0.29, zt + 0.02], [x, -0.29, zt - 0.06], [x, -0.06, zt - 0.3], [x, -0.06, zt - 0.5]], 0.036, 8, c);
    B.cyl('paint', x, -0.29, zt - 0.04, zt + 0.03, 0.05, 0.062, 8, c);
    B.sfx = '';
    B.tube('paint', [[x, -0.06, zt - 0.5], [x, -0.06, zb + 0.12], [x, -0.14, zb]], 0.036, 8, c);
    for (let z = zb + 0.5; z < zt - 0.4; z += 1.5) {
      B.box('paint', x - 0.06, -0.075, z - 0.02, x + 0.06, 0.0, z + 0.02, c);
      B.cyl('paint', x, -0.06, z - 0.03, z + 0.03, 0.043, 0.043, 8, c);
    }
    B.g0 = g0;
    B.dirt = 1;
  }
  // a brick stack on the party wall with oversailing courses, flaunching and clay pots
  function chimney(B, x, d, rz, m, col, o = {}) {
    const r = rng(o.seed || 3), sx = 0.56, sy = 0.92, z0 = rz - 0.45, h = o.h || 1.55, zt = z0 + h;
    B.sfx = '^';
    B.dirt = 1;
    B.box(m, x - sx / 2, d / 2 - sy / 2, z0, x + sx / 2, d / 2 + sy / 2, zt, mulc(col, 0.8));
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
    B.sfx = '';
    B.dirt = 1;
    const T = B.T, top = { x: T.x + (x * T.c - (d / 2) * T.s), y: T.y + (x * T.s + (d / 2) * T.c), z: T.z + zt + 0.42 };
    if (o.smoke && smokes) smokes.push([top.x, top.y, top.z + 0.03]);
    return top;
  }
  // a timber shopfront for a bay w wide: pilasters and consoles, stall riser, mullioned glass, glazed door and
  // fanlight, a canted fascia lettered from the sheet, a cornice with lead on it; and what stands behind the glass.
  // o.real: the room behind is the game's own (a room the story enters), so no picture of one is built here.
  function shopfront(B, L, w, du, S, id, o = {}) {
    const pier = K['shopfront.pier_m'], riser = K['shopfront.riser_m'], head = K['shopfront.head_m'];
    const fb = hex(S.bg), fd = mulc(fb, 0.7), top = head + 0.62, r = rng(strSeed(id));
    B.dirt = 0.8;
    for (const x of [0, w - pier]) {
      B.box('paint', x + 0.025, -0.05, 0, x + pier - 0.025, 0.03, head, fb, { bevel: 0.01 });
      B.box('paint', x, -0.075, 0, x + pier, 0.03, 0.3, fd, { bevel: 0.012 });
      B.box('paint', x + 0.06, -0.062, 0.42, x + pier - 0.06, -0.05, head - 0.25, fd, { bevel: 0.005 });
      B.box('paint', x - 0.01, -0.08, head - 0.07, x + pier + 0.01, 0.03, head, fb, { bevel: 0.012 });
      B.sfx = '^';
      B.box('paint', x + 0.02, -0.17, head, x + pier - 0.02, 0.03, top + 0.03, fb, { bevel: 0.035 });
      B.box('paint', x + 0.06, -0.2, head + 0.08, x + pier - 0.06, -0.17, top - 0.12, fd, { bevel: 0.02 });
      B.sfx = '';
    }
    const a0 = pier, a1 = w - pier, dl = du - dw / 2 - 0.07, dr = du + dw / 2 + 0.07, spans = [];
    if (dl - a0 > 0.35) spans.push([a0, dl]);
    if (a1 - dr > 0.35) spans.push([dr, a1]);
    const dark = S.room === 'shut';
    for (const [a, b] of spans) {
      B.box('paint', a, 0.03, 0, b, 0.14, riser, fb);
      B.box('paint', a - 0.005, -0.015, riser, b + 0.005, 0.15, riser + 0.06, fb, { bevel: 0.014 });
      const np = Math.max(1, Math.round((b - a) / 0.75));
      for (let i = 0; i < np; i++) {
        const pa = a + ((b - a) * i) / np + 0.07, pb = a + ((b - a) * (i + 1)) / np - 0.07;
        B.box('paint', pa, 0.012, 0.1, pb, 0.03, riser - 0.08, fd, { bevel: 0.008, skip: 'Y' });
      }
      if (dark) {
        // shuttered: a roller shutter down over the glass
        const n = Math.round((head - riser) / 0.075), sc = hex('#6d7173');
        for (let i = 0; i < n; i++) {
          const z = riser + 0.06 + (i * (head - riser - 0.06)) / n;
          B.box('metal', a + 0.03, 0.045, z, b - 0.03, 0.075, z + (head - riser - 0.06) / n - 0.012, mulc(sc, 0.8 + 0.3 * r()), { skip: 'Yxz' });
        }
        B.box('metal', a, 0.02, head - 0.02, b, 0.14, head + 0.2, hex('#55595b'));
        continue;
      }
      const nm = Math.max(1, Math.round((b - a) / 1.3)), tz = 2.03, f = 0.055, y0 = 0.04, y1 = 0.12;
      for (let i = 0; i <= nm; i++) {
        const x = a + ((b - a) * i) / nm;
        B.box('paint', clamp(x - f / 2, a, b - f), y0, riser + 0.06, clamp(x + f / 2, a + f, b), y1, head, fb);
      }
      B.box('paint', a, y0, tz, b, y1, tz + 0.05, fb);
      B.box('paint', a, y0, head - 0.05, b, y1, head, fb);
      B.dirt = 0.1;
      B.quad('glasst', [a, 0.08, riser + 0.06], [b, 0.08, riser + 0.06], [b, 0.08, head], [a, 0.08, head], WHITE);
      B.dirt = 0.8;
    }
    // the door: frame, a leaf glazed above a kicked panel, brass, a fanlight
    B.box('paint', dl, 0.03, 0, dl + 0.07, 0.14, head, fb);
    B.box('paint', dr - 0.07, 0.03, 0, dr, 0.14, head, fb);
    B.box('paint', dl, 0.03, dh + 0.02, dr, 0.14, dh + 0.08, fb);
    {
      const a = dl + 0.07, b = dr - 0.07, yy = 0.075, dc = dark ? hex('#3a3d3b') : fd;
      L.dirt = 0.8;
      L.box('paint', a, yy, 0.02, b, yy + 0.045, 0.82, dc);
      L.box('paint', a, yy, 0.82, a + 0.1, yy + 0.045, dh + 0.02, dc);
      L.box('paint', b - 0.1, yy, 0.82, b, yy + 0.045, dh + 0.02, dc);
      L.box('paint', a + 0.1, yy, dh - 0.1, b - 0.1, yy + 0.045, dh + 0.02, dc);
      L.box('paint', a + 0.1, yy - 0.012, 0.1, b - 0.1, yy, 0.72, mulc(dc, 0.8), { bevel: 0.008, skip: 'Y' });
      L.box('paint', a + 0.12, yy - 0.01, 0.02, b - 0.12, yy, 0.09, BRASS);
      L.box('paint', b - 0.085, yy - 0.03, 0.95, b - 0.06, yy, 1.25, BRASS, { bevel: 0.008 });
      L.box('paint', du - 0.12, yy - 0.008, 0.76, du + 0.12, yy, 0.81, BRASS);
      B.dirt = 0.1;
      if (dark) L.quad('paint', [a + 0.1, yy + 0.02, 0.82], [b - 0.1, yy + 0.02, 0.82], [b - 0.1, yy + 0.02, dh - 0.1], [a + 0.1, yy + 0.02, dh - 0.1], hex('#7a6f55'));
      else B.quad('glasst', [a + 0.1, yy + 0.02, 0.82], [b - 0.1, yy + 0.02, 0.82], [b - 0.1, yy + 0.02, dh - 0.1], [a + 0.1, yy + 0.02, dh - 0.1], WHITE);
      B.quad('glasst', [a, 0.09, dh + 0.08], [b, 0.09, dh + 0.08], [b, 0.09, head], [a, 0.09, head], WHITE);
      B.dirt = 0.8;
      B.box('stone', dl - 0.05, -0.12, -0.2, dr + 0.05, 0.14, 0.02, mulc(CREAM, 0.7), { bevel: 0.015 });
    }
    // the fascia, canted forward, between the consoles; the cornice over it
    B.sfx = '^';
    const fa = pier - 0.02, fbx = w - pier + 0.02, lean = -0.11;
    B.quad('paint', [fa, 0.0, head], [fbx, 0.0, head], [fbx, lean, top], [fa, lean, top], fb);
    if (S.name) {
      const pxw = Math.round(1024 * Math.min(1, (fbx - fa) / 5.3));
      const uv = sheet.ask('fascia' + id, pxw, 120, (x, ww, hh, rr) => drawBoard(x, ww, hh, rr, { bg: S.bg, fg: S.fg, wear: 0.35, shadow: 'rgba(0,0,0,0.35)', lines: S.sub ? [[S.name, 0.6, F_SERIF, 'bold', S.fg, 0.1], [S.sub, 0.22, F_SANS, 'bold', S.fg, 0.14]] : [[S.name, 0.66, F_SERIF, 'bold', S.fg, 0.1]] }));
      labelQuad(B, 'label', uv, [fa + 0.05, -0.014, head + 0.03], [fbx - 0.05, -0.014, head + 0.03], 0.56, { lean: [0, lean * 0.9] });
    }
    const cz = top, prof = [[0.02, cz - 0.02], [-0.13, cz - 0.02], [-0.15, cz + 0.02], [-0.19, cz + 0.035], [-0.2, cz + 0.08], [-0.24, cz + 0.095], [-0.24, cz + 0.13], [0.02, cz + 0.15]];
    B.extrude('paint', prof, -0.03, w + 0.03, fb);
    B.box('metal', -0.03, -0.245, cz + 0.128, w + 0.03, 0.03, cz + 0.155, LEAD, { skip: 'zY' });
    // extras: a blind out over the pavement, a hanging board, the pawnbroker's three balls, a TO LET board
    const cover = [];
    if (S.awning) {
      const ac = hex(S.awning), out = 1.1, zt = head + 0.12, zb = head - 0.22;
      B.dirt = 0.6;
      B.box('paint', a0, -0.1, head - 0.05, a1, 0.0, head + 0.05, fd);
      B.sfx = '^b';
      for (let i = 0; i < 9; i++) {
        const xa = lerp(a0, a1, i / 9), xb = lerp(a0, a1, (i + 1) / 9), c = i % 2 ? mulc(ac, 1.0) : hex('#d8d2bf');
        B.quad('fabric', [xa, -out, zb], [xb, -out, zb], [xb, -0.06, zt], [xa, -0.06, zt], c);
        B.quad('fabric', [xa, -out, zb - 0.16], [xb, -out, zb - 0.16], [xb, -out, zb], [xa, -out, zb], c);
      }
      for (const x of [a0 + 0.03, a1 - 0.03]) B.tube('paint', [[x, 0.0, zb - 0.5], [x, -out, zb]], 0.012, 5, IRON);
      B.sfx = '^';
      cover.push({ u0: a0, u1: a1, v0: -out, v1: 0.1, z0: 0, z1: zb });
    }
    B.sfx = '^s'; // what hangs out over the pavement, well above a head: its own small mesh
    if (S.hang) {
      const hx = du + dw / 2 + 0.35, hz = head + 0.75;
      B.dirt = 0.5;
      B.tube('paint', [[hx, 0.0, hz + 0.6], [hx, -0.85, hz + 0.6]], 0.016, 6, IRON);
      B.tube('paint', [[hx, 0.0, hz + 0.25], [hx, -0.45, hz + 0.6]], 0.012, 5, IRON);
      const uv = sheet.ask('hang' + id, 240, 180, (x, ww, hh, rr) => drawBoard(x, ww, hh, rr, { bg: '#e8dfc2', fg: S.bg, border: S.bg, wear: 0.4, lines: [[S.hang, 0.5, F_SERIF, 'bold'], ['DAY & NIGHT', 0.2, F_SANS, 'bold']] }));
      B.box('paint', hx - 0.02, -0.82, hz, hx + 0.02, -0.14, hz + 0.52, fb);
      labelQuad(B, 'label', uv, [hx - 0.022, -0.16, hz + 0.02], [hx - 0.022, -0.8, hz + 0.02], 0.48);
      labelQuad(B, 'label', uv, [hx + 0.022, -0.8, hz + 0.02], [hx + 0.022, -0.16, hz + 0.02], 0.48);
    }
    if (S.balls) {
      const hx = w - pier - 0.5, hz = head + 1.5, gold = hex('#b8922e');
      B.dirt = 0.3;
      B.tube('paint', [[hx, 0.0, hz + 0.3], [hx, -0.6, hz + 0.3]], 0.014, 6, IRON);
      B.tube('paint', [[hx, 0.0, hz + 0.02], [hx, -0.35, hz + 0.3]], 0.01, 5, IRON);
      for (const [dx, dz] of [[-0.17, -0.2], [0.17, -0.2], [0, -0.42]]) {
        B.tube('paint', [[hx + dx * 0.4, -0.55, hz + 0.3], [hx + dx, -0.55, hz + dz + 0.12]], 0.006, 4, IRON);
        const sp = [];
        for (let i = 0; i <= 8; i++) {
          const t = (i / 8) * Math.PI;
          sp.push([Math.sin(t) * 0.085, -Math.cos(t) * 0.085]);
        }
        B.lathe('metal', hx + dx, -0.55, hz + dz + 0.03, sp, 12, gold);
      }
    }
    B.sfx = '^';
    if (S.tolet) {
      const uv = sheet.ask('tolet', 300, 220, (x, ww, hh, rr) => drawBoard(x, ww, hh, rr, { bg: '#e9e4d2', fg: '#a01c1c', border: '#1f2a44', wear: 0.5, lines: [['TO LET', 0.42, F_SANS, 'bold', '#a01c1c'], ['AGAR & CO', 0.24, F_SERIF, 'bold', '#1f2a44'], ['960 233', 0.2, F_SANS, 'bold', '#1f2a44']] }));
      B.dirt = 0.5;
      B.box('timber', w / 2 - 0.62, -0.06, head + 1.2, w / 2 + 0.62, -0.02, head + 2.1, hex('#cfc8b0'));
      labelQuad(B, 'label', uv, [w / 2 - 0.6, -0.064, head + 1.22], [w / 2 + 0.6, -0.064, head + 1.22], 0.86);
    }
    B.sfx = '';
    if (!o.real) shopRoom(B, w, du, S, id, spans);
    else if (S.glass) {
      // lettering on the glass of the room the story enters
      const ug = sheet.ask('glass-' + id, 420, 210, (x, ww, hh) => {
        x.clearRect(0, 0, ww, hh);
        x.fillStyle = 'rgba(236,226,190,0.92)';
        x.textAlign = 'center';
        x.font = face(F_SERIF, 60);
        x.fillText(S.glass[0], ww / 2, 70);
        x.font = face(F_SANS, 40);
        x.fillText(S.glass[1] || '', ww / 2, 122);
        x.font = face(F_SERIF, 44);
        x.fillText(S.glass[2] || '', ww / 2, 180);
      });
      const sp = spans.reduce((a, b) => (b[1] - b[0] > a[1] - a[0] ? b : a), spans[0]), mx = (sp[0] + sp[1]) / 2;
      B.dirt = 0;
      B.quad('labelc', [mx - 0.85, 0.076, 1.05], [mx + 0.85, 0.076, 1.05], [mx + 0.85, 0.076, 1.9], [mx - 0.85, 0.076, 1.9], WHITE, [[ug[0], ug[1]], [ug[2], ug[1]], [ug[2], ug[3]], [ug[0], ug[3]]]);
    }
    B.dirt = 1;
    return { cover, spans };
  }
  // what stands behind the plate glass of a shop the story does not enter: a window bed and a painted back with a
  // few goods, so the glass has depth behind it. A shop open late keeps its light by night (S.late).
  function shopRoom(B, w, du, S, id, spans) {
    const pier = K['shopfront.pier_m'], riser = K['shopfront.riser_m'], head = K['shopfront.head_m'], r = rng(strSeed(id) + 7), D = B.dirt;
    B.dirt = 0;
    const IN = S.late ? 'insideon' : 'inside', INL = S.late ? 'insidelon' : 'insidel';
    const k = 0.45, wall = mulc(hex('#a89a78'), k), deep = 1.3, top = head;
    const P = (m, a, b, c, d, col) => B.quad(m, a, b, c, d, col);
    // the box of the room: back, sides, ceiling, floor (all faces look inward)
    P(IN, [pier, deep, 0], [w - pier, deep, 0], [w - pier, deep, top], [pier, deep, top], wall);
    P(IN, [pier, 0.14, 0], [pier, deep, 0], [pier, deep, top], [pier, 0.14, top], mulc(wall, 0.9));
    P(IN, [w - pier, deep, 0], [w - pier, 0.14, 0], [w - pier, 0.14, top], [w - pier, deep, top], mulc(wall, 0.9));
    P(IN, [pier, deep, top], [w - pier, deep, top], [w - pier, 0.14, top], [pier, 0.14, top], mulc(hex('#c9c2aa'), k));
    P(IN, [pier, 0.14, 0.01], [w - pier, 0.14, 0.01], [w - pier, deep, 0.01], [pier, deep, 0.01], mulc(hex('#3a2a22'), k));
    if (S.room !== 'shut') {
      B.box(IN, pier, 0.14, riser - 0.06, w - pier, deep - 0.02, riser + 0.02, mulc(hex(S.room === 'fish' ? '#d9d9d2' : '#7a6a54'), 0.6));
      const ub = sheet.ask('back-' + S.room, 512, 256, (x, ww, hh, rr) => {
        const g = x.createLinearGradient(0, 0, 0, hh);
        g.addColorStop(0, '#4a463c');
        g.addColorStop(1, '#221f19');
        x.fillStyle = g;
        x.fillRect(0, 0, ww, hh);
        const cols = { fish: ['#cfd6d8', '#9aa7ad', '#e6e6de'], pawn: ['#b8a070', '#7d8a8c', '#a55a40', '#8a6a8a', '#c9b24a'], grocer: ['#c9b24a', '#a5402c', '#5f7a55', '#d8d0b8', '#b86a2c'], rope: ['#b89a64', '#8a8f8a', '#b8922e'], news: ['#d8d0b8', '#a5402c', '#2c5a8a', '#c9b24a', '#5f7a55'], tools: ['#8a8f92', '#5a6a72', '#a55a40', '#b8a070'], tea: ['#d8d0b8', '#b8a070', '#8a6a5a'], wash: ['#e6e6e0', '#c9cdd0'], empty: ['#5a564a'] }[S.room] || ['#b8a070'];
        if (S.room === 'wash') {
          for (let i = 0; i < 6; i++) {
            const px = 14 + i * 83;
            x.fillStyle = '#dcdcd4';
            x.fillRect(px, 96, 72, 150);
            x.fillStyle = '#2a3238';
            x.beginPath();
            x.arc(px + 36, 176, 24, 0, 7);
            x.fill();
            x.strokeStyle = '#9aa0a2';
            x.lineWidth = 5;
            x.stroke();
            x.fillStyle = '#8a8f92';
            x.fillRect(px + 8, 106, 56, 14);
          }
          x.fillStyle = '#c9c2a8';
          x.fillRect(0, 60, ww, 8);
        } else if (S.room === 'empty') {
          x.fillStyle = '#6a5f48';
          x.fillRect(30, 150, 120, 100);
          x.fillStyle = '#857456';
          x.fillRect(300, 180, 160, 70);
        } else
          for (let row = 0; row < 3; row++) {
            x.fillStyle = 'rgba(210,190,150,0.3)';
            x.fillRect(8, 84 + row * 58, ww - 16, 4);
            for (let i = 0; i < 20; i++) {
              const hh2 = 16 + rr() * 34, ww2 = 14 + rr() * 14;
              x.fillStyle = cols[Math.floor(rr() * cols.length)];
              x.globalAlpha = 0.85;
              x.fillRect(14 + i * 25, 84 + row * 58 - hh2, ww2, hh2);
            }
            x.globalAlpha = 1;
          }
      });
      labelQuad(B, INL, ub, [pier, deep - 0.01, riser], [w - pier, deep - 0.01, riser], head - riser, { col: mulc(WHITE, 0.6), dirt: 0 });
      const zb = riser + 0.02, it = (x, y) => [lerp(pier + 0.3, w - pier - 0.3, x), 0.3 + y * 0.8];
      if (S.room === 'fish') {
        for (let i = 0; i < 26; i++) {
          const [x, y] = it(r(), r()), a = r() * 0.8 - 0.4, c = mulc(hex(r() > 0.5 ? '#aab4b8' : '#7d8a90'), 0.7);
          B.at(x, y, zb + 0.02, a, () => B.box(IN, -0.16, -0.035, 0, 0.16, 0.035, 0.035, c, { bevel: 0.015 }));
        }
        for (let i = 0; i < 6; i++) {
          const [x, y] = it(r(), r());
          B.cbox(IN, x, y, zb, 0.09, 0.012, 0.1, mulc(hex('#e9e4d2'), 0.6));
        }
      } else if (S.room === 'grocer' || S.room === 'news') {
        for (let i = 0; i < 7; i++) {
          const [x, y] = it((i + 0.5) / 7, 0.5 * r()), n = 1 + Math.floor(r() * 3), c = mulc(hex(['#a5402c', '#c9b24a', '#5f7a55', '#2c5a8a', '#d8d0b8'][i % 5]), 0.55);
          for (let j = 0; j < n; j++) for (let q = 0; q < n - j; q++) B.cyl(IN, x + (q - (n - j - 1) / 2) * 0.09, y, zb + j * 0.11, zb + j * 0.11 + 0.105, 0.04, 0.04, 8, c);
        }
      } else if (S.room === 'rope') {
        for (let i = 0; i < 3; i++) {
          const [x, y] = it(0.2 + i * 0.3, 0.3), pts = [];
          for (let t = 0; t <= 60; t++) {
            const a = t * 0.5, rr2 = 0.2 - (t % 13) * 0.004;
            pts.push([x + Math.cos(a) * rr2, y + Math.sin(a) * rr2, zb + 0.03 + t * 0.003]);
          }
          B.tube(IN, pts, 0.016, 5, mulc(hex('#b89a64'), 0.6));
        }
        const [lx, ly] = it(0.85, 0.2);
        B.lathe(IN, lx, ly, zb, [[0.09, 0], [0.1, 0.03], [0.05, 0.08], [0.07, 0.2], [0.08, 0.3], [0.03, 0.36], [0, 0.4]], 10, mulc(BRASS, 0.8));
      } else if (S.room === 'pawn' || S.room === 'tools' || S.room === 'tea') {
        for (let i = 0; i < 9; i++) {
          const [x, y] = it((i + 0.5) / 9, r() * 0.7), s = 0.12 + r() * 0.2;
          B.cbox(IN, x, y, zb, s, s * 0.7, s * (0.5 + r()), mulc(hex(['#3a2c1c', '#8a8f92', '#b8922e', '#2a2d2c', '#6a3a2a'][i % 5]), 0.6), { bevel: 0.01 });
        }
      }
      if (S.room === 'empty') {
        // whitewash swirled on the inside of the glass
        const uw = winCell(sheet, 9);
        for (const [a, b] of spans) B.quad('labelc', [a + 0.05, 0.1, riser + 0.1], [b - 0.05, 0.1, riser + 0.1], [b - 0.05, 0.1, head - 0.1], [a + 0.05, 0.1, head - 0.1], mulc(WHITE, 0.75), [[uw[0], uw[1]], [uw[2], uw[1]], [uw[2], uw[3]], [uw[0], uw[3]]]);
      }
    }
    B.dirt = D;
  }
  // One unit in its own frame (the caller has placed the frame at the front's left corner, at the floor's level).
  // s: id, use, w, d, st (storeys), kind ('shop' | 'house' | 'plain'), gh, uh (ground and upper storey heights),
  // du (the front door's place along the front, or null), num (the house's number), simple (a plain far unit),
  // real (its ground floor is a room of the game's own), ground(u) the pavement's height at u along the front
  // (in the frame's own z), back: places along the back wall of its back doors, late (lit windows upstairs by night).
  // L: the builder its front door's leaf goes to. Gives what the caller needs to place the rest.
  function terrace(B, L, s) {
    const F = FRONTS[s.id] || {}, w = s.w, d = s.d, st = s.st, kind = s.kind, gh = s.gh, uh = s.uh, H = gh + (st - 1) * uh, du = s.du;
    const simple = !!s.simple, r = rng(strSeed(s.id)), m = 'brick_' + (F.wall && F.wall.startsWith('brick_') ? F.wall.slice(6) : 'brown'), wm = F.wall && !F.wall.startsWith('brick') ? F.wall : m;
    const wc = F.wcol ? hex(F.wcol) : WHITE, sc = F.stone ? hex(F.stone) : CREAM;
    const pitch = Math.atan(Math.min(Math.tan(K['roof.pitch_deg'] * RAD), 3.4 / (d / 2))), sw = K['window.width_m'], sh = K['window.height_m'];
    const out = { cover: [], stack: null, spans: [] };
    B.uo = (strSeed(s.id) % 97) * 0.119;
    B.dirt = 0.35;
    const gAt = s.ground || (() => 0), base = B.T.z;
    B.g0 = base + gAt(w / 2);
    const Z0 = -1.6, holes = [], wins = [], per = Math.max(1, Math.round(w / 3));
    const slots = (avoid) => {
      const q = [];
      for (let i = 0; i < per; i++) {
        const u = (w * (i + 0.5)) / per;
        if (avoid == null || Math.abs(u - avoid) > sw / 2 + 0.45 + 0.25) q.push(u);
      }
      return q;
    };
    if (kind === 'shop') {
      holes.push({ u0: K['shopfront.pier_m'], u1: w - K['shopfront.pier_m'], z0: 0, z1: K['shopfront.head_m'] + 0.6, r: 0.14 });
      for (let f = 1; f < st; f++) for (const u of slots(null)) wins.push([u, gh + (f - 1) * uh + 0.85]);
    } else if (kind === 'house') {
      for (let f = 0; f < st; f++) for (const u of slots(f === 0 ? du : null)) wins.push([u, f * uh + 0.9]);
      if (du != null) holes.push({ u0: du - 0.45, u1: du + 0.45, z0: 0, z1: 2.36, r: 0.13 });
    } else {
      if (du != null) holes.push({ u0: du - 1.2, u1: du + 1.2, z0: 0, z1: 2.5, r: 0.12 });
      for (let f = 1; f < st; f++) for (const u of slots(null)) wins.push([u, f * uh + 0.9]);
      if (st === 1 && w > 7) for (const u of slots(du)) if (Math.abs(u - (du == null ? -9 : du)) > 2) wins.push([u, 1.3]);
    }
    for (const [u, z] of wins) holes.push({ u0: u - sw / 2, u1: u + sw / 2, z0: z, z1: z + sh * (kind === 'plain' && st === 1 ? 0.6 : 1), r: simple ? 0.06 : 0.1 });
    // the carcass: front with its holes, back, the two gables
    wallHoles(B, wm, w, Z0, H, holes, wc);
    const rise = (d / 2) * Math.tan(pitch);
    B.at(w, d, 0, Math.PI, () => {
      const bh = [], backs = (s.back || []).map((u) => w - u);
      for (let f = 0; f < st; f++) {
        let u0 = w * 0.55;
        if (f === 0 && backs.some((b) => Math.abs(b - (u0 + sw / 2)) < sw / 2 + 0.7)) u0 = w * 0.14;
        bh.push({ u0, u1: u0 + sw, z0: (f === 0 ? 0 : gh + (f - 1) * uh) + 1.0, z1: (f === 0 ? 0 : gh + (f - 1) * uh) + 1.0 + sh, r: 0.06 });
      }
      wallHoles(B, wm, w, Z0, H, bh, wc);
      for (const h of bh) sash(B, sheet, h.u0, h.z0, sw, sh, { simple: true, r: 0.06, kind: Math.floor(r() * 4), stone: sc });
    });
    for (const [ox, oy, ya] of [[0, d, -Math.PI / 2], [w, 0, Math.PI / 2]])
      B.at(ox, oy, 0, ya, () => {
        B.quad(wm, [0, 0, Z0], [d, 0, Z0], [d, 0, H], [0, 0, H], wc);
        B.tri(wm, [0, 0, H], [d, 0, H], [d / 2, 0, H + rise], wc);
      });
    if (F.gable && !simple)
      B.at(w, 0, 0, Math.PI / 2, () => {
        // the firm's name painted on the gable long ago, flaking; two iron tie plates
        const G = F.gable, ug = sheet.ask('gable' + s.id, 640, 380, (x, ww, hh, rr) => {
          x.clearRect(0, 0, ww, hh);
          x.fillStyle = 'rgba(226,220,200,0.92)';
          x.textAlign = 'center';
          x.font = face(F_SERIF, 112);
          x.fillText(G[0], ww / 2, 118);
          x.font = face(F_SANS, 78);
          x.fillText(G[1] || '', ww / 2, 222);
          x.font = face(F_SERIF, 92);
          x.fillText(G[2] || '', ww / 2, 330);
          distress(x, ww, hh, rr, 3.6);
        });
        const gw = d - 3.4, gh2 = (gw * 380) / 640;
        B.dirt = 0.25;
        B.quad('labelc', [1.7, -0.006, 3.45], [1.7 + gw, -0.006, 3.45], [1.7 + gw, -0.006, 3.45 + gh2], [1.7, -0.006, 3.45 + gh2], mulc(WHITE, 0.6), [[ug[0], ug[1]], [ug[2], ug[1]], [ug[2], ug[3]], [ug[0], ug[3]]]);
        B.dirt = 0.9;
        for (const tx of [1.1, d - 1.1]) {
          B.bar('paint', [tx - 0.17, -0.02, 2.75], [tx + 0.17, -0.02, 3.09], 0.03, 0.05, mixc(IRON, RUST, 0.4));
          B.bar('paint', [tx - 0.17, -0.02, 3.09], [tx + 0.17, -0.02, 2.75], 0.03, 0.05, mixc(IRON, RUST, 0.4));
        }
      });
    // a tarred plinth on some, a dentil course of brick under the eaves on brick fronts
    B.dirt = 0.8;
    if (kind !== 'shop' && (F.wall === 'render' || r() > 0.5)) B.box('matt', -0.012, -0.014, Z0, w + 0.012, 0, 0.32, hex('#1c1b1a'), { skip: 'zY' });
    if (wm.startsWith('brick')) {
      B.box(wm, 0, -0.045, H - 0.2, w, 0, H - 0.1, mulc(wc, 0.8));
      if (!simple) for (let x = 0.06; x < w - 0.1; x += 0.238) B.box(wm, x, -0.075, H - 0.1, x + 0.11, 0, H - 0.02, mulc(wc, 0.75));
      B.box(wm, 0, -0.085, H - 0.02, w, 0, H + 0.03, mulc(wc, 0.8));
    }
    // windows: a share of the rooms upstairs have their lamp on by night
    wins.forEach(([u, z], i) => {
      const kd = F.kinds ? F.kinds[i % F.kinds.length] : Math.floor(r() * 8), lit = !simple && kd !== 0 && kd !== 8 && kd !== 9 && r() < (s.litShare == null ? 0.5 : s.litShare);
      if (kind === 'plain' && st === 1) return void B.box('paint', u - sw / 2, 0.06, z, u + sw / 2, 0.09, z + sh * 0.6, hex('#2a2d2c'));
      sash(B, sheet, u - sw / 2, z, sw, sh, { simple, kind: kd, stone: sc, r: simple ? 0.06 : 0.1, lit });
    });
    // door or shopfront
    if (kind === 'shop') {
      const q = shopfront(B, L, w, du, F.shop, s.id, { real: s.real });
      out.cover = q.cover;
      out.spans = q.spans;
    } else if (kind === 'house' && du != null) houseDoor(B, L, du, { col: F.door || DOOR_COLOURS[Math.floor(r() * DOOR_COLOURS.length)], num: s.num, stone: sc });
    else if (du != null) {
      // a store's pair of plank doors, tarred, on strap hinges
      L.dirt = 0.9;
      const tc = hex(s.use === 'smoke_house' ? '#16130f' : '#2f3a33');
      for (const q of [-1, 1]) {
        L.box('paint', du + (q < 0 ? -1.2 : 0.01), 0.07, 0.02, du + (q < 0 ? -0.01 : 1.2), 0.12, 2.5, tc);
        for (let i = 1; i < 8; i++) L.box('paint', du + q * i * 0.15 - 0.004, 0.062, 0.02, du + q * i * 0.15 + 0.004, 0.07, 2.5, mulc(tc, 0.5));
        for (const z of [0.4, 2.1]) L.box('paint', du + q * 0.25, 0.055, z, du + q * 1.18, 0.07, z + 0.06, hex('#1a1a1a'));
      }
      B.dirt = 0.9;
      B.box('stone', du - 1.35, -0.02, 2.5, du + 1.35, 0.06, 2.75, sc, { bevel: 0.01 });
    }
    if (F.board) {
      const uv = sheet.ask('board' + s.id, 640, 90, (x, ww, hh, rr) => drawBoard(x, ww, hh, rr, { bg: '#e8e2d0', fg: '#2a2a28', border: '#2a2a28', wear: 0.5, lines: [[F.board, 0.6, F_SERIF, 'bold']] })), bw = Math.min(w - 1, 5);
      B.dirt = 0.4;
      labelQuad(B, 'label', uv, [w / 2 - bw / 2, -0.02, gh + 0.25], [w / 2 + bw / 2, -0.02, gh + 0.25], bw * 0.14);
    }
    // roof, stack, rainwater goods
    const rz = roof(B, w, d, H, pitch, { seed: strSeed(s.id), uo: B.uo, iron: F.shop && !simple ? mulc(hex(F.shop.bg), 0.8) : IRON });
    if (kind !== 'plain' || st > 1) out.stack = chimney(B, w - 0.32, d, rz, m, WHITE, { seed: strSeed(s.id), smoke: F.smoke });
    if (!simple) downpipe(B, 0.17, H, { zb: gAt(0.17) + 0.06 });
    B.uo = 0;
    B.dirt = 1;
    B.g0 = null;
    out.H = H;
    out.rz = rz;
    return out;
  }
  // a length of yard wall from the frame's origin along x: two metres of dark brick with a coping, a pier at an end
  function yardWall(B, len, h, o = {}) {
    B.dirt = 0.6;
    if (o.fence) {
      const r = rng(o.seed || 5);
      for (let x = 0; x < len - 0.01; x += 0.15) B.box('timber', x + 0.005, -0.012, -0.3, Math.min(len, x + 0.145), 0.012, h + (r() - 0.5) * 0.03, mulc(hex('#4a3b28'), 0.8 + 0.3 * r()));
      B.box('timber', 0, 0.012, 0.25, len, 0.05, 0.33, hex('#3a2e20'));
      B.box('timber', 0, 0.012, h - 0.4, len, 0.05, h - 0.32, hex('#3a2e20'));
      return;
    }
    B.box('brick_dark', 0, -0.11, -0.8, len, 0.11, h, WHITE);
    B.box('stone', -0.005, -0.15, h, len + 0.005, 0.15, h + 0.07, mulc(CREAM, 0.62), { bevel: 0.02 });
    for (const px of [o.pier0 ? 0 : null, o.pier1 ? len - 0.34 : null]) {
      if (px === null) continue;
      B.box('brick_dark', px, -0.17, -0.8, px + 0.34, 0.17, h + 0.05, WHITE);
      B.box('stone', px - 0.03, -0.2, h + 0.05, px + 0.37, 0.2, h + 0.14, mulc(CREAM, 0.62), { bevel: 0.02 });
    }
  }
  // a ledged plank gate, w wide and h high, hung at the frame's origin along x
  function gate(L, w, h, col = '#2f3a33') {
    L.dirt = 0.9;
    const gc = hex(col);
    L.box('paint', 0.02, -0.02, 0.05, w - 0.02, 0.02, h, gc);
    for (let i = 1; i * 0.16 < w - 0.05; i++) L.box('paint', i * 0.16 - 0.004, -0.028, 0.05, i * 0.16 + 0.004, -0.02, h, mulc(gc, 0.5));
    for (const zz of [0.3, h - 0.5]) L.box('paint', 0.02, -0.05, zz, w - 0.02, -0.02, zz + 0.1, mulc(gc, 0.9));
    L.dirt = 1;
  }
  // ---- the street's own furniture (60d-things.js) ----
  // a concrete column with a sodium lantern on its bracket, reaching (tx, ty)'s way; h: the column's height
  function lampColumn(B, x, y, z, tx, ty, h = 5) {
    const yaw = Math.atan2(ty, tx), k = h / 5;
    B.at(x, y, z, yaw, () => {
      B.dirt = 1;
      B.g0 = z;
      B.lathe('concrete', 0, 0, 0, [[0.15, -0.05], [0.15, 0.85], [0.13, 0.95], [0.11, 1.15], [0.078, 4.7 * k], [0.072, 5.0 * k]], 8, CONCRETE_COL);
      B.box('metal', 0.1, -0.06, 0.35, 0.155, 0.06, 0.72, hex('#6d7173'), { bevel: 0.006 });
      B.g0 = null;
      B.dirt = 0.7;
      const t = 5.0 * k;
      B.tube('concrete', [[0, 0, t - 0.15], [0, 0, t + 0.08], [0.16, 0, t + 0.24], [0.55, 0, t + 0.3], [0.95, 0, t + 0.3]], (q) => 0.06 - 0.02 * q, 8, CONCRETE_COL);
      B.box('metal', 0.72, -0.1, t + 0.2, 1.4, 0.1, t + 0.3, hex('#5b5f60'), { bevel: 0.03 }); // the lantern's canopy
      B.dirt = 0;
      B.box('lamplens', 0.78, -0.075, t + 0.13, 1.36, 0.075, t + 0.2, WHITE, { bevel: 0.03, skip: 'Z' }); // its bowl
    });
    B.dirt = 1;
    return [x + Math.cos(yaw) * 1.07, y + Math.sin(yaw) * 1.07, z + 5.0 * k + 0.13];
  }
  function mooringBollard(B, x, y, z, seed) {
    const r = rng(seed);
    B.dirt = 1;
    B.g0 = z;
    const col = (px, py, h) => mixc(IRON, RUST, sstep(0.5, 0.75, vnoise3(px * 11 + seed, py * 11, h * 9)) * 0.8 + (h > 0.5 ? 0.25 : 0));
    B.cyl('paint', x, y, z - 0.03, z + 0.03, 0.3, 0.3, 14, mixc(IRON, RUST, 0.4));
    B.lathe('paint', x, y, z + 0.03, [[0.2, 0], [0.19, 0.04], [0.15, 0.09], [0.14, 0.4], [0.165, 0.47], [0.25, 0.52], [0.26, 0.59], [0.2, 0.66], [0.08, 0.7], [0, 0.705]], 14, col);
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * TAU;
      B.cyl('metal', x + Math.cos(a) * 0.25, y + Math.sin(a) * 0.25, z + 0.03, z + 0.055, 0.02, 0.02, 6, RUST);
    }
    if (r() < 0.45) {
      // a mooring line dropped over it, its tail left on the cope
      const pts = [], rc = hex('#9a8a62');
      for (let t = 0; t <= 26; t++) {
        const a = t * 0.5;
        pts.push([x + Math.cos(a) * 0.185, y + Math.sin(a) * 0.185, z + 0.14 + t * 0.006]);
      }
      for (let t = 1; t <= 8; t++) pts.push([x + 0.2 + t * 0.12, y - 0.05 * t + Math.sin(t) * 0.05, Math.max(z + 0.03, z + 0.28 - t * 0.05)]);
      B.tube('fabric', pts, 0.022, 6, mulc(rc, 0.7 + 0.3 * r()));
    }
    B.g0 = null;
  }
  function laneBollard(B, x, y, z) {
    B.dirt = 1;
    B.g0 = z;
    B.lathe('paint', x, y, z, [[0.1, 0], [0.1, 0.1], [0.075, 0.15], [0.062, 0.78], [0.082, 0.82], [0.082, 0.89], [0.055, 0.95], [0, 0.98]], 10, (px, py, h) => (h > 0.55 && h < 0.7 ? hex('#cfcabb') : IRON));
    B.g0 = null;
  }
  // a ladder down the quay wall at (x, y on the wall's face), dropping `drop` to the water
  function quayLadder(B, x, y, drop) {
    B.dirt = 1;
    for (const s of [-0.22, 0.22]) B.tube('paint', [[x + s, y - 0.07, -drop - 0.6], [x + s, y - 0.07, 0.75], [x + s, y + 0.12, 0.95], [x + s, y + 0.4, 0.8], [x + s, y + 0.5, 0.06]], 0.022, 6, mixc(IRON, RUST, 0.5));
    for (let z = -drop + 0.1; z < 0.1; z += 0.3) B.tube('paint', [[x - 0.22, y - 0.07, z], [x + 0.22, y - 0.07, z]], 0.014, 5, mixc(IRON, RUST, 0.6));
  }
  // the KX100: an open-footed box of anodised frame and glass, a dark cap lettered TELEPHONE
  function kiosk(B, x, y, z) {
    const fr = hex('#7b8183');
    B.at(x, y, z, 0, () => {
      B.dirt = 0.6;
      B.g0 = z;
      B.cbox('concrete', 0, 0, -0.02, 0.96, 0.96, 0.07, CONCRETE_COL, { bevel: 0.01 });
      for (const [sx, sy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) B.cbox('metal', sx * 0.43, sy * 0.43, 0.05, 0.06, 0.06, 2.07, fr, { bevel: 0.006 });
      B.g0 = null;
      B.cbox('matt', 0, 0, 2.1, 0.98, 0.98, 0.17, hex('#23282c'), { bevel: 0.02 });
      const uv = sheet.ask('kx', 300, 48, (c, w, h, rr) => drawBoard(c, w, h, rr, { bg: '#22313f', fg: '#eceae0', wear: 0.2, lines: [['TELEPHONE', 0.7, F_SANS, 'bold', '#eceae0', 0.12]] }));
      labelQuad(B, 'label', uv, [-0.43, -0.492, 2.125], [0.43, -0.492, 2.125], 0.12);
      labelQuad(B, 'label', uv, [0.43, 0.492, 2.125], [-0.43, 0.492, 2.125], 0.12);
      labelQuad(B, 'label', uv, [-0.492, 0.43, 2.125], [-0.492, -0.43, 2.125], 0.12);
      labelQuad(B, 'label', uv, [0.492, -0.43, 2.125], [0.492, 0.43, 2.125], 0.12);
      for (const zz of [0.2, 1.05, 2.05]) {
        B.box('metal', -0.43, -0.45, zz, 0.43, -0.41, zz + 0.04, fr);
        B.box('metal', -0.43, 0.41, zz, 0.43, 0.45, zz + 0.04, fr);
        B.box('metal', -0.45, -0.43, zz, -0.41, 0.43, zz + 0.04, fr);
        B.box('metal', 0.41, -0.43, zz, 0.45, 0.43, zz + 0.04, fr);
      }
      B.dirt = 0.1;
      B.quad('glasst', [-0.4, -0.43, 0.24], [0.4, -0.43, 0.24], [0.4, -0.43, 2.05], [-0.4, -0.43, 2.05]);
      B.quad('glasst', [0.4, 0.43, 0.24], [-0.4, 0.43, 0.24], [-0.4, 0.43, 2.05], [0.4, 0.43, 2.05]);
      B.quad('glasst', [-0.43, 0.4, 0.24], [-0.43, -0.4, 0.24], [-0.43, -0.4, 2.05], [-0.43, 0.4, 2.05]);
      B.dirt = 0.5;
      B.box('matt', 0.36, -0.3, 0.5, 0.41, 0.3, 1.9, hex('#3a4046'));
      B.box('matt', 0.2, -0.16, 1.05, 0.36, 0.16, 1.55, hex('#1b1d1f'), { bevel: 0.01 });
      B.box('metal', 0.1, -0.2, 0.98, 0.36, 0.2, 1.0, fr);
    });
    B.dirt = 1;
  }
  function pillarBox(B, x, y, z) {
    const red = hex('#8f1b17');
    B.dirt = 0.7;
    B.g0 = z;
    B.lathe('paint', x, y, z, [[0.275, 0], [0.275, 0.11], [0.245, 0.13], [0.245, 1.42], [0.27, 1.45], [0.295, 1.47], [0.295, 1.52], [0.26, 1.57], [0.15, 1.65], [0.04, 1.68], [0, 1.68]], 18, (px, py, h) => (h < 0.125 ? IRON : red));
    B.g0 = null;
    B.box('matt', x - 0.26, y - 0.11, z + 1.22, x - 0.235, y + 0.11, z + 1.26, hex('#0c0c0c'));
    const uv = sheet.ask('post', 90, 120, (c, w, h, rr) => drawBoard(c, w, h, rr, { bg: '#e9e6da', fg: '#17191a', wear: 0.3, lines: [['NEXT', 0.2, F_SANS, 'bold'], ['COLLECTION', 0.15, F_SANS, 'bold'], ['4.45 PM', 0.26, F_SANS, 'bold'], ['MON TO FRI', 0.14, F_SANS, 'normal']] }));
    labelQuad(B, 'label', uv, [x - 0.25, y + 0.075, z + 0.88], [x - 0.25, y - 0.075, z + 0.88], 0.2);
    B.dirt = 1;
  }
  function busStop(B, x, y, z) {
    B.dirt = 1;
    B.g0 = z;
    B.cyl('metal', x, y, z, z + 2.6, 0.03, 0.03, 8, hex('#7d8183'));
    B.g0 = null;
    const uv = sheet.ask('bus', 128, 128, (c, w, h, rr) => drawBoard(c, w, h, rr, { bg: '#e9e4d2', fg: '#1f3a2a', border: '#1f3a2a', wear: 0.4, lines: [['BUS', 0.36, F_SANS, 'bold'], ['STOP', 0.36, F_SANS, 'bold']] }));
    labelQuad(B, 'label', uv, [x + 0.031, y - 0.2, z + 2.15], [x + 0.031, y + 0.2, z + 2.15], 0.4);
    labelQuad(B, 'label', uv, [x - 0.031, y + 0.2, z + 2.15], [x - 0.031, y - 0.2, z + 2.15], 0.4);
  }
  // a street name plate: white enamel, black capitals, on the wall that faces (tx, ty)
  function namePlate(B, text, x, y, z, tx, ty) {
    const uv = sheet.ask('plate' + text, 420, 92, (c, w, h, rr) => drawBoard(c, w, h, rr, { bg: '#e9e6da', fg: '#17191a', border: '#17191a', wear: 0.35, lines: [[text, 0.6, F_SERIF, 'bold', '#17191a', 0.1]] }));
    B.dirt = 0.4;
    labelQuad(B, 'label', uv, [x + ty * 0.55, y - tx * 0.55, z], [x - ty * 0.55, y + tx * 0.55, z], 0.24);
    B.dirt = 1;
  }
  return { terrace, yardWall, gate, lampColumn, mooringBollard, laneBollard, quayLadder, kiosk, pillarBox, busStop, namePlate, winCell: (k, lit) => winCell(sheet, k, lit) };
}
