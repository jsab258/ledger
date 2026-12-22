// C2b's judges: plain functions over what the oracles read, so each is proved on planted sound and faulty reads
// (selftest.mjs) before it judges the game. Read-only to the builder from "C2b tests red" on.
export const FIRST = new Date(Date.UTC(1990, 9, 15)); // Monday 15 October 1990 (canon; timetables.json calendar_span)
export const CHRISTMAS_DAY = 71; // Tuesday 25 December 1990, counted from day 0
export const SPAN = 49; // the seven-week calendar
export const WEEKDAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
export const mins = (s) => { const [h, m] = s.split(':').map(Number); return h * 60 + m; };
export const departures = (T, day) => (day % 7 === 6 ? T.ferry.sun : T.ferry.mon_sat).departures_from_hook.map(mins);
export const say = (m) => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;

// O2, the table: the minutes the game says the horn sounds on a day, against that day's departures.
export function judgeHornDay(T, day, said) {
  if (!Array.isArray(said) || said.some((m) => !Number.isInteger(m))) return { pass: false, day, why: 'no list of whole minutes of the day' };
  const want = departures(T, day), has = new Set(said);
  const missing = want.filter((m) => !has.has(m)).map(say), extra = [...has].filter((m) => !want.includes(m)).map(say);
  return { pass: !missing.length && !extra.length, day, missing, extra };
}
// O2, live: horns heard (the minute of the day read just after each began) over [from, to]. A horn read up to
// HORN_LATE minutes after its departure is that departure's (the mix is read once a game minute). Two blasts at 23:00
// are allowed (2.1.6 says two, SND-35 one), so onsets are matched to departures, never counted against them.
export const HORN_LATE = 1;
export function judgeHornLive(T, day, from, to, heard) {
  const want = departures(T, day).filter((m) => m >= from && m <= to - HORN_LATE - 1);
  const of = (h) => want.find((m) => h >= m && h <= m + HORN_LATE + (m === 23 * 60 ? 1 : 0));
  const extra = heard.filter((h) => of(h) === undefined).map(say), missing = want.filter((m) => !heard.some((h) => of(h) === m)).map(say);
  return { pass: !missing.length && !extra.length, day, window: [say(from), say(to)], want: want.map(say), heard: heard.map(say), missing, extra };
}

// O4: the wet level (a gain read against the audio clock) from before a door is used to after it.
export const CROSS_MIN_S = 0.5; // SND-16, sounds.json reverb_rules.min_crossfade_s
export const SAMPLE_TOL_S = 0.06; // the read's own spacing, at each end
export const JUMP_SHARE = 1 / 3, JUMP_S = 0.05; // "no audible jump": never a third of the whole change inside 0.05 s (harness's first value)
export function judgeCrossfade(trace, target) {
  if (!Array.isArray(trace) || trace.length < 10) return { pass: false, why: 'too few reads of the wet level' };
  const a = trace[0].v, b = trace[trace.length - 1].v, d = b - a;
  if (Math.abs(d) < 0.01) return { pass: false, why: `the wet level did not change (${a.toFixed(3)} to ${b.toFixed(3)})` };
  const share = trace.map((p) => ({ t: p.t, s: (p.v - a) / d }));
  const t0 = share.filter((p) => p.s <= 0.02).pop(), t1 = share.find((p) => p.s >= 0.98);
  const took = t0 && t1 ? t1.t - t0.t : null;
  let worst = 0;
  for (let i = 0, j = 0; i < share.length; i++) { while (share[i].t - share[j].t > JUMP_S) j++; if (i > j) worst = Math.max(worst, Math.abs(share[i].s - share[j].s)); if (i && i === j) worst = Math.max(worst, Math.abs(share[i].s - share[i - 1].s) * Math.min(1, JUMP_S / (share[i].t - share[i - 1].t))); }
  const at = target == null || Math.abs(b - target) <= 0.02;
  return { pass: took !== null && took >= CROSS_MIN_S - SAMPLE_TOL_S && worst <= JUMP_SHARE && at, from: +a.toFixed(3), to: +b.toFixed(3), target, tookS: took === null ? null : +took.toFixed(3), worstShareIn50ms: +worst.toFixed(3), atTarget: at };
}

// O5: reads of { voice, bed } in dB during a line; before and after: the bed's level with nobody speaking.
export const UNDER_DB = 6; // SND-24, sounds.json mix_rules.bed_under_voice_db
export function judgeDuck({ before, during, after }) {
  if (!(before > -55)) return { pass: false, why: `no bed to be under the voice (${before})` }; // silence never passes
  const spoken = during.filter((r) => r.voice > -60);
  if (spoken.length < 5) return { pass: false, why: `the line was heard in ${spoken.length} reads` };
  const gap = Math.min(...spoken.map((r) => r.voice - r.bed));
  const back = after >= before - 3;
  return { pass: gap >= UNDER_DB && back, beforeDb: before, leastGapDb: +gap.toFixed(1), afterDb: after, back };
}

// O7: what a day's tokens must say.
const ONES = ['', 'first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'eighth', 'ninth', 'tenth', 'eleventh', 'twelfth', 'thirteenth', 'fourteenth', 'fifteenth', 'sixteenth', 'seventeenth', 'eighteenth', 'nineteenth'];
export const ordinal = (n) => (n < 20 ? ONES[n] : n === 20 ? 'twentieth' : n === 30 ? 'thirtieth' : (n < 30 ? 'twenty-' : 'thirty-') + ONES[n % 10]);
const CARD = ['nought', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen'];
const numberOf = (v) => { const s = String(v).toLowerCase(); const w = CARD.findIndex((c) => new RegExp(`\\b${c}\\b`).test(s)); const d = /\d+/.exec(s); return d ? Number(d[0]) : w >= 0 ? w : null; };
export function wantTokens(day) {
  const date = new Date(FIRST.getTime() + day * 86400000), left = CHRISTMAS_DAY - day;
  return { date_said: ordinal(date.getUTCDate()), weekday: WEEKDAYS[day % 7], weeks: day >= 28 && day <= 57 ? Math.floor(left / 7) : null, days: day >= 58 && day <= CHRISTMAS_DAY ? left : null };
}
export function judgeTokens(day, t) {
  const w = wantTokens(day), miss = [];
  if (!t || typeof t !== 'object') return { pass: false, day, why: 'no tokens' };
  if (!String(t.date_said || '').toLowerCase().replace(/\s+/g, '-').includes(w.date_said)) miss.push(`date_said "${t.date_said}", the clock says the ${w.date_said}`);
  if (String(t.weekday || '').toLowerCase() !== w.weekday.toLowerCase()) miss.push(`weekday "${t.weekday}", the clock says ${w.weekday}`);
  if (w.weeks !== null && numberOf(t.weeks_to_christmas) !== w.weeks) miss.push(`weeks "${t.weeks_to_christmas}", the clock says ${w.weeks}`);
  if (w.days !== null && numberOf(t.days_to_christmas) !== w.days) miss.push(`days "${t.days_to_christmas}", the clock says ${w.days}`);
  return { pass: !miss.length, day, miss };
}
const MONTH = '(October|November|December)';
const ORD = '(\\d{1,2}(st|nd|rd|th)?|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|\\w+teenth|twentieth|thirtieth|(twenty|thirty)[- ]\\w+)';
export const TYPED = new RegExp(`\\b${ORD} (of )?${MONTH}\\b|\\b${MONTH} (the )?\\d|\\b(\\d+|a|one|two|three|four|five|six|seven|eight|nine|ten|\\w+teen|\\w+ty)( more)? (weeks?|days?) (to|till|until|off|before) Christmas\\b`, 'i');
export const typedDate = (text) => TYPED.test(String(text));

// O3: is a television heard by a wall
export function judgeTv({ near, far, late }) {
  return { pass: near === true && far === false && late === false, near, far, late };
}
// O1's three, amended in on 22 Dec 2026 (first values, the harness's).
// A short sound is heard, and stays short: above the floor for some of the time and never for more than half of it.
export const judgeShort = (share) => ({ pass: share > 0 && share <= 0.5, share });
// A placed one-shot is not struck again before twice its own length has passed: strikes counted over s seconds of play.
export const judgeStrikes = (n, lengthS, s) => { const most = Math.floor(s / (2 * lengthS)) + 1; return { pass: n >= 0 && n <= most, strikes: n, most }; };
// Twelve mixes, not one under twelve names: where data/sounds.json's own levels (est_lufs_integrated) set two mixes 2 dB or
// more apart, the bed heard moves the same way by at least a third of that.
export function judgeMixes(heard, est) {
  const miss = [];
  for (const [a, b] of [['day_rain', 'day_dry_overcast'], ['evening_rain', 'evening_dry_overcast'], ['small_hours_rain', 'small_hours_dry_overcast'], ['day_dry_overcast', 'small_hours_dry_overcast']]) {
    const want = est[`mix_${a}`] - est[`mix_${b}`], got = heard[`mix_${a}`] - heard[`mix_${b}`];
    if (Math.abs(want) >= 2 && !(got * Math.sign(want) >= Math.abs(want) / 3)) miss.push(`mix_${a} against mix_${b}: ${Number.isFinite(got) ? got.toFixed(1) : 'not heard'} dB apart, the data's ${want.toFixed(1)}`);
  }
  return { pass: !miss.length, miss };
}
// The Hook heard is the named one: over the same reads, what sounds with no name is under what sounds by name (README, "Every source named").
export const judgeNamed = ({ named, unnamed }) => ({ pass: named > -60 && unnamed < named, named, unnamed });
// O7's two, amended in on 22 Dec 2026 at attempt 2's check. A line said has no word doubled ("the the fifteenth").
export const doubled = (text) => (/\b([a-z]+)\s+\1\b/i.exec(String(text)) || [null])[0];
// Date lines as people said them in talk: reads [{ t (game minute), who, said: [text], dates: [that day's date lines] }].
// On every day talked, somebody says one (2.1.6); a person at most one a day (2.1.6); the same line never twice in one real
// hour, by whoever (3.6.3): HOUR_MIN game minutes, an hour of play at 120 s a game hour.
export const HOUR_MIN = 1800;
export function judgeDateTalk(reads) {
  const miss = [], days = new Map(), hits = [];
  for (const r of reads) {
    const d = Math.floor(r.t / 1440); if (!days.has(d)) days.set(d, 0);
    if (!r.said.length) miss.push(`day ${d}: ${r.who} answered nothing`);
    for (const x of r.said.filter((l) => r.dates.includes(l))) { days.set(d, days.get(d) + 1); hits.push({ t: r.t, d, who: r.who, x }); }
  }
  for (const [d, n] of days) if (!n) miss.push(`day ${d}: nobody said the date, the weekday or the run-up`);
  hits.forEach((b, i) => hits.slice(0, i).forEach((a) => {
    if (a.x === b.x && b.t - a.t < HOUR_MIN) miss.push(`"${b.x}" said by ${a.who} and again by ${b.who} ${((b.t - a.t) / 30).toFixed(1)} real minutes later`);
    else if (a.who === b.who && a.d === b.d) miss.push(`${b.who} gave two date lines on day ${b.d}`);
  }));
  return { pass: reads.length > 0 && !miss.length, miss, said: hits.map((h) => `day ${h.d} ${h.who}: ${h.x}`) };
}
