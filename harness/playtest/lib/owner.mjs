// The owner's list: a plain text file per lab (checks/drive.txt, checks/walk.txt). Every fault he finds that the
// tester missed is added there as one line and stays a check for good. One check a line:
//   <verb> <words> -- <why, in plain words, with the date he found it>
// Verbs:
//   never-say <pad|keyboard|always> /<pattern>/   the screen must never show these words (while on that device)
//   ground <cab|frank> <metres>                   a wheel or foot under the drawn ground by more than this is a fault
//   camera-stick <cab-rest|cab-driving|foot> <seconds> [full]
//                                                 the right stick held that long turns the camera by the game's own
//                                                 look rate (at least half of it); "full": all the way round (360)
//   camera-mouse <cab-rest|cab-driving|foot>      dragging the mouse turns the camera
//   get-out <pad|keyboard> <flat|slope|wall>      the button or key the prompt shows gets Frank out (and back in)
//   drive-at <edge kind>                          the edges script must drive at this kind of edge (slope, rise,
//                                                 kerb, building, water edge, thing, yard edge)
//   look <view> "<question>"                      a fixed view (cab-rear-low, cab-side, cab-backseat, cab-driver, cab-front,
//                                                 frank-close) put to the judge with this question
import { readFileSync, existsSync } from 'node:fs';
import { enterYard, enterDrill } from './checklist.mjs';

export function parseList(path) {
  if (!path || !existsSync(path)) return [];
  const out = [];
  readFileSync(path, 'utf8').split('\n').forEach((raw, i) => {
    const line = raw.trim();
    if (!line || line.startsWith('#')) return;
    const [body, why = ''] = line.split(/\s+--\s+/);
    const m = body.match(/^(\S+)\s*(.*)$/);
    if (!m) return;
    const verb = m[1], rest = m[2];
    const q = rest.match(/"([^"]*)"/), re = rest.match(/\/(.+)\/\s*$/);
    const words = rest.replace(/"[^"]*"/, '').replace(/\/.+\/\s*$/, '').trim().split(/\s+/).filter(Boolean);
    out.push({ verb, words, question: q ? q[1] : null, re: re ? re[1] : null, why: why.trim() || line, line: i + 1, text: line });
  });
  return out;
}
export const neverSay = (list) => list.filter((c) => c.verb === 'never-say' && c.re).map((c) => ({ re: c.re, when: c.words[0] || 'always', why: c.why, line: c.line }));
export const groundTol = (list) => { const o = {}; for (const c of list) if (c.verb === 'ground' && +c.words[1] > 0) o[c.words[0]] = +c.words[1]; return o; };
export const driveAtKinds = (list) => list.filter((c) => c.verb === 'drive-at').map((c) => c.words.join(' '));

// The fixed views of the "look" checks, in the map frame (x east, y north, z up), from where the cab or Frank stands.
export function viewFor(name, st) {
  // a view of the cab looks at the cab, wherever Frank stands (until 21 Dec it looked at him once he was out of it,
  // so the judge's picture of "the whole cab from the side" had no cab in it)
  const inCar = st.tom.inCar, p = inCar || /^cab/.test(name) ? st.car : st.tom, a = p.ang;
  const f = [Math.sin(a), Math.cos(a)], r = [Math.cos(a), -Math.sin(a)];
  const at = (fw, rt, up) => [p.x + f[0] * fw + r[0] * rt, p.y + f[1] * fw + r[1] * rt, up];
  switch (name) {
    case 'cab-rear-low': return { eye: at(-5.5, 0.3, 0.55), look: at(-2, 0, 0.3), fovDeg: 50 };
    case 'cab-side': return { eye: at(0, 6.5, 1.2), look: at(0, 0, 0.7), fovDeg: 50 };
    case 'cab-backseat': return { eye: at(-0.7, 2.1, 1.45), look: at(-0.6, 0, 0.75), fovDeg: 55 };
    case 'cab-driver': return { eye: at(1.6, 1.9, 1.35), look: at(0.1, 0.3, 0.95), fovDeg: 45 };
    case 'cab-front': return { eye: at(6, 0.4, 1.1), look: at(0, 0, 0.7), fovDeg: 50 };
    case 'frank-close': return { eye: at(2.2, 0.3, 1.6), look: at(0, 0, 1.2), fovDeg: 50 };
    default: return null;
  }
}

// The list's own script: the checks that need play of their own (camera, get-out, look) in this lab.
export function listScript(list, lab, helpers) {
  const acts = list.filter((c) => ['camera-stick', 'camera-mouse', 'get-out', 'look'].includes(c.verb));
  if (!acts.length) return null;
  return { name: `${lab}-owner-list`, device: 'pad', run: async (s, ctx) => {
    if (lab === 'drive') await enterYard(s, 'pad'); else await enterDrill(s, 0, 'pad');
    for (const c of acts) {
      s.label = `list line ${c.line}: ${c.why}`;
      const st = await s.state();
      if (c.verb === 'look') {
        const v = viewFor(c.words[0], st);
        if (!v) { s.notes.push(`list line ${c.line}: no such view "${c.words[0]}"`); continue; }
        await s.page.evaluate((x) => window.__pt.view(x), v);
        await s.ticks(2);
        const k = await s.keyframe(`look ${c.words[0]}`, { force: true });
        await s.page.evaluate(() => window.__pt.view(null));
        await s.ticks(2);
        if (k) { k.question = c.question; k.listLine = c.line; k.why = c.why; s.looks.push(k); }
      } else if (c.verb === 'camera-stick' || c.verb === 'camera-mouse') {
        await helpers.cameraState(s, c.words[0], async (where, driving) => {
          if (c.verb === 'camera-stick') await helpers.cameraCheck(s, `${where} (list line ${c.line})`, { device: 'pad', seconds: +c.words[1] || 2, full: c.words.includes('full'), driving });
          else await helpers.cameraCheck(s, `${where} (list line ${c.line})`, { device: 'mouse', driving });
        });
      } else if (c.verb === 'get-out') {
        await helpers.getOutAt(s, c.words[0] || 'pad', c.words[1] || 'flat', ctx);
      }
    }
  } };
}
