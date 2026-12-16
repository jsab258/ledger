// B4 driver: One on one (LAB-FIGHT-ONE). Reads the Fight ring page by screen, starts the first scene by keys.
import { enterFightScene } from './lib.mjs';
export async function start(door, { seed } = {}) {
  await enterFightScene(door, 0);
}
