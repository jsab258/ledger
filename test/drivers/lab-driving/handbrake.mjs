// B3 driver: Handbrake (LAB-DRIVE-HANDBRAKE; 6.11.3; D7). Accelerate, then the handbrake turn with Space and D.
import { enterDrill, playByCues, RESET } from './drive-lib.mjs';
export { RESET };
export async function start(door) { await enterDrill(door, 'handbrake'); }
export default async function (door) {
  await playByCues(door, 'Handbrake', async (K, st) => {
    if (st.panels.includes('Handbrake turn')) await K.only('Space', 'KeyD');
    else await K.only('KeyW');
  });
}
