// B3 driver: Chase (LAB-DRIVE-CHASE; 6.11.3). Drive off with the chasing car behind and keep ahead.
import { enterDrill, playByCues, RESET } from './drive-lib.mjs';
export { RESET };
export async function start(door) { await enterDrill(door, 'chase'); }
export default async function (door) {
  await playByCues(door, 'Chase', async (K) => { await K.only('KeyW'); });
}
