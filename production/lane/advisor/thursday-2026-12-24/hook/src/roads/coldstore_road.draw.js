// Cold Store Road, drawn: what this road has of its own. HOW-TO-DRESS-A-ROAD.md says how; back_parade.draw.js is the sample.
import { finishHome } from '../fine.js';
/** plots with a builder of their own: { plot id: (F, s, H) => {} } */
export const plots = {};
/** called last for every home of the road once it is finished: (F, s, d, R, o) */
export const finish = finishHome;
/** everything that belongs to no plot. H.frame(x, y, z, yaw) draws into this road and no other */
export function dress(H, L) { void H; void L; }
