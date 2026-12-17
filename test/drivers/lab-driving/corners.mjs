// B3 driver: Corners (LAB-DRIVE-CORNERS; 6.11.3; 1.2.1). Accelerate, turn right, turn left.
import { enterDrill, playByCues, RESET } from './drive-lib.mjs';
export { RESET };
export async function start(door) { await enterDrill(door, 'corners'); }
export default async function (door) {
  await playByCues(door, 'Corners', async (K, st) => {
    if (st.panels.includes('Turn right')) await K.only('KeyW', 'KeyD');
    else if (st.panels.includes('Turn left')) await K.only('KeyW', 'KeyA');
    else await K.only('KeyW');
  });
}
