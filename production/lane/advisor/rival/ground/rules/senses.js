// Who sees and hears what, by distance, light and noise. The picture may hand in its own metres and light (door: eyes);
// otherwise they are worked out from the plain numbers of the street file.
import { far } from './base.js';
import { daylight, quietStreet } from './clock.js';
export const RUNGS = ['nothing', 'a noise', 'a shape', 'a mark', 'a face', 'known'];

// How much light lies on a place at a minute.
// out: the light a place has of its own has been broken.
export function lightAt(place, min, street, N, out) {
  const L = N.light, P = street.places[place], when = daylight(min, N);
  if (when === 'day') return L.day;
  let v = L.dark;
  if (P.doorway) v = L.doorway;
  if (P.light) v = L[out ? P.light + 'Out' : P.light];
  for (const id in street.lamps) if (far(street.lamps[id], P) <= L.lampReaches) v = Math.max(v, L.lamp);
  return when === 'dusk' ? Math.max(v, L.dusk) : v;
}
// What one watcher catches of a man: which rung, and whether he could put a name to him.
// s: { metres, light, knows (he has met him), view (nothing between them), turned (his back) }
export function caught(s, N) {
  if (s.view === false) return 0;
  const V = N.sight, reach = (m) => m * s.light;
  let rung = 0;
  if (s.metres <= reach(V.shapeAt)) rung = RUNGS.indexOf('a shape');
  if (s.metres <= reach(V.markAt)) rung = RUNGS.indexOf('a mark');
  if (!s.turned && s.metres <= reach(V.faceAt)) rung = RUNGS.indexOf('a face');
  if (!s.turned && s.knows && s.metres <= reach(V.knownAt)) rung = RUNGS.indexOf('known');
  return rung;
}
// How far a noise carries, and whether somebody hears it.
export function carries(what, min, N) {
  return N.sound[what] * (quietStreet(min, N) ? N.sound.nightTimes : 1);
}
export function hears(s, min, N) {
  let r = carries(s.what, min, N);
  if (s.indoors) r *= N.sound.throughWindow;
  if (s.asleep) r *= N.sound.asleep;
  return s.metres <= r;
}
// Is a place open to the eye from another?
export function open(from, to, street) {
  const only = street.views.hidden[to];
  return !only || only.includes(from);
}
export const sureOf = (rung, N) => (rung <= 0 ? 0 : [0, N.sure.noise, N.sure.shape, N.sure.mark, N.sure.face, N.sure.known][rung]);
