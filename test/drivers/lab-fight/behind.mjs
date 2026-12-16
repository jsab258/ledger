// B4 driver: From behind (LAB-FIGHT-BEHIND). Starts the second scene by keys. Exports CHOKE: the press that takes
// the choke from behind on the keys (verb:grab: F, then from a grab F and a direction) and the one that lets go.
import { enterFightScene } from './lib.mjs';
export async function start(door, { seed } = {}) {
  await enterFightScene(door, 1);
}
export const CHOKE = {
  start: [
    { device: 'keyboard', control: 'KeyF', action: 'down' },
    { device: 'keyboard', control: 'KeyA', action: 'tap', wait: 6 },
  ],
  release: [{ device: 'keyboard', control: 'KeyF', action: 'up' }],
};
