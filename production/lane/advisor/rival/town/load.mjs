// The only file that reads the disk. It hands every rule file one frozen table D: the blueprint's rows as they stand, and
// this town's own rows (town/data). No rule file knows a name: a role such as "the bookkeeper" is looked up in roles.json.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SECOND } from './rules/on.js';
export const HOME = path.dirname(fileURLToPath(import.meta.url));
// The plan's rows lie three folders up in the tree, or beside this folder when the town has been taken out of it.
export const BLUE = [path.join(HOME, '../../../blueprint/data'), path.join(HOME, '../blueprint/data')].find((p) => fs.existsSync(p));
const j = (f) => JSON.parse(fs.readFileSync(f, 'utf8'));
const own = (f) => j(path.join(HOME, 'data', f + '.json')), blue = (f) => j(path.join(BLUE, f + '.json'));
const DAYS = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'];
export const daysOf = (s) => { if (!s || s === 'daily') return [0, 1, 2, 3, 4, 5, 6]; const o = new Set(); for (const p of s.split(',')) { const [a, b] = p.split('-'); const x = DAYS.indexOf(a), y = b ? DAYS.indexOf(b) : x; for (let d = x; d <= y; d++) o.add(d); } return [...o]; };
const hm = (t) => { const [h, m] = t.split(':').map(Number); return h * 60 + m; };

export function loadTown() {
  const D = { roles: own('roles'), n: {}, t: {} };
  for (const r of own('numbers').numbers) D.n[r.key] = r.value;
  for (const r of blue('tune').numbers) D.t[r.key] = r.value;
  // people
  const cast = blue('cast'); D.people = {}; D.ids = [];
  for (const c of cast.people) { const f = path.join(BLUE, 'people', c.id + '.json'); if (!fs.existsSync(f)) continue; const p = j(f);
    D.people[c.id] = { id: c.id, name: p.name ?? c.name, called: p.called, age: p.age, sex: p.sex, kind: p.kind, role: p.role, temper: p.temper, regard: p.regard, home: p.home, works: p.speaker_kind, fights: p.fight_kind ?? null, die: p.can_die !== false, quiet: p.keepsQuiet ?? null }; if (c.id !== D.roles.me) D.ids.push(c.id); }
  // places and doors, each with a point in metres
  const places = blue('places'), map = blue('map'), extra = blue('map-extra-rows'); const pt = {}; for (const d of map.doors) pt[d.id] = [d.x, d.y];
  for (const l of [map.phone_boxes, map.turf_posts, map.police_points, map.landmarks, map.street_furniture]) for (const r of Array.isArray(l) ? l : []) if (r.id && r.x != null) pt[r.id] ??= [r.x, r.y];
  for (const r of map.cab_ranks) pt[r.id] = [(r.pts[0][0] + r.pts[1][0]) / 2, (r.pts[0][1] + r.pts[1][1]) / 2]; for (const r of map.fishing_spots) pt[r.id] ??= [r.x ?? r.pts?.[0]?.[0], r.y ?? r.pts?.[0]?.[1]]; for (const e of map.soft_edges) pt[e.id] = [e.x, e.y];
  const near = own('points'); D.place = {}; const inside = new Set(own('kinds').indoors);
  for (const p of places.places) { const xy = pt[p.id] ?? pt[p.doors?.[0]] ?? near.at[p.id]; D.place[p.id] = { id: p.id, name: p.name, kind: p.kind, xy, off: p.kind === 'off_map', doors: p.doors ?? [], owner: near.owners[p.id] ?? null, access: p.access, hours: (p.hours ?? []).map(([d, a, b, k]) => ({ days: daysOf(d), a: hm(a), b: hm(b), knock: k === 'by knock' })), indoor: inside.has(p.kind) }; }
  for (const r in near.also) D.place[r] = { ...D.place[near.also[r]], id: r, owner: near.owners[r] ?? D.place[near.also[r]].owner };
  for (const d of map.doors) D.place[d.id] ??= { id: d.id, name: `${d.number ? d.number + ' ' : ''}${(d.street ?? 'the yards').replace(/_/g, ' ')}`, kind: 'home', xy: [d.x, d.y], off: false, doors: [d.id], owner: null, access: 'private', hours: [], indoor: true };
  for (const id of D.ids) { const h = D.people[id].home; if (D.place[h] && !D.place[h].owner && D.place[h].kind === 'home') D.place[h].owner = id; }
  for (const id in D.place) { const p = D.place[id]; p.zone = p.xy ? (near.zones.find(([, x0, x1, y0, y1]) => p.xy[0] >= x0 && p.xy[0] <= x1 && p.xy[1] >= y0 && p.xy[1] <= y1) ?? near.zones[0])[0] : null; }
  D.till = {}; for (const h of places.holdups) D.till[h.place] = h.weekly_takings_gbp * 100;
  // routines by weekday
  D.day = {}; const rout = blue('routines'); for (const r of rout.routines) { const w = [[], [], [], [], [], [], []]; for (const x of r.rows) for (const d of daysOf(x.days)) w[d].push({ m: hm(x.from), at: x.place, act: x.act }); for (const l of w) l.sort((a, b) => a.m - b.m); D.day[r.person] = w; }
  D.finders = rout.finders;
  for (const id of D.ids) D.day[id] ??= [0, 1, 2, 3, 4, 5, 6].map(() => [{ m: 0, at: D.place[D.people[id].home] ? D.people[id].home : D.roles.edge, act: 'home' }]);
  // ties, both ways
  D.tie = {}; for (const [a, b, s] of blue('ties').ties) { (D.tie[a] ??= {})[b] = s; (D.tie[b] ??= {})[a] = s; }
  // calendar and light
  const tt = blue('timetables'), lw = blue('light-weather'); D.cal = tt.calendar.slice(0, 49).map((c) => ({ date: c.date, week: c.week, act: c.act, events: c.events ?? [], recurring: c.recurring ?? [], paper: c.paper_issue ?? null }));
  D.sun = lw.days.map((d) => ({ up: hm(d.sunrise), down: hm(d.sunset), lampOn: hm(d.lamps_on.dry_overcast), lampOff: hm(d.lamps_off.dry_overcast) }));
  D.weights = lw.weather.weights_by_period.map((w) => ({ from: w.from, to: w.to, w: w.day_type_weights })); D.sky = {}; for (const p of lw.weather.profiles) D.sky[p.id] = { wet: p.wetness_target, sight: p.sight_factor, crowd: p.crowd_factor, slip: p.slipperiness_foot ?? 0, grip: p.grip_factor ?? 1 };
  const crowd = blue('crowd'); D.bands = crowd.hour_bands.map((b) => ({ id: b.id, a: hm(b.from), b: hm(b.to) })); D.zones = crowd.zones.map((z) => ({ id: z.id, road: z.road, b: Object.fromEntries(z.bands.map((b) => [b.band, [b.frame_min, b.frame_max]])) }));
  // rides, happenings, side stories, letters, jobs
  D.rides = []; for (const f of blue('fares').fare_people) f.rides.forEach((r, i) => { const [a, b] = (r.when?.hours ?? '08:00-22:00').split('-').map(hm); D.rides.push({ id: r.id, who: f.person, from: near.ride[r.from] ?? r.from, to: near.ride[r.to] ?? r.to, n: i + 1, wrinkle: r.wrinkle, a, b: b < a ? b + 1440 : b, days: daysOf(r.when?.days) }); });
  const hap = blue('happenings'); D.happen = hap.happenings.map((h) => { const [a, b] = h.when.hours.split('-').map(hm); return { id: h.id, kind: h.kind, what: h.what, a, b: b < a ? b + 1440 : b, who: h.who.filter((w) => D.people[w]), at: h.where, choose: (h.beats.find((x) => x.choose) ?? { choose: [] }).choose, keeps: h.town_keeps }; });
  D.rivalMoves = hap.rival_moves; D.side = fs.readdirSync(path.join(BLUE, 'side-stories')).filter((f) => f.endsWith('.json')).map((f) => j(path.join(BLUE, 'side-stories', f))).map((s) => ({ id: s.id, giver: s.giver, act: String(s.act).split('-')[0], at: (s.steps ?? []).map((x) => x.at), ends: s.ends.map((e) => ({ choice: e.choice, sets: e.sets ?? [], keeps: e.town_keeps ?? '' })) }));
  D.jobs = fs.readdirSync(path.join(BLUE, 'jobs')).filter((f) => f.endsWith('.json')).map((f) => j(path.join(BLUE, 'jobs', f))).map((s) => ({ id: s.id, kind: s.kind, giver: s.giver, rung: s.rung_min ?? 1, pay: s.pay?.pence ?? 0, at: (s.steps ?? []).map((x) => x.at) }));
  D.letters = blue('letters-and-print').letters.map((l) => ({ id: l.id, from: l.from })); D.rooms = blue('rooms');
  for (const f of ['deeds', 'moves', 'heads', 'cards', 'happens', 'crew', 'shop', 'tell', 'ops', 'rivals', 'styles', 'holdings', 'street', 'squad', 'jobs', 'world', 'fight', 'evening', 'plans', 'hand', 'big', 'bench', 'threads', 'near', 'moods', 'forms', 'two', 'left', 'why', 'weeks', 'face', 'book', 'inside', 'stake', 'wheel', 'spare', 'table']) if (fs.existsSync(path.join(HOME, 'data', f + '.json'))) { if (f === 'jobs') D.jobRows = own(f).jobs; else D[f] = own(f); } D.cards.cards.push(...D.jobRows);
  // D.day is everybody's routine: the troubles of a free morning (data/day.json) stand beside it under another name
  if (fs.existsSync(path.join(HOME, 'data/day.json'))) { D.eve = own('day'); for (const r of D.eve.rows) if (r.vars === 'kinds') r.vars = D.eve.kinds; }
  // which changes are on: TOWN=old for none, TOWN=second for the six of the second town, TOWN=second,two for these and one more, nothing for all
  const T = process.env.TOWN; D.on = T === undefined || T === 'new' ? undefined : T === 'old' ? [] : T === 'second' ? SECOND : T.split(',').flatMap((k) => (k === 'second' ? SECOND : [k]));
  return D;
}
