// Builds: LOOK-F01-GEN (C5b: the street's dressing, by generators with seeds from data).
// What stands on Quay Street, the quay and the landing beyond the map's own furniture, and what the street looks
// onto: the map's props (data/map.json props.items) each grown into a small cluster, the working quay's clusters,
// the landing's clutter, its company board, chalk board, lower stage and the ferry lying there, boats on their
// moorings and at the quay, the paint on the carriageways, the map's plots beyond the drawn zone as plain far
// blocks, the basin bridge, and the far bank with its works. The generators are F01's (production/lane/blueprint/
// look/F01-fable-quay-street/src/60d-things.js, 60a-ground.js, 60z-street.js), set on the game's own map and
// levels; where each thing stands, its seed, its size and its tones are rows of data/street-dress.json or of
// data/map.json. Every piece goes into the town through maptown.js put(), so the game's grime, air and shadows apply.
// A 'sign' prop of the map by a shop's front door is that shop's A board, its words the plot's own name and trade;
// chimney stacks carry television aerials. Not drawn yet: the other sign props, gulls, smoke, parked cars
// (towncars.js). Presentation only: no clock, no chance but the seeds in data, nothing a person can be stopped by.
import { THREE, textTex } from './core.js';
import { Dresser, rng, strSeed, hex, mulc, mixc, clamp, lerp, sstep, TAU, vnoise2, vnoise3, fbm2 } from './dressbuilder.js';
import DRESS from '../../data/street-dress.json' with { type: 'json' };

const rule = (id) => {
  const r = DRESS.rules.find((q) => q.id === id);
  if (!r) throw new Error('data/street-dress.json holds no rule called ' + id);
  return r.value;
};
const items = (id) => {
  const l = DRESS.lists.find((q) => q.id === id);
  if (!l) throw new Error('data/street-dress.json holds no list called ' + id);
  return l.items;
};
const IRON = hex('#16181a'), IRON_BLUE = hex('#1d2b33'), RUST = hex('#5a2f1a'), TAR = hex('#241e18');

// ---------- the things (each one piece: its own foot band and tint) ----------
function dustbin(B, x, y, z, seed, rubber) {
  const r = rng(seed), galv = rubber ? hex('#1a1a1a') : mulc(hex('#a9aeb0'), 0.85 + 0.25 * r());
  B.piece(() => {
    B.lathe('matt', x, y, z, [[0.2, 0], [0.205, 0.02], [0.215, 0.2], [0.222, 0.21], [0.215, 0.22], [0.228, 0.45], [0.235, 0.46], [0.228, 0.47], [0.24, 0.68], [0.25, 0.7]], 16, galv);
    B.at(x + (r() < 0.3 ? 0.03 : 0), y, z + 0.7, r() * 6, () => B.lathe('matt', 0, 0, 0, [[0.262, -0.02], [0.262, 0.02], [0.2, 0.065], [0.06, 0.1], [0.05, 0.14], [0.02, 0.15], [0, 0.15]], 16, mulc(galv, 0.92)));
    for (const s of [-1, 1]) B.box('matt', x + s * 0.245, y - 0.05, z + 0.5, x + s * 0.27, y + 0.05, z + 0.53, mulc(galv, 0.8));
  });
}
// a park bench: iron ends, five seat slats and three back slats; the sitter looks along local minus y
function bench(B, x, y, z, yaw) {
  const gr = hex('#2f4a38');
  B.piece(() =>
    B.at(x, y, z, yaw, () => {
      for (const s of [-0.75, 0.75]) {
        B.box('iron', s - 0.025, -0.22, 0, s + 0.025, -0.16, 0.42, IRON);
        B.box('iron', s - 0.025, 0.2, 0, s + 0.025, 0.26, 0.86, IRON);
        B.box('iron', s - 0.025, -0.22, 0.38, s + 0.025, 0.26, 0.43, IRON);
        B.box('iron', s - 0.03, -0.24, 0.58, s + 0.03, 0.22, 0.62, IRON);
      }
      for (let i = 0; i < 5; i++) B.box('paint', -0.85, -0.21 + i * 0.09, 0.43, 0.85, -0.14 + i * 0.09, 0.46, mulc(gr, 0.8 + 0.3 * vnoise2(i * 3.1, x)), { bevel: 0.006 });
      for (let i = 0; i < 3; i++) B.box('paint', -0.85, 0.2 + i * 0.012, 0.55 + i * 0.11, 0.85, 0.23 + i * 0.012, 0.63 + i * 0.11, mulc(gr, 0.8 + 0.3 * vnoise2(i * 5.3, y)), { bevel: 0.006 });
    }),
  );
}
function gritBin(B, x, y, z, yaw) {
  const yl = hex('#b99a1c');
  B.piece(() =>
    B.at(x, y, z, yaw, () => {
      B.box('matt', -0.45, -0.3, 0, 0.45, 0.3, 0.5, yl, { bevel: 0.03, skip: 'z' });
      B.extrude('matt', [[-0.33, 0.5], [0.33, 0.5], [0.33, 0.56], [-0.2, 0.7], [-0.33, 0.62]], -0.47, 0.47, mulc(yl, 0.9));
    }),
  );
}
// a slatted wooden box, every board its own tint
function crate(B, x, y, z, yaw, seed, fill) {
  const r = rng(seed), L = 0.6, W = 0.4, H = 0.3, wc = hex('#b89868');
  B.piece(() =>
    B.at(x, y, z, yaw, () => {
      const t = () => mulc(wc, 0.62 + 0.38 * r());
      for (let i = 0; i < 4; i++) B.box('wood', -L / 2 + (i * L) / 4 + 0.004, -W / 2, 0, -L / 2 + ((i + 1) * L) / 4 - 0.004, W / 2, 0.012, t());
      for (const s of [-1, 1])
        for (let k = 0; k < 3; k++) {
          const z0 = 0.012 + (k * (H - 0.012)) / 3, z1 = z0 + (H - 0.012) / 3 - 0.008;
          B.box('wood', -L / 2, (s * W) / 2 - (s > 0 ? 0.012 : 0), z0 + 0.008, L / 2, (s * W) / 2 + (s > 0 ? 0 : 0.012), z1, t());
          B.box('wood', (s * L) / 2 - (s > 0 ? 0.012 : 0), -W / 2 + 0.012, z0 + 0.008, (s * L) / 2 + (s > 0 ? 0 : 0.012), W / 2 - 0.012, z1, t());
        }
      for (const sx of [-1, 1]) for (const sy of [-1, 1]) B.box('wood', sx * (L / 2 - 0.035) - 0.018, sy * (W / 2 - 0.03) - 0.012, 0.012, sx * (L / 2 - 0.035) + 0.018, sy * (W / 2 - 0.03) + 0.012, H, t());
      if (fill) {
        const fc = hex(fill);
        for (let i = 0; i < 14; i++) {
          const px = (r() - 0.5) * (L - 0.12), py = (r() - 0.5) * (W - 0.1), s = 0.045 + r() * 0.02;
          B.lathe('matt', px, py, H - 0.1 + r() * 0.04, [[0, 0], [s * 0.8, s * 0.3], [s, s], [s * 0.7, s * 1.7], [0, s * 1.9]], 6, mulc(fc, 0.7 + 0.5 * r()));
        }
      }
    }),
  );
}
// stacked plastic fish boxes, the top one iced as often as not
function fishBoxes(B, x, y, z, yaw, seed, n) {
  const r = rng(seed), cols = [hex('#8fb3c4'), hex('#c9cdc6'), hex('#9aa7ad'), hex('#c98a3a'), hex('#7fa0a6')], base = cols[Math.floor(r() * cols.length)];
  B.piece(() => {
    for (let i = 0; i < n; i++)
      B.at(x + (r() - 0.5) * 0.05, y + (r() - 0.5) * 0.04, z + i * 0.21, yaw + (r() - 0.5) * 0.12 + (r() < 0.15 ? Math.PI / 2 : 0), () => {
        const c = mulc(r() < 0.75 ? base : cols[Math.floor(r() * cols.length)], 0.75 + 0.3 * r()), top = i === n - 1;
        B.box('matt', -0.39, -0.23, 0, 0.39, 0.23, 0.2, c, { bevel: 0.02, skip: 'Z' });
        B.box('matt', -0.41, -0.25, 0.17, 0.41, 0.25, 0.21, mulc(c, 0.9), { bevel: 0.012, skip: 'Zz' });
        const h = top ? 0.15 : 0.2;
        B.quad('matt', [-0.37, -0.21, h], [0.37, -0.21, h], [0.37, 0.21, h], [-0.37, 0.21, h], top && r() < 0.6 ? hex('#dfe6e8') : mulc(c, 0.45), 'g');
        for (const s of [-1, 1]) B.box('matt', s * 0.39 - 0.015, -0.08, 0.1, s * 0.39 + 0.015, 0.08, 0.14, mulc(c, 0.5));
      });
  });
}
// a fish tub, or half a barrel of soil with a few hardy plants by a door
function tub(B, x, y, z, seed, planter) {
  const r = rng(seed);
  B.piece(() => {
    if (planter) {
      B.lathe('wood', x, y, z, [[0.25, 0], [0.3, 0.15], [0.31, 0.3], [0.3, 0.36], [0.27, 0.36], [0.27, 0.3]], 14, hex('#5a4630'));
      for (const h of [0.08, 0.28]) B.lathe('iron', x, y, z + h, [[0.292 + h * 0.06, 0], [0.292 + h * 0.06, 0.03]], 14, RUST);
      B.cyl('matt', x, y, z + 0.28, z + 0.3, 0.27, 0.27, 12, hex('#2a2018'));
      for (let i = 0; i < 9; i++) {
        const a = r() * TAU, d = r() * 0.2, s = 0.06 + r() * 0.07;
        B.lathe('matt', x + Math.cos(a) * d, y + Math.sin(a) * d, z + 0.3, [[0, 0], [s, s * 0.6], [s * 0.9, s * 1.5], [0, s * 2.2]], 6, mulc(hex(r() < 0.25 ? '#8a5a4a' : '#3f5a34'), 0.7 + 0.5 * r()));
      }
    } else {
      const c = mulc(hex(r() < 0.5 ? '#3f6f78' : '#4a5a66'), 0.8 + 0.3 * r());
      B.lathe('matt', x, y, z, [[0.27, 0], [0.31, 0.02], [0.34, 0.3], [0.36, 0.31], [0.36, 0.34], [0.32, 0.34], [0.3, 0.06], [0, 0.05]], 16, c);
    }
  });
}
// a bicycle leant on its stand or against a wall: wheels, a diamond frame, bars and a saddle
function bicycle(B, x, y, z, yaw, lean, seed) {
  const r = rng(seed), fc = hex(['#2f4a6a', '#6a2a24', '#2f5a3c', '#1a1a1a'][Math.floor(r() * 4)]), R = 0.33, st = hex('#9a9c9c');
  B.piece(() =>
    B.at(x, y, z, yaw, () => {
      const L = Math.sin(lean), C = Math.cos(lean), P = (px, pz) => [px, pz * L, pz * C];
      for (const wx of [-0.52, 0.52]) {
        const ring = [];
        for (let i = 0; i <= 18; i++) {
          const a = (i / 18) * TAU;
          ring.push(P(wx + Math.cos(a) * R, R + Math.sin(a) * R));
        }
        B.tube('matt', ring, 0.016, 5, hex('#151515'));
        for (let i = 0; i < 6; i++) {
          const a = (i / 6) * Math.PI;
          B.tube('matt', [P(wx + Math.cos(a) * R, R + Math.sin(a) * R), P(wx - Math.cos(a) * R, R - Math.sin(a) * R)], 0.003, 3, st);
        }
      }
      const T = (a, b, rr = 0.014, c = fc, m = 'iron') => B.tube(m, [P(a[0], a[1]), P(b[0], b[1])], rr, 6, c);
      T([-0.52, R], [-0.12, 0.3]);
      T([-0.12, 0.3], [-0.2, 0.85]);
      T([-0.2, 0.85], [-0.52, R], 0.009);
      T([-0.12, 0.3], [0.36, 0.8]);
      T([-0.18, 0.82], [0.36, 0.8]);
      T([0.52, R], [0.34, 0.88], 0.012);
      T([0.34, 0.88], [0.3, 1.0], 0.012, st, 'matt');
      B.tube('matt', [[0.3, -0.22 + 1.0 * L, C], [0.3, 0.22 + 1.0 * L, C]], 0.011, 5, st);
      T([-0.2, 0.85], [-0.22, 0.93], 0.011, st, 'matt');
      B.box('matt', -0.34, 0.93 * L - 0.06, 0.93 * C, -0.1, 0.93 * L + 0.06, 0.93 * C + 0.04, hex('#2a1c14'), { bevel: 0.015 });
    }),
  );
}
// a heap of net with its floats: a lumpy sheet thrown over hidden lumps
function netHeap(B, x, y, z, seed, col) {
  const r = rng(seed), nx = 12, ny = 10, W = 1.7, D = 1.2, lumps = [], secs = [], c0 = hex(col);
  for (let i = 0; i < 4; i++) lumps.push([(r() - 0.5) * W * 0.6, (r() - 0.5) * D * 0.6, 0.25 + r() * 0.3]);
  const high = (px, py) => {
    let h = 0.02;
    for (const l of lumps) {
      const dd = Math.hypot(px - l[0], py - l[1]);
      h = Math.max(h, l[2] - 0.5 * dd - 0.6 * dd * dd);
    }
    return h;
  };
  for (let j = 0; j <= ny; j++) {
    const row = [];
    for (let i = 0; i <= nx; i++) {
      const px = (i / nx - 0.5) * W, py = (j / ny - 0.5) * D, e = Math.min(i, nx - i, j, ny - j) / 2;
      row.push([px, py, Math.max(0.012, high(px, py) * clamp(e, 0, 1) + 0.03 * vnoise2(px * 9 + seed, py * 9))]);
    }
    secs.push(row);
  }
  B.piece(() =>
    B.at(x, y, z, r() * 3, () => {
      B.loft('rope', secs, (p) => mulc(c0, 0.6 + 0.6 * vnoise2(p[0] * 14 + seed, p[1] * 14)), { closed: false, flip: true });
      for (let i = 0; i < 7; i++) {
        const l = lumps[i % 4], a = r() * TAU, dd = r() * 0.35, px = l[0] + Math.cos(a) * dd, py = l[1] + Math.sin(a) * dd;
        B.lathe('matt', px, py, Math.max(0.03, high(px, py) - 0.02), [[0, 0], [0.05, 0.02], [0.065, 0.07], [0.05, 0.12], [0, 0.14]], 8, hex(r() < 0.6 ? '#b8541c' : '#d9d4c2'));
      }
    }),
  );
}
// a steel drum with rolling hoops, its paint gone to rust in patches
function drum(B, x, y, z, seed) {
  const r = rng(seed), c = hex(['#2f4a6a', '#6a2a24', '#3a5a3a', '#5a2f1a', '#40464a'][Math.floor(r() * 5)]);
  B.piece(() =>
    B.lathe('paint', x, y, z, [[0, 0], [0.285, 0], [0.29, 0.02], [0.285, 0.04], [0.285, 0.29], [0.297, 0.3], [0.285, 0.31], [0.285, 0.58], [0.297, 0.59], [0.285, 0.6], [0.285, 0.85], [0.29, 0.87], [0.285, 0.885], [0.27, 0.885], [0.27, 0.86], [0, 0.86]], 18, (px, py, h) =>
      mixc(c, RUST, sstep(0.5, 0.8, vnoise3(px * 9 + seed, py * 9, h * 7)) * 0.7 + (h > 0.84 ? 0.3 : 0)),
    ),
  );
}
function ropeCoil(B, x, y, z, seed) {
  const q = rng(seed), pts = [];
  for (let t = 0; t <= 90; t++) {
    const an = t * 0.42, rr = 0.42 - (t % 15) * 0.012 - Math.floor(t / 15) * 0.02;
    pts.push([x + Math.cos(an) * rr, y + Math.sin(an) * rr, z + 0.03 + Math.floor(t / 15) * 0.045]);
  }
  for (let t = 1; t < 9; t++) pts.push([x + 0.42 + t * 0.16, y + Math.sin(t * 0.9) * 0.14, z + 0.03]);
  B.piece(() => B.tube('rope', pts, 0.024, 6, mulc(hex('#a08a5c'), 0.7 + 0.3 * q())));
}
// a lobster pot: a net cage on hoops with a slatted base, a float beside it
function lobsterPot(B, x, y, z, yaw) {
  B.piece(() =>
    B.at(x, y, z, yaw, () => {
      for (let i = 0; i < 6; i++) B.box('wood', -0.34, -0.24 + i * 0.085, 0, 0.34, -0.19 + i * 0.085, 0.02, hex('#6a5a40'));
      for (const hx of [-0.32, 0, 0.32]) {
        const pts = [];
        for (let i = 0; i <= 10; i++) {
          const an = (i / 10) * Math.PI;
          pts.push([hx, Math.cos(an) * 0.24, 0.02 + Math.sin(an) * 0.3]);
        }
        B.tube('wood', pts, 0.012, 5, hex('#5a4a34'));
      }
      for (let i = 1; i < 10; i++) {
        const an = (i / 10) * Math.PI;
        B.tube('rope', [[-0.32, Math.cos(an) * 0.24, 0.02 + Math.sin(an) * 0.3], [0.32, Math.cos(an) * 0.24, 0.02 + Math.sin(an) * 0.3]], 0.004, 3, hex('#3a5a4a'));
      }
      B.lathe('matt', 0.55, 0.1, 0, [[0, 0], [0.1, 0.03], [0.13, 0.13], [0.1, 0.23], [0, 0.26]], 10, hex('#b8541c'));
    }),
  );
}
function trolley(B, x, y, z, yaw) {
  B.piece(() =>
    B.at(x, y, z, yaw, () => {
      B.box('iron', -0.3, -0.03, 0.12, 0.3, 0.0, 1.25, hex('#4a5a66'));
      B.box('iron', -0.3, -0.32, 0.1, 0.3, 0.0, 0.13, hex('#4a5a66'));
      for (const s of [-0.34, 0.34]) {
        const ring = [];
        for (let i = 0; i <= 12; i++) {
          const an = (i / 12) * TAU;
          ring.push([s, 0.03 + Math.cos(an) * 0.1, 0.1 + Math.sin(an) * 0.1]);
        }
        B.tube('matt', ring, 0.022, 5, hex('#151515'));
      }
    }),
  );
}
function cases(B, x, y, z, yaw) {
  B.piece(() =>
    B.at(x, y, z, yaw, () => {
      B.box('matt', -0.35, -0.11, 0, 0.35, 0.11, 0.5, hex('#5a3a24'), { bevel: 0.03 });
      B.box('matt', -0.25, 0.16, 0, 0.3, 0.6, 0.2, hex('#3a4a3a'), { bevel: 0.03 });
      B.box('matt', -0.08, -0.02, 0.5, 0.08, 0.02, 0.54, hex('#8a7434'));
    }),
  );
}
// posts and two rails between a and b (map points with z)
function rail(B, a, b, o = {}) {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(L / (o.pitch || 2))), h = o.h || 1.1, col = o.col || IRON_BLUE;
  B.piece(() => {
    for (let i = 0; i <= n; i++) {
      const t = i / n, x = lerp(a[0], b[0], t), y = lerp(a[1], b[1], t), z = lerp(a[2], b[2], t);
      B.cbox('iron', x, y, z, 0.06, 0.06, h, col, { bevel: 0.008 });
    }
    for (const k of [0.5, 0.97]) B.tube('iron', [[a[0], a[1], a[2] + h * k], [b[0], b[1], b[2] + h * k]], 0.021, 6, col);
  });
}
// an old tyre hung as a fender, its ring standing against a wall that faces along local y
function tyre(B, x, y, z, yaw) {
  B.piece(() =>
    B.at(x, y, z, yaw, () => {
      const ring = [];
      for (let i = 0; i <= 14; i++) {
        const a = (i / 14) * TAU;
        ring.push([Math.cos(a) * 0.22, 0, Math.sin(a) * 0.22]);
      }
      B.tube('matt', ring, 0.09, 7, hex('#121212'));
    }),
  );
}
// leaves, wet paper and cartons blown to the foot of walls and along the gutters
function litter(B, x, y, seed, o, groundAt, keepOff) {
  const r = rng(seed), n = o.n || 5, sp = o.spread || 0.5;
  for (let i = 0; i < n; i++) {
    const px = x + (r() - 0.5) * sp * 2, py = y + (r() - 0.5) * sp * 2, a = r() * TAU, k = r(), s1 = r(), s2 = r(), s3 = r();
    if (keepOff(px, py) && !o.road) continue;
    const z = groundAt(px, py) + 0.008 + s3 * 0.004;
    B.at(px, py, z, a, () => {
      if (k < 0.3 && !o.leaves) {
        const s = 0.09 + s1 * 0.1, c = mulc(hex(['#cfc8b4', '#d9d2c0', '#b9b3a0', '#c9b98a'][Math.floor(s2 * 4)]), 0.6 + 0.3 * s3);
        B.quad('matt', [-s, -s * 0.7, 0], [s, -s * 0.7, 0.004], [s, s * 0.7, 0.012], [-s, s * 0.7, 0.002], c);
      } else if (k < 0.38 && !o.leaves) B.box('matt', -0.05, -0.03, 0, 0.05, 0.03, 0.035 + s1 * 0.04, mulc(hex(['#a53a2c', '#2c5a8a', '#d9d2c0'][Math.floor(s2 * 3)]), 0.6), { bevel: 0.008 });
      else {
        const s = 0.025 + s1 * 0.03, c = mulc(hex(['#8a6a2a', '#6a4a22', '#a57a2c', '#5a3a1e', '#7a5a2a'][Math.floor(s2 * 5)]), 0.5 + 0.5 * s3);
        B.quad('matt', [-s, 0, 0.001], [0, -s * 0.6, 0.004], [s, 0, 0.001], [0, s * 0.6, 0.006], c);
      }
    });
  }
}
// a boat on the water: a lofted hull with a rubbing strake; open with thwarts (a coble), with a wheelhouse, a mast
// and a derrick (a trawler), or the ferry: a long white cabin with a row of lights, a wheelhouse on its roof, a buff
// funnel. tones: hull, rail, deck.
function boat(B, x, y, z, yaw, o) {
  const Ln = o.size[0], bm = o.size[1], fb = o.size[2], hc = hex(o.tones[0]), rc = mulc(hex(o.tones[1] || '#c9c4b0'), 0.9), dc = hex(o.tones[2] || '#6a6254');
  const sh = (t) => fb + 0.35 * Math.pow(Math.abs(t - 0.4) / 0.6, 2) * (t > 0.4 ? 1.6 : 0.6);
  const dark = hex('#10161a');
  B.piece(() =>
    B.at(x, y, z, yaw, () => {
      const N = 11, secs = [];
      for (let i = 0; i <= N; i++) {
        const t = i / N, X = (t - 0.5) * Ln, wf = Math.pow(Math.sin(Math.PI * clamp(t * 0.92 + 0.08, 0, 1)), 0.6) * (t > 0.75 ? 1 - Math.pow((t - 0.75) / 0.25, 2) * 0.98 : 1), hb = (bm / 2) * Math.max(wf, 0.02), s = sh(t);
        secs.push([[X, 0, -0.35], [X, hb * 0.55, -0.3], [X, hb * 0.92, 0.05], [X, hb, s], [X, hb * 0.93, s + 0.03], [X, hb * 0.9, s - 0.04], [X, 0, s - 0.3], [X, -hb * 0.9, s - 0.04], [X, -hb * 0.93, s + 0.03], [X, -hb, s], [X, -hb * 0.92, 0.05], [X, -hb * 0.55, -0.3]]);
      }
      B.loft('paint', secs, (p, i, j) => (j === 5 || j === 6 || j === 7 ? dc : p[2] < 0.12 ? hex('#3a1f1a') : j === 3 || j === 4 || j === 8 || j === 9 ? rc : hc), { flip: true });
      if (o.kind === 'ferry') {
        const dz = sh(0.45) - 0.3, cw = bm * 0.36, wht = hex('#d6d3c5'), blue = hex('#1c3350');
        B.box('paint', -6.4, -cw, dz - 0.3, 2.2, cw, dz + 2.05, wht, { bevel: 0.04, skip: 'z' });
        B.box('paint', -6.42, -cw - 0.012, dz - 0.3, 2.22, cw + 0.012, dz + 0.55, blue, { skip: 'zZ' });
        B.box('paint', -6.7, -cw - 0.14, dz + 2.05, 2.5, cw + 0.14, dz + 2.13, hex('#7d817d'), { bevel: 0.02 });
        for (const s of [-1, 1]) {
          for (let i = 0; i < 9; i++) {
            const ax = -5.9 + i * 0.88, yy = s * (cw + 0.008);
            B.box('matt', ax, Math.min(yy, yy - s * 0.004), dz + 1.0, ax + 0.6, Math.max(yy, yy - s * 0.004), dz + 1.52, dark, { skip: 'zZxX' });
            B.box('paint', ax - 0.04, s * cw - 0.02, dz + 0.94, ax + 0.64, s * cw + 0.02, dz + 0.99, mulc(wht, 0.8));
          }
          const ring = [];
          for (let i = 0; i <= 14; i++) {
            const a = (i / 14) * TAU;
            ring.push([-4.6 + Math.cos(a) * 0.27, s * (cw + 0.07), dz + 1.75 + Math.sin(a) * 0.27]);
          }
          B.tube('matt', ring, 0.05, 6, (t) => (Math.floor(t * 8) % 2 ? hex('#d9d4c2') : hex('#b8441c')));
          rail(B, [-Ln * 0.47, s * bm * 0.3, dz + 0.05], [-6.5, s * bm * 0.4, dz + 0.02], { h: 1.0, pitch: 1.2, col: wht });
          rail(B, [2.4, s * bm * 0.42, dz + 0.05], [Ln * 0.36, s * bm * 0.2, sh(0.86) - 0.28], { h: 0.95, pitch: 1.3, col: wht });
        }
        rail(B, [-Ln * 0.47, -bm * 0.3, dz + 0.05], [-Ln * 0.47, bm * 0.3, dz + 0.05], { h: 1.0, pitch: 1.1, col: wht });
        for (const yy of [-0.9, 0.9]) B.box('wood', -8.6, yy - 0.22, dz, -6.9, yy + 0.22, dz + 0.45, hex('#6a5038'), { bevel: 0.02 });
        B.box('paint', 0.3, -1.15, dz + 2.13, 2.1, 1.15, dz + 4.0, wht, { bevel: 0.04, skip: 'z' });
        B.box('paint', 0.1, -1.3, dz + 4.0, 2.35, 1.3, dz + 4.08, hex('#7d817d'), { bevel: 0.02 });
        B.box('matt', 2.1, -1.0, dz + 3.0, 2.108, 1.0, dz + 3.6, dark, { skip: 'xyYzZ' });
        for (const s of [-1, 1]) B.box('matt', 0.5, Math.min(s * 1.15, s * 1.158), dz + 3.0, 1.95, Math.max(s * 1.15, s * 1.158), dz + 3.6, dark, { skip: 'xXzZ' });
        B.lathe('paint', -1.7, 0, dz + 2.13, [[0.46, 0], [0.44, 1.5], [0.45, 1.52], [0.45, 1.95], [0.4, 1.95]], 14, (px, py, h) => (h > 1.5 ? hex('#141414') : hex('#b3935a')));
        B.tube('paint', [[2.25, 0, dz + 4.05], [2.25, 0, dz + 6.4]], 0.045, 6, wht);
        B.tube('paint', [[2.25, -0.7, dz + 5.6], [2.25, 0.7, dz + 5.6]], 0.02, 5, wht);
        B.tube('paint', [[-Ln * 0.47, 0, dz + 0.9], [-Ln * 0.47 - 0.5, 0, dz + 2.6]], 0.02, 5, wht);
        for (const fx of [-6, -2.5, 1, 4.5]) tyre(B, fx, bm * 0.5 + 0.12, sh(fx / Ln + 0.5) - 0.85, 0);
      } else if (o.kind === 'trawler') {
        const hx = -Ln * 0.22, hw = bm * 0.3, hz = sh(0.3) - 0.3, spar = hex('#6a4a2a');
        B.box('paint', hx - 1.1, -hw, hz, hx + 1.0, hw, hz + 1.95, hex('#d9d4c2'), { bevel: 0.03 });
        B.box('paint', hx - 1.2, -hw - 0.08, hz + 1.95, hx + 1.15, hw + 0.08, hz + 2.03, hex('#3a3d3b'), { bevel: 0.02 });
        for (const s of [-1, 1]) for (const dx of [-0.6, 0.1]) B.box('matt', hx + dx, Math.min(s * hw, s * (hw + 0.006)), hz + 1.2, hx + dx + 0.5, Math.max(s * hw, s * (hw + 0.006)), hz + 1.7, dark, { skip: 'xXzZ' });
        B.box('matt', hx + 1.0, -hw + 0.1, hz + 1.2, hx + 1.006, hw - 0.1, hz + 1.7, dark, { skip: 'yYzZ' });
        B.tube('paint', [[hx + 1.6, 0, hz + 0.3], [hx + 1.6, 0, hz + 6.2]], 0.07, 8, spar);
        B.tube('paint', [[hx + 1.6, 0, hz + 2.2], [hx + 4.6, 0, hz + 4.4]], 0.05, 6, spar);
        B.tube('matt', [[hx + 1.6, 0, hz + 6.1], [Ln * 0.48, 0, sh(0.98) + 0.2]], 0.012, 4, hex('#2a2a2a'));
        B.tube('matt', [[hx + 1.6, 0, hz + 6.1], [hx - 1.0, 0, hz + 2.0]], 0.012, 4, hex('#2a2a2a'));
        B.box('paint', -Ln * 0.46, -bm * 0.3, sh(0.05) - 0.2, -Ln * 0.4, bm * 0.3, sh(0.05) + 1.6, hex('#2a2d2c'));
        for (let i = 0; i < 4; i++) fishBoxes(B, Ln * 0.12 + i * 0.9, ((i % 2) - 0.5) * 0.8, sh(0.6) - 0.3, 0.1 * i, o.seed + i, 2);
      } else {
        for (const t of [0.3, 0.52, 0.72]) B.box('wood', (t - 0.5) * Ln - 0.11, -bm * 0.42, sh(t) - 0.22, (t - 0.5) * Ln + 0.11, bm * 0.42, sh(t) - 0.18, hex('#7a6a50'));
        B.box('paint', -Ln * 0.5 - 0.04, -0.2, 0.05, -Ln * 0.5 + 0.02, 0.2, sh(0) + 0.25, hex('#3a2c1c'));
      }
    }),
  );
}

// ---------- the street, dressed ----------
// c: what maptown.js hands over: MAP, the town's root, put(), quad(), tbox(), the plain Lambert maker L(), the
// vertex-coloured material maker mat(row, more), the materials M, surface(x, y), onCarriageway(x, y), toward(x, y,
// road), levelOn(road, x, y), the zone, the water's drop, the plots already built, the kit's reader K().
// an A board (F01's aBoard): two painted boards hinged at the top on battens; its faces look along local plus and
// minus y. The lettered faces are the caller's (boardFaces).
const BOARD = { w: 0.6, foot: 0.22, top: 0.025, h: 0.92 };
function aBoard(B, x, y, z, yaw, col) {
  const batten = hex('#3f3327');
  B.piece(() =>
    B.at(x, y, z, yaw, () => {
      for (const s of [-1, 1]) {
        B.quad('paint', [-s * BOARD.w / 2, s * BOARD.foot, 0.05], [s * BOARD.w / 2, s * BOARD.foot, 0.05], [s * BOARD.w / 2, s * BOARD.top, BOARD.h], [-s * BOARD.w / 2, s * BOARD.top, BOARD.h], col);
        for (const u of [-1, 1]) B.bar('wood', [u * (BOARD.w / 2 - 0.02), s * (BOARD.foot + 0.012), 0], [u * (BOARD.w / 2 - 0.02), s * (BOARD.top + 0.012), BOARD.h + 0.02], 0.04, 0.025, batten);
      }
      B.box('iron', -BOARD.w / 2, -0.035, BOARD.h - 0.01, BOARD.w / 2, 0.035, BOARD.h + 0.025, IRON);
    }),
  );
}
// the two lettered faces of an A board at (x, y, z), each lying just proud of its leaning board
function boardFaces(x, y, z, yaw) {
  const c = Math.cos(yaw), sn = Math.sin(yaw), m = 0.045, out = 0.012, tilt = Math.atan2(BOARD.foot - BOARD.top, BOARD.h - 0.05);
  const pos = [], uv = [], idx = [];
  for (const s of [-1, 1]) {
    const hw = BOARD.w / 2 - m, f = (t) => BOARD.foot + (BOARD.top - BOARD.foot) * t + out * Math.cos(tilt), zz = (t) => 0.05 + (BOARD.h - 0.05) * t + out * Math.sin(tilt);
    const at = (lx, t) => { const ly = s * f(t); return [x + lx * c - ly * sn, z + zz(t), -(y + lx * sn + ly * c)]; };
    const b = pos.length / 3;
    pos.push(...at(s * hw, 0.07), ...at(-s * hw, 0.07), ...at(-s * hw, 0.95), ...at(s * hw, 0.95));
    uv.push(0, 0, 1, 0, 1, 1, 0, 1);
    idx.push(b, b + 1, b + 2, b, b + 2, b + 3);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}
// a television aerial on its pole, strapped to a chimney stack (F01's, 60b-buildings.js): the boom points along yaw
function aerial(B, x, y, z, yaw, h) {
  const al = hex('#8a8c8c');
  B.piece(() => {
    B.tube('iron', [[x, y, z - 0.6], [x, y, z + h]], 0.016, 6, al);
    B.at(x, y, z + h - 0.12, yaw, () => {
      B.tube('iron', [[-0.25, 0, 0], [1.0, 0, 0]], 0.011, 5, al);
      for (let i = 0; i < 9; i++) {
        const px = -0.18 + i * 0.14, l = 0.26 - i * 0.012;
        B.tube('iron', [[px, -l, 0], [px, l, 0]], 0.006, 4, mulc(al, 1.1));
      }
    });
  });
}

export function dressStreet(c) {
  const { MAP, root, put, quad, tbox, L, mat, M, surface, onCarriageway, toward, levelOn, ZONE, drop, built, K, SHOPS, stacks } = c;
  const B = new Dresser();
  const inZone = (x, y) => x >= ZONE.x0 && x <= ZONE.x1 && y >= ZONE.y0 && y <= ZONE.y1;
  const sea = -drop - 0.05;
  const lettering = [];

  // ---- the map's props, each grown into a small cluster; any the scatter left on a carriageway is dropped ----
  const edge = rule('prop_edge_clear_m'), CR = rule('crate_stack'), FS = rule('fish_stack'), LP = rule('litter_pieces');
  // beyond the zone the quay road's pavements are drawn (below), and the map's props on them out to a reach
  const QRD = MAP.roads.find((r) => r.id === 'quay_road'), qFoot = MAP.roads.find((r) => r.id === 'quay_street').pts[0], farReach = rule('far_prop_reach_m');
  const onFarPavement = (p) => p.road === 'quay_road' && p.x > ZONE.x1 + edge && p.x < QRD.pts[QRD.pts.length - 1][0] - edge && Math.abs(p.y) > QRD.carriageway_m / 2 + 0.3 && Math.abs(p.y) < QRD.carriageway_m / 2 + QRD.left.width_m - 0.3 && Math.hypot(p.x - qFoot[0], p.y - qFoot[1]) <= farReach;
  // a shop's A board: for each built shop's front door, the nearest 'sign' prop within reach
  const plotOf = new Map(MAP.plots.map((p) => [p.id, p])), boardOf = new Map(), reach = rule('board_reach_m');
  for (const d of MAP.doors) {
    const sp = plotOf.get(d.plot);
    if (d.kind !== 'front' || !sp || !built.has(sp.id) || !SHOPS.has(sp.use) || sp.use === 'empty_shop' || !sp.name) continue;
    let best = null, bd = reach;
    for (const p of MAP.props.items) {
      if (p.kind !== 'sign' || boardOf.has(p.id) || !inZone(p.x, p.y) || p.x < ZONE.x0 + edge || p.x > ZONE.x1 - edge || onCarriageway(p.x, p.y)) continue;
      const dd = Math.hypot(d.x - p.x, d.y - p.y);
      if (dd < bd) { bd = dd; best = p; }
    }
    if (best) boardOf.set(best.id, sp);
  }
  // PC2-2: a door's way in is kept clear (litter may lie anywhere)
  const doorClear = rule('door_clear_m'), byDoor = (p) => p.kind !== 'litter' && MAP.doors.some((d) => Math.hypot(d.x - p.x, d.y - p.y) < doorClear);
  for (const p of MAP.props.items) {
    const { x, y } = p, far = onFarPavement(p);
    if (!far && (!inZone(x, y) || x < ZONE.x0 + edge || x > ZONE.x1 - edge || onCarriageway(x, y))) continue;
    if (byDoor(p)) continue;
    const ground = far ? () => QRD.kerb_upstand_m : surface;
    const seed = (MAP.props.seed + strSeed(p.id)) >>> 0, q = rng(seed), z = ground(x, y), t = toward(x, y, p.road);
    const face = Math.atan2(t[0], -t[1]), along = Math.atan2(t[1], t[0]) + Math.PI / 2, ax = Math.cos(along), ay = Math.sin(along), onQuay = p.road === 'quay_road' && y < 0;
    if (p.kind === 'bench') bench(B, x, y, z, onQuay ? 0 : face);
    else if (p.kind === 'bicycle') bicycle(B, x, y, z, along, 0.17, seed);
    else if (p.kind === 'crates') {
      const n = CR[0] + Math.floor(q() * (CR[1] - CR[0] + 1)), ya = along + q() * 0.5;
      for (let j = 0; j < n; j++) {
        const st = j < 2, off = st ? 0 : 0.55 + q() * 0.2;
        crate(B, x + off * ax, y + off * ay, z + (st ? j * 0.3 : 0), ya + (q() - 0.5) * 0.3, seed + j, null);
      }
    } else if (p.kind === 'dustbin') {
      dustbin(B, x, y, z, seed, q() < rule('rubber_bin_share'));
      if (q() < rule('second_bin_share')) dustbin(B, x + 0.56 * ax, y + 0.56 * ay, ground(x + 0.56 * ax, y + 0.56 * ay), seed + 1, false);
      if (q() < rule('bin_litter_share')) litter(B, x, y, seed + 2, { n: 4, spread: 0.6 }, ground, onCarriageway);
    } else if (p.kind === 'fish_boxes') {
      fishBoxes(B, x, y, z, along + q() * 0.4, seed, FS[0] + Math.floor(q() * (FS[1] - FS[0] + 1)));
      fishBoxes(B, x + 0.9 * ax, y + 0.9 * ay, z, along + q() * 0.4, seed + 3, 1 + Math.floor(q() * 3));
      if (q() < rule('tub_by_fish_share')) tub(B, x - 0.8 * ax, y - 0.8 * ay, z, seed + 4, false);
    } else if (p.kind === 'grit_bin') gritBin(B, x, y, z, onQuay ? Math.PI : face);
    else if (p.kind === 'litter') {
      litter(B, x, y, seed, { n: LP[0], spread: 0.7 }, ground, onCarriageway);
      litter(B, x, y, seed + 9, { n: LP[1], spread: 0.9, leaves: true }, ground, onCarriageway);
    } else if (p.kind === 'tub') tub(B, x, y, z, seed, p.road !== 'quay_road');
    else if (p.kind === 'sign' && boardOf.has(p.id)) {
      const sp = boardOf.get(p.id), yaw = along - Math.PI / 2 + (q() - 0.5) * 0.3;
      const name = sp.name.replace(/^the /, '').toUpperCase(), sub = sp.use.replace(/_/g, ' ').toUpperCase();
      const bare = (v) => v.replace(/[^A-Z]/g, '');
      aBoard(B, x, y, z, yaw, hex('#d9d4c2'));
      lettering.push([boardFaces(x, y, z, yaw), textTex(bare(name).includes(bare(sub)) ? [name] : [name, ...sub.split(' ')], { bg: '#e4dfcd', fg: '#1f2326', w: 256, h: 384, font: 'serif' }), 'A board ' + sp.id, { side: THREE.DoubleSide }]);
    }
  }
  // television aerials on the built houses' stacks: a share of them, all turned to the one transmitter
  const AE = rule('aerial');
  for (const st of stacks || []) {
    const q = rng(strSeed('aerial ' + st.id));
    if (q() < AE[0]) aerial(B, st.x, st.y, st.z, ((AE[1] + (q() - 0.5) * AE[2]) * Math.PI) / 180, AE[3] * (0.85 + 0.3 * q()));
  }
  // leaves and grit in the channels by the kerbs of the drivable ways
  const GL = rule('gutter_leaves_m');
  for (const r of MAP.roads) {
    if (!r.drivable) continue;
    for (let s = 0; s < r.pts.length - 1; s++) {
      const [x0, y0] = r.pts[s], [x1, y1] = r.pts[s + 1], len = Math.hypot(x1 - x0, y1 - y0), dx = (x1 - x0) / len, dy = (y1 - y0) / len;
      for (let d = 1; d < len; d += GL[0])
        for (const side of [-1, 1]) {
          const x = x0 + dx * d - dy * side * (r.carriageway_m / 2 - 0.2), y = y0 + dy * d + dx * side * (r.carriageway_m / 2 - 0.2);
          if (inZone(x, y) && !onCarriageway(x, y, r)) litter(B, x, y, strSeed(r.id + s + ':' + Math.round(d * 10) + side), { n: GL[1], spread: GL[2], leaves: true, road: true }, surface, onCarriageway);
        }
    }
  }

  // ---- the working quay: fish boxes, a heap of net, drums, in clusters between the bollards ----
  for (const it of items('quay_working')) {
    if (!inZone(it.x, it.y)) continue;
    const { x, y, n, seed: sd } = it, z = surface(x, y);
    fishBoxes(B, x, y, z, 0.15, sd, 2 + n);
    fishBoxes(B, x + 0.95, y - 0.15, z, 1.5, sd + 1, n);
    netHeap(B, x + 2.4, y + 0.4, z, sd + 2, n > 2 ? '#2f4a44' : '#3a4a5a');
    drum(B, x + 4.0, y - 0.15, z, sd + 3);
    if (n > 1) drum(B, x + 4.62, y + 0.1, z, sd + 4);
    if (n > 2) {
      drum(B, x + 4.2, y + 0.6, z, sd + 5);
      crate(B, x + 5.5, y, z, 0.3, sd + 6, null);
      crate(B, x + 5.55, y - 0.02, z + 0.3, 0.5, sd + 7, null);
      tub(B, x - 0.9, y + 0.5, z, sd + 8, false);
    }
  }

  // ---- the landing's clutter (the deck's top lies at the quay road's level) ----
  for (const it of items('landing_deck')) {
    const { kind, x, y } = it, a = it.turn || 0, n = it.n || 1, sd = it.seed || 1;
    if (kind === 'fish_boxes') fishBoxes(B, x, y, 0, a, sd, n);
    else if (kind === 'tub') tub(B, x, y, 0, sd, false);
    else if (kind === 'crates') for (let j = 0; j < n; j++) crate(B, x, y, j * 0.3, a + j * 0.2, sd + j, null);
    else if (kind === 'dustbin') dustbin(B, x, y, 0, sd, false);
    else if (kind === 'bench') bench(B, x, y, 0, a);
    else if (kind === 'bicycle') bicycle(B, x, y, 0, a, 0.16, sd);
    else if (kind === 'rope') ropeCoil(B, x, y, 0, sd);
    else if (kind === 'lobster_pot') lobsterPot(B, x, y, 0, a);
    else if (kind === 'trolley') trolley(B, x, y, 0, a);
    else if (kind === 'cases') cases(B, x, y, 0, a);
  }

  // ---- the landing's fittings ----
  const boardFace = (it, z, font) => {
    const [w, h] = it.size, nx = -Math.sin(it.turn || 0), ny = Math.cos(it.turn || 0);
    lettering.push([quad(w - 0.1, h - 0.1, it.x + nx * 0.035, it.y + ny * 0.035, z, nx, ny), textTex([it.text], { bg: it.tones[0], fg: it.tones[1], w: 512, h: Math.max(32, Math.round((512 * (h - 0.1)) / (w - 0.1))), font }), it.kind]);
  };
  for (const it of items('landing_fittings')) {
    const a = it.turn || 0;
    if (it.kind === 'company_board') {
      const [w, h, top] = it.size;
      B.piece(() =>
        B.at(it.x, it.y, 0, a, () => {
          for (const s of [-1, 1]) B.box('iron', (s * w) / 2 - 0.05, -0.05, 0, (s * w) / 2 + 0.05, 0.05, top + 0.08, IRON, { bevel: 0.01 });
          B.box('paint', -w / 2, -0.03, top - h, w / 2, 0.03, top, mulc(hex(it.tones[0]), 0.8), { bevel: 0.008 });
        }),
      );
      boardFace(it, top - h / 2, 'serif');
    } else if (it.kind === 'chalk_board') {
      const [w, h, mid] = it.size;
      B.piece(() => B.at(it.x, it.y, 0, a, () => B.box('wood', -w / 2 - 0.04, -0.03, mid - h / 2 - 0.04, w / 2 + 0.04, 0.03, mid + h / 2 + 0.04, hex('#5a4630'), { bevel: 0.008 })));
      boardFace(it, mid, 'round');
    } else if (it.kind === 'lower_stage') {
      const [w, d] = it.size, x0 = it.x - w / 2, x1 = it.x + w / 2, y0 = it.y - d / 2, y1 = it.y + d / 2, z = it.z, gap = K('landing.gangway_m') / 2;
      put(root, [tbox(w, d, 0.3, it.x, it.y, z - 0.3, 2)], M.planks, 'landing lower stage').userData.kind = 'deck';
      B.piece(() => {
        for (const x of [x0 + 0.4, it.x - 1.7, it.x + 1.7, x1 - 0.4]) for (const y of [y0 + 0.3, y1 - 0.3]) B.cyl('wood', x, y, -drop - 2.5, z + (y < y0 + 1 ? 0.9 : -0.3), 0.19, 0.16, 10, (px, py, h) => (h < 2.9 ? hex('#1f2a1e') : TAR));
      });
      rail(B, [x0 + 0.1, y1 - 0.1, z], [it.x - gap - 0.1, y1 - 0.1, z], { pitch: 1.6 });
      rail(B, [it.x + gap + 0.1, y1 - 0.1, z], [x1 - 0.1, y1 - 0.1, z], { pitch: 1.6 });
      rail(B, [x0 + 0.1, y1 - 0.1, z], [x0 + 0.1, y0 + 0.1, z], { pitch: 1.7 });
      rail(B, [x1 - 0.1, y1 - 0.1, z], [x1 - 0.1, y0 + 0.1, z], { pitch: 1.7 });
      for (const x of [x0 + 1.5, it.x - 2.6, it.x, it.x + 2.6, x1 - 1.5]) tyre(B, x, y0 - 0.14, z - 0.5, 0);
    } else if (it.kind === 'ferry') {
      boat(B, it.x, it.y, sea, a, it);
      // her name along the cabin's side toward the landing
      const cw = it.size[1] * 0.36, dz = it.size[2] + 0.35 * Math.pow(0.05 / 0.6, 2) * 1.6 - 0.3, nx = -Math.sin(a), ny = Math.cos(a), mx = -1.6;
      lettering.push([quad(4.0, 0.3, it.x + Math.cos(a) * mx + nx * (cw + 0.02), it.y + Math.sin(a) * mx + ny * (cw + 0.02), sea + dz + 1.81, nx, ny), textTex([it.text], { bg: '#1c3350', fg: '#e8e2cc', w: 512, h: 40, font: 'serif' }), 'ferry name']);
    } else if (it.kind === 'line') {
      const pts = [], [bx, by, bz] = it.size;
      for (let i = 0; i <= 8; i++) {
        const t = i / 8;
        pts.push([lerp(it.x, bx, t), lerp(it.y, by, t), lerp(it.z, bz, t) - 0.25 * Math.sin(t * Math.PI)]);
      }
      B.tube('rope', pts, 0.025, 5, hex('#9a8a62'));
    }
  }

  // ---- boats on their moorings and at the quay; buoys ----
  for (const it of items('moorings')) {
    if (it.kind === 'buoy') B.piece(() => B.lathe('matt', it.x, it.y, sea - 0.07, [[0, 0], [0.22, 0.05], [0.3, 0.25], [0.22, 0.45], [0, 0.5]], 10, hex(it.tones[0])));
    else boat(B, it.x, it.y, sea, it.turn || 0, it);
  }

  // ---- the paint on the carriageways: laid a little proud of the road, worn by a noise of its own ----
  const worn = (col, x, y) => mulc(col, 0.62 + 0.38 * sstep(0.25, 0.7, vnoise2(x * 2.3, y * 2.3)));
  const mark = (ax, ay, bx, by, w, col) => {
    const len = Math.hypot(bx - ax, by - ay), n = Math.max(1, Math.ceil(len / 2)), dx = (bx - ax) / len, dy = (by - ay) / len;
    for (let i = 0; i < n; i++) {
      const p = [ax + (dx * len * i) / n, ay + (dy * len * i) / n], q = [ax + (dx * len * (i + 1)) / n, ay + (dy * len * (i + 1)) / n];
      const zp = surface(p[0], p[1]) + 0.012, zq = surface(q[0], q[1]) + 0.012, hx = (-dy * w) / 2, hy = (dx * w) / 2;
      B.quad('mark', [p[0] - hx, p[1] - hy, zp], [q[0] - hx, q[1] - hy, zq], [q[0] + hx, q[1] + hy, zq], [p[0] + hx, p[1] + hy, zp], worn(col, p[0], p[1]), 'g');
    }
  };
  const WHITE_LINE = hex('#cfccc0'), YELLOW_LINE = hex('#b39a2a'), CL = rule('centre_line'), GW = rule('give_way'), DY = rule('double_yellow');
  for (const it of items('road_marks')) {
    if (it.kind === 'centre_line') {
      for (let x = it.x; x + CL[0] <= it.x + it.size[0]; x += CL[0] + CL[1]) if (inZone(x, it.y) && inZone(x + CL[0], it.y)) mark(x, it.y, x + CL[0], it.y, CL[2], WHITE_LINE);
    } else if (it.kind === 'give_way') {
      for (const row of [0, 1]) for (let x = it.x; x + GW[0] <= it.x + it.size[0] + 0.001; x += GW[0] + GW[1]) mark(x, it.y + row * (GW[2] + GW[3]), x + GW[0], it.y + row * (GW[2] + GW[3]), GW[2], WHITE_LINE);
    } else if (it.kind === 'double_yellow') {
      const [bx, by] = it.size, len = Math.hypot(bx - it.x, by - it.y), nx = -(by - it.y) / len, ny = (bx - it.x) / len;
      for (const k of [-1, 1]) {
        const o = (k * (DY[0] + DY[1])) / 2;
        mark(it.x + nx * o, it.y + ny * o, bx + nx * o, by + ny * o, DY[0], YELLOW_LINE);
      }
    }
  }

  // ---- beyond the drawn zone: the quay road going on over the basin bridge to the fish dock ----
  const FP = rule('far_plot'), FH = rule('far_plot_storey_m'), foot = MAP.roads.find((r) => r.id === 'quay_street').pts[0];
  const farAt = (x, y) => lerp(FP[2], FP[3], clamp((Math.hypot(x - foot[0], y - foot[1]) - FP[0]) / (FP[1] - FP[0]), 0, 1));
  const QR = MAP.roads.find((r) => r.id === 'quay_road'), half = QR.carriageway_m / 2, qEnd = QR.pts[QR.pts.length - 1][0], qEdge = MAP.quay_edges[0].pts[0][1];
  for (let x = ZONE.x1; x < qEnd; x += 20) {
    const x1 = Math.min(qEnd, x + 20);
    B.far = farAt((x + x1) / 2, 0);
    // the carriageway itself is wet road like the zone's own (B-156): it takes the asphalt row, so it mirrors the sky seen flat
    B.quad('farroad', [x, -half, 0], [x1, -half, 0], [x1, half, 0], [x, half, 0], hex('#34373a'), 'g');
    for (const s of [-1, 1]) B.box('far', x, s > 0 ? half : -half - 2, 0, x1, s > 0 ? half + 2 : -half, 0.115, hex('#6f6e69'), { skip: 'z' });
    const span = (QR.spans || []).find((sp) => x >= sp.from_x - 0.01 && x1 <= sp.to_x + 0.01);
    if (span) {
      for (const s of [-1, 1]) B.box('far', x, s * (half + 2.2) - 0.2, -0.6, x1, s * (half + 2.2) + 0.2, 1.215, hex('#77746c'));
      B.box('far', x, -half - 2, -0.9, x1, half + 2, -0.02, hex('#4a4944'), { skip: 'Z' });
      if (Math.round((x - span.from_x) / 20) % 2 === 0) B.box('far', x + 8, -half - 1.6, -drop - 1, x + 10.4, half + 1.6, -0.9, hex('#57554f'));
    } else B.box('far', x, qEdge, -drop - 1, x1, -half - 2, 0.3, hex('#5f5c55'), { skip: 'Y' });
  }
  // the quay road's own lamp columns beyond the zone (the map's rows), as far pieces on the far pavement
  for (const lc of MAP.lamp_columns) {
    if (lc.road !== 'quay_road' || lc.x <= ZONE.x1 || lc.x > qEnd) continue;
    B.far = farAt(lc.x, lc.y);
    const z0 = QR.kerb_upstand_m, h = lc.height_m, sd = lc.y > 0 ? -1 : 1, steel = hex('#8f8d84');
    B.cyl('far', lc.x, lc.y, z0, z0 + h, 0.11, 0.07, 6, steel);
    B.box('far', lc.x - 0.035, Math.min(lc.y, lc.y + sd), z0 + h - 0.035, lc.x + 0.035, Math.max(lc.y, lc.y + sd), z0 + h + 0.035, steel);
    B.box('far', lc.x - 0.1, lc.y + sd * 0.95 - 0.31, z0 + h - 0.2, lc.x + 0.1, lc.y + sd * 0.95 + 0.31, z0 + h - 0.04, hex('#3a3d3b'));
  }
  // ---- the map's plots beyond the zone, as plain blocks under pitched roofs (what the built street is seen against) ----
  const TALL = new Set(['warehouse', 'cold_store', 'bonded_store', 'net_store', 'shed', 'garage', 'workshop', 'ruin']);
  const WALLS = ['#6a4436', '#7a4a3a', '#5f4a40', '#6f6a5e', '#7f5240', '#5a4a40'], ROOFS = ['#3a3f46', '#33373d', '#42403c'];
  for (const p of MAP.plots) {
    if (!p.building || built.has(p.id)) continue;
    const xs = p.outline.map((q) => q[0]), ys = p.outline.map((q) => q[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
    const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, d = Math.hypot(cx - foot[0], cy - foot[1]);
    if (d < FP[0] || d > FP[1]) continue; // nearer plots are the map town's to build in full, never a plain block
    const z = levelOn(p.street, cx, cy), h = (p.storeys || 1) * (TALL.has(p.use) ? FH[1] : FH[0]), q = rng(strSeed(p.id)), wall = mulc(hex(WALLS[Math.floor(q() * WALLS.length)]), 0.8 + 0.3 * q()), roof = hex(ROOFS[Math.floor(q() * ROOFS.length)]);
    B.far = farAt(cx, cy);
    B.box('far', x0, y0, z - 3, x1, y1, z + h, wall, { skip: 'zZ' });
    const wide = x1 - x0 > y1 - y0, rise = Math.min(4.5, (wide ? y1 - y0 : x1 - x0) * 0.28);
    if (wide) {
      B.quad('far', [x0, y0 - 0.2, z + h], [x1, y0 - 0.2, z + h], [x1, cy, z + h + rise], [x0, cy, z + h + rise], roof);
      B.quad('far', [x1, y1 + 0.2, z + h], [x0, y1 + 0.2, z + h], [x0, cy, z + h + rise], [x1, cy, z + h + rise], mulc(roof, 0.88));
      for (const [gx, s] of [[x0, -1], [x1, 1]]) s < 0 ? B.tri('far', [gx, y1, z + h], [gx, y0, z + h], [gx, cy, z + h + rise], wall) : B.tri('far', [gx, y0, z + h], [gx, y1, z + h], [gx, cy, z + h + rise], wall);
    } else {
      B.quad('far', [x1 + 0.2, y0, z + h], [x1 + 0.2, y1, z + h], [cx, y1, z + h + rise], [cx, y0, z + h + rise], roof);
      B.quad('far', [x0 - 0.2, y1, z + h], [x0 - 0.2, y0, z + h], [cx, y0, z + h + rise], [cx, y1, z + h + rise], mulc(roof, 0.88));
      for (const [gy, s] of [[y0, -1], [y1, 1]]) s < 0 ? B.tri('far', [x0, gy, z + h], [x1, gy, z + h], [cx, gy, z + h + rise], wall) : B.tri('far', [x1, gy, z + h], [x0, gy, z + h], [cx, gy, z + h + rise], wall);
    }
    // a row of dark lights a storey along the two long walls, so a far block reads as a building
    const st = h / (p.storeys || 1), run = wide ? x1 - x0 : y1 - y0, nb = Math.max(1, Math.floor(run / 4.5));
    for (let k = 0; k < (p.storeys || 1); k++)
      for (let i = 0; i < nb; i++) {
        const u = ((i + 0.5) / nb) * run, zz = z + k * st + st * 0.38, lit = hex(q() < 0.2 ? '#8f8a78' : '#1c2226');
        for (const s of [-1, 1]) {
          if (wide) B.box('far', x0 + u - 0.55, s < 0 ? y0 - 0.04 : y1, zz, x0 + u + 0.55, s < 0 ? y0 : y1 + 0.04, zz + st * 0.42, lit, { skip: s < 0 ? 'Y' : 'y' });
          else B.box('far', s < 0 ? x0 - 0.04 : x1, y0 + u - 0.55, zz, s < 0 ? x0 : x1 + 0.04, y0 + u + 0.55, zz + st * 0.42, lit, { skip: s < 0 ? 'X' : 'x' });
        }
      }
  }
  // ---- past the map's edge: the far bank and its works, the dock sheds east, a coaster, the low hills ----
  for (const it of items('beyond')) {
    const T = it.tones.map((t) => hex(t)), S = it.size, { x, y } = it;
    B.far = it.far || 0;
    if (it.kind === 'bank') B.box('far', x, y - S[1], -drop - 1, x + S[0], y, S[2], T[0]);
    else if (it.kind === 'bank_sheds') {
      const r = rng(it.seed);
      for (let u = x; u < x + S[0]; ) {
        const w = 30 + r() * 110, h = 5 + r() * (S[2] - 5), d = r() * S[1], col = T[Math.floor(r() * T.length)], ridge = r() < 0.5, skip = r() >= 0.7;
        if (!skip) {
          B.box('far', u, y - d - 30, 1, u + w, y - d, 1 + h, col);
          if (ridge) B.at(0, 0, 0, 0, () => B.extrude('far', [[y - d - 30, 1 + h], [y - d, 1 + h], [y - d - 15, 1 + h + 3 + r() * 3]], u, u + w, mulc(col, 0.8)));
        }
        u += w + r() * 60;
      }
    } else if (it.kind === 'stack') B.cyl('far', x, y, 1, 1 + S[0], S[1], S[1] * 0.7, 10, (px, py, h) => (h > S[0] - 8 && h < S[0] - 5 ? T[1] : T[0]));
    else if (it.kind === 'tanks') for (let i = 0; i < S[0]; i++) B.cyl('far', x + i * S[1], y, 1, 1 + S[3] + (i % 3) * 3, S[2], S[2], 16, T[0]);
    else if (it.kind === 'shed') {
      // a transit shed: its gables stand side by side along its depth, and its west wall has a tall door a bay (a low shed, one every other bay)
      const nb = S[4] || 1, wb = S[1] / nb;
      B.box('far', x, y, 0, x + S[0], y + S[1], S[2], T[0]);
      for (let k = 0; k < nb; k++) B.extrude('far', [[y + k * wb, S[2]], [y + (k + 1) * wb, S[2]], [y + (k + 0.5) * wb, S[2] + S[3]]], x - 0.3, x + S[0], T[1]);
      if (T[2])
        for (let u = 5.5, k = 0; u + 4 < S[1]; u += 11, k++) {
          if (S[2] > 7) B.box('far', x - 0.4, y + u - 3.5, 0, x, y + u + 3.5, 6.5, T[2], { skip: 'X' });
          else if (k % 2 === 0) B.box('far', x - 0.4, y + u - 2, 0, x, y + u + 2, 3.5, T[2], { skip: 'X' });
        }
    } else if (it.kind === 'coaster') {
      // a coaster lying at the dock: a dark hull with a pale strake, her upperworks and funnel aft, two king posts over the hatches
      B.at(x, y, 0, it.turn || 0, () => {
        const hb = S[1] / 2;
        B.box('far', 0, -hb, -drop, S[0], hb, 3.4, T[0]);
        B.box('far', -0.05, -hb - 0.05, 2.5, S[0] + 0.05, hb + 0.05, 3.0, mulc(T[1], 0.75));
        B.box('far', 3, -hb + 0.8, 3.4, 17, hb - 0.8, 8.6, T[1]);
        B.box('far', 5, -hb + 1.6, 8.6, 13, hb - 1.6, 11.2, T[1]);
        B.box('far', 4.6, -hb + 1.2, 9.4, 13.4, hb - 1.2, 10.2, T[0], { skip: 'zZ' });
        B.cyl('far', 9, 0, 11.2, 16.5, 1.7, 1.5, 10, (px, py, h) => (h > 3.6 ? T[0] : T[2]));
        for (const mx of [S[0] * 0.45, S[0] * 0.78]) {
          for (const s of [-1, 1]) B.box('far', mx - 0.8, s * 2.2 - 0.8, 3.4, mx + 0.8, s * 2.2 + 0.8, 15, T[1]);
          B.box('far', mx - 0.6, -3.2, 14.2, mx + 0.6, 3.2, 15.4, T[1]);
          B.box('far', mx - 6, -hb + 1.5, 3.4, mx + 6, hb - 1.5, 4.6, mulc(T[0], 1.6));
        }
      });
    } else if (it.kind === 'silo') {
      // a dockside silo: a row of concrete bins, a head house along the top, a lift tower at its north end
      B.box('far', x, y, 0, x + S[0], y + S[1], S[2], T[0]);
      for (let k = 1; k < S[3]; k++) B.box('far', x - 0.5, y + (k * S[1]) / S[3] - 0.7, 0, x, y + (k * S[1]) / S[3] + 0.7, S[2] - 2, T[1], { skip: 'X' });
      B.box('far', x + 2, y + S[1] * 0.2, S[2], x + S[0] - 2, y + S[1] * 0.8, S[2] + 7, T[2]);
      B.box('far', x, y + S[1] - 8, S[2], x + 9, y + S[1], S[2] + 14, T[0]);
    } else if (it.kind === 'crane') {
      const h = S[0];
      for (const [dx, dy] of [[-7, -5], [7, -5], [-7, 5], [7, 5]]) B.box('far', x + dx - 0.8, y + dy - 0.8, 0, x + dx + 0.8, y + dy + 0.8, h, T[0]);
      B.box('far', x - 9, y - 6, h - 2, x + 9, y + 6, h + 2, T[0]);
      B.bar('far', [x - 30, y, h + 3], [x + 44, y - 30, h + 16], 1.8, 1.8, T[0]);
      B.box('far', x - 1.5, y - 1.5, h + 2, x + 1.5, y + 1.5, h + 20, T[0]);
    } else if (it.kind === 'hills') {
      const pts = [];
      for (let u = x; u <= x + S[0]; u += 100) pts.push([u, S[1] + (S[2] - S[1]) * fbm2(u * 0.0011, it.seed + 0.1, 3)]);
      for (let i = 0; i < pts.length - 1; i++) B.quad('far', [pts[i][0], y, 0], [pts[i + 1][0], y, 0], [pts[i + 1][0], y, pts[i + 1][1]], [pts[i][0], y, pts[i][1]], T[0]);
    }
  }
  B.far = 0;

  // ---- into the town: one mesh a bucket, each with its material row ----
  const rows = { paint: 'paint', iron: 'paint_iron', matt: 'default', wood: 'default', rope: 'default', far: 'default', mark: 'asphalt', farroad: 'asphalt' };
  const group = new THREE.Group();
  group.name = 'street dressing';
  root.add(group);
  for (const [name, geo] of B.geometries()) {
    const m = mat(rows[name] || 'default', name === 'mark' ? { polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 } : {});
    if (name === 'mark' || name === 'farroad') m.userData.ground = true;
    if (name === 'far') sinkFar(m);
    const mesh = put(group, [geo], m, 'dressing ' + name);
    if (name === 'mark' || name === 'farroad') {
      mesh.userData.kind = 'asphalt';
      mesh.castShadow = false;
    }
    if (name === 'far') mesh.castShadow = mesh.receiveShadow = false;
  }
  for (const [geo, map, name, o] of lettering) put(group, [geo], L(Object.assign({ map }, o || {})), name);
  return B.count();
}
// a far piece sinks into the horizon's own tone by its share (aFar), over whatever the air has already done to it
function sinkFar(m) {
  const before = m.onBeforeCompile, key = m.customProgramCacheKey;
  m.onBeforeCompile = (sh, r) => {
    before.call(m, sh, r);
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute float aFar;\nvarying float vFar;').replace('#include <project_vertex>', '#include <project_vertex>\nvFar = aFar;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vFar;').replace('#include <fog_fragment>', '#include <fog_fragment>\n#ifdef USE_FOG\ngl_FragColor.rgb = mix(gl_FragColor.rgb, fogColor, vFar);\n#endif');
  };
  m.customProgramCacheKey = () => key.call(m) + 'far';
}
