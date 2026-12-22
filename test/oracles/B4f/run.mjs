// B4f oracles: node test/oracles/B4f/run.mjs DIST [--out RESULT.json] [--seed N] [--only O1,O3]
// The labs mended from his own play. Each oracle names its line of STAGE-1-PROMPT heading 5 B4f's Finish; README.md has
// the table. Played by pad and by keys through the frozen player's sessions (harness/playtest/lib), stepped clock.
import { writeFileSync, mkdtempSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Session, serve, openBrowser } from '../../../harness/playtest/lib/session.mjs';
import { loadData, solids } from '../../../harness/playtest/lib/edges.mjs';
import { enterYard, enterDrill, getOut, walkTo, walkDir, setResets } from '../../../harness/playtest/lib/checklist.mjs';

const REPO = join(dirname(fileURLToPath(import.meta.url)), '..', '..', '..');
const args = process.argv.slice(2), arg = (n) => (args.includes(n) ? args[args.indexOf(n) + 1] : null);
const dist = args[0]; if (!dist || dist.startsWith('--')) { console.error('usage: run.mjs DIST [--out R.json] [--seed N] [--only O1,O3]'); process.exit(2); }
const seeds = arg('--seed') ? [Number(arg('--seed'))] : [1990, 20261207], only = arg('--only') ? arg('--only').split(',') : null;
const { MAP, LABS } = loadData(REPO); setResets(LABS);
const logs = mkdtempSync(join(tmpdir(), 'ledger-oracles-B4f-')), YARD = LABS.drive_yard;
const DEVICES = ['pad', 'keys'], G = (s, f, a) => s.page.evaluate(f, a), r2 = (v) => +(+v).toFixed(2);
const browser = await openBrowser(), server = await serve(dist);

// at most three games at once (B4F_AT_ONCE): a page of the town takes about 1 GB
let free = Number(process.env.B4F_AT_ONCE || 3); const line_ = [];
async function play(seed, name, fn) {
  if (free > 0) free--; else await new Promise((ok) => line_.push(ok));
  try { return await playNow(seed, name, fn); } finally { if (line_.length) line_.shift()(); else free++; }
}
async function playNow(seed, name, fn) {
  const s = await Session.open({ browser, server, src: REPO, seed, logDir: logs, name: `${name}-${seed}`, lab: 'drive', solids: solids(MAP), renderEvery: 1e9 });
  try { const r = await fn(s); r.faults = await G(s, () => ((window.LEDGER.game && window.LEDGER.game.faults) || []).slice(0, 3)); r.pageErrors = s.consoleErrors.slice(0, 3); return r; }
  catch (e) { return { pass: false, why: 'the play broke: ' + String((e && e.message) || e).slice(0, 300) }; } finally { await s.close(); }
}
const down = (s, d, pad, key) => (d === 'pad' ? s.padDown(pad) : s.key(key, 'down')), up = (s, d, pad, key) => (d === 'pad' ? s.padUp(pad) : s.key(key, 'up'));
const fwd = (s, d, on) => (d === 'pad' ? s.stick('L', 0, on ? 1 : 0) : s.key('KeyW', on ? 'down' : 'up'));
const words = (s) => s.readout().then((r) => r.prompts || []);
const CHIP = { '✕': 'PadA', '○': 'PadB', '□': 'PadX', '△': 'PadY', L1: 'PadLB', R1: 'PadRB', L2: 'PadLT', R2: 'PadRT', L3: 'PadLS', R3: 'PadRS' };
// presses the control a prompt names, as a player reads it
async function take(s, d, prompt) {
  const c = (/^\[(.+?)\]/.exec(prompt || '') || [])[1]; if (!c) return false;
  if (d === 'pad') { if (!CHIP[c]) return false; await s.padTap(CHIP[c]); } else await s.tap(/^[A-Z]$/.test(c) ? 'Key' + c : c);
  return true;
}
const footInYard = async (s, d) => { await enterYard(s, d === 'pad' ? 'pad' : 'keyboard'); await s.ticks(30); const o = await getOut(s, d === 'pad' ? 'pad' : 'keyboard'); if (!o.out) throw new Error('could not get out of the cab'); await s.ticks(60); };

const O = {
  // (1) "sprint on the pad lasts only while L3 is held, as Shift does on the keys, and stops within 0.4 s of its release"
  O1: (seed) => Promise.all(DEVICES.map((d) => play(seed, 'O1-' + d, async (s) => {
    await footInYard(s, d); await fwd(s, d, true); await s.ticks(40); const walk = (await s.state()).tom.v, got = [];
    for (let n = 0; n < 2; n++) {
      await down(s, d, 'PadLS', 'ShiftLeft'); await s.ticks(60); const run = (await s.state()).tom.v; await up(s, d, 'PadLS', 'ShiftLeft');
      let t = 0; while (t < 120 && (await G(s, () => !!window.LEDGER.G.tom.run))) { await s.ticks(1); t++; }
      let slow = t; while (slow < 120 && (await s.state()).tom.v > walk * 1.15) { await s.ticks(1); slow++; }
      got.push({ walkMps: r2(walk), heldMps: r2(run), stopsAfterS: r2(slow / 60) }); await s.ticks(60);
    }
    return { device: d, pass: got.every((g) => g.heldMps > g.walkMps * 1.4 && g.stopsAfterS <= 0.4), got };
  }))),
  // (2) "the yard's box, once picked up, is drawn held in both his hands ... until he puts it in the boot or down, and he can
  // put it down; no thing he carries anywhere in the game is ever carried unseen"
  O2: (seed) => Promise.all([...DEVICES.map((d) => play(seed, 'O2-' + d, async (s) => {
    await footInYard(s, d); const box = YARD.boot.box, hands = () => G(s, () => {
      const P = window.__pt, h = P.inHands(), L = window.LEDGER, T = L.THREE; if (!h.seen) return { ...h, gaps: [] };
      const b = new T.Box3(), v = new T.Vector3(), t = L.G.tom, gaps = []; let thing = null;
      L.scene.traverse((o) => { if (!thing && o.isMesh && !o.isSkinnedMesh && (o.name || 'a thing by his body') === h.seen) { b.setFromObject(o); b.getCenter(v); if (Math.hypot(v.x - t.x, v.z - (P.offZ - t.z)) < 0.75) thing = b.clone(); } });
      if (thing) L.scene.traverse((o) => { if (o.isBone && /hand_?[lr]$/i.test(o.name || '')) { v.setFromMatrixPosition(o.matrixWorld); if (Math.hypot(v.x - t.x, v.z - (P.offZ - t.z)) < 1.1) gaps.push(thing.distanceToPoint(v)); } });
      return { ...h, gaps: gaps.sort((a, c) => a - c).slice(0, 2).map((x) => +x.toFixed(3)) };
    });
    await s.releaseAll(); await walkTo(s, { x: box.x, y: box.y }, { maxS: 20, within: 1.1 }); await s.releaseAll(); if (d === 'keys') await s.tap('KeyH'); await s.ticks(20);
    const p0 = (await words(s)).find((x) => /box|pick up/i.test(x)); await take(s, d, p0); await s.ticks(40); await s.drawNow(true); await s.filmOn();
    const held = [await hands()]; await fwd(s, d, true); for (let i = 0; i < 4; i++) { await s.filmTicks(30); held.push(await hands()); } await fwd(s, d, false); await s.filmTicks(30);
    const both = held.every((h) => h.carry && h.seen && h.gaps.length === 2 && h.gaps[1] <= 0.12);
    const pd = (await words(s)).find((x) => /put .*down|set .*down/i.test(x)), pressed = await take(s, d, pd); await s.filmTicks(60);
    const after = await G(s, () => window.LEDGER.G.tom.carry || null), again = (await words(s)).find((x) => /take the|pick up/i.test(x)) || null;
    return { device: d, pass: !!p0 && both && !!pd && pressed && !after && !!again, pickUp: p0 || null, held, putDown: pd || null, stillCarries: after, offeredAgain: again };
  })), play(seed, 'O2-kinds', async (s) => {
    // every kind the game's own code or data lets him carry, put in his hand through the game's test hook (state set, not played)
    await footInYard(s, 'pad'); const src = ['src/boot.js', 'src/player.js', 'src/jobs.js', 'src/scenes.js'].map((f) => readFileSync(join(REPO, f), 'utf8')).join('\n');
    const kinds = [...new Set([...[...src.matchAll(/(?:\.carry\s*=\s*|carry:\s*)'([a-z_ ]+)'/g)].map((m) => m[1]), ...((LABS.drive_yard.boot || {}).item_kinds_allowed || []), YARD.boot.box.kind])].filter(Boolean), got = [];
    for (const k of kinds) { await G(s, (c) => { window.LEDGER.G.tom.carry = c; }, k); await s.ticks(6); await s.drawNow(); got.push(await G(s, () => window.__pt.inHands())); }
    return { device: 'any', pass: got.length > 0 && got.every((g) => g.carry && g.seen), kinds, got };
  })]),
  // (3) "he cannot walk through anything drawn as solid that stands 0.35 m or taller, in the yard, the walking drills and
  // the streets they reach: the tester's walkThrough sweep finds nothing, the box and the low wall's end included"
  O3: (seed) => Promise.all([play(seed, 'O3-yard', async (s) => {
    await footInYard(s, 'pad'); const Y = YARD.yard, h = await G(s, (a) => window.__pt.walkThrough(...a), [Y.x0 - 6, Y.y0 - 6, Y.x1 + 6, Y.y1 + 6]);
    return { where: 'the Driving yard', pass: h.length === 0, holes: h.length, first: h.slice(0, 8) };
  }), play(seed, 'O3-walk', async (s) => {
    // the drills' streets in one sweep: every walking drill starts on The Quay or by Mickey's; 12 m about each start
    await enterDrill(s, 0, 'pad'); const all = [];
    for (const d of LABS.drills) { const h = await G(s, (a) => window.__pt.walkThrough(...a), [d.start.x - 12, d.start.y - 12, d.start.x + 12, d.start.y + 12]); all.push({ drill: d.name, holes: h.length, first: h.slice(0, 5) }); }
    return { where: 'round each walking drill', pass: all.every((a) => a.holes === 0), all };
  })]),
  // (4) the machine half: "out of the cab in one frame with no movement of getting out, the Get out prompt left on screen".
  // The rest of (4) is the film's (README): no number here stands for it.
  O4: (seed) => Promise.all(DEVICES.map((d) => play(seed, 'O4-' + d, async (s) => {
    await enterYard(s, d === 'pad' ? 'pad' : 'keyboard'); await s.ticks(60); await s.drawNow(true); await s.filmOn(); await s.filmTicks(3);
    const head = () => G(s, () => {
      const L = window.LEDGER, P = window.__pt, t = L.G.tom, c = L.G.car, T = L.THREE, v = new T.Vector3(); let best = null, bd = 6; L.scene.updateMatrixWorld(true);
      const X = t.inCar ? c.x : t.x, Z = P.offZ - (t.inCar ? c.z : t.z);
      L.scene.traverse((o) => { if (!o.isBone || !/^head$/i.test(o.name || '')) return; let q = o; while (q) { if (!q.visible) return; q = q.parent; } v.setFromMatrixPosition(o.matrixWorld); const e = Math.hypot(v.x - X, v.z - Z); if (e < bd) { bd = e; best = [v.x, v.y, v.z]; } });
      return { in: !!t.inCar, head: best };
    });
    const p = (await words(s)).find((x) => /get out/i.test(x)); const path = [await head()]; if (!(await take(s, d, p))) return { device: d, pass: false, why: 'no Get out prompt to press', prompts: await words(s) };
    let stale = 0; for (let i = 0; i < 60; i++) { await s.filmTicks(3, false); path.push(await head()); if (!path[path.length - 1].in && (await words(s)).some((x) => /get out/i.test(x))) stale++; }
    const seen = path.filter((q) => q.head), jump = Math.max(0, ...seen.slice(1).map((q, i) => Math.hypot(q.head[0] - seen[i].head[0], q.head[1] - seen[i].head[1], q.head[2] - seen[i].head[2])));
    const moving = seen.slice(1).filter((q, i) => Math.hypot(q.head[0] - seen[i].head[0], q.head[1] - seen[i].head[1], q.head[2] - seen[i].head[2]) > 0.01).length, out = path[path.length - 1];
    // 0.35 m in a twentieth of a second is 7 m/s, faster than he runs: a head that goes further was put there, not moved
    return { device: d, pass: !out.in && seen.length === path.length && jump <= 0.35 && moving >= 8 && stale === 0, out: !out.in, framesHisHeadIsDrawn: `${seen.length} of ${path.length}`, furthestInAFrameM: r2(jump), framesHeMoves: moving, framesTheOldPromptStays: stale };
  }))),
  // (5) "by pad, Settings shows its lit row from the first moment, and the pad's hold time is read from data"
  O5: (seed) => Promise.all([play(seed, 'O5', async (s) => {
    const lit = () => G(s, () => { const a = document.activeElement, b = document.getElementById('book'); if (!a || !b || !b.contains(a) || a === b) return null; const c = getComputedStyle(a), l = a.closest('label'), k = l ? getComputedStyle(l) : c; return { row: ((l || a).textContent || '').replace(/\s+/g, ' ').trim().slice(0, 40), mark: [c.outlineStyle !== 'none' && parseFloat(c.outlineWidth) > 0, c.boxShadow !== 'none', k.outlineStyle !== 'none' && parseFloat(k.outlineWidth) > 0, k.boxShadow !== 'none'].some(Boolean) }; });
    const item = () => G(s, () => { const a = document.activeElement; return a && a !== document.body ? (a.textContent || '').trim() : ''; }), got = [];
    await s.ticks(30); await s.stick('R', 0.6, 0); await s.ticks(1); await s.stick('R', 0, 0); await s.ticks(2);
    for (let n = 0; n < 2; n++) {
      for (let i = 0; i < 12 && !/^settings$/i.test(await item()); i++) { await s.padTap('PadDown'); await s.ticks(3); }
      await s.padTap('PadA'); await s.ticks(1); const o = await lit(); await s.ticks(3); await s.padTap('PadDown'); await s.ticks(3); got.push({ onOpening: o, afterOnePress: await lit() }); await s.padTap('PadB'); await s.ticks(6);
    }
    return { pass: got.every((g) => g.onOpening && g.onOpening.mark && g.afterOnePress), got };
  }), (async () => {
    // the row's name and file are the builder's choice; what fails is a bare number in the code
    const line = (/heavyWhenHeldRealMilliseconds\s*:\s*([^,\n]+)/.exec(readFileSync(join(REPO, 'src', 'rules.js'), 'utf8')) || [])[1] || '';
    const literal = /heldS \* 1000 > \d|held\w* *[><]=? *\d/.test(readFileSync(join(REPO, 'src', 'main.js'), 'utf8'));
    return { pass: !!line.trim() && !/^[\d.]+$/.test(line.trim()) && !literal, what: 'the hold that makes a strike a heavy', reads: line.trim() || null, literalInMain: literal };
  })()]),
  // (6) "the fight's controls stand on screen like every other action's, by pad and by keys, in the Fight core lab and on
  // the street, and Settings' 'Show control prompts' turns them off with the rest"
  O6: (seed) => Promise.all(DEVICES.flatMap((d) => ['ring', 'street'].map((where) => play(seed, `O6-${d}-${where}`, async (s) => {
    const dv = d === 'pad' ? 'pad' : 'keyboard', ok = async () => { if (d === 'pad') await s.padTap('PadA'); else await s.tap('Enter'); await s.ticks(6); }, dn = async () => { if (d === 'pad') await s.padTap('PadDown'); else await s.tap('ArrowDown'); await s.ticks(3); };
    const pick = async (re) => { for (let i = 0; i < 20; i++) { const t = await G(s, () => { const a = document.activeElement; return a && a !== document.body ? (a.textContent || '').trim() : ''; }); if (re.test(t)) { await ok(); return; } await dn(); } throw new Error('no item ' + re); };
    if (d === 'pad') { await s.stick('R', 0.6, 0); await s.ticks(1); await s.stick('R', 0, 0); } await s.ticks(10);
    if (where === 'ring') { await pick(/^labs$/i); await pick(/^fight ring$/i); await pick(/^one on one/i); }
    else {
      await pick(/^new game$/i); for (let i = 0; i < 80 && !((await s.state()).control || {}).movesFrank; i++) { await ok(); await s.ticks(20); }
      // the nearest man of the town set in front of him through the game's test hook, as B3b's route does (state set, not played)
      await G(s, () => { const L = window.LEDGER, g = L.G, t = g.tom, P = Object.values(g.people).filter((p) => p.space === 'street' && !p.gone && p.def && p.def.sex !== 'f').sort((a, b) => Math.hypot(a.x - t.x, a.z - t.z) - Math.hypot(b.x - t.x, b.z - t.z))[0]; P.x = t.x + Math.sin(t.ang) * 1.1; P.z = t.z + Math.cos(t.ang) * 1.1; P.ang = t.ang + Math.PI; P.pauseT = 60; });
    }
    await s.ticks(30); const before = await words(s); if (d === 'pad') await s.padTap('PadY'); else await s.tap('KeyF'); await s.ticks(30);
    for (let i = 0; i < 9 && !(await G(s, () => !!(window.LEDGER.F && window.LEDGER.F.on))); i++) { if (d === 'pad') await s.padTap('PadX'); else await s.press({ device: 'mouse', control: 'MouseLeft', action: 'tap' }); await s.ticks(45); }
    const on = await G(s, () => !!(window.LEDGER.F && window.LEDGER.F.on)), shown = await words(s), has = (re) => shown.some((x) => re.test(x) && /^\[.+?\]/.test(x));
    const want = { strike: has(/strike|hit|punch|jab/i), heavy: has(/heavy/i), guard: has(/guard|block|hands up/i), slip: has(/slip|dodge/i), grab: has(/grab|take hold/i) };
    await G(s, () => { window.LEDGER.G.settings.prompts = false; }); await s.ticks(6); const off = await words(s); await G(s, () => { window.LEDGER.G.settings.prompts = true; });
    return { device: d, where, pass: on && Object.values(want).every(Boolean) && off.length === 0, fightOn: on, want, promptsBeforeIt: before, shown, withPromptsOff: off };
  })))),
  // (7) "he is never stuck on the spot after a wreck, he cannot walk or drive off the edge of the ground, a drill says it is
  // done only when its task was done, and the Ledger names him Frank, never Tom"
  O7: (seed) => Promise.all([play(seed, 'O7-wreck', async (s) => {
    await enterYard(s, 'pad'); await s.padDown('PadRT'); let hit = false; for (let i = 0; i < 200 && !hit; i++) { await s.ticks(6); hit = await G(s, () => !!(window.LEDGER.G.x.cars && window.LEDGER.G.x.cars.wrecked)); } await s.padUp('PadRT');
    if (!hit) return { what: 'after a wreck', pass: false, why: 'twenty seconds flat out north of the yard wrecked nothing', at: (await s.state()).car };
    await s.ticks(120); const o = await getOut(s, 'pad'); if (!o.out) return { what: 'after a wreck', pass: false, why: 'he could not get out' }; await s.ticks(30); const went = [];
    for (let k = 0; k < 8; k++) { const a = await s.state(); await walkDir(s, (k * Math.PI) / 4); await s.ticks(90); await s.stick('L', 0, 0); const b = await s.state(); went.push(r2(Math.hypot(b.tom.x - a.tom.x, b.tom.y - a.tom.y))); await s.ticks(10); }
    // 1.5 s at a walk is about 2 m: at least three of the eight ways must be open to a man who is not stuck
    return { what: 'after a wreck', pass: went.filter((m) => m > 1).length >= 3, metresWalkedEachWay: went };
  }), ...[0, 4].map((from) => play(seed, 'O7-edge-' + from, async (s) => {
    // driven flat out from the yard to eight points of the compass, steered as a player steers, until something stops him for
    // two seconds or 22 seconds have gone; read every tenth of a second: the drawn ground under the cab, and how far it fell
    const ways = []; await enterYard(s, 'pad'); await s.ticks(30); const start = (await s.state()).car;
    for (let k = from; k < from + 4; k++) {
      if (k > from) { const R = YARD.reset; await s.padTap(R.pad); await s.ticks(60); }
      const want = (k * Math.PI) / 4; let last = null, off = null, still = 0, c = null, held = null; await s.padDown('PadRT');
      for (let n = 0; n < 220 && !off && still < 20; n++) {
        c = (await s.state()).car; let e = want - c.ang; while (e > Math.PI) e -= 2 * Math.PI; while (e < -Math.PI) e += 2 * Math.PI;
        const x = Math.abs(e) < 0.04 ? 0 : Math.max(-1, Math.min(1, e * 1.5)); if (x !== held) { await s.stick('L', x, 0); held = x; }
        await s.ticks(6); const u = await G(s, () => { const g = window.LEDGER.G.car; return window.__pt.groundUnder(g.x, g.z); });
        if (u === null || (last !== null && last - u > 0.8)) off = { x: r2(c.x), y: r2(c.y), ground: u, before: last, afterS: r2(n / 10) };
        last = u; still = Math.abs(c.v) < 0.3 && n > 20 ? still + 1 : 0;
      }
      await s.releaseAll(); ways.push({ headingDeg: k * 45, metresFromStart: r2(Math.hypot(c.x - start.x, c.y - start.y)), endedAt: [r2(c.x), r2(c.y)], off });
    }
    return { what: 'the edge of the ground, driving', pass: ways.every((w) => !w.off) && ways.some((w) => w.metresFromStart > 40), ways }; // a parked car may stop a way; the reading must still have gone out
  })), play(seed, 'O7-edge-foot', async (s) => {
    // a guard: everywhere he can walk to from the yard, by the game's own test of where he can stand (a metre at a time,
    // each step tried every quarter metre, 220 m about him): no step may lead where nothing is drawn to stand on
    await footInYard(s, 'pad');
    const r = await G(s, () => {
      const L = window.LEDGER, P = window.__pt, t = L.G.tom, R = 220, W = 2 * R + 1, x0 = Math.round(t.x), y0 = Math.round(t.z), seen = new Uint8Array(W * W), q = [[0, 0]], off = []; let n = 0;
      const at = (i, j) => (j + R) * W + (i + R); seen[at(0, 0)] = 1;
      while (q.length) {
        const [i, j] = q.pop(); n++;
        for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
          const I = i + a, J = j + b; if (Math.abs(I) > R || Math.abs(J) > R || seen[at(I, J)]) continue;
          let ok = true; for (let k = 1; k <= 4 && ok; k++) ok = L.standable(x0 + i + (a * k) / 4, y0 + j + (b * k) / 4); if (!ok) continue;
          seen[at(I, J)] = 1; if (P.groundUnder(x0 + I, y0 + J) == null) off.push([x0 + I, y0 + J]); else q.push([I, J]);
        }
      }
      return { squareMetresReached: n, stepsOntoNothing: off.length, first: off.slice(0, 8) };
    });
    // the reading must have gone somewhere: the yard alone is 9,000 square metres
    return { what: 'the edge of the ground, on foot (guard)', pass: r.squareMetresReached > 5000 && r.stepsOntoNothing === 0, ...r };
  }), play(seed, 'O7-drills', async (s) => {
    // each drill's task left undone on purpose; "complete" must not come
    const bar = () => G(s, () => { const b = document.getElementById('labbar'); return b ? b.innerText : ''; }), got = [], names = LABS.drive_drills.map((d) => d.name);
    const open = async (name) => { await s.releaseAll(); await s.padTap('PadLB'); await s.ticks(6); for (let i = 0; i < 12; i++) { const t = await G(s, () => (document.activeElement && document.activeElement.textContent || '').trim()); if (t === name) { await s.padTap('PadA'); await s.ticks(30); return; } await s.padTap('PadDown'); await s.ticks(3); } throw new Error('no drill ' + name); };
    await enterYard(s, 'pad'); await s.ticks(30);
    // Quay edge is his fault; the others are guards that a drill already honest stays so
    for (const [name, how] of [['Quay edge', 'driven flat out into what stands ahead, never braked'], ['Corners', 'driven round in one tight circle to the right, never to the left'], ['Handbrake', 'driven straight, the handbrake never touched'], ['Fare stop', 'nothing done at all']]) {
      if (!names.includes(name)) { got.push({ drill: name, saidDone: null, why: 'no such drill' }); continue; }
      await open(name); let done = false; if (name !== 'Fare stop') await s.padDown('PadRT'); if (name === 'Corners') await s.stick('L', 1, 0);
      for (let n = 0; n < (name === 'Fare stop' ? 25 : 80) && !done; n++) { await s.ticks(12); done = /complete|completed|done|finished/i.test(await bar()); }
      await s.releaseAll(); if (name === 'Quay edge') { for (let n = 0; n < 20 && !done; n++) { await s.ticks(12); done = /complete|completed|done|finished/i.test(await bar()); } }
      got.push({ drill: name, how, saidDone: done, bar: (await bar()).slice(0, 80) }); await s.ticks(10);
    }
    return { what: 'a drill is done only when its task was', pass: got.every((g) => g.saidDone === false), got };
  }), play(seed, 'O7-ledger', async (s) => {
    await enterYard(s, 'pad'); await s.ticks(30); await getOut(s, 'pad'); await s.ticks(30); await s.padTap('PadUp'); await s.ticks(10);
    const pages = []; for (let i = 0; i < 12; i++) { pages.push(await G(s, () => { const b = document.getElementById('lbook'); return b && b.getClientRects().length && getComputedStyle(b).visibility !== 'hidden' ? b.innerText : ''; })); await s.padTap(['PadRight', 'PadRB', 'PadDown'][i % 3]); await s.ticks(4); }
    const seen = [...new Set(pages.filter(Boolean))], tom = [...new Set(seen.flatMap((p) => p.match(/[^.\n]*\bTom\b[^.\n]*/g) || []))];
    return { what: 'the Ledger names him Frank', pass: seen.length > 0 && tom.length === 0, pagesRead: seen.length, saysTom: tom.slice(0, 6) };
  })]),
};
const LINES = { O1: '(1) sprint only while held', O2: '(2) the box in both hands, put down; nothing carried unseen', O3: '(3) nothing solid walked through', O4: '(4) getting out seen, the prompt gone', O5: "(5) Settings' lit row; the hold from data", O6: "(6) the fight's controls on screen", O7: '(7) not stuck, no edge, honest drills, Frank' };
const out = []; let bad = 0;
for (const id of Object.keys(O)) {
  if (only && !only.includes(id)) continue;
  const detail = []; for (const seed of seeds) detail.push({ seed, parts: await O[id](seed) });
  const pass = detail.every((d) => d.parts.every((p) => p.pass && !(p.faults || []).length && !(p.pageErrors || []).length)); if (!pass) bad++;
  const line = { oracle: 'B4f-' + id, pass, source: 'B4f Finish ' + LINES[id], detail }; out.push(line); console.log(JSON.stringify(line));
}
await browser.close(); await server.close();
if (arg('--out')) writeFileSync(arg('--out'), JSON.stringify(out, null, 1));
process.exit(bad ? 1 : 0);
