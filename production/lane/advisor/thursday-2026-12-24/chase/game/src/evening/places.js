// Where the evening happens, as numbers. No three.js: picture, rules and tests read the same file.
// Metres, +X east, +Y up, +Z south. y = height above the pavement there. Quay Street: north fronts at z 21.3 look south, Mickey's side at z 35.43 looks north.
const NORTH = 21.3, SOUTH = 35.43;
/** the floor of Mickey's office, over the sea of numbers in layout.js; a step of 4 cm at the door */
export const FLOOR_Y = .205;
export const FRONT = { north: NORTH, south: SOUTH, out: .35 /* how far Rita's and Mickey's timber fronts stand out from the wall */ };

export const RITA = {
  name: "Rita's", x0: -59.6, x1: -54.4, z: NORTH, door: { x: -55.3, z: NORTH },
  glass: { x0: -59.3, x1: -56.2, y0: .62, y1: 2.05, z: NORTH + FRONT.out },              // the pane that can be broken
  watch: { x: -57.4, y: .78, z: NORTH + FRONT.out - .32 },                              // Mickey's watch: an arm's length behind the glass
  window: { x: -57.75, y: 1.35, z: NORTH + FRONT.out }
};
export const MICKEY = {
  name: "Mickey's", x0: -59.4, x1: -50, z: SOUTH - FRONT.out, back: 41.4, h: 3.3,
  door: { x: -53.2, z: SOUTH - FRONT.out, w: 1.0 }, glass: { x0: -59.0, x1: -54.2, y0: .75, y1: 2.35, z: SOUTH - FRONT.out },
  window: { x: -56.6, y: 1.5, z: SOUTH - FRONT.out }
};
// Two people who may be at a window. `sit` is where the figure sits, `eye` where it looks from.
export const ADA = { name: "Ada's", x0: -73.0, x1: -68.4, z: NORTH, floor: 0, window: { x: -71.6, y: 1.45, z: NORTH + .55, w: 1.5, h: 1.45, bay: .55 }, eye: { x: -71.6, y: 1.22, z: NORTH + .30 } };
export const PEART = { name: "Peart's", x0: -46.2, x1: -41.4, z: NORTH, floor: 1, door: { x: -45.2, z: NORTH }, window: { x: -44.1, y: 4.40, z: NORTH + .45, w: 1.4, h: 1.33, bay: .45 }, eye: { x: -44.1, y: 4.30, z: NORTH + .22 } };
export const LAVERACK = { name: "Laverack's", x0: -49.55, x1: -45.45, z: 35.62, door: { x: -46.05, z: 35.62 } };   // cut into the west end of the warehouse, wall to wall with Mickey's
export const PHONE = { name: 'KX100', x: -5.2, z: 34.72, w: .89, d: .89, h: 2.192 };

export const apart = (a, b) => Math.sqrt((a.x - b.x) ** 2 + ((a.y ?? 0) - (b.y ?? 0)) ** 2 + (a.z - b.z) ** 2);
/** what the brief asks for: [what, metres, least, most] */
export const DISTANCES = () => [
  ["Rita's window to Ada's window", apart(RITA.window, ADA.window), 13, 15],
  ["Rita's window to Peart's window", apart(RITA.window, PEART.window), 13, 15],
  ["Rita's window to Mickey's front", apart(RITA.window, { ...MICKEY.window, y: RITA.window.y }), 12.5, 13.6],
  ["Peart's door to the phone box", apart({ ...PEART.door, y: 0 }, { ...PHONE, y: 0 }), 40, 45]
];
