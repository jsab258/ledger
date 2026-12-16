// B5 driver: Two on two, with Ron (ring drill index 3). start opens Labs, Fight ring, the opponent's temper and the drill
// by keys alone; default plays the drill whole by keys and the verb book's mouse until the done panel shows.
import { enterRingDrill, playRingDrill, RESET } from './lib.mjs';
const INDEX = 3;
export { RESET };
export async function start(door, { seed, temper } = {}) {
  await enterRingDrill(door, INDEX, temper || 'careful');
}
export default async function (door, { seed, temper } = {}) {
  await playRingDrill(door, INDEX);
}
