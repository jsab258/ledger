// B5 driver: Fists, guard, slip and counter (ring drill index 0). start opens Labs, Fight ring, the opponent's temper and the drill
// by keys alone; default plays the drill whole by keys and the verb book's mouse until the done panel shows.
import { enterRingDrill, playRingDrill, RESET } from './lib.mjs';
const INDEX = 0;
export { RESET };
export async function start(door, { seed, temper } = {}) {
  await enterRingDrill(door, INDEX, temper || 'careful');
}
export default async function (door, { seed, temper } = {}) {
  await playRingDrill(door, INDEX);
}
