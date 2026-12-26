// The evening's clock. Game minutes counted from Wednesday midnight. Talk stops it: evening.js lets no time pass while a talk is open.
export const minutesIn = (seconds, N) => (seconds * N.clock.minutesPerHour) / N.clock.realSecondsPerGameHour;
export const secondsIn = (minutes, N) => (minutes * N.clock.realSecondsPerGameHour) / N.clock.minutesPerHour;
export function reading(min, N, gone) { // gone: the days already behind him
  const C = N.clock, perDay = C.minutesPerHour * C.hoursPerDay;
  const day = Math.floor(min / perDay), m = Math.floor(min) - day * perDay;
  return { day: C.names[day + (gone || 0)], date: C.firstDay + day + (gone || 0), hour: Math.floor(m / C.minutesPerHour), minute: m % C.minutesPerHour };
}
export const daylight = (min, N) => (min < N.clock.dusk ? 'day' : min < N.clock.dark ? 'dusk' : min < N.clock.dayAgain ? 'dark' : 'day');
export const quietStreet = (min, N) => min >= N.clock.nightSoundFrom && min < N.clock.dayAgain;
