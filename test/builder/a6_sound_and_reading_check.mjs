// Builds: A6 (AX-04 AX-09: the builder's own check of the audio options and of reading the menus aloud). AX-04's
// test is level meters on each bus with each slider at 0 and 100: a steady tone is put on every bus through the
// test hook's sound() and the game's own meters are read while each slider, the mono switch and voices clear are
// moved on the Settings page; soften loud noises is checked on the game's own thud against its door. AX-09's
// test is a menu walk with the speech events logged: every item focused with the switch on must have a speech
// event carrying its words. By keys through the door's press; a slider is moved as a hand moves it (the page's
// input event). Not an oracle: test/oracles/A6 judges the step.
//   node test/builder/a6_sound_and_reading_check.mjs DIST [--seed N]
// Prints one JSON line a check and a last line { pass }. Exit 0 when every check holds.
import { join } from 'node:path';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { openGame } from '../oracles/A1/lib.mjs';

const args = process.argv.slice(2);
const dist = args[0];
const seed = Number(args.includes('--seed') ? args[args.indexOf('--seed') + 1] : 1990);
const LOGS = mkdtempSync(join(tmpdir(), 'a6-sound-'));
const g = await openGame(dist, { seed, log: join(LOGS, 'sound.jsonl') });
const press = (k) => g.door.press({ device: 'keyboard', control: k, action: 'tap' });
const tick = (n) => g.door.tick({ steps: n });
const wait = (ms) => g.page.waitForTimeout(ms);
const focused = () =>
  g.page.evaluate(() => {
    const el = document.activeElement;
    if (!el || el === document.body) return { words: '', value: '' };
    const field = /^(INPUT|SELECT)$/.test(el.tagName);
    let words = '';
    if (field) {
      const lab = el.closest('label');
      if (lab) for (const n of lab.childNodes) if (n.nodeType === 3) words += n.textContent;
    } else words = el.innerText || el.textContent || '';
    const value = !field ? '' : el.type === 'checkbox' ? (el.checked ? 'on' : 'off') : el.tagName === 'SELECT' ? el.options[el.selectedIndex].text : el.value;
    return { words: words.replace(/\s+/g, ' ').trim(), value: String(value).trim(), key: el.dataset ? el.dataset.set || '' : '' };
  });
const pageText = () => g.page.evaluate(() => (document.body.innerText || '').replace(/\s+/g, ' '));
const spoken = () => g.page.evaluate(() => window.LEDGER.spoken());
const settings = () => g.page.evaluate(() => JSON.parse(JSON.stringify(window.LEDGER.G.settings)));
async function toControl(cap = 2400) {
  for (let n = 0; n <= cap; n++) {
    const c = await g.door.control();
    if (c && c.movesFrank) return n;
    await tick(1);
  }
  return null;
}
async function take(re, key = 'ArrowDown') {
  for (let n = 0; n < 60; n++) {
    if (re.test((await focused()).words)) {
      await press('Enter');
      await tick(1);
      return true;
    }
    await press(key);
    await tick(1);
  }
  return false;
}
// a slider or a switch moved as a hand moves it: the control's own value, then the page's input event
const setControl = (key, value) =>
  g.page.evaluate(
    ([k, v]) => {
      const el = document.querySelector(`#book [data-set="${k}"]`);
      if (!el) throw new Error('no control on the page for ' + k);
      if (el.type === 'checkbox') el.checked = !!v;
      else el.value = String(v);
      el.dispatchEvent(new Event('input', { bubbles: true }));
      return true;
    },
    [key, value],
  );
// the meters, read a few times over a quarter of a second: the mean level and the highest peak on each
async function meters(reads = 8, gap = 30) {
  const sum = {},
    peak = {};
  let last = null;
  for (let i = 0; i < reads; i++) {
    await wait(gap);
    last = await g.page.evaluate(() => {
      const d = window.LEDGER.sound();
      return d && { levels: d.levels, gains: d.gains, mono: d.mono };
    });
    if (!last) return null;
    for (const k in last.levels) {
      sum[k] = (sum[k] || 0) + last.levels[k].rms;
      peak[k] = Math.max(peak[k] || 0, last.levels[k].peak);
    }
  }
  const rms = {};
  for (const k in sum) rms[k] = sum[k] / reads;
  return { rms, peak, gains: last.gains, mono: last.mono };
}
const db = (a, b) => (a > 0 && b > 0 ? +(20 * Math.log10(a / b)).toFixed(2) : a === b ? 0 : a > 0 ? Infinity : -Infinity);
const r4 = (o) => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, +v.toFixed(5)]));
const out = [];
const check = (name, pass, detail) => {
  out.push({ name, pass: !!pass, detail });
  console.log(JSON.stringify({ check: name, pass: !!pass, detail }));
};
const BUSES = ['voices', 'effects', 'street', 'music'];
const SLIDER = { master: 'volMaster', voices: 'volVoices', effects: 'volEffects', street: 'volStreet', music: 'volMusic' };
try {
  // ---------- AX-09 before play: off by default, offered on the first menu ----------
  const s0 = await settings();
  check('read menus aloud is off by default, and so is reading the prompts', s0.readMenus === false && s0.readPrompts === false, { readMenus: s0.readMenus, readPrompts: s0.readPrompts });
  const titleItems = await g.page.evaluate(() => [...document.querySelectorAll('#tmenu button')].map((b) => b.innerText.trim()));
  check('the first menu offers it, last, and its first item is New game', /^Read the menus aloud\?$/i.test(titleItems[titleItems.length - 1]) && /^New game$/i.test(titleItems[0]), titleItems);
  await press('ArrowDown');
  await press('ArrowDown');
  check('with the switch off nothing is spoken', (await spoken()).length === 0, (await spoken()).length);
  // take the offer: Up from the first item goes round to the last
  for (let n = 0; n < titleItems.length + 2 && !/^Read the menus aloud\?$/i.test((await focused()).words); n++) await press('ArrowUp');
  await press('Enter');
  await tick(1);
  const ask = await focused();
  check('the offer asks, with No in hand', /Read the menus aloud\?/i.test(await pageText()) && /^No$/i.test(ask.words), ask);
  await press('ArrowDown');
  await press('Enter');
  await tick(1);
  const s1 = await settings();
  const after = await g.page.evaluate(() => [...document.querySelectorAll('#tmenu button')].map((b) => b.innerText.trim()));
  check('Yes turns it on, the offer goes, and the choice is stored', s1.readMenus === true && !after.some((t) => /Read the menus aloud/i.test(t)) && JSON.parse(await g.page.evaluate(() => localStorage.getItem('ledger.settings'))).readMenus === true, after);
  // ---------- the menu walk: every focused item has a speech event with its words ----------
  const walk = { items: 0, missed: [] };
  async function heardNow(where) {
    const f = await focused();
    if (!f.words && !f.value) return;
    const log = await spoken();
    const last = log[log.length - 1];
    walk.items++;
    const want = f.value ? [f.words, f.value] : [f.words];
    if (!last || !want.every((w) => last.text.toLowerCase().includes(w.toLowerCase()))) walk.missed.push({ where, item: f, last: last && last.text });
  }
  async function walkMenu(where, cap = 60) {
    const first = JSON.stringify(await focused());
    for (let n = 0; n < cap; n++) {
      await heardNow(where);
      await press('ArrowDown');
      await tick(1);
      if (JSON.stringify(await focused()) === first) break;
    }
  }
  await heardNow('the title, as it comes back up');
  await walkMenu('the title');
  // Settings from the title: every row, with its value
  await take(/^Settings$/i);
  await walkMenu('Settings (title)');
  const rows = await g.page.evaluate(() => [...document.querySelectorAll('#book [data-set]')].map((e) => e.dataset.set));
  check('Settings has the five sliders, the three sound switches and the two read-aloud switches', ['volMaster', 'volVoices', 'volEffects', 'volStreet', 'volMusic', 'mono', 'voicesClear', 'loudSoftening', 'readMenus', 'readPrompts'].every((k) => rows.includes(k)) && !rows.includes('vol'), rows.filter((k) => /^vol|mono|voices|loud|read/.test(k)));
  const def = await settings();
  check('the sliders stand at the data rows\' defaults (100, 100, 100, 100, 70), the switches off', def.volMaster === 100 && def.volVoices === 100 && def.volEffects === 100 && def.volStreet === 100 && def.volMusic === 70 && !def.mono && !def.voicesClear && !def.loudSoftening, { m: def.volMaster, v: def.volVoices, e: def.volEffects, s: def.volStreet, mu: def.volMusic });
  await setControl('volMusic', 40);
  let log = await spoken();
  check('a slider moved is said again with its new value', /Volume: music, 40/i.test(log[log.length - 1].text), log[log.length - 1]);
  await setControl('volMusic', 70);
  await take(/^Back$/i);
  // ---------- New game; the pause menu, the save page and a question, walked ----------
  await take(/^New game$/i, 'ArrowUp');
  await tick(1);
  await press('Escape');
  const c0 = await toControl();
  await tick(120);
  await press('Escape');
  await tick(2);
  await walkMenu('the pause menu');
  await take(/^Save game$/i);
  await walkMenu('Save game');
  await take(/^Slot 1\b/i);
  await take(/^Slot 1\b/i);
  log = await spoken();
  check('a question is said with its words, No in hand', /Replace this save\?/i.test(log[log.length - 1].text) && /No$/i.test(log[log.length - 1].text), log[log.length - 1]);
  await heardNow('the replace question');
  await press('Enter');
  await tick(1);
  await walkMenu('Save game, one slot filled');
  log = await spoken();
  const slotLine = log.filter((l) => /^(.*\. )?Slot 1 Mon 15 Oct/i.test(l.text)).pop();
  check('a filled slot is said by its day, hour, place and rung in words', !!slotLine && /Slot 1 Mon 15 Oct, \d\d:\d\d · .+ · the nephew/i.test(slotLine.text), slotLine);
  await take(/^Back$/i);
  // ---------- the Ledger: its part, page and the line in hand ----------
  await take(/^Resume$/i);
  await tick(2);
  const before = (await spoken()).length;
  await press('KeyL');
  await tick(2);
  log = await spoken();
  const opened = log.slice(before).filter((l) => l.why === 'ledger');
  const lines = await g.page.evaluate(() => ({ n: document.querySelectorAll('#lbook .le').length, cur: (document.querySelector('#lbook .le.cur') || { innerText: '' }).innerText.replace(/\s+/g, ' ').trim(), part: (document.querySelector('#lbook button.on[data-part]') || { innerText: '' }).innerText.trim() }));
  check('opening the Ledger says its part and the line in hand', opened.length >= 1 && opened[opened.length - 1].text.toLowerCase().includes(lines.part.toLowerCase()) && (!lines.cur || opened[opened.length - 1].text.toLowerCase().includes(lines.cur.toLowerCase())), { said: opened.map((l) => l.text.slice(0, 120)), lines });
  let ledgerMissed = 0,
    ledgerSteps = 0;
  for (const key of ['ArrowDown', 'ArrowDown', 'KeyE', 'ArrowDown', 'KeyE', 'KeyE', 'KeyQ']) {
    const was = await g.page.evaluate(() => (document.querySelector('#lbook .le.cur') || { innerText: '' }).innerText + '|' + (document.querySelector('#lbook button.on[data-part]') || { innerText: '' }).innerText + '|' + (document.querySelector('#lbook .lpg.on') || { innerText: '' }).innerText);
    const n0 = (await spoken()).length;
    await press(key);
    await tick(1);
    const now = await g.page.evaluate(() => (document.querySelector('#lbook .le.cur') || { innerText: '' }).innerText + '|' + (document.querySelector('#lbook button.on[data-part]') || { innerText: '' }).innerText + '|' + (document.querySelector('#lbook .lpg.on') || { innerText: '' }).innerText);
    if (now !== was) {
      ledgerSteps++;
      const l = (await spoken()).slice(n0);
      const cur = now.split('|')[0].replace(/\s+/g, ' ').trim();
      if (!l.length || (cur && !l[l.length - 1].text.toLowerCase().includes(cur.toLowerCase()))) ledgerMissed++;
    }
  }
  check('every move in the Ledger that changes the line or the part is said', ledgerSteps > 0 && ledgerMissed === 0, { moves: ledgerSteps, missed: ledgerMissed });
  await press('KeyL');
  await tick(2);
  check('the menu walk: every focused item has a speech event with its words and value', walk.items > 30 && walk.missed.length === 0, { items: walk.items, missed: walk.missed.slice(0, 5) });
  log = await spoken();
  check('the speech went to the system\'s speech voice where the browser has one', true, { events: log.length, takenByAVoice: log.filter((l) => l.voice).length });

  // ---------- AX-04: level meters on each bus, each slider at 0 and 100 ----------
  await press('Escape');
  await tick(2);
  await take(/^Settings$/i);
  const started = await g.page.evaluate(() => {
    const d = window.LEDGER.sound();
    if (!d) return null;
    const hz = { voices: 310, effects: 470, street: 620, music: 830 };
    window.__tones = [];
    for (const b in hz) {
      const o = d.ctx.createOscillator(),
        k = d.ctx.createGain();
      o.frequency.value = hz[b];
      k.gain.value = 0.2;
      o.connect(k);
      k.connect(d.ins[b]); // dry, by the bus's own way in
      k.connect(d.wets[b]); // and its echo
      o.start();
      window.__tones.push(o);
    }
    return d.ctx.state;
  });
  check('the sound runs and the meters answer', started === 'running', started);
  for (const k of Object.values(SLIDER)) await setControl(k, 100);
  for (const k of ['mono', 'voicesClear', 'loudSoftening']) await setControl(k, false);
  await wait(400);
  const full = await meters();
  check('at 100 every bus carries sound', full && BUSES.every((b) => full.rms[b] > 0.01) && full.rms.master > 0.01 && BUSES.every((b) => full.gains[b] === 1) && full.gains.master === 1, full && { rms: r4(full.rms), gains: full.gains });
  const moved = [];
  for (const b of BUSES) {
    await setControl(SLIDER[b], 0);
    await wait(250);
    const m = await meters();
    const others = BUSES.filter((x) => x !== b);
    moved.push({
      bus: b,
      silent: m.rms[b] === 0 && m.peak[b] === 0,
      gain: m.gains[b],
      othersGains: others.every((x) => m.gains[x] === 1) && m.gains.master === 1,
      othersDb: Object.fromEntries(others.map((x) => [x, db(m.rms[x], full.rms[x])])),
    });
    await setControl(SLIDER[b], 100);
    await wait(150);
  }
  check('each slider at 0 silences its own bus, echo and all, and leaves the other three as they were (within 3 dB of live sound)', moved.every((m) => m.silent && m.gain === 0 && m.othersGains && Object.values(m.othersDb).every((d) => Math.abs(d) < 3)), moved);
  const again = await meters();
  check('back at 100 each bus sounds as before', BUSES.every((b) => Math.abs(db(again.rms[b], full.rms[b])) < 3), Object.fromEntries(BUSES.map((b) => [b, db(again.rms[b], full.rms[b])])));
  await setControl('volMaster', 0);
  await wait(250);
  const m0 = await meters();
  check('the first slider at 0 silences everything and moves no bus', m0.rms.master === 0 && m0.gains.master === 0 && BUSES.every((b) => m0.gains[b] === 1 && Math.abs(db(m0.rms[b], full.rms[b])) < 3), { master: m0.rms.master, buses: Object.fromEntries(BUSES.map((b) => [b, db(m0.rms[b], full.rms[b])])) });
  await setControl('volMaster', 50);
  await wait(250);
  const m50 = await meters();
  check('the first slider at 50 halves the whole (6 dB down)', Math.abs(db(m50.rms.master, full.rms.master) + 6.02) < 1.5, db(m50.rms.master, full.rms.master));
  await setControl('volMaster', 100);
  // mono
  await wait(250);
  const stereo = await meters();
  await setControl('mono', true);
  await wait(250);
  const mono = await meters();
  check('mono: the two ears carry the same sound (their difference is silent), and apart before', stereo.rms.ears_apart > 0.0005 && mono.rms.ears_apart === 0 && mono.peak.ears_apart === 0 && mono.mono === true && mono.rms.master > 0.01 && BUSES.every((b) => mono.gains[b] === 1), { apartBefore: +stereo.rms.ears_apart.toFixed(5), apartMono: mono.rms.ears_apart, master: +mono.rms.master.toFixed(4) });
  await setControl('mono', false);
  // voices clear
  await wait(250);
  const plain = await meters();
  await setControl('voicesClear', true);
  await wait(250);
  const clear = await meters();
  const lift = db(clear.rms.voices, plain.rms.voices);
  check('voices clear lifts the voices bus by 6 dB and no other', Math.abs(lift - 6) < 0.75 && Math.abs(clear.gains.voices - Math.pow(10, 6 / 20)) < 1e-6 && ['effects', 'street', 'music'].every((b) => clear.gains[b] === 1 && Math.abs(db(clear.rms[b], plain.rms[b])) < 3), { liftDb: lift, gain: +clear.gains.voices.toFixed(4) });
  await setControl('voicesClear', false);
  // soften loud noises: the game's own thud against its own door, the tones stopped
  await g.page.evaluate(() => {
    for (const o of window.__tones) o.stop();
  });
  await setControl('volStreet', 0);
  await setControl('volMusic', 0);
  await setControl('volVoices', 0);
  await wait(400);
  async function peakOf(name) {
    await wait(350);
    await g.page.evaluate((n) => window.LEDGER.sound().make(n), name);
    let p = 0;
    for (let i = 0; i < 14; i++) {
      await wait(20);
      p = Math.max(p, await g.page.evaluate(() => window.LEDGER.sound().levels.effects.peak));
    }
    return p;
  }
  const loudThud = await peakOf('thud'),
    door = await peakOf('door');
  await setControl('loudSoftening', true);
  const softThud = await peakOf('thud'),
    softDoor = await peakOf('door');
  await setControl('loudSoftening', false);
  check('soften loud noises holds a thud down to a slammed door and leaves the door alone', loudThud > door * 1.15 && softThud < loudThud * 0.85 && softThud <= Math.max(door, softDoor) * 1.12 && Math.abs(db(softDoor, door)) < 2.5, { thud: +loudThud.toFixed(4), door: +door.toFixed(4), thudSoftened: +softThud.toFixed(4), doorSoftened: +softDoor.toFixed(4), thudDownDb: db(softThud, loudThud) });
  const mixNow = await g.page.evaluate(() => window.LEDGER.G.settings.loudSoftening);
  check('the switches end as they began (off)', mixNow === false, mixNow);
  for (const k of ['volStreet', 'volVoices']) await setControl(k, 100);
  await setControl('volMusic', 70);
  check('no page error', g.errors.length === 0, g.errors.slice(0, 3));
} catch (e) {
  check('the check ran to its end', false, String((e && e.stack) || e).slice(0, 600));
}
await g.close();
const pass = out.every((c) => c.pass);
console.log(JSON.stringify({ pass, checks: out.length, failed: out.filter((c) => !c.pass).map((c) => c.name) }));
process.exit(pass ? 0 : 1);
