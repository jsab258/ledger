// The numbers of the system "dial" (the escalation dial; DESIGN 7): the dial's own rule numbers are in tune/rise.js.
// A3: each number data/tune.json also carries is read from there, its one home (num); the rest stay here for now.
import { num } from '../data.js';
export const TUNE = {
  kinds: { gun_shown: [0.95, -1, 2], shot_fired: [1, -1, 2], armed_crew: [0.9, -0.9, 2] },
  gunPricePence: 12000,
  gunFromRung: num('dial.gun_from_rung'),
  mickeysGunFromRung: num('dial.mickeys_gun_from_rung'),
  quietCheckedEveryGameHours: num('dial.quiet_checked_every_game_hours'),
};
export const SCHEDULES = {};
export const PEOPLE = {};
