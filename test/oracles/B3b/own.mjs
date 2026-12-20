// B3b's own plays (README "The oracles", O4 to O11). Each returns { pass, ... } for one seed.
import { readFileSync, readdirSync, statSync, existsSync, mkdirSync } from 'node:fs';
import { join, dirname, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
import {
  REPO, data, open, tick, padTap, keyTap, stick, padNudge, state, choose, back, until, errText, readPage, screenFaults,
  PS_TO_DOOR, PS_CHIP, VERB_BOOK_CHIP, hits, KEY_WORDS, XBOX_WORDS, PAD_WORDS,
} from './lib.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const LABS = data('labs.json');
const WALK_DRILLS = LABS.drills.map((d) => d.name);
const DRIVE_DRILLS = (LABS.drive_drills || []).map((d) => d.name);
const reEsc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const exact = (s) => new RegExp('^' + reEsc(s) + '$', 'i');

// ---------- the routes ----------
// One route by one device over every screen the routes reach (B3b Finish's list: title, pause, Labs and each walking
// drill with its pad check, the Driving yard in and out of the cab, the street's prompts, talk, the Ledger, a fight's
// prompts; Also (1): Settings and the menus). visit(name, read) sees each screen; act(name, ok, detail) records a named
// control pressed for its act (O7). device: 'pad' (the door's stubbed pad) or 'keys'.
const DOOR_KEY = (name) => (/^[A-Z]$/.test(name) ? 'Key' + name : /^[0-9]$/.test(name) ? 'Digit' + name : { Tab: 'Tab', Enter: 'Enter', Esc: 'Escape', Space: 'Space', Backspace: 'Backspace', Shift: 'ShiftLeft', F4: 'F4', F2: 'F2', F9: 'F9' }[name] || null);
const XB_TO_DOOR = { A: 'PadA', B: 'PadB', X: 'PadX', Y: 'PadY', LB: 'PadLB', RB: 'PadRB', LT: 'PadLT', RT: 'PadRT', View: 'PadBack', Menu: 'PadStart', L3: 'PadLS', R3: 'PadRS', 'D-pad up': 'PadUp', 'D-pad down': 'PadDown', 'D-pad left': 'PadLeft', 'D-pad right': 'PadRight' };
// presses the control a chip names; returns how it read it
async function pressNamed(g, device, name, holdSteps = 3) {
  if (device === 'pad') {
    // a stick named for an act that goes away from what is ahead (walking away): pulled back, toward him
    if (name === 'left stick') { await stick(g, 'L', 0, -1, holdSteps + 6); return { pressed: true, ps: true, name, control: 'PadStickL back' }; }
    const ps = PS_TO_DOOR[name];
    const c = ps || XB_TO_DOOR[name];
    if (!c) return { pressed: false, ps: false, name };
    await padTap(g, c, holdSteps);
    return { pressed: true, ps: !!ps, name, control: c };
  }
  const k = DOOR_KEY(name);
  if (!k) return { pressed: false, name };
  await g.door.press({ device: 'keyboard', control: k, action: 'down' });
  await tick(g, holdSteps);
  await g.door.press({ device: 'keyboard', control: k, action: 'up' });
  await tick(g, 2);
  return { pressed: true, name, control: k };
}
// the control a banner names for Reset: its own chip, else the words after "Reset"
async function bannerReset(g) {
  return g.page.evaluate(() => {
    const bar = document.getElementById('labbar');
    if (!bar) return null;
    const t = bar.innerText || '';
    const i = t.toLowerCase().indexOf('reset');
    if (i < 0) return null;
    for (const k of bar.querySelectorAll('kbd,[data-door="key"]')) { const r = (k.innerText || '').trim(); if (r && t.indexOf(r, i) >= i) return { name: r, words: t.slice(i, i + 60) }; }
    const m = t.slice(i).match(/pad\s+([A-Za-z0-9-]+)/i) || t.slice(i).match(/\[([A-Za-z0-9]+)\]/);
    return m ? { name: m[1], words: t.slice(i, i + 60) } : { name: null, words: t.slice(i, i + 60) };
  });
}
const promptFor = (rd, re) => rd.prompts.find((p) => re.test(p.text));
async function toTitle(g, device) {
  for (let i = 0; i < 6; i++) {
    const s = await state(g);
    if (s.phase === 'title' && !s.modal) return true;
    if (s.phase === 'title' && s.modal) { if (!(await choose(g, /^back$/, device, 30))) await back(g, device); continue; }
    if (device === 'pad') await padTap(g, 'PadStart'); else await keyTap(g, 'Escape');
    await tick(g, 3);
    if (!(await choose(g, /leave the lab|quit to the title|save and quit|to the title/i, device, 16))) await back(g, device);
    await tick(g, 10);
  }
  return (await state(g)).phase === 'title';
}
// The opening shot after the letter (the ferry coming in) hides the prompts until it ends or is skipped. A player
// skips it with the button that moves a box on (Cross on the pad, Enter on keys); true when that skipped it.
export async function pastOpening(g, device) {
  const hudShown = () => g.page.evaluate(() => { const h = document.getElementById('hud'); return !!h && getComputedStyle(h).display !== 'none'; });
  for (let i = 0; i < 6; i++) {
    if ((await state(g)).modal) return null;
    if (await hudShown()) return i > 0 ? true : null;
    if (device === 'pad') await padTap(g, 'PadA'); else await keyTap(g, 'Enter');
    await tick(g, 30);
  }
  for (let i = 0; i < 60 && !(await hudShown()); i++) await tick(g, 30);
  return false;
}
const fromTitle = async (g, device, ...path) => { for (const p of path) if (!(await choose(g, p, device))) return false; return true; };
const drillStart = async (g, device, labName, drill) => (await fromTitle(g, device, /^Labs$/, exact(labName))) && (await choose(g, exact(drill), device));

export async function route(dist, seed, device, visit0, act) {
  const size = /^(\d+)x(\d+)$/.exec(process.env.B3B_SIZE || '');
  const g = await open(dist, seed, `route-${device}`, size ? { width: +size[1], height: +size[2] } : {});
  // B3B_SHOTS=DIR keeps a picture of every screen the route visits (for the fresh helper's look and his page)
  let shot = 0;
  const visit = async (name, rd) => {
    if (process.env.B3B_SHOTS && !rd.broke) {
      try { mkdirSync(process.env.B3B_SHOTS, { recursive: true }); await g.page.screenshot({ path: join(process.env.B3B_SHOTS, `${String(++shot).padStart(2, '0')}-${device}-${String(name).replace(/[^A-Za-z0-9]+/g, '-').slice(0, 60)}.png`) }); } catch (e) { /* a picture is a help, never a verdict */ }
    }
    return visit0(name, rd);
  };
  const V = async (name) => { await tick(g, 2); const rd = await readPage(g.page); await visit(name, rd); return rd; };
  const tryStep = async (name, fn) => { try { await fn(); } catch (e) { await visit(name + ' (the route broke here)', { lines: [], chips: [], prompts: [], broke: errText(e) }); } };
  try {
    await tick(g, 30);
    if (device === 'pad') await padNudge(g);
    else await keyTap(g, 'ShiftLeft');
    await V('title');
    await tryStep('settings', async () => { if (!(await choose(g, /^Settings$/, device))) throw new Error('no Settings on the title'); await V('settings'); await back(g, device); });
    await tryStep('credits', async () => { if (!(await choose(g, /^Credits$/, device))) throw new Error('no Credits on the title'); await V('credits'); await back(g, device); });
    await tryStep('labs menu', async () => { await toTitle(g, device); if (!(await choose(g, /^Labs$/, device))) throw new Error('no Labs on the title'); await V('Labs menu'); });
    await tryStep('walking lab', async () => { if (!(await choose(g, exact('Walking and camera'), device))) throw new Error('no Walking and camera'); await V('walking lab with its pad check'); });
    // each walking drill: its banner at the start, then a drill's own prompts where it has them
    for (const d of WALK_DRILLS) {
      await tryStep('drill ' + d, async () => {
        await toTitle(g, device);
        if (!(await drillStart(g, device, 'Walking and camera', d))) throw new Error('could not start ' + d);
        await tick(g, 40);
        const rd = await V(`walking drill ${d}`);
        if (/tight rooms/i.test(d)) {
          const rd2 = (await until(g, async () => { const r = await readPage(g.page); return r.prompts.length ? r : null; }, 240)) || rd;
          await visit(`walking drill ${d}: at the door`, rd2);
          const p = rd2.prompts.find((x) => /go in|in to|office|enter|door/i.test(x.text)) || rd2.prompts[0];
          const s0 = await state(g);
          if (p) { const r = await pressNamed(g, device, p.key); await tick(g, 30); const s1 = await state(g); act('the door prompt in Tight rooms goes in', s1.space !== s0.space, { prompt: p, ...r, before: s0.space, after: s1.space }); }
          else act('the door prompt in Tight rooms goes in', false, { why: 'no prompt at the door' });
          await V(`walking drill ${d}: inside`);
        }
        if (/doors/i.test(d)) {
          const p = rd.prompts.find((x) => /pick/i.test(x.text));
          if (p) { const r = await pressNamed(g, device, p.key); await tick(g, 4); const s1 = await state(g); act('the pick prompt opens the pick', s1.pick, { prompt: p, ...r }); await V(`walking drill ${d}: the pick`); await back(g, device); if ((await state(g)).pick) { if (device === 'pad') await padTap(g, 'PadB'); else await keyTap(g, 'Tab'); } }
          else act('the pick prompt opens the pick', false, { why: 'no Pick which prompt', prompts: rd.prompts });
        }
        if (/re-?centre/i.test(d)) {
          // the cue names the re-centre's control: press it after the camera is turned away
          await stick(g, 'R', 1, 0, 40);
          const before = await g.page.evaluate(() => { const L = window.LEDGER; return Math.abs(((L.cam.yaw - L.G.tom.ang + Math.PI * 3) % (Math.PI * 2)) - Math.PI); });
          const rdc = await readPage(g.page);
          const m = rdc.banner.match(/(?:press|tap)\s+(\S+)\s+to re-?centre/i) || rdc.banner.match(/re-?centre\s*\(?([^)\s]+)\)?/i);
          const chip = await g.page.evaluate(() => { const b = document.getElementById('labbar'); const k = b && b.querySelector('kbd,[data-door="key"]'); return k ? k.innerText.trim() : null; });
          const name = chip && !/reset/i.test(rdc.banner.slice(0, rdc.banner.indexOf(chip))) ? chip : m ? m[1] : null;
          const r = name ? await pressNamed(g, device, name) : { pressed: false };
          await tick(g, 90);
          const after = await g.page.evaluate(() => { const L = window.LEDGER; return Math.abs(((L.cam.yaw - L.G.tom.ang + Math.PI * 3) % (Math.PI * 2)) - Math.PI); });
          act('the re-centre the cue names swings the camera behind him', r.pressed && after < before * 0.5, { banner: rdc.banner.slice(0, 160), name, ...r, before: +before.toFixed(2), after: +after.toFixed(2) });
        }
        // the drill's pause (Options or Esc) and its page
        if (device === 'pad') await padTap(g, 'PadStart'); else await keyTap(g, 'Escape');
        await V(`walking drill ${d}: paused`);
        await choose(g, /leave the lab/i, device, 12);
      });
    }
    // the Driving yard: in the cab, out, in again, the six drills
    await tryStep('driving yard', async () => {
      await toTitle(g, device);
      if (!(await fromTitle(g, device, /^Labs$/, exact('Driving yard')))) throw new Error('no Driving yard');
      await until(g, async () => (await state(g)).inCar, 300);
      await tick(g, 60);
      const rd = await V('Driving yard: in the cab');
      const out = rd.prompts.find((x) => /get out/i.test(x.text));
      if (out) { const r = await pressNamed(g, device, out.key); const s1 = await until(g, async () => { const s = await state(g); return !s.inCar ? s : null; }, 200); act('the Get out prompt gets him out', !!s1, { prompt: out, ...r }); }
      else act('the Get out prompt gets him out', false, { why: 'no Get out prompt at rest', prompts: rd.prompts });
      await tick(g, 30);
      const rd2 = await V('Driving yard: on foot by the cab');
      const inn = rd2.prompts.find((x) => /get in/i.test(x.text));
      if (inn) { const r = await pressNamed(g, device, inn.key); const s1 = await until(g, async () => { const s = await state(g); return s.inCar ? s : null; }, 300); act('the Get in prompt gets him in', !!s1, { prompt: inn, ...r }); }
      else act('the Get in prompt gets him in', false, { why: 'no Get in prompt by the cab', prompts: rd2.prompts });
      await tick(g, 30);
      if (device === 'pad') await padTap(g, 'PadLB'); else await keyTap(g, 'Tab');
      await V('Driving yard: the six drills');
      await back(g, device);
      if (device === 'pad') await padTap(g, 'PadStart'); else await keyTap(g, 'Escape');
      await V('Driving yard: paused');
      await back(g, device);
    });
    for (const d of DRIVE_DRILLS) {
      await tryStep('drive drill ' + d, async () => {
        await toTitle(g, device);
        if (!(await fromTitle(g, device, /^Labs$/, exact('Driving yard')))) throw new Error('no Driving yard');
        await until(g, async () => (await state(g)).inCar, 300);
        if (device === 'pad') await padTap(g, 'PadLB'); else await keyTap(g, 'Tab');
        if (!(await choose(g, exact(d), device))) throw new Error('no drill ' + d);
        await tick(g, 30);
        const rd = await V(`driving drill ${d}`);
        if (/corners/i.test(d) && device === 'pad') act('a hold reads as a hold: the Corners cue says hold R2', /hold R2/.test(rd.banner), { banner: rd.banner.slice(0, 160) });
        if (/corners/i.test(d)) {
          // the banner's Reset, pressed after driving a little, puts the cab back at the drill's start
          const s0 = await state(g);
          if (device === 'pad') { await g.door.press({ device: 'pad', control: 'PadRT', action: 'down' }); await tick(g, 90); await g.door.press({ device: 'pad', control: 'PadRT', action: 'up' }); }
          else { await g.door.press({ device: 'keyboard', control: 'KeyW', action: 'down' }); await tick(g, 90); await g.door.press({ device: 'keyboard', control: 'KeyW', action: 'up' }); }
          const s1 = await state(g);
          const rs = await bannerReset(g);
          const r = rs && rs.name ? await pressNamed(g, device, rs.name) : { pressed: false };
          await tick(g, 20);
          const s2 = await state(g);
          const moved = s1.car && s0.car ? Math.hypot(s1.car.x - s0.car.x, s1.car.z - s0.car.z) : null;
          const back0 = s2.car && s0.car ? Math.hypot(s2.car.x - s0.car.x, s2.car.z - s0.car.z) : null;
          act('the banner\'s Reset puts the cab back', r.pressed && moved > 2 && back0 < 1, { reset: rs, ...r, movedM: moved && +moved.toFixed(2), fromStartAfterM: back0 && +back0.toFixed(2) });
        }
      });
    }
    // the street: New game, the letter, the street's prompts, pause, a person, talk, the Ledger, a fight
    await tryStep('street', async () => {
      await toTitle(g, device);
      if (!(await choose(g, /^New game$/, device))) throw new Error('no New game');
      await tick(g, 60);
      await until(g, async () => (await state(g)).modal === 'dialog', 600);
      await V('the opening letter');
      for (let i = 0; i < 40; i++) { const s = await state(g); if (s.phase === 'play' && !s.modal) break; if (device === 'pad') await padTap(g, 'PadA'); else await keyTap(g, 'Enter'); await tick(g, 20); }
      await tick(g, 10);
      const skipped = await pastOpening(g, device);
      if (skipped === false) await act('opening shot skipped', false, { device });
      await tick(g, 30);
      await V('the street on arrival');
      if (device === 'pad') await padTap(g, 'PadStart'); else await keyTap(g, 'Escape');
      await V('pause');
      if (await choose(g, /^Settings$/, device, 16)) { await V('pause: Settings'); await back(g, device); }
      await back(g, device);
      if ((await state(g)).modal) await back(g, device);
    });
    let who = null;
    await tryStep('a person in the street', async () => {
      who = await g.page.evaluate(() => {
        const L = window.LEDGER, G = L.G, t = G.tom;
        const P = G.named.filter((p) => p.space === 'street' && !p.gone && !p.keeper && !p.talking).sort((a, b) => Math.hypot(a.x - t.x, a.z - t.z) - Math.hypot(b.x - t.x, b.z - t.z))[0];
        if (!P) return null;
        t.x = P.x + 1.1; t.z = P.z; t.ang = Math.atan2(P.x - t.x, P.z - t.z); L.cam.yaw = t.ang; if (L.snapCam) L.snapCam();
        P.ang = Math.atan2(t.x - P.x, t.z - P.z);
        return P.id;
      });
      if (!who) throw new Error('nobody in the street');
      await tick(g, 20);
      const rd = await V('beside a person in the street');
      const tp = rd.prompts.find((x) => /talk|word|ask/i.test(x.text));
      if (tp) {
        const r = await pressNamed(g, device, tp.key);
        const s1 = await until(g, async () => { const s = await state(g); return s.modal === 'talk' || s.modal === 'dialog' ? s : null; }, 60, 2);
        act('the talk prompt opens a talk', !!s1, { prompt: tp, ...r });
        if (s1 && s1.modal === 'dialog') { await V('a written line in the street'); for (let i = 0; i < 20 && (await state(g)).modal === 'dialog'; i++) { if (device === 'pad') await padTap(g, 'PadA'); else await keyTap(g, 'Enter'); await tick(g, 20); } }
        if ((await state(g)).modal === 'talk') {
          const rt = await V('a talk');
          const leave = await g.page.evaluate(() => { const h = document.getElementById('thint'); return h ? h.innerText : ''; });
          const m = (rt.chips || []).length ? null : null; // the talk's own help line names its controls (below)
          const lv = await g.page.evaluate(() => { const box = document.getElementById('talk'); if (!box) return null; for (const el of box.querySelectorAll('kbd,[data-door="key"]')) { const after = (el.nextSibling && el.nextSibling.textContent || '') + ' ' + (el.parentElement ? el.parentElement.innerText : ''); if (/leave|bye|go/i.test(after.slice(0, 40))) return el.innerText.trim(); } return null; });
          const named = lv || ((leave.match(/(\S+)[:\s]+(?:leave|walk away|goodbye)/i) || [])[1]) || null;
          const r2 = named ? await pressNamed(g, device, named) : { pressed: false };
          await tick(g, 40);
          act('the talk help names Leave and its control leaves', r2.pressed && (await state(g)).modal !== 'talk', { help: leave.slice(0, 160), named, ...r2 });
          if ((await state(g)).modal === 'talk') { await g.page.evaluate(() => { const b = document.getElementById('tbye'); if (b) b.click(); }); await tick(g, 40); }
        }
      } else act('the talk prompt opens a talk', false, { why: 'no talk prompt beside a person', prompts: rd.prompts });
    });
    await tryStep('the Ledger', async () => {
      for (let i = 0; i < 4 && (await state(g)).modal; i++) await back(g, device);
      // the Ledger by the verb book's control on this device (key.ledger: L, D-pad up), as the screen names it
      const s0 = await state(g);
      if (device === 'pad') await padTap(g, 'PadUp'); else await keyTap(g, 'KeyL');
      await tick(g, 6);
      const s1 = await state(g);
      const rd = await V('the Ledger');
      act("the verb book's Ledger control opens the Ledger", !s0.ledger && s1.ledger, { modal: s1.modal });
      const close = await g.page.evaluate(() => { const f = document.querySelector('#ledger .lfoot, .lfoot'); if (!f) return null; const ks = [...f.querySelectorAll('kbd,[data-door="key"]')].map((k) => ({ k: k.innerText.trim(), after: ((k.nextSibling && k.nextSibling.textContent) || '').slice(0, 30) })); return { text: f.innerText, keys: ks }; });
      // the chip whose own words (up to the next chip) say close; else the words before "close" in a typed footer
      const nm = close && ((close.keys.find((x) => /^\W*close/i.test(x.after)) || {}).k || (close.text.match(/(\S+)\s*(?:or \S+)?\s*:?\s*close/i) || [])[1]);
      const r = nm ? await pressNamed(g, device, nm) : { pressed: false };
      await tick(g, 6);
      act('the Ledger names its close control and it closes', r.pressed && !(await state(g)).ledger, { footer: close && close.text.slice(0, 160), named: nm, ...r });
      if ((await state(g)).ledger) await g.page.evaluate(() => window.LEDGER.closeLedger && window.LEDGER.closeLedger());
      await tick(g, 4);
    });
    await tryStep('a fight', async () => {
      for (let i = 0; i < 4 && (await state(g)).modal; i++) await back(g, device);
      if (!who) throw new Error('nobody in the street');
      await g.page.evaluate((id) => { const L = window.LEDGER, G = L.G, t = G.tom, P = G.people[id]; if (!P) return; P.talking = false; t.x = P.x + 1.1; t.z = P.z; t.ang = Math.atan2(P.x - t.x, P.z - t.z); L.cam.yaw = t.ang; if (L.snapCam) L.snapCam(); }, who);
      await tick(g, 20);
      const rd = await V('beside a person, before a front-up');
      const fp = rd.prompts.find((x) => /front up/i.test(x.text));
      if (fp) { const r = await pressNamed(g, device, fp.key); await tick(g, 10); const s = await state(g); act('the Front up prompt fronts him up', s.fight, { prompt: fp, ...r }); }
      else act('the Front up prompt fronts him up', false, { why: 'no Front up prompt beside a person', prompts: rd.prompts });
      if (!(await state(g)).fight) await g.page.evaluate((id) => { const L = window.LEDGER; const P = L.G.people[id]; if (P && L.fight && L.fight.frontUp) L.fight.frontUp(P); }, who); // the test hook's front-up, so the fight's prompts can still be read
      await tick(g, 10);
      const rf = await V('a front-up: the fight prompts');
      // the line names the step up; pressed until the strike rung
      const ctl = async (re) => g.page.evaluate((src) => { const re = new RegExp(src, 'i'); const box = document.getElementById('fight') || document.querySelector('[data-door="fight"]') || document.body; for (const k of box.querySelectorAll('kbd,[data-door="key"]')) { let s = ''; for (let n = k.nextSibling; n && !(n.nodeType === 1 && (n.tagName === 'KBD' || n.dataset && n.dataset.door === 'key')); n = n.nextSibling) s += n.textContent; if (re.test(s)) return k.innerText.trim(); } const m = (box.innerText || '').match(new RegExp('\\[([^\\]]+)\\]\\s*' + src, 'i')); return m ? m[1] : null; }, re.source);
      const up = await ctl(/step up/);
      for (let i = 0; i < 4 && up; i++) { const s = await state(g); if (!s.fight) break; await pressNamed(g, device, up); await tick(g, 30); }
      await V('a fight: the strike rung');
      const off = (await ctl(/break off|walk away|back off/));
      const r = off ? await pressNamed(g, device, off.split('/')[0]) : { pressed: false };
      await tick(g, 30);
      act('the fight names walking away and its control ends it', r.pressed && !(await state(g)).fight, { stepUp: up, off, ...r });
      await V('after the fight');
    });
  } catch (e) {
    await visit('the route (broke)', { lines: [], chips: [], prompts: [], broke: errText(e) });
  } finally {
    await g.close();
  }
}

// O5 and O6: every screen by the DualSense draws no key and no Xbox name, and names its controls the PlayStation way;
// by keys no pad name. O7: each named control does its act (recorded on the pad's route).
export async function screens(dist, seed, device) {
  const per = [], acts = [], broke = [];
  await route(dist, seed, device, async (name, rd) => {
    if (rd.broke) { broke.push({ name, why: rd.broke }); return; }
    const f = screenFaults(rd, device === 'pad' ? 'ps' : 'keys');
    per.push({ name, faults: f.length, first: f.slice(0, 4), chips: rd.chips.slice(0, 8), banner: rd.banner ? rd.banner.slice(0, 140) : undefined });
  }, (name, ok, detail) => acts.push({ name, ok: !!ok, detail }));
  return { per, acts, broke };
}

// ---------- O4: the table ----------
// The verb book's controls table read by position (6.6: A as Cross, B as Circle, X as Square, Y as Triangle, LB as L1,
// RB as R1, LT as L2, RT as R2, View as Create, Menu as Options): the first control each row's pad and keys name.
export const POSITION = { A: 'Cross', B: 'Circle', X: 'Square', Y: 'Triangle', LB: 'L1', RB: 'R1', LT: 'L2', RT: 'R2', View: 'Create', Menu: 'Options', LS: 'L3', RS: 'R3' };
// every control a verb book pad cell names, read by position ("right stick picks, A says" names the right stick and
// Cross); the game's DualSense name for the row must be one of them
export function bookPads(text) {
  const out = [];
  const re = /\b(left stick click|right stick click|left stick|right stick|right-stick|D-pad up|D-pad down|D-pad left|D-pad right|D-pad|LB|RB|LT|RT|View|Menu|[ABXY])\b/g;
  for (const m of String(text || '').matchAll(re)) {
    const w = m[1];
    out.push(w === 'left stick click' ? 'L3' : w === 'right stick click' ? 'R3' : w === 'right-stick' ? 'right stick' : POSITION[w] || w);
  }
  return out;
}
export function o4(dist, seed) {
  return (async () => {
    // a. the verb book itself: every verb reached by a key and a pad button, no two bindings sharing a press in one
    //    context (the build's own checker, production/lane/blueprint/verbs/build_keys.py, on the game's data)
    const py = `import json,sys; sys.path.insert(0, ${JSON.stringify(join(REPO, 'production', 'lane', 'blueprint', 'verbs'))}); import build_keys as b; V=json.load(open(${JSON.stringify(join(REPO, 'data', 'verbs.json'))})); print(json.dumps([[ok,m] for ok,m in b.faults(V)]))`;
    const r = spawnSync('python3', ['-c', py], { encoding: 'utf8' });
    let book = [];
    try { book = JSON.parse(r.stdout); } catch (e) { book = [[false, 'the checker did not run: ' + String(r.stderr).slice(0, 200)]]; }
    const bookFaults = book.filter(([ok]) => !ok).map(([, m]) => m);
    // b. the game's one table: built from that book, each row with its key and pad, named per device; and every act
    //    the game binds is a row of it with both
    const V = data('verbs.json');
    const g = await open(dist, seed, 'o4');
    let game = null;
    try {
      await tick(g, 10);
      game = await g.page.evaluate(() => {
        const L = window.LEDGER, C = L && L.controls;
        if (!C || typeof C.name !== 'function' || !Array.isArray(C.rows)) return { missing: true };
        return {
          rows: C.rows.map((r) => ({ id: r.id, ps: C.name(r.id, 'ps'), other: C.name(r.id, 'other'), keys: C.name(r.id, 'keys') })),
          acts: (C.bound ? C.bound() : []).map((a) => ({ ...a })),
        };
      });
    } catch (e) { game = { error: errText(e) }; } finally { await g.close(); }
    const tableFaults = [];
    if (!game || game.missing || game.error) tableFaults.push(game && game.error ? game.error : 'the game has no one control table (window.LEDGER.controls with rows and name(id, device))');
    else {
      for (const row of V.controls.rows) {
        const gr = game.rows.find((x) => x.id === row.id);
        if (!gr) { tableFaults.push(`${row.id}: not in the game's table`); continue; }
        const wants = bookPads(row.pad);
        const same = (w) => String(gr.ps || '').toLowerCase().includes(w.toLowerCase()) || (PS_TO_DOOR[gr.ps] && PS_TO_DOOR[gr.ps] === PS_TO_DOOR[w]);
        if (wants.length && !wants.some(same)) tableFaults.push(`${row.id}: the DualSense name "${gr.ps}" is not the book's ${row.pad} read by position (${wants.join(', ')})`);
        if (!gr.keys) tableFaults.push(`${row.id}: no key name`);
        if (hits(String(gr.ps || ''), XBOX_WORDS).length || /^(?:A|B|X|Y|LB|RB|LT|RT|View|Menu)$/.test(gr.ps || '')) tableFaults.push(`${row.id}: an Xbox name on the DualSense (${gr.ps})`);
      }
      const seen = {};
      for (const a of game.acts || []) {
        if (!a.key || a.pad == null) tableFaults.push(`the act ${a.act} (${a.context}): no ${!a.key ? 'key' : 'pad button'}`);
        if (!a.row || !V.controls.rows.some((x) => x.id === a.row)) tableFaults.push(`the act ${a.act} (${a.context}): not from a row of the verb book (${a.row})`);
        for (const dev of ['key', 'pad']) {
          const sig = `${a.context}|${dev}|${a[dev]}|${a.hold ? 'hold' : 'tap'}`;
          if (a[dev] != null && seen[sig] && seen[sig] !== a.act) tableFaults.push(`two acts on one ${dev} in ${a.context}: ${seen[sig]} and ${a.act} (${a[dev]})`);
          seen[sig] = a.act;
        }
      }
      if (!(game.acts || []).length) tableFaults.push('the table lists no bound acts (bound())');
    }
    return { pass: !bookFaults.length && !tableFaults.length, bookFaults, tableFaults: tableFaults.slice(0, 20), tableFaultCount: tableFaults.length, rows: game && game.rows ? game.rows.length : 0, acts: game && game.acts ? game.acts.length : 0 };
  })();
}

// ---------- O8: the switch both ways, by the next frame ----------
export async function o8(dist, seed) {
  const g = await open(dist, seed, 'o8');
  const rec = { steps: [] };
  const look = async (name, want) => {
    const rd = await readPage(g.page);
    const f = screenFaults(rd, want);
    const named = rd.chips.length + (rd.banner ? 1 : 0);
    rec.steps.push({ name, want, faults: f.length, first: f.slice(0, 3), chips: rd.chips.slice(0, 6), banner: rd.banner.slice(0, 120) });
    return f.length === 0 && named > 0;
  };
  try {
    const mod = await import(join(REPO, 'test', 'drivers', 'lab-driving', 'cab.mjs'));
    await mod.start(g.door, { seed });
    await tick(g, 90);
    const oks = [];
    // keys in hand (the driver's own keys); then a pad stick held: the very next frame
    await keyTap(g, 'ShiftLeft');
    oks.push(await look('keys, in the cab', 'keys'));
    await g.door.press({ device: 'pad', control: 'PadStickR', action: 'down', stick: { x: 0.6, y: 0 } });
    await tick(g, 1);
    oks.push(await look('the pad: the next frame, prompt and banner', 'ps'));
    await g.door.press({ device: 'pad', control: 'PadStickR', action: 'up' });
    await g.door.press({ device: 'keyboard', control: 'ShiftLeft', action: 'down' });
    await tick(g, 1);
    oks.push(await look('a key: the next frame', 'keys'));
    await g.door.press({ device: 'keyboard', control: 'ShiftLeft', action: 'up' });
    // a panel open (the yard's drill list): the pad, then the mouse
    await keyTap(g, 'Tab');
    await tick(g, 2);
    await g.door.press({ device: 'pad', control: 'PadStickR', action: 'down', stick: { x: 0.6, y: 0 } });
    await tick(g, 1);
    oks.push(await look('the pad with the drill list open', 'ps'));
    await g.door.press({ device: 'pad', control: 'PadStickR', action: 'up' });
    await g.page.mouse.move(300, 300); await g.page.mouse.move(340, 320);
    await tick(g, 1);
    oks.push(await look('the mouse with the drill list open: the next frame', 'keys'));
    rec.pass = oks.every(Boolean);
  } catch (e) { rec.pass = false; rec.why = errText(e); } finally { await g.close(); }
  return rec;
}

// ---------- O9: which pad: a DualSense, Sony or vendor 054c shows PlayStation names; another the verb book's ----------
const FAKE_PAD = join(HERE, 'fakepad.js');
export async function o9(dist, seed) {
  const ids = [
    { id: 'DualSense Wireless Controller (STANDARD GAMEPAD Vendor: 054c Product: 0ce6)', want: 'ps' },
    { id: 'Wireless Controller (STANDARD GAMEPAD Vendor: 054c Product: 09cc)', want: 'ps' },
    { id: '054c-0ce6-Sony Interactive Entertainment Wireless Controller', want: 'ps' },
    { id: 'Xbox Wireless Controller (STANDARD GAMEPAD Vendor: 045e Product: 0b13)', want: 'other' },
  ];
  const per = [];
  for (const p of ids) {
    const g = await open(dist, seed, 'o9', { extra: [FAKE_PAD] });
    try {
      const mod = await import(join(REPO, 'test', 'drivers', 'lab-driving', 'cab.mjs'));
      await mod.start(g.door, { seed });
      await tick(g, 90);
      await g.page.evaluate((id) => { window.__fakePad.connect(id); window.__fakePad.axes[2] = 0.6; }, p.id);
      await tick(g, 2);
      await g.page.evaluate(() => { window.__fakePad.axes[2] = 0; });
      await tick(g, 2);
      const rd = await readPage(g.page);
      const f = screenFaults(rd, p.want);
      const outChip = (rd.prompts.find((x) => /get out/i.test(x.text)) || {}).key || null;
      const wantChip = p.want === 'ps' ? ['\u25b3', 'Triangle'] : ['Y'];
      per.push({ id: p.id, want: p.want, chips: rd.chips.slice(0, 6), banner: rd.banner.slice(0, 120), getOut: outChip, faults: f.length, first: f.slice(0, 3), pass: f.length === 0 && wantChip.includes(outChip) });
    } catch (e) { per.push({ id: p.id, pass: false, why: errText(e) }); } finally { await g.close(); }
  }
  return { pass: per.every((x) => x.pass), per };
}

// ---------- O10: every menu, box and setting by pad alone, Settings included ----------
export async function o10(dist, seed) {
  const g = await open(dist, seed, 'o10');
  const rec = { title: {}, pause: {} };
  // walks every control of the open page by the D-pad; changes each setting by the pad; returns what moved
  const walkSettings = async () => {
    const res = { controls: 0, reached: 0, changed: 0, unchanged: [] };
    const list = await g.page.evaluate(() => [...document.querySelectorAll('#book input, #book select')].filter((e) => e.offsetParent !== null).map((e) => e.dataset.set || e.name || e.id));
    res.controls = list.length;
    const done = new Set();
    for (let n = 0; n < list.length * 3 + 10 && done.size < list.length; n++) {
      const a = await g.page.evaluate(() => { const e = document.activeElement; return e && (e.tagName === 'INPUT' || e.tagName === 'SELECT') ? { k: e.dataset.set || e.name || e.id, type: e.type, v: e.type === 'checkbox' ? e.checked : e.value } : null; });
      if (a && !done.has(a.k)) {
        done.add(a.k);
        const before = await g.page.evaluate((k) => JSON.stringify(window.LEDGER.G.settings[k]), a.k);
        if (a.type === 'checkbox') await padTap(g, 'PadA'); else await padTap(g, 'PadRight');
        let after = await g.page.evaluate((k) => JSON.stringify(window.LEDGER.G.settings[k]), a.k);
        let back = 'PadLeft';
        if (after === before && a.type !== 'checkbox') { await padTap(g, 'PadLeft'); back = 'PadRight'; after = await g.page.evaluate((k) => JSON.stringify(window.LEDGER.G.settings[k]), a.k); }
        if (after !== before) res.changed++; else res.unchanged.push(a.k);
        // put it back as it was, by the pad, so the next steps see the game as it began
        if (after !== before) { if (a.type === 'checkbox') await padTap(g, 'PadA'); else await padTap(g, back); }
      }
      await padTap(g, 'PadDown');
    }
    res.reached = done.size;
    return res;
  };
  try {
    await tick(g, 30);
    await padNudge(g);
    rec.title.settingsOpened = await choose(g, /^Settings$/, 'pad');
    if (rec.title.settingsOpened) {
      rec.title.settings = await walkSettings();
      await back(g, 'pad');
      rec.title.backToTitle = (await state(g)).phase === 'title' && !(await state(g)).modal;
      if (!rec.title.backToTitle) { await back(g, 'pad'); }
    }
    rec.title.credits = (await choose(g, /^Credits$/, 'pad')) && !!(await state(g)).modal;
    await back(g, 'pad');
    rec.title.creditsBack = !(await state(g)).modal;
    // in play: New game by the pad, the letter read on by Cross, Options pauses, Settings from pause, Save, Resume
    rec.pause.newGame = await choose(g, /^New game$/, 'pad');
    await until(g, async () => (await state(g)).modal === 'dialog', 600);
    for (let i = 0; i < 40; i++) { const s = await state(g); if (s.phase === 'play' && !s.modal) break; await padTap(g, 'PadA'); await tick(g, 20); }
    rec.pause.openingSkipped = await pastOpening(g, 'pad');
    rec.pause.playing = (await state(g)).phase === 'play';
    await padTap(g, 'PadStart');
    rec.pause.paused = (await state(g)).modal === 'pause';
    const items = await g.page.evaluate(() => [...document.querySelectorAll('#book button, #book [data-act]')].filter((e) => e.offsetParent !== null).map((e) => e.textContent.replace(/\s+/g, ' ').trim()));
    const reached = new Set();
    for (let i = 0; i < items.length + 2; i++) { const a = await g.page.evaluate(() => (document.activeElement && document.activeElement.textContent || '').replace(/\s+/g, ' ').trim()); if (a) reached.add(a); await padTap(g, 'PadDown'); }
    rec.pause.items = items.length; rec.pause.reached = items.filter((t) => reached.has(t)).length;
    rec.pause.settingsOpened = await choose(g, /^Settings$/, 'pad');
    if (rec.pause.settingsOpened) { rec.pause.settings = await walkSettings(); await back(g, 'pad'); }
    rec.pause.backAtPause = (await state(g)).modal === 'pause';
    rec.pause.saveOpened = await choose(g, /^Save game$/, 'pad');
    if (rec.pause.saveOpened) {
      await padTap(g, 'PadDown'); await padTap(g, 'PadA'); await tick(g, 10);
      rec.pause.saved = await g.page.evaluate(() => /saved/i.test(document.getElementById('book').innerText));
      await back(g, 'pad');
    }
    for (let i = 0; i < 3 && (await state(g)).modal && (await state(g)).modal !== 'pause'; i++) await back(g, 'pad');
    await back(g, 'pad');
    rec.pause.resumed = !(await state(g)).modal;
    const t = rec.title, p = rec.pause;
    const settingsOk = (s) => s && s.controls > 0 && s.reached === s.controls && s.unchanged.length === 0;
    rec.pass = !!(t.settingsOpened && settingsOk(t.settings) && t.backToTitle && t.credits && t.creditsBack && p.newGame && p.openingSkipped !== false && p.playing && p.paused && p.items && p.reached === p.items && p.settingsOpened && settingsOk(p.settings) && p.backAtPause && p.saveOpened && p.saved && p.resumed);
  } catch (e) { rec.pass = false; rec.why = errText(e); } finally { await g.close(); }
  return rec;
}

// ---------- O11: the title shows only what a player needs ----------
export const TITLE_WANT = /^(?:Continue[^]*\n)?New game\n(?:Load game\n|Load\n)?Labs\nSettings\nCredits\nQuit$/;
export const LEFT_THE_GAME = ['How the town watches', 'Subtitles', 'Design notes', 'Source and files'];
export async function o11(dist, seed) {
  const g = await open(dist, seed, 'o11');
  const rec = {};
  const items = () => g.page.evaluate(() => [...document.querySelectorAll('#tmenu button')].filter((b) => b.offsetParent !== null && !b.classList.contains('offer')).map((b) => b.textContent.replace(/\s+/g, ' ').trim()));
  try {
    await tick(g, 30);
    rec.fresh = await items();
    // with a save: New game by keys, the letter, a save from the pause menu, back to the title
    await choose(g, /^New game$/, 'keys');
    await until(g, async () => (await state(g)).modal === 'dialog', 600);
    for (let i = 0; i < 40; i++) { const s = await state(g); if (s.phase === 'play' && !s.modal) break; await keyTap(g, 'Enter'); await tick(g, 20); }
    await pastOpening(g, 'keys');
    await keyTap(g, 'Escape');
    rec.pauseItems = await g.page.evaluate(() => [...document.querySelectorAll('#book button')].filter((b) => b.offsetParent !== null).map((b) => b.textContent.replace(/\s+/g, ' ').trim()));
    if (await choose(g, /^Save game$/, 'keys')) { await keyTap(g, 'ArrowDown'); await keyTap(g, 'Enter'); await tick(g, 10); await keyTap(g, 'Escape'); }
    await tick(g, 4);
    if ((await state(g)).modal !== 'pause') await keyTap(g, 'Escape');
    await choose(g, /quit to the title|save and quit/i, 'keys');
    await tick(g, 4);
    if ((await state(g)).modal) { await choose(g, /^yes|quit/i, 'keys'); }
    await until(g, async () => (await state(g)).phase === 'title', 300);
    await tick(g, 30);
    rec.saved = await items();
    const bundle = readFileSync(join(dist, 'ledger.js'), 'utf8');
    rec.bundleHas = ['Design notes', 'Source and files', 'titlehow', 'titlenotes', 'titlefiles'].filter((s) => bundle.includes(s));
    const ok = (list) => TITLE_WANT.test(list.join('\n'));
    rec.leftInMenus = LEFT_THE_GAME.filter((w) => [...rec.fresh, ...rec.saved, ...(rec.pauseItems || [])].some((t) => t.startsWith(w)));
    rec.pass = ok(rec.fresh) && ok(rec.saved) && rec.saved.some((t) => /^Continue/.test(t)) && rec.saved.some((t) => /^Load/.test(t)) && !rec.leftInMenus.length && !rec.bundleHas.length;
  } catch (e) { rec.pass = false; rec.why = errText(e); } finally { await g.close(); }
  return rec;
}

// ---------- the sweeps of src/ and data/ (O12, O13) ----------
const walk = (dir) => readdirSync(dir).flatMap((n) => { const p = join(dir, n); return statSync(p).isDirectory() ? walk(p) : [p]; });
// O12: no dots between words, no em or en dashes, none of the humanizer skill's AI words, in any file of src/ or data/
// (the brief's own count: 94 dots and 17 "quietly" in src/ and data/ on the opening day). The lists are the owner's
// never-say lines (checks/*.txt), word for word.
export const TELLS = [
  [/\u00b7/g, 'a dot between words'],
  [/[\u2014\u2013]| -- /g, 'an em or en dash'],
  [/\b(?:delve|tapestry|testament|pivotal|vibrant|nestled|showcas\w*|meticulous\w*|intricate|bolstered|garner\w*|underscor\w*|interplay|quietly)\b/gi, 'an AI word'],
];
const TEXT_FILE = /\.(?:js|mjs|json|html|css|txt|md|svg)$/i;
// the town simulation's files pinned byte for byte by A2's goldens (test/oracles/A2/o3-town-goldens.mjs): a copy of
// production/specs and the C# port, never drawn (a cast note, an error message), and not B3b's to change
const PINNED = (() => {
  try { return new Set([...readFileSync(join(REPO, 'test', 'oracles', 'A2', 'o3-town-goldens.mjs'), 'utf8').matchAll(/\['(src\/[^']+)', '[0-9a-f]{64}'\]/g)].map((m) => m[1])); } catch { return new Set(); }
})();
export function o12() {
  const files = [...walk(join(REPO, 'src')), ...walk(join(REPO, 'data'))].filter((p) => TEXT_FILE.test(p) && !PINNED.has(relative(REPO, p)));
  const found = {};
  let total = 0;
  for (const f of files) {
    const t = readFileSync(f, 'utf8');
    for (const [re, why] of TELLS) {
      const m = t.match(re);
      if (m) { total += m.length; (found[why] = found[why] || []).push(`${relative(REPO, f)} ${m.length}`); }
    }
  }
  return { pass: total === 0, total, found };
}
// O13: no control name typed by hand into a text a player can see. Read: every string and template literal of src/'s
// scripts (acorn), every string of data/'s files but the verb book itself (data/verbs.json, the one home of every
// binding, and ui-text.json's key table built from it) and the fields that are never drawn (src, source, sources,
// about, note, notes, open_points, chosen_note). Exempt: the one table's own module (src/controls.js) and the pad
// check's glyphs (data/labs.json pad_check), which are the names themselves.
const NOT_DRAWN = new Set(['src', 'source', 'sources', 'about', 'note', 'notes', 'open_points', 'chosen_note', 'precedence', 'key', 'pad', 'code', 'pattern']);
const TYPED = [
  [/\b(?:press|hold|tap)\s+(?:[A-Z0-9]|Space|Shift|Enter|Esc|Escape|Tab|Backspace|F\d{1,2})\b/, 'a key to press or hold'],
  [/\[[A-Za-z0-9][A-Za-z0-9/]{0,6}\]/, 'a key in brackets'],
  // a key by its name, said as a control: followed by a colon, a comma, a bracket or the end, or by a word that
  // says what it does ("Esc pauses", "Tab to shut"); not the English word ("Shift. You're stood on my berth.",
  // "Shift manager", "Enter kerb mass")
  [/(?:^|[\s(])(?:Tab|Enter|Esc|Backspace|Shift|Space|F2|F9)(?=[:,)]|\s*$|\s\(|\s(?:to|and|or|held|again|then|key|pauses|opens|closes|shuts|runs|says|leaves|unfolds|folds|picks|chooses)\b)/, 'a key by name'],
  [/\b(?:Up, Down|Left, Right|arrow keys|left mouse|right mouse|the mouse)\b/, 'the arrows or the mouse'],
  [/\bpad\s+(?:[ABXY]|LB|RB|LT|RT|View|Menu)\b/i, 'a pad button by its Xbox name'],
  [/\b(?:RT|LT|RB|LB)\b(?!-)/, 'an Xbox trigger or bumper'], // not a reference such as RT-16
  [/\b(?:press|hold|tap)\s+(?:Cross|Circle|Square|Triangle|L1|R1|L2|R2|L3|R3|Options|Create)\b/i, 'a PlayStation button typed in'],
  [/[\u2715\u25cb\u25a1\u25b3]/, 'a PlayStation glyph typed in'],
];
export async function o13() {
  const { createRequire } = await import('node:module');
  const require = createRequire(import.meta.url);
  const acorn = require(join(REPO, 'node_modules', 'acorn'));
  const found = [];
  // a shader is not text: its strings are set apart
  const check = (where, s) => { if (!/\s/.test(s) || /\buniform\s|#include\s|\bvoid main\b/.test(s)) return; for (const [re, why] of TYPED) if (re.test(s)) { found.push({ where, why, words: s.replace(/\s+/g, ' ').slice(0, 120) }); break; } };
  // only the scripts the game is built from: every module reached by import from src/main.js (build.mjs's entry); a
  // file nothing imports is never drawn
  const asts = new Map();
  const parse = (f) => {
    if (!asts.has(f)) { try { asts.set(f, acorn.parse(readFileSync(f, 'utf8'), { ecmaVersion: 'latest', sourceType: 'module', allowHashBang: true, locations: true })); } catch (e) { asts.set(f, e); } }
    return asts.get(f);
  };
  const reached = new Set();
  const reach = (f) => {
    if (reached.has(f) || !existsSync(f)) return;
    reached.add(f);
    const ast = parse(f);
    if (ast instanceof Error) return;
    const deps = [];
    const visit = (n) => {
      if (!n || typeof n.type !== 'string') return;
      if (/^(?:Import|ExportAll|ExportNamed)Declaration$/.test(n.type) && n.source) deps.push(n.source.value);
      if (n.type === 'ImportExpression' && n.source && n.source.type === 'Literal') deps.push(n.source.value);
      for (const k in n) { const v = n[k]; if (Array.isArray(v)) v.forEach(visit); else if (v && typeof v === 'object' && typeof v.type === 'string') visit(v); }
    };
    visit(ast);
    for (const d of deps) if (typeof d === 'string' && d.startsWith('.') && /\.(?:js|mjs)$/.test(d)) reach(join(dirname(f), d));
  };
  reach(join(REPO, 'src', 'main.js'));
  for (const f of walk(join(REPO, 'src')).filter((p) => /\.(?:js|mjs)$/.test(p) && reached.has(p))) {
    const rel = relative(REPO, f);
    if (/(^|\/)controls\.js$/.test(rel)) continue;
    const ast = parse(f);
    if (ast instanceof Error) { found.push({ where: rel, why: 'could not be read: ' + errText(ast) }); continue; }
    const visit = (n) => {
      if (!n || typeof n.type !== 'string') return;
      if (n.type === 'Literal' && typeof n.value === 'string') check(`${rel}:${n.loc ? n.loc.start.line : n.start}`, n.value);
      if (n.type === 'TemplateElement') check(`${rel}@${n.start}`, n.value.cooked || n.value.raw);
      for (const k in n) { const v = n[k]; if (k === 'parent') continue; if (Array.isArray(v)) v.forEach(visit); else if (v && typeof v === 'object' && typeof v.type === 'string') visit(v); }
    };
    visit(ast);
  }
  const walkJson = (where, v, key) => {
    if (NOT_DRAWN.has(key) || /_note$/.test(key || '')) return; // a maker's note beside a value is not drawn
    if (typeof v === 'string') check(where, v);
    else if (Array.isArray(v)) v.forEach((x, i) => walkJson(`${where}[${i}]`, x, key));
    else if (v && typeof v === 'object') for (const k of Object.keys(v)) walkJson(`${where}.${k}`, v[k], k);
  };
  for (const f of walk(join(REPO, 'data')).filter((p) => /\.json$/.test(p))) {
    const rel = relative(REPO, f);
    if (rel === 'data/verbs.json') continue;
    let j; try { j = JSON.parse(readFileSync(f, 'utf8')); } catch (e) { continue; }
    // the key table is the verb book's copy; a setting about the mouse itself (its speed, its up and down) names the
    // device, not an act's control
    if (rel === 'data/ui-text.json') { j = { ...j }; delete j.keys; j.accessibility = { ...j.accessibility, options: (j.accessibility.options || []).filter((o) => !/mouse/.test(o.id || '')) }; }
    if (rel === 'data/labs.json') { j = { ...j }; delete j.pad_check; }
    walkJson(rel, j, '');
  }
  return { pass: found.length === 0, count: found.length, first: found.slice(0, 25), all: found };
}
export { KEY_WORDS, XBOX_WORDS, PAD_WORDS, PS_CHIP, VERB_BOOK_CHIP };
