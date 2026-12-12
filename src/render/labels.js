// Builds: 5.12.5 (the label atlas C5 left out: lettering drawn on canvases in the game's period faces, then
// distressed as Saltline distresses its labels, and packed into one atlas so every labelled mesh shares one
// material). Labels here are shop fascia boards, hanging shop signs, lettering on shop glass, fly-posters, paper
// notices in doors, enamel door numbers and street name plates. Every name and every line is invented (canon: no
// real brand, no drink, no gambling, nothing after October 1990). Only the faces of data/letters-and-print.json
// world_faces are used (faces.js); nothing is fetched.
//
// The method, from SALTLINE-SCENE-NOTE 3: text is drawn at its own pixel size in a period face with letter spacing
// 0.06 of the size; distress runs on the canvas alpha with destination-out (chips as soft blobs with a cubic size
// distribution, scratches as thin lines, speckle, then a few soft dark smudges laid back on top), so the surface's
// base colour shows through the worn lettering; every label is packed at its own size into one 2,048 px wide canvas
// up to 4,096 tall with 4 px bleed, and its uv rectangle is handed back for the mesh's own quad. The packer keeps a
// free-rectangle list and splits it guillotine-fashion, so a tall poster no longer wastes a whole shelf and the
// town's fifteen fascias, signs and posters all fit one atlas (checked on both seeds: it never fills). A fascia is
// drawn at its board's own shape, about 180 px a metre, so no name is stretched across a wide shop.
import { canvas, tex } from './core.js';
import { worldFont } from './faces.js';
import { lookNum } from './look.js';

const AW = lookNum('look.label_atlas_w_px');
const AH = lookNum('look.label_atlas_h_px');
const PAD = lookNum('look.label_bleed_px');
const TRACK = lookNum('look.label_track');
const D_FASCIA = lookNum('look.label_distress_fascia');
const D_POSTER = lookNum('look.label_distress_poster');
const D_NOTICE = lookNum('look.label_distress_notice');
const D_NUMBER = lookNum('look.label_distress_number');
const D_PLATE = lookNum('look.label_distress_plate');

// a small deterministic generator per label, so a reload draws the same wear
function rng(key) {
  let h = 2166136261;
  for (const ch of String(key)) {
    h ^= ch.charCodeAt(0);
    h = Math.imul(h, 16777619);
  }
  let s = (h >>> 0) || 1;
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s / 4294967296;
  };
}
function fontOf(kind, size) {
  return worldFont(kind, size);
}
function widthOf(x, text, track) {
  let w = 0;
  for (const ch of text) w += x.measureText(ch).width + track;
  return Math.max(0, w - track);
}
// the largest size at or under `size` whose tracked width fits `maxW`
function fit(x, text, kind, maxW, size, trackShare = TRACK) {
  let s = size;
  x.font = fontOf(kind, s);
  let track = s * trackShare;
  while (s > 6 && widthOf(x, text, track) > maxW) {
    s -= Math.max(1, Math.round(s * 0.04));
    x.font = fontOf(kind, s);
    track = s * trackShare;
  }
  return { size: s, track };
}
// centred tracked lettering; the caller has set x.font already
function spaced(x, text, cx, cy, track, fill) {
  let px = cx - widthOf(x, text, track) / 2;
  x.fillStyle = fill;
  for (const ch of text) {
    x.fillText(ch, px, cy);
    px += x.measureText(ch).width + track;
  }
}
function line(x, text, kind, cx, cy, size, maxW, fill, trackShare) {
  const f = fit(x, text, kind, maxW, size, trackShare);
  spaced(x, text, cx, cy, f.track, fill);
  return f.size;
}
// Saltline's distress, on the alpha (note 3): chips, scratches, speckle, then smudges. The caller clips to the
// label's own rectangle, so no chip reaches its neighbour in the atlas.
function distress(x, w, h, amount, rnd) {
  if (amount <= 0) return;
  const area = w * h;
  x.save();
  x.globalCompositeOperation = 'destination-out';
  const chips = Math.round((amount * area) / 700);
  for (let i = 0; i < chips; i++) {
    const r = 0.6 + Math.pow(rnd(), 3) * 3.4;
    const cx = 1 + rnd() * (w - 2), cy = 1 + rnd() * (h - 2);
    const g = x.createRadialGradient(cx, cy, 0, cx, cy, r);
    g.addColorStop(0, 'rgba(0,0,0,0.85)');
    g.addColorStop(0.65, 'rgba(0,0,0,0.45)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    x.fillStyle = g;
    x.beginPath();
    x.arc(cx, cy, r, 0, Math.PI * 2);
    x.fill();
  }
  const scratches = Math.round(amount * 16);
  for (let i = 0; i < scratches; i++) {
    const x0 = rnd() * w, y0 = rnd() * h, len = 4 + rnd() * 34;
    const ang = (rnd() < 0.65 ? 1 : 0) * (Math.PI / 2) + (rnd() - 0.5) * 0.5;
    x.strokeStyle = 'rgba(0,0,0,' + (0.25 + rnd() * 0.6) + ')';
    x.lineWidth = 0.5 + rnd() * 2.5;
    x.beginPath();
    x.moveTo(x0, y0);
    x.lineTo(x0 + Math.cos(ang) * len, y0 + Math.sin(ang) * len);
    x.stroke();
  }
  const specks = Math.round((amount * area) / 60);
  for (let i = 0; i < specks; i++) {
    x.fillStyle = 'rgba(0,0,0,' + (0.3 + rnd() * 0.6) + ')';
    x.fillRect(rnd() * w, rnd() * h, 1 + rnd() * 1.6, 1 + rnd() * 1.6);
  }
  x.globalCompositeOperation = 'source-over';
  const smudges = Math.round(amount * 6);
  for (let i = 0; i < smudges; i++) {
    const r = 8 + rnd() * Math.min(w, h) * 0.42;
    const cx = rnd() * w, cy = rnd() * h;
    const g = x.createRadialGradient(cx, cy, 0, cx, cy, r);
    g.addColorStop(0, 'rgba(24,19,13,' + (0.05 + rnd() * 0.12) + ')');
    g.addColorStop(1, 'rgba(24,19,13,0)');
    x.fillStyle = g;
    x.beginPath();
    x.arc(cx, cy, r, 0, Math.PI * 2);
    x.fill();
  }
  x.restore();
}
// rain washing down a painted board: a few soft dark streaks from the top edge
function streaks(x, w, h, rnd, n) {
  for (let i = 0; i < n; i++) {
    const sx = rnd() * w, sw = 2 + rnd() * w * 0.06;
    const g = x.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, 'rgba(20,16,12,0.22)');
    g.addColorStop(0.55, 'rgba(20,16,12,0.08)');
    g.addColorStop(1, 'rgba(20,16,12,0)');
    x.fillStyle = g;
    x.fillRect(sx, 0, sw, h);
  }
}

// ---------- the one atlas ----------
class Atlas {
  constructor() {
    this.c = canvas(AW, AH);
    this.x = this.c.getContext('2d');
    this.t = tex(this.c, false);
    this.rects = new Map();
    // a free rectangle list, split guillotine-fashion: a tall board no longer wastes a whole row, so the small
    // labels pack into the gaps beside it and the atlas holds every shop's fascia and sign (see the hand-off)
    this.free = [{ x: 0, y: 0, w: AW, h: AH }];
    this.full = false;
  }
  // the smallest free rectangle that takes a piece of sw by sh, or null; then split it so both offcuts stay usable
  place(sw, sh) {
    let best = -1, bestFit = Infinity;
    for (let i = 0; i < this.free.length; i++) {
      const f = this.free[i];
      if (f.w >= sw && f.h >= sh) {
        const fit = Math.min(f.w - sw, f.h - sh);
        if (fit < bestFit) { bestFit = fit; best = i; }
      }
    }
    if (best < 0) return null;
    const f = this.free.splice(best, 1)[0];
    const rw = f.w - sw, bh = f.h - sh;
    if (rw > bh) {
      // a wide offcut to the right, a narrow one under
      if (rw > 0) this.free.push({ x: f.x + sw, y: f.y, w: rw, h: f.h });
      if (bh > 0) this.free.push({ x: f.x, y: f.y + sh, w: sw, h: bh });
    } else {
      // a tall offcut under, a shallow one to the right
      if (bh > 0) this.free.push({ x: f.x, y: f.y + sh, w: f.w, h: bh });
      if (rw > 0) this.free.push({ x: f.x + sw, y: f.y, w: rw, h: sh });
    }
    return { x: f.x, y: f.y };
  }
  // draw once, pack, and hand back the label's own rectangle in the atlas
  add(key, w, h, draw, amount, seed) {
    if (this.rects.has(key)) return this.rects.get(key);
    if (this.full) return null;
    const sw = w + PAD * 2, sh = h + PAD * 2;
    const spot = this.place(sw, sh);
    if (!spot) {
      this.full = true;
      return null;
    }
    const ox = spot.x + PAD, oy = spot.y + PAD;
    const x = this.x;
    x.save();
    x.translate(ox, oy);
    const rnd = rng(seed || key);
    draw(x, w, h, rnd);
    if (amount > 0) {
      x.save();
      x.beginPath();
      x.rect(0, 0, w, h);
      x.clip();
      distress(x, w, h, amount, rnd);
      x.restore();
    }
    x.restore();
    // the 4 px bleed: the label's edge rows and columns stretched into the padding, so a mipmap cannot pull its
    // neighbour's lettering in
    x.drawImage(this.c, ox, oy, w, 1, ox, oy - PAD, w, PAD);
    x.drawImage(this.c, ox, oy + h - 1, w, 1, ox, oy + h, w, PAD);
    x.drawImage(this.c, ox, oy, 1, h, ox - PAD, oy, PAD, h);
    x.drawImage(this.c, ox + w - 1, oy, 1, h, ox + w, oy, PAD, h);
    const r = { x: ox, y: oy, w, h };
    this.rects.set(key, r);
    this.t.needsUpdate = true;
    return r;
  }
  // uv corners of a rectangle: [left, bottom, right, top]
  uv(r) {
    return [r.x / AW, 1 - (r.y + r.h) / AH, (r.x + r.w) / AW, 1 - r.y / AH];
  }
}

let shared = null;
export function labelAtlas() {
  return shared || (shared = new Atlas());
}

// ---------- drawings ----------
// a painted shop fascia board: the shop's name over its trade, a hand-lettered border, worn
function fascia(x, w, h, rnd, o) {
  const bg = o.bg, fg = o.fg;
  const g = x.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, shade(bg, 1.1));
  g.addColorStop(0.55, bg);
  g.addColorStop(1, shade(bg, 0.78));
  x.fillStyle = g;
  x.fillRect(0, 0, w, h);
  x.strokeStyle = shade(fg, 0.85);
  x.lineWidth = Math.max(2, h * 0.025);
  x.strokeRect(h * 0.09, h * 0.09, w - h * 0.18, h - h * 0.18);
  x.strokeStyle = 'rgba(0,0,0,0.25)';
  x.lineWidth = 1;
  x.strokeRect(h * 0.05, h * 0.05, w - h * 0.1, h - h * 0.1);
  const sub = o.sub || '';
  const cy = sub ? h * 0.41 : h * 0.51;
  const size = sub ? h * 0.54 : h * 0.68;
  x.textAlign = 'left';
  x.textBaseline = 'middle';
  // a dark edge under the lettering, then the paint
  x.save();
  x.translate(size * 0.045, size * 0.055);
  line(x, o.text, o.kind || 'cab', w / 2, cy, size, w * 0.9, 'rgba(0,0,0,0.45)');
  x.restore();
  line(x, o.text, o.kind || 'cab', w / 2, cy, size, w * 0.9, fg);
  if (sub) line(x, sub, 'plain', w / 2, h * 0.81, h * 0.15, w * 0.84, shade(fg, 0.9));
  streaks(x, w, h, rnd, 2 + Math.floor(rnd() * 3));
}
// lettering on glass: transparent ground, a pale letter with a dark shadow, so it reads against a dark shop
function glassName(x, w, h, rnd, o) {
  x.clearRect(0, 0, w, h);
  x.textAlign = 'left';
  x.textBaseline = 'middle';
  x.save();
  x.translate(h * 0.035, h * 0.03);
  line(x, o.text, o.kind || 'slab', w / 2, h * 0.5, h * 0.62, w * 0.9, 'rgba(8,10,10,0.65)');
  x.restore();
  line(x, o.text, o.kind || 'slab', w / 2, h * 0.5, h * 0.62, w * 0.9, o.fg || '#efe6c8');
}
// an enamel door number plate
function numberPlate(x, w, h, rnd, o) {
  x.fillStyle = '#e9e6da';
  x.fillRect(0, 0, w, h);
  x.fillStyle = '#1d3a6b';
  x.fillRect(0, 0, w, h * 0.06);
  x.fillRect(0, h * 0.94, w, h * 0.06);
  x.fillRect(0, 0, w * 0.06, h);
  x.fillRect(w * 0.94, 0, w * 0.06, h);
  x.textAlign = 'center';
  x.textBaseline = 'middle';
  x.font = fontOf('plain', h * 0.62);
  x.fillStyle = '#1d2a5c';
  x.fillText(o.text, w * 0.5, h * 0.53);
  streaks(x, w, h, rnd, 1);
}
// paper on a wall: a printed handbill, folded across, its edges nibbled
function poster(x, w, h, rnd, o) {
  x.fillStyle = '#e4ddc7';
  x.fillRect(0, 0, w, h);
  const g = x.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, 'rgba(255,255,255,0.10)');
  g.addColorStop(1, 'rgba(40,30,18,0.22)');
  x.fillStyle = g;
  x.fillRect(0, 0, w, h);
  const acc = o.accent || '#8f1d18';
  if (o.style === 'band') {
    x.fillStyle = acc;
    x.fillRect(0, h * 0.06, w, h * 0.2);
    x.fillStyle = '#f2edda';
    x.textAlign = 'left';
    x.textBaseline = 'middle';
    line(x, o.title, 'cab', w / 2, h * 0.16, h * 0.13, w * 0.88, '#f2edda');
    x.fillStyle = '#2a2622';
    x.textAlign = 'left';
    x.textBaseline = 'middle';
    let y = h * 0.36;
    for (const ln of o.lines) {
      line(x, ln, 'plain', w / 2, y, h * 0.085, w * 0.86, '#2a2622');
      y += h * 0.11;
    }
    x.strokeStyle = acc;
    x.lineWidth = 2;
    x.strokeRect(w * 0.04, h * 0.03, w * 0.92, h * 0.94);
  } else {
    x.strokeStyle = '#2a2622';
    x.lineWidth = Math.max(2, h * 0.012);
    x.strokeRect(w * 0.06, h * 0.05, w * 0.88, h * 0.9);
    x.textAlign = 'left';
    x.textBaseline = 'middle';
    line(x, o.title, 'serif', w / 2, h * 0.2, h * 0.105, w * 0.78, '#241f1a');
    x.strokeStyle = acc;
    x.lineWidth = Math.max(2, h * 0.01);
    x.beginPath();
    x.moveTo(w * 0.2, h * 0.3);
    x.lineTo(w * 0.8, h * 0.3);
    x.stroke();
    let y = h * 0.42;
    for (const ln of o.lines) {
      line(x, ln, 'plain', w / 2, y, h * 0.07, w * 0.8, '#2a2622');
      y += h * 0.1;
    }
  }
  // a fold across the middle and two tack marks
  x.fillStyle = 'rgba(60,48,30,0.18)';
  x.fillRect(0, h * 0.5 - 1, w, 2);
  x.fillStyle = 'rgba(40,30,20,0.5)';
  x.beginPath();
  x.arc(w * 0.5, h * 0.04, 2.2, 0, Math.PI * 2);
  x.fill();
  // nibbled edges
  x.save();
  x.globalCompositeOperation = 'destination-out';
  for (let i = 0; i < 26; i++) {
    const side = i % 4, r = 2 + rnd() * 6;
    const px = side === 0 || side === 2 ? rnd() * w : side === 1 ? w : 0;
    const py = side === 0 ? 0 : side === 2 ? h : rnd() * h;
    const g2 = x.createRadialGradient(px, py, 0, px, py, r);
    g2.addColorStop(0, 'rgba(0,0,0,0.9)');
    g2.addColorStop(1, 'rgba(0,0,0,0)');
    x.fillStyle = g2;
    x.beginPath();
    x.arc(px, py, r, 0, Math.PI * 2);
    x.fill();
  }
  x.restore();
  streaks(x, w, h, rnd, 1 + Math.floor(rnd() * 3));
}
// a small printed card, the sort taped inside a shop door
function notice(x, w, h, rnd, o) {
  x.fillStyle = o.bg || '#ece8d8';
  x.fillRect(0, 0, w, h);
  x.strokeStyle = o.fg || '#2a2622';
  x.lineWidth = 2;
  x.strokeRect(w * 0.04, h * 0.04, w * 0.92, h * 0.92);
  x.textAlign = 'left';
  x.textBaseline = 'middle';
  let y = h * (o.lines.length > 1 ? 0.34 : 0.5);
  for (const ln of o.lines) {
    line(x, ln, o.kind || 'plain', w / 2, y, h * (o.lines.length > 1 ? 0.26 : 0.4), w * 0.82, o.fg || '#2a2622');
    y += h * 0.3;
  }
  streaks(x, w, h, rnd, 1);
}
// a cast street name plate, white with black lettering
function streetPlate(x, w, h, rnd, o) {
  x.fillStyle = '#e9e6da';
  x.fillRect(0, 0, w, h);
  x.strokeStyle = '#17191a';
  x.lineWidth = Math.max(2, h * 0.05);
  x.strokeRect(h * 0.08, h * 0.08, w - h * 0.16, h - h * 0.16);
  x.textAlign = 'left';
  x.textBaseline = 'middle';
  line(x, o.text, 'plate', w / 2, h * 0.52, h * 0.48, w * 0.82, '#17191a');
  streaks(x, w, h, rnd, 2);
}
// a hanging board: the shop's name on a dark ground, read from both sides
function hanging(x, w, h, rnd, o) {
  const g = x.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, shade(o.bg, 1.16));
  g.addColorStop(1, shade(o.bg, 0.82));
  x.fillStyle = g;
  x.fillRect(0, 0, w, h);
  x.strokeStyle = shade(o.fg, 0.78);
  x.lineWidth = Math.max(2, h * 0.03);
  x.strokeRect(h * 0.07, h * 0.07, w - h * 0.14, h - h * 0.14);
  x.textAlign = 'left';
  x.textBaseline = 'middle';
  const n = o.text.length;
  const size = n > 12 ? h * 0.24 : h * 0.3;
  line(x, o.text, o.kind || 'slab', w / 2, h * 0.46, size, w * 0.82, o.fg);
  if (o.sub) line(x, o.sub, 'plain', w / 2, h * 0.74, h * 0.1, w * 0.78, shade(o.fg, 0.9));
  streaks(x, w, h, rnd, 2);
}
// a painted wall advert, the ghost sign of a business long gone: bare lettering on the brick, no ground, so the
// distress eats it back to the wall texture
function ghost(x, w, h, rnd, o) {
  x.clearRect(0, 0, w, h);
  x.textAlign = 'left';
  x.textBaseline = 'middle';
  const size = h * 0.3;
  let y = h * (o.lines.length > 1 ? 0.3 : 0.52);
  for (const ln of o.lines) {
    line(x, ln, 'serif', w / 2, y, size, w * 0.92, o.fg || 'rgba(232,224,200,0.88)');
    y += h * 0.36;
  }
}
function shade(hex, f) {
  const n = parseInt(hex.slice(1), 16);
  const r = Math.min(255, Math.round(((n >> 16) & 255) * f)),
    g = Math.min(255, Math.round(((n >> 8) & 255) * f)),
    b = Math.min(255, Math.round((n & 255) * f));
  return '#' + ((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1);
}
// ---------- what the street asks for ----------
const PALETTES = [
  ['#1d2a5c', '#f3e9c6'], ['#5a1f1a', '#e9c96a'], ['#27402f', '#efe6c8'], ['#e8e2d0', '#1f4a6b'],
  ['#2b6f7c', '#fff6da'], ['#3a3a38', '#e6dcc0'], ['#6f4f1c', '#f4ecd2'],
];
// One label of each kind, keyed so that the same request is drawn once and shared. Every function returns the
// atlas rectangle (or null when the atlas is full), ready for a quad's uv.
// a painted shop fascia board, drawn at the board's own shape: `wm` by `hm`, its paint and letter paint handed in
// by the shop so the board and the joinery match. The atlas density is data's (look.label_fascia_ppm, 180 a metre
// by the builder's first value), crisp at the close-up stands while leaving the one atlas room for every shop.
const PPM = lookNum('look.label_fascia_ppm');
export function labelFascia(text, sub, seed, o = {}) {
  const bg = o.bg || '#1d2a5c', fg = o.fg || '#f3e9c6', kind = o.kind || 'cab';
  const wm = Math.max(1, o.wm || 4), hm = Math.max(0.2, o.hm || 0.62);
  const w = Math.min(1600, Math.max(320, Math.round(wm * PPM)));
  const h = Math.min(320, Math.max(64, Math.round(hm * PPM)));
  return labelAtlas().add(
    'fascia|' + text + '|' + sub + '|' + w + 'x' + h + '|' + bg + '|' + fg + '|' + kind,
    w,
    h,
    (x, ww, hh, rnd) => fascia(x, ww, hh, rnd, { text, sub, bg, fg, kind }),
    D_FASCIA,
    seed || text,
  );
}
export function labelGlass(text, seed, fg) {
  return labelAtlas().add(
    'glass|' + text + '|' + (fg || ''),
    384,
    72,
    (x, w, h, rnd) => glassName(x, w, h, rnd, { text, fg: fg || '#efe6c8', kind: 'slab' }),
    0,
    seed,
  );
}
export function labelNumber(n, seed) {
  return labelAtlas().add('number|' + n, 96, 96, (x, w, h, rnd) => numberPlate(x, w, h, rnd, { text: String(n) }), D_NUMBER, 'n' + n + seed);
}
export function labelPoster(kind, seed) {
  const P = {
    market: { style: 'band', accent: '#8f1d18', title: 'HARBOUR MARKET', lines: ['QUAY STREET', 'SATURDAY 20 OCTOBER', 'STALLS 9 TILL 4'] },
    ferry: { style: 'box', accent: '#1d3a6b', title: 'PIER HEAD FERRY', lines: ['SAILINGS EVERY HOUR', 'FROM THE PIER', 'TIMES AT THE OFFICE'] },
    band: { style: 'box', accent: '#6b4a1f', title: 'TOWN SILVER BAND', lines: ['CONCERT AT THE', 'MARKET HALL', 'FRIDAY 26 OCTOBER'] },
  };
  const d = P[kind] || P.market;
  return labelAtlas().add(
    'poster|' + kind,
    384,
    512,
    (x, w, h, rnd) => poster(x, w, h, rnd, d),
    D_POSTER,
    kind,
  );
}
// a faded painted wall advert for an invented haulier, drawn bare so the wall shows through the wear
export function labelGhost(lines, seed) {
  return labelAtlas().add(
    'ghost|' + lines.join('|'),
    896,
    256,
    (x, w, h, rnd) => ghost(x, w, h, rnd, { lines }),
    0.5,
    seed,
  );
}
export function labelNotice(lines, style, seed) {
  const S = {
    closed: { bg: '#ece8d8', fg: '#2a2622', kind: 'cab' },
    cabs: { bg: '#e6dfc4', fg: '#1d2a5c', kind: 'slab' },
    deliveries: { bg: '#e9e2cf', fg: '#3a2f24', kind: 'plain' },
    open: { bg: '#2f3a33', fg: '#efe6c8', kind: 'cab' },
  };
  const o = S[style] || S.closed;
  return labelAtlas().add(
    'notice|' + lines.join('|') + '|' + style,
    256,
    128,
    (x, w, h, rnd) => notice(x, w, h, rnd, { lines, bg: o.bg, fg: o.fg, kind: o.kind }),
    D_NOTICE,
    lines.join(''),
  );
}
export function labelPlate(text) {
  return labelAtlas().add('plate|' + text, 512, 96, (x, w, h, rnd) => streetPlate(x, w, h, rnd, { text }), D_PLATE, text);
}
export function labelHanging(text, sub, seed) {
  const pal = PALETTES[Math.floor(rng(seed + 'h')() * PALETTES.length) % PALETTES.length];
  return labelAtlas().add(
    'hang|' + text + '|' + sub,
    384,
    288,
    (x, w, h, rnd) => hanging(x, w, h, rnd, { text, sub, bg: pal[0], fg: pal[1], kind: 'slab' }),
    D_FASCIA,
    text,
  );
}
// the street's name plates are drawn here for the day the street's plate meshes are rewired to this atlas; the
// map's own plate posts still draw their own canvas (maptown.js, outside this part's call).
export function preparePlateLabels(streets) {
  for (const s of streets) labelPlate(s);
}
