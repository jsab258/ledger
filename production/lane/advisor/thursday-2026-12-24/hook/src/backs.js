// Behind the houses: yards, the alleys that serve them, the passages through the rows. The map gives the houses of North Road, Chapel Lane and Cold Store Road no yards;
// a terrace of the 1880s has one each, with a gate on a back lane. They stand on ground the map leaves empty. Metres of the map (x east, y north) until at().
import { at, plot, EVENING } from './fit.js';
const rect = (x0, y0, x1, y1) => [at(x0, y0), at(x0, y1), at(x1, y1), at(x1, y0)];
/** lanes behind the yards, 1.6 m between the walls */
export const ALLEYS = [
  ['west_a', 135.78, 82.2, 137.38, 248.4], ['west_b', 135.78, 336.2, 137.38, 399], ['east_a', 182.62, 70.6, 184.22, 103.8], ['east_b', 182.62, 151, 184.22, 203.6], ['east_c', 182.62, 222.2, 184.22, 289.6], ['east_d', 182.62, 320.6, 184.22, 343],
  ['chapel_n', 38.4, 281.62, 133.6, 283.22], ['chapel_s', 60.4, 236.78, 131.8, 238.38]
].map(([id, ...r]) => ({ id: 'alley_' + id, P: rect(...r) }));
/** ways through or beside the rows from the street to the alley */
export const PASSAGES = [
  ['bend', 137.3, 82.2, 153.6, 83.8], ['n126', 137.3, 126.15, 153.6, 127.85], ['n140', 137.3, 140.15, 153.6, 141.85], ['n196', 137.3, 196.15, 153.6, 197.85], ['n210', 137.3, 210.15, 153.6, 211.85], ['n336', 137.3, 336.2, 153.6, 337.8],
  ['e102', 166.4, 102.15, 182.7, 103.85], ['e151', 182.6, 149.2, 184.2, 151.2], ['e201', 166.4, 201.2, 182.7, 203.6], ['e222', 166.4, 222.2, 182.7, 225.6], ['e286', 166.4, 286.4, 182.7, 289.6], ['e320', 166.4, 320.4, 182.7, 323.6],
  ['c38', 38.2, 265.4, 39.8, 281.7], ['c70', 70.15, 265.4, 71.85, 281.7], ['c132', 132.15, 265.4, 133.6, 281.7], ['s60', 60.4, 238.3, 63.6, 254.6], ['s130', 130.2, 238.3, 131.8, 254.6], ['hall', -23, 265.4, -20.15, 294], ['hall_front', -23, 292.7, 14, 294.55],
  ['boxing_w', 208.2, 6.4, 209.8, 22.5], ['widow', 512.05, 6.4, 513.9, 14.4], ['bonded', 485.2, 19.75, 501, 22.1] /* the carts' way to the bonded store, from Warehouse Row */, ['tea', 546.3, 195.9, 551.1, 199.1], ['kiosk', 546.3, 223.2, 549.3, 224.8] /* the telephone box at the dock gate: the map puts it behind the wall; the wall goes round it, as round the tea stall */
].map(([id, ...r]) => ({ id: 'way_' + id, P: rect(...r) }));
/** rows of homes: which side of the street, how deep the yards are, whether a gate leads to an alley */
const range = (a, b, pre, step = 2) => { const o = []; for (let i = a; i <= b; i += step) o.push(pre + i); return o; };
export const ROWS = [
  { id: 'nr_w1', plots: range(2, 14, 'nr_'), deep: 7 }, { id: 'nr_w2', plots: range(18, 34, 'nr_'), deep: 7 }, { id: 'nr_w3', plots: range(38, 48, 'nr_'), deep: 7 }, { id: 'nr_w4', plots: range(50, 68, 'nr_'), deep: 7 },
  { id: 'nr_e1', plots: range(1, 9, 'nr_'), deep: 7 }, { id: 'nr_e2', plots: range(13, 27, 'nr_'), deep: 7 }, { id: 'nr_e3', plots: range(31, 49, 'nr_'), deep: 7 }, { id: 'nr_e4', plots: range(53, 57, 'nr_'), deep: 7 },
  { id: 'cl_n1', plots: range(7, 15, 'cl_'), deep: 7 }, { id: 'cl_n2', plots: range(17, 35, 'cl_'), deep: 7 }, { id: 'cl_s', plots: range(4, 24, 'cl_'), deep: 7 }, { id: 'cl_w', plots: range(0, 6, 'cl_w_', 1), deep: 9, closed: true, garden: true },
  { id: 'cs_n', plots: range(2, 9, 'cs_house_', 1), deep: 7.5, closed: true, garden: true }, { id: 'bp', plots: ['bp_chippy', 'bp_house_3', 'bp_house_5'], deep: 5.2, closed: true }, { id: 'priest', plots: ['priests_house'], deep: 9, closed: true, garden: true }, { id: 'barber', plots: ['cl_barber'], deep: 7, closed: true }, { id: 'wayne', plots: ['nr_wayne'], deep: 6, closed: false }, { id: 'corner', plots: ['nr_corner_shop'], deep: 6 },
  { id: 'quay_w', plots: ['quay_regent', 'quay_caff'], deep: 7, closed: true }, { id: 'quay_e', plots: ['quay_metcalfes', 'quay_secondhand'], deep: 7, closed: true }
];
void plot; void EVENING;
