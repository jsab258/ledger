// The flat test ground for the scripted drives, as data. Pure logic: the physics tests run it in Node.
//
// The drives have their own frame, seen from above: x to the right, y forward along the car's start direction,
// the car starting at rest at x = 0, y = 0 facing +y. Heading is 0 facing +y and positive when turned right.
// In the game world the test ground lies well clear of the town; these helpers convert between the two.
// Game world: X east, Y up, Z south, and a car facing +Z has its right-hand side toward -X.
import { cos } from './dmath.js';

export const TEST = { X0: 4000, Z0: 0 };
export const toTestX = (X) => TEST.X0 - X;
export const toTestY = (Z) => Z - TEST.Z0;
export const toWorldX = (x) => TEST.X0 - x;
export const toWorldZ = (y) => TEST.Z0 + y;

// Ground the car feels there: flat dry tarmac. wetOn = 1 applies the wet grip setting (grip only, no wet look).
export const testGround = { wetOn: 0, y: () => 0, base: () => 0, slopeZ: () => 0, type: () => 0, puddle: () => 0, wet: () => testGround.wetOn };
// What the camera needs to know there: flat, nothing in the way.
export const testCamWorld = { base: () => 0, ground: () => 0, blocked: () => -1 };

// D4 slalom: 8 cones on the line x = 0, the path the car is steered along, and what counts as clean.
export const SLALOM = { y0: 250, gap: 18, n: 8, amp: 1.2, yIn: 241, yOut: 385, runOut: 40, clear: 0.9 };
export const slalomX = (y) => (y >= SLALOM.yIn && y <= SLALOM.yOut ? SLALOM.amp * cos(Math.PI * (y - SLALOM.y0) / SLALOM.gap) : 0);
// D6 circle: 40 m radius, centre at x = 40, y = 0, driven clockwise. "On the circle" means within band metres of it.
export const CIRCLE = { x: 40, y: 0, r: 40, band: 2 };
