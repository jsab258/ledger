// B3 driver: Quay edge (LAB-DRIVE-QUAYEDGE; 6.11.3; D2). Drive toward the edge, then brake to a stop.
import { enterDrill, playByCues, RESET } from './drive-lib.mjs';
export { RESET };
export async function start(door) { await enterDrill(door, 'quayedge'); }
export default async function (door) {
  await playByCues(door, 'Quay edge', async (K, st) => {
    if (st.panels.includes('Brake before the water')) await K.only('KeyS');
    else await K.only('KeyW');
  });
}
