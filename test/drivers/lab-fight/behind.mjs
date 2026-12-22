// B4 driver: From behind (LAB-FIGHT-BEHIND): the unaware man stands with his back to Frank, 2.2 m ahead.
// CHOKE: the game's own binding (data/verbs.json grab: "F; from a grab, F and a direction"): F takes hold of him from
// behind; with a direction held (S, pulling him back), F again chokes him; the direction let go and F alone lets go.
import { enterScene } from './lib.mjs';
export async function start(door) { await enterScene(door, 'from behind', 1); }
export const CHOKE = {
  start: [
    { device: 'keyboard', control: 'KeyF', action: 'tap' },
    { device: 'keyboard', control: 'KeyS', action: 'down', wait: 1 },
    { device: 'keyboard', control: 'KeyF', action: 'tap', wait: 1 },
  ],
  release: [
    { device: 'keyboard', control: 'KeyS', action: 'up' },
    { device: 'keyboard', control: 'KeyF', action: 'tap' },
  ],
};
