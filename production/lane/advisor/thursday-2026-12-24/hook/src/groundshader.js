// What the game's ground shader (world/ground.js) must read differently for the Hook: not the old block's plan, but the numbers each point brings with it in `rd`
// (vR.x = distance to the kerb, below 0 on the road; vR.y = half width of the road; vR.z = metres from its middle; vR.w = 1 where it runs along X) and uv = metres along, metres left of the middle.
// ground.js calls adapt() on the text of its own shader: whatever the look of the ground becomes there, the Hook has it too. A line that is no longer found stops the game with its name.
import { PAINT } from './crossings.js';
/** kinds the old block does not have, and whose shader they start from */
export const LIKE = { quay: 'lane', gravel: 'yard', land: 'yard' };
const swap = (s, a, b, what) => { if (!s.includes(a)) throw new Error('hook/groundshader.js: this piece of world/ground.js has changed: ' + what); return s.replace(a, b); }, cut = (s, from, to, b, what) => { const i = s.indexOf(from), j = s.indexOf(to, i + 1); if (i < 0 || j < 0) throw new Error('hook/groundshader.js: this piece of world/ground.js has changed: ' + what); return s.slice(0, i) + b + s.slice(j); };
export function adapt(name, kind, s) {
  if (kind === 'road') {
    s = cut(s, 'float d = kerbD(p);', 'px = fwidth(d)', 'float d = vR.x; bool ew = vR.w > .5; float s = vG.x, cs = vG.y, c = min(abs(cs), vR.y + d + 3.), ', 'where the kerb lies');
    s = swap(s, 'if (p.x > -48. && p.x < 71.)', 'if (false)', 'the trench in Quay Street'); s = swap(s, 'if (p.x > -83. && p.x < 22.)', 'if (false)', 'the trench in Albion Street');
    // paint: the dashes stop where another road comes in (there the kerb is farther than the road is wide); yellow and give way lines round the crossings (crossings.js)
    s = cut(s, 'if (ap.x < 89.', 'white *= 1.', '{ float plain = (1. - smoothstep(.6, .9, abs(vR.y - abs(cs) + d))) * step(abs(vR.z - abs(cs)), 1.) /* false where the numbers change from one road to the other */, t = mod(s + 1.4, 6.); white = band(cs, -.05, .05, px) * band(t, 0., 2., .012 + px) * plain; }\n      ' + PAINT(), 'the paint on the road');
  }
  if (kind === 'pave') { s = swap(s, 'vec2 q = vG;', 'vec2 q = vec2(vG.x, max(vR.x, 0.));', 'how the pavement is measured'); s = swap(s, 'bool old = p.y < 0. && abs(p.x) < 99.;', 'bool old = false;', 'where the old flagstones lie'); s = cut(s, 'float wall = smoothstep(', 'alb *= 1. - .34 * wall', 'float wall = smoothstep(1.45, 2.0, q.y); ', 'the foot of the houses'); }
  if (kind === 'lane') s = swap(s, 'float e = abs(p.y);', name === 'quay' ? 'float e = 1.2;' : 'float e = vR.z;', 'the middle of the lane');
  if (name === 'gravel') { s = swap(s, 'float w = smoothstep(1.03, .86, v +', 'float w = 1.; w += 0. * smoothstep(1.03, .86, v +', 'the gravel'); s = swap(s, 'alb = mix(alb, vec3(.018, .02, .012), jn * .8);', '', 'the joints of the yard'); }
  if (name === 'land') { s = swap(s, 'alb = mix(alb, vec3(.018, .02, .012), jn * .8);', '', 'the joints of the yard'); s += '\n alb = mix(vec3(.030, .043, .015), vec3(.058, .050, .026), smoothstep(.35, .7, n0.x)) * (.55 + .9 * n2.x) * (.8 + .4 * hh); rgh = .92; wetness = .35; pool = -1.; tn.xy *= 1.3;'; }
  return s;
}
/** the fine baked light of the ground covers only the old block: outside its frame open sky and sun are taken */
export const OUTSIDE = s => swap(s, 'gDith = texture2D(tNoise', '{ vec2 g = abs((p - vec2(-128., -48.)) / vec2(256., 128.) - .5); if (max(g.x, g.y) > .499) { gFine = vec4(.88, .85, 0., 1.); gSun = 1.; } } gDith = texture2D(tNoise', 'the baked light of the ground');
/** the brightness each kind is measured by */
export const TONE = { quay: '.11', gravel: '.075', land: '.045' };
