// Runs C2b's oracles on two seeds, one JSON line each.
//   node test/oracles/C2b/run.mjs DIST [--seed N] [--only O1,O4] [--out RESULT.json]
// O6's judge is static (data and the built folder). One browser at a time. Written by the verifier opening C2b
// (hb-20261222-1506-verify). Read-only to the builder.
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import * as L from './c2blib.mjs';
import * as J from './judges.mjs';
const args = process.argv.slice(2), argOf = (n) => (args.includes(n) ? args[args.indexOf(n) + 1] : null);
const dist = L.distOf(process.argv);
const seeds = argOf('--seed') ? [Number(argOf('--seed'))] : L.SEEDS;
const only = argOf('--only') ? new Set(argOf('--only').split(',')) : null;
const SOURCES = {
  O1: 'C2b Finish "every loop and timed sound of the Hook heard by mix()"; 5.5.3 Prep (SND-01 to 04: "four hour states ... by three weathers, 12 mixes"; "every placed source names its owner"); SND-01 Test A ("no placed source playing beyond its distance"); SND-17; data/sounds.json mixes, rooms.reverbs room_tone, sound_list; BUILD-METHOD 4.13 ("an owed sound plays nothing")',
  O2: 'C2b Finish "The ferry horn sounds at each departure in timetables.json and at no other minute (2.1.6)"; SND-35; timetables.json ferry.mon_sat and ferry.sun departures_from_hook, sound_timetable.ferry_horn',
  O3: 'C2b Finish "a television murmurs through lived-in walls at night"; SND-31 Test A ("at 21:00 the murmur is in the mix beside a lit lived-in window within 4 m and absent beyond it; at 23:45 it is absent"); data/sounds.json tv_walls_night',
  O4: 'C2b Finish "crossing a door changes the room reverb\'s wet level over at least 0.5 s with no audible jump (5.5.4, SND-16)"; data/sounds.json rooms.reverbs room_office wet, reverb_rules',
  O5: 'C2b Finish "during a spoken line the bed is at least 6 dB under the voice (5.5.7, SND-24)"; data/sounds.json mix_rules.bed_under_voice_db',
  O6: 'C2b Finish "every cue the played key scenes name is in sounds.json with its file or marked owed"; SND-33; BUILD-METHOD 4.13; cues.json (the scenes\' own words)',
  O7: 'C2b Finish "A line\'s date, weekday and weeks or days to Christmas equal the clock\'s on every seeded day, and no line is typed with a date (2.1.6)"; timetables.json talk.dates_in_talk (tokens, weeks to 11 December, days from 12 December)',
  O8: 'C2b Finish "with the sound-shown assist on, each of the four cues (Frank\'s loud noise, a street gone quiet, a shout, a car heard) shows its word at the screen\'s edge and none shows with the assist off (8.4.1, SND-26)"',
};
const out = [];
const emit = (id, detail) => { const l = { oracle: `C2b-${id}`, pass: detail.length > 0 && detail.every((d) => d.pass === true), source: SOURCES[id], detail }; out.push(l); console.log(JSON.stringify(l)); };
const withGame = async (id, seed, fn) => {
  let g;
  try { g = await L.openInPlay(dist, seed, `C2b-${id}`); const r = await fn(g); if (g.errors.length) { r.pass = false; r.pageErrors = g.errors.slice(0, 3); } return { seed, ...r }; }
  catch (e) { return { seed, pass: false, why: 'error: ' + String((e && e.message) || e).slice(0, 300) }; }
  finally { if (g) await g.close(); }
};
const QUAY = [20, -4.5]; // the quay by the landing (map frame)
const TUE = L.DAY;

const ORACLES = {
  O1: async (g) => {
    if (!(await L.has(g, 'hookSounds')) || !(await L.has(g, 'hookPlaces'))) return { pass: false, why: 'the game has no LEDGER.hookSounds() and hookPlaces() (README)' };
    const miss = [], checked = [], beds = {}, struck = {};
    const now = async () => (await L.ask(g, 'hookSounds')) || [];
    const owedInData = (id) => { const r = L.ROW.get(id); return !!(r && r.owed === true); };
    const mustHear = async (label, ids, s = 4) => {
      const list = await now(), names = new Set(list.map((x) => x.id));
      for (const id of ids) if (!names.has(id)) miss.push(`${label}: ${id} is not playing by the game's own list`);
      for (const x of list) if (x.owed && !owedInData(x.id)) miss.push(`${label}: ${x.id} said to be owed, not marked so in data/sounds.json`);
      const wanted = ids.filter((id) => names.has(id) && !owedInData(id)), short = wanted.filter((id) => L.isShort(L.ROW.get(id)));
      const r = await L.listen(g, wanted.filter((id) => !short.includes(id)), s);
      for (const id of r.silent) miss.push(`${label}: ${id} not heard by mix()`);
      for (const id of short) { const j = J.judgeShort(await L.shortShare(g, id, s)); r.heard[id] = j; if (!j.pass) miss.push(`${label}: ${id} ${j.share ? `sounds ${Math.round(j.share * 100)}% of the time: its row is ${L.longestMs(L.ROW.get(id))} ms long, struck and gone` : 'not heard'}`); }
      checked.push({ label, heard: r.heard });
    };
    // the twelve street mixes, by hour and weather
    for (const [state, h] of [['early', 6.5], ['day', 12], ['evening', 20], ['small_hours', 2]]) for (const [w, set] of [['dry_overcast', L.DRY], ['drizzle', L.DRIZZLE], ['rain', L.RAIN]]) {
      await L.standOut(g, ...QUAY); await L.clockTo(g, TUE + h * 60); await L.weather(g, set); await g.door.tick({ steps: 12 });
      const m = (await now()).find((x) => x.id === 'bed_mixes');
      if (!m || m.mix !== `mix_${state}_${w}`) miss.push(`mix_${state}_${w}: the bed playing is ${m ? m.mix : 'none'}`);
      else if (!owedInData('bed_mixes')) { await mustHear(m.mix, ['bed_mixes'], 2); beds[m.mix] = await L.bedLevel(g); }
    }
    if (!owedInData('bed_mixes')) miss.push(...J.judgeMixes(beds, Object.fromEntries(L.SOUNDS.mixes.map((m) => [m.id, m.est_lufs_integrated]))).miss);
    await L.standOut(g, ...QUAY); await L.clockTo(g, TUE + 12 * 60); await L.weather(g, L.RAIN); await g.door.tick({ steps: 60 });
    await mustHear('rain at the quay', ['rain_light', 'rain_gutter', 'wind', 'water_quay']);
    const share = {}, named = async (label) => { const j = J.judgeNamed(await L.namedShare(g)); share[label] = j; if (!j.pass) miss.push(`${label}: sounds with no name at ${j.unnamed} dB over the named ones at ${j.named} dB`); };
    await L.sleep(15000); await named('rain at the quay'); // the hours a set clock skips are struck first, up to 13 s of them
    await L.weather(g, L.DRY); await g.door.tick({ steps: 120 });
    if ((await now()).some((x) => x.id === 'rain_light' || x.id === 'rain_gutter')) miss.push('the rain still plays in a dry street');
    await L.sleep(2000); await named('the dry quay');
    // the rooms: each kind's own tone, for every room of the kind this build can enter
    const ROOMS = { office: 'mickeys_office', back_room: 'mickeys_back_room', flat: 'flat_living', caff: 'caff', launderette: 'launderette_front', chapel: 'chapel', shop: 'laveracks_front', hut: 'iveson_hut' };
    const shut = [];
    for (const [kind, room] of Object.entries(ROOMS)) {
      if (!(await L.goIn(g, room))) { shut.push(room); if (['office', 'back_room', 'flat'].includes(kind)) miss.push(`${room} cannot be entered`); continue; }
      await g.door.tick({ steps: 60 });
      await mustHear(room, [`tone_${kind}`, ...(kind === 'office' ? ['office_clock'] : [])]);
    }
    await L.standOut(g, ...QUAY); await g.door.tick({ steps: 120 });
    if ((await now()).some((x) => /^tone_/.test(x.id))) miss.push('a room tone plays in the street');
    // the placed sounds of the quay: heard at their place, silent well beyond their distance
    const places = (await L.ask(g, 'hookPlaces')) || [];
    let hour = 13 * 60; // each place later than the last (amended 22 Dec 2026): a clock set back is not play, and a sound due at a later minute would wait for it
    for (const id of ['water_quay', 'ropes_fenders', 'ship_engine', 'winch', 'crane', 'fish_boxes', 'plant_hum', 'tea_stall']) {
      const p = places.find((x) => x.id === id);
      if (!p || !(p.within_m > 0) || !p.owner) { miss.push(`${id}: no place with its distance and its owner`); continue; }
      await L.clockTo(g, TUE + (id === 'tea_stall' ? 23 * 60 : hour)); hour += 20; await L.standOut(g, p.x, p.y);
      await mustHear(id, [id], 12);
      const row = L.ROW.get(id);
      if (row && !row.loop && !owedInData(id)) { const j = J.judgeStrikes(await L.strikes(g, id, 10), row.recipe.length_s, 10); struck[id] = j; if (!j.pass) miss.push(`${id} is struck ${j.strikes} times in 10 s of play (at most ${j.most}: its sound is ${row.recipe.length_s} s long)`); }
      const far = [300, 9.8]; // Quay Street's far end, or the landing when the place is up there
      const at = Math.hypot(far[0] - p.x, far[1] - p.y) > p.within_m * 1.5 ? far : QUAY;
      if (Math.hypot(at[0] - p.x, at[1] - p.y) > p.within_m * 1.5) { await L.standOut(g, ...at); await g.door.tick({ steps: 120 }); if (places.filter((x) => x.id === id).length === 1 && (await now()).some((x) => x.id === id)) miss.push(`${id} plays ${Math.round(Math.hypot(at[0] - p.x, at[1] - p.y))} m off, beyond its ${p.within_m} m`); }
    }
    // the tea stall keeps its hours (its row's owner: "22:00 to 06:00"): not there at eleven in the morning
    const tea = places.find((x) => x.id === 'tea_stall');
    if (tea) { await L.clockTo(g, TUE + 11 * 60); await L.standOut(g, tea.x, tea.y); await g.door.tick({ steps: 60 }); if ((await now()).some((x) => x.id === 'tea_stall')) miss.push('tea_stall plays at 11:00: its hours are 22:00 to 06:00'); }
    // the clock's own: the hour struck at noon, the Sunday bells before the service, neither on a wrong minute
    await L.standOut(g, 123, 0); await L.clockTo(g, TUE + 12 * 60 - 0.5);
    let r = await L.listen(g, ['chapel_bell'], 6); if (r.silent.length) miss.push('noon: chapel_bell not heard');
    const SUN = 6 * L.DAY;
    // Tuesday first (amended 22 Dec 2026): Sunday's 30 s of strokes, once begun, may ring on past a clock the oracle sets
    await L.clockTo(g, TUE + 10 * 60 + 14.5); r = await L.listen(g, ['sunday_bells'], 4); if (!r.silent.length) miss.push('Tuesday 10:15: sunday_bells heard');
    await L.clockTo(g, SUN + 10 * 60 + 14.5); r = await L.listen(g, ['sunday_bells'], 6); if (r.silent.length) miss.push('Sunday 10:15: sunday_bells not heard');
    return { pass: miss.length === 0, miss: miss.slice(0, 40), misses: miss.length, beds, struck, share, checked, notEnterable: shut };
  },
  O2: async (g) => {
    const res = { pass: false };
    if (!(await L.has(g, 'hornMinutes'))) return { ...res, why: 'the game has no LEDGER.hornMinutes(day) (README)' };
    const days = [];
    for (let d = 0; d < J.SPAN; d++) days.push(J.judgeHornDay(L.T, d, await L.ask(g, 'hornMinutes', d)));
    const live = [];
    for (const [day, from, to] of [[1, 14 * 60 + 8, 14 * 60 + 48], [1, 22 * 60 + 52, 23 * 60 + 8], [6, 13 * 60 + 38, 14 * 60 + 18]]) {
      await L.standOut(g, 15, -10); await L.clockTo(g, day * L.DAY + from - 2); await g.door.tick({ steps: L.MIN * 2 }); // two minutes to settle: nothing in them counts
      const heard = []; let quiet = 2; // reads with no horn: a new blast is one read after two without it (a slow page can break heardMs)
      for (let m = from; m <= to; m++) {
        await L.sleep(120);
        if ((await L.mix(g)).some((x) => x.name === 'ferry_horn_timetable')) { if (quiet >= 2) heard.push(m); quiet = 0; } else quiet++;
        await g.door.tick({ steps: L.MIN });
      }
      live.push(J.judgeHornLive(L.T, day, from, to, heard));
    }
    return { pass: days.every((d) => d.pass) && live.every((x) => x.pass), badDays: days.filter((d) => !d.pass).slice(0, 5), live };
  },
  O3: async (g) => {
    if (!(await L.has(g, 'litHomes'))) return { pass: false, why: 'the game has no LEDGER.litHomes() (README)' };
    await L.weather(g, L.DRY); await L.clockTo(g, TUE + 21 * 60);
    const homes = ((await L.ask(g, 'litHomes')) || []).map(String);
    const bad = homes.filter((id) => !L.plot(id) || !['home', 'boarding_house'].includes(L.plot(id).use));
    if (homes.length < 3 || bad.length) return { pass: false, why: `${homes.length} lit lived-in homes at 21:00 (at least 3 wanted)`, notHomes: bad };
    const tv = async (sec) => !(await L.listen(g, ['tv_walls_night'], sec)).silent.length;
    const pickd = [homes[g.seedIndex % homes.length], homes[(g.seedIndex + Math.floor(homes.length / 2)) % homes.length]], v = [];
    for (const id of pickd) {
      await L.clockTo(g, TUE + 21 * 60); await L.standOut(g, ...L.wallPoint(id, 1.5)); const near = await tv(4);
      await L.standOut(g, ...QUAY); await L.sleep(800); await g.door.tick({ steps: 60 }); await L.sleep(800); const far = await tv(2);
      await L.clockTo(g, TUE + 23 * 60 + 45); await L.standOut(g, ...L.wallPoint(id, 1.5)); await g.door.tick({ steps: 60 }); await L.sleep(800); const late = await tv(2);
      v.push({ id, ...J.judgeTv({ near, far, late }) });
    }
    return { pass: v.every((x) => x.pass), homes: homes.length, walls: v };
  },
  O4: async (g) => {
    if (!(await g.page.evaluate(() => window.__c2bRecord()))) return { pass: false, why: 'no one gain marked ledgerReverbWet beside a convolver in the audio graph (README)' };
    const tap = (control) => g.door.press({ device: 'keyboard', control, action: 'tap' });
    const at = () => g.page.evaluate(() => ({ t: window.__c2bWet.context.currentTime, space: window.LEDGER.G.tom.space }));
    const cross = async (want, go) => {
      const a = await at(); await L.sleep(300); await go();
      for (let n = 0; n < 40; n++) { await g.door.tick({ steps: 3 }); await L.sleep(30); }
      await L.sleep(1200); const b = await at();
      if (b.space === a.space) return { pass: false, why: `Frank did not go through the door (${b.space})` };
      const trace = (await g.page.evaluate((t) => window.__c2bTrace.filter((p) => p.t >= t), a.t)).slice(2);
      return { ...J.judgeCrossfade(trace, want), space: b.space, reads: trace.length };
    };
    const office = L.SOUNDS.rooms.reverbs.find((r) => r.room_kind === 'office').wet;
    await L.clockTo(g, TUE + 11 * 60); await L.standOut(g, 123.1, 9.78, Math.PI / 2); await g.door.tick({ steps: 30 }); await L.sleep(1500);
    const inn = await cross(office, () => tap('KeyE')); await g.door.tick({ steps: 60 }); await L.sleep(1500);
    // out by the keys: the use key when the door is all it offers, else the pick (Tab) and the line that leaves
    const outt = await cross(null, async () => {
      const p = ((await g.door.screen()).prompts || []).map((x) => x.text || '').find((x) => /leave/i.test(x)) || '';
      const i = p.split(' / ').findIndex((x) => /leave/i.test(x));
      if (!p.includes(' / ')) return tap('KeyE');
      await tap('Tab'); await g.door.tick({ steps: 6 });
      for (let k = 0; k < i; k++) { await tap('ArrowDown'); await g.door.tick({ steps: 1 }); }
      return tap('Enter');
    });
    return { pass: inn.pass && outt.pass, in: inn, out: outt };
  },
  O5: async (g) => {
    if (!(await L.has(g, 'playLine'))) return { pass: false, why: 'the game has no LEDGER.playLine({ who, samples, rate }) (README)' };
    const v = [];
    for (const [where, set] of [['rain at the landing', async () => { await L.standOut(g, 15, -10); await L.weather(g, L.RAIN); }], ['the office', async () => { if (!(await L.goIn(g, 'mickeys_office'))) throw new Error('Mickey\'s door did not take Frank into the office'); }]]) {
      await L.clockTo(g, TUE + 11 * 60); await set(); await g.door.tick({ steps: 60 }); await L.sleep(1500);
      const read = async () => { await g.door.tick({ steps: 6 }); await L.sleep(60); const m = await L.mix(g); return { voice: L.voiceDb(m), bed: L.bedDb(m) }; };
      const quiet = async () => { const r = []; for (let i = 0; i < 8; i++) r.push((await read()).bed); return r.sort((a, b) => a - b)[4]; };
      const before = await quiet();
      // a stand-in line of 8 s, speech-shaped noise at -20 dBFS: what an arrived voice file is to the game (4.13)
      await g.page.evaluate(() => { const rate = 24000, n = rate * 8, a = new Float32Array(n); let y = 0, s = 7; for (let i = 0; i < n; i++) { s = (s * 16807) % 2147483647; y += 0.2 * (s / 1073741823.5 - 1 - y); a[i] = y * (0.75 + 0.25 * Math.sin((i / rate) * 25)); } let p = 0; for (const x of a) p += x * x; const k = 0.1 / Math.sqrt(p / n); for (let i = 0; i < n; i++) a[i] *= k; window.LEDGER.playLine({ who: 'sheila', samples: a, rate }); });
      const during = []; const end = Date.now() + 7200; await L.sleep(350); while (Date.now() < end) during.push(await read());
      await L.sleep(2500); await g.door.tick({ steps: 60 });
      v.push({ where, ...J.judgeDuck({ before, during, after: await quiet() }) });
    }
    return { pass: v.every((x) => x.pass), lines: v };
  },
  O7: async (g) => {
    if (!(await L.has(g, 'dateLine'))) return { pass: false, why: 'the game has no LEDGER.dateLine({ day, situation }) (README)' };
    const miss = [];
    for (let d = 0; d <= J.CHRISTMAS_DAY; d++) {
      const w = J.wantTokens(d), sits = ['date_today', 'weekday_hook', ...(w.weeks !== null || w.days !== null ? ['christmas_runup'] : [])];
      for (const situation of sits) {
        const r = await L.ask(g, 'dateLine', { day: d, situation });
        if (!r || !r.text || !r.template) { miss.push(`day ${d} ${situation}: no line`); continue; }
        const t = J.judgeTokens(d, r.tokens); if (!t.pass) miss.push(`day ${d} ${situation}: ${(t.miss || [t.why]).join('; ')}`);
        if (/[{}]/.test(r.text)) miss.push(`day ${d} ${situation}: a token left in "${r.text}"`);
        if (J.typedDate(r.template)) miss.push(`day ${d} ${situation}: typed with a date: "${r.template}"`);
        const filled = r.template.replace(/\{(\w+)\}/g, (m, k) => (r.tokens && r.tokens[k] != null ? r.tokens[k] : m));
        if (filled.toLowerCase() !== r.text.toLowerCase()) miss.push(`day ${d} ${situation}: "${r.text}" is not its line with the clock's words in it`);
        if (J.doubled(r.text)) miss.push(`day ${d} ${situation}: "${J.doubled(r.text)}" in "${r.text}"`);
        if (situation === 'christmas_runup' && !/\{(weeks|days)_to_christmas\}/.test(r.template)) miss.push(`day ${d}: a run-up line with no count from the clock`);
      }
    }
    const typed = [];
    const walk = (o, f) => { if (Array.isArray(o)) o.forEach((x) => walk(x, f)); else if (o && typeof o === 'object') for (const [k, x] of Object.entries(o)) { if ((k === 'text' || k === 'line') && typeof x === 'string' && J.typedDate(x)) typed.push(`${f}: ${x.slice(0, 80)}`); walk(x, f); } };
    for (const f of readdirSync(join(L.REPO, 'data', 'lines')).filter((x) => x.endsWith('.json'))) walk(JSON.parse(readFileSync(join(L.REPO, 'data', 'lines', f), 'utf8')), f);
    // people say them (amended 22 Dec 2026): six people greeted on the first afternoon, one of them twice, and again in week five
    const reads = [], heard = () => g.page.evaluate(() => Array.from(document.querySelectorAll('#tlog [data-door="subtitle"]')).map((el) => ['speaker', 'line'].map((k) => (el.querySelector(`[data-door="${k}"]`) || {}).textContent || '')).filter(([s]) => s && s !== 'Frank').map(([, l]) => l));
    const greet = async (who) => {
      const t = await g.page.evaluate(() => window.LEDGER.G.t), day = Math.floor(t / L.DAY), dates = [];
      for (const situation of ['date_today', 'weekday_hook', ...(day >= 28 ? ['christmas_runup'] : [])]) dates.push((await L.ask(g, 'dateLine', { day, situation })).text);
      await g.page.evaluate((id) => window.LEDGER.talk.start(id), who); const n = (await heard()).length;
      await g.page.evaluate(() => window.LEDGER.talk.type('Hello.')); const said = (await heard()).slice(n);
      await g.page.evaluate(() => window.LEDGER.talk.leave()); await g.door.tick({ steps: 60 });
      reads.push({ t, who, said, dates });
    };
    for (const who of ['ron', 'ada', 'rita', 'lily', 'peter', 'darren', 'ron']) await greet(who);
    await L.clockTo(g, 31 * L.DAY + 11 * 60); for (const who of ['ron', 'ada', 'rita', 'lily', 'peter', 'darren']) await greet(who);
    const talk = J.judgeDateTalk(reads);
    return { pass: !miss.length && !typed.length && talk.pass, miss: miss.slice(0, 12), misses: miss.length, typed: typed.slice(0, 5), talk: { ...talk, miss: talk.miss.slice(0, 12) } };
  },
  O8: async (g) => {
    const words = () => g.page.evaluate(() => Array.from(document.querySelectorAll('[data-door="soundshown"]')).map((el) => { const r = el.getBoundingClientRect(), cs = getComputedStyle(el); return { text: (el.innerText || '').trim().toLowerCase(), shown: cs.display !== 'none' && cs.visibility !== 'hidden' && +cs.opacity > 0.05 && r.width > 0, x0: r.left / innerWidth, x1: r.right / innerWidth, y0: r.top / innerHeight, y1: r.bottom / innerHeight }; }).filter((w) => w.shown && w.text));
    const atEdge = (w) => w.x0 >= 0 && w.x1 <= 1 && w.y0 >= 0 && w.y1 <= 1 && (w.x1 <= 0.25 || w.x0 >= 0.75 || w.y1 <= 0.15 || w.y0 >= 0.85); // the screen's edge: harness's first value
    const make = (name) => g.page.evaluate((n) => { const d = window.LEDGER.sound(); if (!d || !d.make) return false; d.make(n); return true; }, name);
    const CUES = { 'Frank\'s loud noise': [/door|forced|glass|running/, () => make('force')], 'a shout': [/shout/, () => make('shout')], 'a car heard': [/\bcar\b|engine/, () => make('car_pass')],
      'a street gone quiet': [/quiet/, async () => g.page.evaluate(() => { const L = window.LEDGER, G = L.G, t = G.tom; const near = G.crowd.filter((p) => !p.dead).slice(0, 3); near.forEach((p, i) => { p.space = 'street'; p.gone = false; p.x = t.x + (i - 1) * 1.5; p.z = t.z + 4; p.ang = Math.PI; }); return !!L.ledger.act('strike', { name: 'a man', noiseR: 20 }); })] };
    const run = async (on) => {
      const r = {};
      for (const [cue, [re, go]] of Object.entries(CUES)) {
        await g.page.evaluate((v) => { window.LEDGER.G.settings.soundShown = v; }, on);
        await L.clockTo(g, TUE + 11 * 60); await L.standOut(g, 60, 0, 0); await g.door.tick({ steps: 420 });
        const made = await go(); let hit = null; const seen = new Set();
        for (let n = 0; n < 10 && !hit; n++) { await g.door.tick({ steps: 48 }); await L.sleep(20); for (const w of await words()) { seen.add(w.text); if (re.test(w.text)) hit = w; } }
        r[cue] = on ? { pass: !!made && !!hit && atEdge(hit), made: !!made, word: hit && hit.text, edge: hit ? atEdge(hit) : null, seen: [...seen].slice(0, 4) } : { pass: seen.size === 0, seen: [...seen].slice(0, 4) };
      }
      return r;
    };
    const on = await run(true), off = await run(false);
    return { pass: Object.values(on).every((x) => x.pass) && Object.values(off).every((x) => x.pass), on, off };
  },
};
for (const id of ['O1', 'O2', 'O3', 'O4', 'O5', 'O6', 'O7', 'O8']) {
  if (only && !only.has(id)) continue;
  if (id === 'O6') {
    const v = L.CUES.cues.map((c) => {
      const rows = c.any ? c.any.map((i) => L.ROW.get(i)).filter(Boolean) : L.SOUNDS.sound_list.filter((r) => new RegExp(c.like, 'i').test(`${r.id} ${r.name}`));
      const a = rows.map((r) => ({ id: r.id, ...L.rowAnswered(r, dist) })), good = a.find((x) => x.ok);
      return { pass: !!good, scene: c.scene, words: c.words, row: good ? good.id : null, by: good ? good.by : undefined, why: good ? undefined : a.length ? a.map((x) => `${x.id}: ${x.why}`).join('; ') : 'no row in data/sounds.json answers it' };
    });
    emit(id, v); continue;
  }
  const v = [];
  for (const seed of seeds) v.push(await withGame(id, seed, async (g) => { g.seedIndex = seed % 97; return ORACLES[id](g); }));
  emit(id, v);
}
if (argOf('--out')) writeFileSync(argOf('--out'), JSON.stringify(out, null, 1));
process.exit(out.length && out.every((o) => o.pass) ? 0 : 1);
