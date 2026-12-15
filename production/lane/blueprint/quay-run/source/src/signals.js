// One set of traffic lights, at the crossroads of Back Street and Hill Road (node H). British sequence: red,
// red and amber together, green, amber, red. Two groups share the junction: the main road (arms G and I) and the
// cross road (arms E and J). Pure logic: the state is a function of time, so the page, the traffic, the police and
// the tests all read the same lights.
export const SIGNAL_NODE = 'H';
export const SIG = { green: 11, amber: 3, allRed: 2 };          // seconds
const HALF = SIG.green + SIG.amber + SIG.allRed, CYCLE = HALF * 2, RA = 1.5;   // red and amber shows for the last 1.5 s of red
export const signalGroup = (from) => (from === 'G' || from === 'I' ? 0 : 1);
// 'green' | 'amber' | 'red' | 'redamber' for a group at a time.
export function signalState(time, group) {
  let t = (time - group * HALF) % CYCLE; if (t < 0) t += CYCLE;
  return t < SIG.green ? 'green' : t < SIG.green + SIG.amber ? 'amber' : t < CYCLE - RA ? 'red' : 'redamber';
}
// May a driver arriving from `from`, dist metres short of the stop line at v m/s, carry on? Green: yes. Amber: only
// if stopping would take harder braking than about 3 m/s2. Red, or red and amber: no.
export function mayGo(time, from, dist, v) {
  const s = signalState(time, signalGroup(from));
  return s === 'green' || (s === 'amber' && v * v > 2 * 3 * Math.max(0, dist));
}
