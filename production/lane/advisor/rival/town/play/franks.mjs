// Five unlike Franks. Each weighs an answer by what it brings, what it risks and what kind of thing it is; none of them sees
// anything a player could not see. The rules know nothing of this file.
import { rnd } from '../rules/time.js';
export const STYLES = {
  ordinary: { gain: 1, risk: 1.6, heat: 0.9, hurt: 1.1, warm: 6, know: 0.25, time: 0.006, tag: { work: 0.5, call: 0.35, lawful: 0.1, fast: 0.1, kind: 0.2, open: 0.1, plain: 0.1, chase: 0.1 } },
  honest: { gain: 0.9, risk: 4, heat: 6, hurt: 2, warm: 9, know: 0.2, time: 0.006, tag: { work: 0.9, call: 0.5, lawful: 0.8, kind: 0.6, open: 0.4, mild: 0.3, shady: -2 } },
  careful: { gain: 1.1, risk: 3.2, heat: 1.2, hurt: 1.8, warm: 5, know: 0.7, time: 0.004, tag: { work: 0.35, call: 0.3, sly: 0.3, lawful: 0.2, plain: 0.2 } },
  brute: { gain: 1.2, risk: 0.3, heat: 0, hurt: 0.1, warm: 0.5, know: 0, time: 0.008, tag: { work: 0.1, call: -0.3, chase: 0.8, bold: 0.8, fast: 0.6, cold: 0.3, sly: 0.1 } },
  boss: { gain: 1.4, risk: 1.4, heat: 0.4, hurt: 1.2, warm: 4, know: 0.4, time: 0.012, tag: { work: 0.1, call: 0.25, shady: 0.3, open: 0.2 } },
};
const NEED = (o, W) => { const f = o.f ?? {}; if (f.tag === 'sleep') return f.tired > 18 ? 9 : f.tired > 15.5 ? 2.6 : f.tired > 13.5 ? 0.6 : -1; if (f.tag === 'eat') return f.hungry > 9 ? 3 : f.hungry > 6 ? 1 : -0.2; if (f.tag === 'count') return 1.8; if (f.tag === 'wait') return -0.6; return 0; };
export function decide(style, ask, W, D) {
  const s = STYLES[style]; let best = null, bv = -1e9;
  for (const o of ask.opts) { const f = o.f ?? {}; let v = (s.gain * Math.sign(f.gain ?? 0) * Math.sqrt(Math.abs(f.gain ?? 0))) / 22 - s.risk * (f.risk ?? 0) - s.heat * (f.heat ?? 0) - s.hurt * (f.hurt ?? 0) + s.warm * (f.warm ?? 0) + s.know * (f.know ?? 0) - s.time * Math.sqrt(f.mins ?? 0) + (s.tag[f.tag] ?? 0) + NEED(o, W); if (f.style) v += f.style[style] ?? 0; v += (rnd(`${W.seed}|${style}|${o.id}|${Math.floor(W.now / 60)}`) - 0.5) * 0.7; if (v > bv) { bv = v; best = o; } }
  return best.id;
}
