// Builds: 6.7 6.1.2 5.2.4 1.6.8 3.6.1 (A5, slice 1: talking to Sheila).
// The map's town and the prototype's town are two frames (B-069): the people keep their routines in the
// prototype's rooms, and the map's rooms are drawn from data/rooms.json. While Frank stands in a map room,
// the people whose routine has them in that room (the room's `place`) stand in it too, in the map's frame,
// at the counter the room's own data gives; when he leaves they are back in the prototype frame where the
// rest of the town's systems read them. Nothing is invented and no one is moved for the story: it is one
// room seen in the frame that is on the screen.
import { G } from '../state.js';
import { ROOM, roomCentre, roomInward } from './mapwalk.js';
import { ROOMS as PROTO_ROOMS } from '../map.js';
import { knownNames, heardNames, note } from '../ledger.js';
import { num } from './data.js';

const STAND_OFF = num('code.mapstand.stand_off_m');
const COUNTER_SHARE = num('code.mapstand.counter_share');
const BACK = new Map(); // person id -> the prototype record they had before they stood in the map room

const counterOf = (room) => (room.objects || []).find((o) => o.kind === 'counter' && o.w && o.d) || null;
// The first person at the counter's low end (the side the book is kept), the next either side of the middle.
// PC2-2 (17 Dec): the counter is read in the room's own frame, as it is drawn: its length w runs along the entry
// wall and the staff stand behind it, on the side away from the street door. Read in the map's x and y it stood
// across the drawn counter in Mickey's office, and the middle one stood inside it.
function spotAt(c, i, n) {
  const side = i === 0 ? -1 : i === 1 ? 0 : 1;
  const across = Math.abs(n[0]) > Math.abs(n[1]), back = c.d / 2 + STAND_OFF;
  const u = side * c.w * COUNTER_SHARE;
  return across ? { x: c.x + Math.sign(n[0]) * back, y: c.y + u } : { x: c.x + u, y: c.y + Math.sign(n[1] || 1) * back };
}
// Mickey's letter, which Frank carries, names Sheila and says she knows the book (data/letters-and-print.json,
// letter_mickey_will). It is the one name the room gives him before anyone speaks; it keeps the prompt true.
function nameFromLetter(P) {
  if (P.id !== 'sheila' || knownNames()[P.id]) return;
  knownNames()[P.id] = 1;
  heardNames()[P.id] = 1;
  note("Mickey's letter names Sheila, who keeps his book.", 'name', 'name:sheila', {
    who: P.id,
    how: "Mickey's letter",
  });
}
export function standInRoom(roomId) {
  const r = ROOM.get(roomId);
  if (!r || !r.place || !PROTO_ROOMS[r.place]) return;
  const c = counterOf(r);
  if (!c) return;
  const centre = roomCentre(roomId) || { x: c.x, y: c.y };
  let i = 0;
  for (const P of G.named) {
    if (P.dead || P.gone || P.busy || P.space !== r.place) continue;
    if (!BACK.has(P.id))
      BACK.set(P.id, { space: P.space, x: P.x, z: P.z, ang: P.ang, goalKey: P.goalKey, route: P.route, moving: P.moving, state: P.state });
    const s = spotAt(c, i, roomInward(roomId));
    P.mapRoom = roomId;
    P.space = roomId;
    P.x = s.x;
    P.z = s.y;
    P.ang = Math.atan2(centre.x - s.x, centre.y - s.y); // facing the room, not the wall behind the counter
    P.route = null;
    P.moving = false;
    nameFromLetter(P);
    i++;
  }
}
// Back into the prototype's frame, exactly as they stood before (nothing of their routine has run meanwhile).
export function unstandRoom(roomId) {
  for (const P of G.named) {
    if (P.mapRoom !== roomId) continue;
    const b = BACK.get(P.id);
    if (b) {
      P.space = b.space;
      P.x = b.x;
      P.z = b.z;
      P.ang = b.ang;
      P.goalKey = b.goalKey;
      P.route = b.route;
      P.moving = b.moving;
      P.state = b.state;
    }
    delete P.mapRoom;
    BACK.delete(P.id);
  }
}
