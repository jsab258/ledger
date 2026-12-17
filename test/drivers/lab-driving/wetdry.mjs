// B3 driver: Wet and dry (LAB-DRIVE-WETDRY; 6.11.3). The same drive at wetness 0.4 and 1.0.
import { enterDrill, playByCues, RESET } from './drive-lib.mjs';
export { RESET };
export async function start(door) { await enterDrill(door, 'wetdry'); }
export default async function (door) {
  await playByCues(door, 'Wet and dry', async (K) => { await K.only('KeyW'); });
}
