// Round three, part B, in a real (headless) browser: the page's own wiring of what test/partb.mjs measures in the
// bare simulation. Getting in and out with the key and with a controller, walking, the door and the figure on
// screen, the wrong-side setting, the police chase button with its light at the edge of the screen and its siren,
// being caught, damage by stage shown on the car, the traffic lights, and the scripted drives left untouched by it all.
//   CHROMIUM_WEBGL_RENDERER=lavapipe node test/r3b.mjs
import fs from 'fs';
import { chromium } from 'playwright';
import { serve } from './serve.mjs';
const { server, url } = await serve('dist');
const browser = await chromium.launch({ headless: true, args: ['--enable-unsafe-swiftshader', '--autoplay-policy=no-user-gesture-required'] });
const ctx = await browser.newContext({ viewport: { width: 900, height: 520 }, deviceScaleFactor: 1 });
const page = await ctx.newPage();
const errs = []; let fails = 0;
page.on('console', (m) => { const t = m.text(); if ((m.type() === 'error' || m.type() === 'warning') && !/GPU stall|ReadPixels|ERR_TUNNEL|fonts\.g|net::ERR/.test(t)) errs.push(m.type() + ': ' + t.slice(0, 500)); });
page.on('pageerror', (e) => errs.push('PAGEERROR: ' + String(e.stack || e).slice(0, 900)));
await page.addInitScript(() => { window.__pads = [null, null, null, null]; navigator.getGamepads = () => window.__pads; });
const ok = (name, cond, extra = '') => { if (!cond) fails++; console.log((cond ? 'ok   ' : 'FAIL ') + name + (extra ? '  ' + extra : '')); };
const q = (fn, arg) => page.evaluate(fn, arg);
const frames = async (n = 3) => { await q(() => { window.QR.frames = 0; }); await page.waitForFunction((k) => window.QR.frames > k, n, { timeout: 180000 }); };
const pad = (o = {}) => q((o) => { const b = []; for (let i = 0; i < 17; i++) b.push({ pressed: false, touched: false, value: 0 }); for (const k in (o.b || {})) { b[k].value = o.b[k]; b[k].pressed = o.b[k] > 0.5; } window.__pads[o.slot || 0] = o.gone ? null : { id: 'Test pad (STANDARD GAMEPAD)', index: 0, connected: true, mapping: 'standard', axes: [o.x || 0, o.y || 0, o.rx || 0, o.ry || 0], buttons: b, timestamp: performance.now() }; }, o);
await page.goto(url); await page.waitForFunction(() => window.QR && window.QR.frames > 2, null, { timeout: 240000 });
const pub = JSON.parse(fs.readFileSync('round3/published.json', 'utf8'));
await q(() => { window.QR.applySetting('gfx', 0); });

// ---- the menu, settings and controls say what is new
const ui = await q(() => ({ chase: document.getElementById('b-chase').textContent, side: document.querySelector('[data-set="side"] [aria-pressed="true"]').textContent, S: window.QR.S.side, keys: document.getElementById('sheet-controls').textContent }));
ok('the menu has the police chase test button', /^Start a police chase/.test(ui.chase));
ok('Settings: getting in from the passenger side, slide across by default', ui.side === 'Slide across' && ui.S === 0);
ok('Controls lists getting in and out, walking, running and the chase key', /F \/ Enter/.test(ui.keys) && /On foot: walk forward/.test(ui.keys) && /hold to run/.test(ui.keys) && /Start a police chase/.test(ui.keys) && /triangle/.test(ui.keys));

// a short scripted drive before any of part B is touched, to compare with the same drive afterwards
await page.click('[data-sheet="drives"]'); await page.click('#sheet-drives [data-set="dspeed"] [data-v="2"]'); await page.click('#b-D3');
await page.waitForFunction(() => !document.getElementById('results').hidden, null, { timeout: 600000 });
const d3 = await q(() => window.QR.results.digest(['D3'])), d3file = await q((t) => window.QR.results.runs.D3.toCSV() === t, fs.readFileSync('round3/telemetry/D3.csv', 'utf8'));
ok('D3 before: identical to the published file', d3file, d3);
await page.click('#res-close'); await page.click('#sheet-drives [data-home]');

// ---- B1 in the page. The world is frozen and stepped by hand, so the times are exact.
await page.click('#b-drive'); await frames(3);
await q(() => { const Q = window.QR; Q.hold = true; Q.applySetting('wet', 0); Q.car.reset(-20, -1.65, Math.PI / 2, 0); Q.sim.proxy.sync(); Q.walker.seat(); Q.cam.reset(Q.car); Q.run(40, () => ({ steer: 0, throttle: 0, brake: 0, handbrake: 1, direct: true })); });
const IDLE = '() => ({ steer: 0, throttle: 0, brake: 0, handbrake: 1, direct: true })';
const seated = await q(() => { const Q = window.QR; return { driver: Q.pcar.parts.driver.visible, fig: Q.wfig.group.visible, hud: document.getElementById('hud').style.display }; });
await frames(2);
ok('driving: the driver is in the seat, no figure outside, instruments on screen', (await q(() => window.QR.pcar.parts.driver.visible && !window.QR.wfig.group.visible && document.getElementById('hud').style.display !== 'none')));
await page.keyboard.press('KeyF');
await page.waitForFunction(() => window.QR.walker.state === 'out', null, { timeout: 20000 });
await q(() => { window.QR.run(60, () => ({ steer: 0, throttle: 0, brake: 0, handbrake: 1, direct: true })); }); await frames(2);
const mid = await q(() => { const Q = window.QR; return { state: Q.walker.state, phase: Q.walker.phase, door: Q.walker.door[0], hinge: Q.pcar.doors[0].piv.rotation.y, other: Q.pcar.doors[1].piv.rotation.y, fig: Q.wfig.group.visible, driver: Q.pcar.parts.driver.visible }; });
ok('F starts getting out: half a second in, the driver\'s door is open and the figure is stepping out', mid.state === 'out' && mid.door > 0.9 && mid.hinge > 0.9 && mid.other === 0 && mid.fig && !mid.driver, `door ${Math.round(mid.door * 100)}% open, hinge at ${(mid.hinge * 57.3).toFixed(0)} degrees, phase ${mid.phase}`);
await q(() => { window.QR.run(160, () => ({ steer: 0, throttle: 0, brake: 0, handbrake: 1, direct: true })); }); await frames(2);
const out = await q(() => { const Q = window.QR, W = Q.walker, b = Q.sim.proxy.box; return { state: W.state, last: W.last, side: (W.x - b.x) * b.ux + (W.z - b.z) * b.uz, hud: document.getElementById('hud').style.display, footK: Q.cam.footK, hinge: Q.pcar.doors[0].piv.rotation.y, fig: Q.wfig.group.visible, driver: Q.pcar.parts.driver.visible, brake: Q.car.ctl.brake, v: Math.hypot(Q.car.vel[0], Q.car.vel[2]) }; });
ok('out of the car in about a second and a half, on its right, door shut behind', out.state === 'foot' && out.last.what === 'out' && Math.abs(out.last.secs - 1.45) < 0.02 && out.side < -1 && out.hinge === 0, out.last.secs.toFixed(2) + ' s');
ok('on foot: the seat is empty, the figure is drawn, the instruments are off, the camera follows the person, the car is held on its brakes', !out.driver && out.fig && out.hud === 'none' && out.footK === 1 && out.brake === 1 && out.v < 0.05);
// walking and running on the keys
const walk = await q(() => { const Q = window.QR, W = Q.walker, I = Q.input; W.heading = Math.PI / 2; /* along the street, where there is room to run */ const x0 = W.x, z0 = W.z; I.down = { thr: true }; Q.run(240, () => ({ steer: 0, throttle: 0, brake: 0, handbrake: 1, direct: true })); const d1 = Math.hypot(W.x - x0, W.z - z0), x1 = W.x, z1 = W.z; I.down = { thr: true, run: true }; Q.run(240, () => ({ steer: 0, throttle: 0, brake: 0, handbrake: 1, direct: true })); const d2 = Math.hypot(W.x - x1, W.z - z1); const h0 = W.heading; I.down = { left: true }; Q.run(60, () => ({ steer: 0, throttle: 0, brake: 0, handbrake: 1, direct: true })); const turn = W.heading - h0; I.down = {}; Q.run(30, () => ({ steer: 0, throttle: 0, brake: 0, handbrake: 1, direct: true })); return { d1, d2, turn, v: W.speed }; });
ok('W walks at about 1.7 m/s, Shift runs at about 4.3 m/s, A turns left, letting go stops', Math.abs(walk.d1 / 2 - 1.7) < 0.15 && Math.abs(walk.d2 / 2 - 4.3) < 0.4 && walk.turn > 1 && walk.v < 0.05, `${(walk.d1 / 2).toFixed(2)} and ${(walk.d2 / 2).toFixed(2)} m/s, turned ${(walk.turn * 57.3).toFixed(0)} degrees in half a second`);
// the camera stays out of the player's own car while they walk round it
const camClear = await q(() => { const Q = window.QR, W = Q.walker, b = Q.sim.proxy.box; let worst = 9, low = 9; for (let k = 0; k < 16; k++) { const a = k / 16 * Math.PI * 2; W.x = b.x + Math.sin(a) * 3.1; W.z = b.z + Math.cos(a) * 3.1; W.heading = a; W.state = 'foot'; Q.run(90, () => ({ steer: 0, throttle: 0, brake: 0, handbrake: 1, direct: true })); const dx = Q.cam.px - b.x, dz = Q.cam.pz - b.z, lu = Math.abs(dx * b.ux + dz * b.uz) - b.hu, lv = Math.abs(dx * b.vx + dz * b.vz) - b.hv, outside = Math.max(lu, lv), up = Q.cam.py - Q.car.pos[1]; if (outside < 0) { if (up < low) low = up; } else if (outside < worst) worst = outside; } return { worst, low }; });
ok('walking round the car, the camera is never inside it: beside it or above its roof', camClear.low > 0.9, camClear.low < 9 ? `over the car it sits ${camClear.low.toFixed(2)} m above the car's centre of mass` : `never over the car; nearest ${camClear.worst.toFixed(2)} m from its side`);
// back in at the driver's door
await q(() => { const Q = window.QR; Q.walker.placeBeside(-1, 0.6); Q.run(10, () => ({ steer: 0, throttle: 0, brake: 0, handbrake: 1, direct: true })); });
await page.keyboard.press('Enter'); await page.waitForFunction(() => window.QR.walker.state === 'in', null, { timeout: 20000 });
await q(() => { window.QR.run(400, () => ({ steer: 0, throttle: 0, brake: 0, handbrake: 1, direct: true })); }); await frames(2);
const inn = await q(() => { const Q = window.QR, W = Q.walker; return { state: W.state, last: W.last, footK: Q.cam.footK, driver: Q.pcar.parts.driver.visible, fig: Q.wfig.group.visible, hud: document.getElementById('hud').style.display, hinge: Q.pcar.doors[0].piv.rotation.y }; });
ok('Enter beside the driver\'s door: in the seat within 1.5 to 2.5 seconds', inn.state === 'drive' && inn.last.what === 'in' && inn.last.secs >= 1.5 && inn.last.secs <= 2.5 && inn.last.how === 'driver door', inn.last.secs.toFixed(2) + ' s');
ok('and back to driving: driver in the seat, figure gone, instruments back, camera on the car', inn.driver && !inn.fig && inn.hud !== 'none' && inn.footK === 0 && inn.hinge === 0);
// the wrong side: the default slides across, the setting walks round
const wrong = await q(() => { const Q = window.QR, W = Q.walker; const go = () => { Q.handle(['enter']); Q.run(260, () => ({ steer: 0, throttle: 0, brake: 0, handbrake: 1, direct: true })); W.placeBeside(1, 0.55); Q.run(5, () => ({ steer: 0, throttle: 0, brake: 0, handbrake: 1, direct: true })); Q.handle(['enter']); let n = 0, pdoor = 0, seatMax = -9; while (W.state !== 'drive' && n < 2000) { Q.run(1, () => ({ steer: 0, throttle: 0, brake: 0, handbrake: 1, direct: true })); n++; pdoor = Math.max(pdoor, W.door[1]); if (W.sit === 1) seatMax = Math.max(seatMax, W.seatX); } return { how: W.last.how, secs: W.last.secs, pdoor, seatMax, seatAt: W.seatX }; }; Q.applySetting('side', 0); const a = go(); Q.applySetting('side', 1); const b = go(); Q.applySetting('side', 0); return { a, b }; });
ok('from the passenger side: slide across by default (the passenger door opens, the driver ends at the wheel)', wrong.a.how === 'slide across' && wrong.a.pdoor === 1 && wrong.a.seatMax > 0.3 && wrong.a.seatAt === -0.36 && wrong.a.secs > 1.5 && wrong.a.secs < 3, wrong.a.secs.toFixed(2) + ' s; sat down ' + wrong.a.seatMax.toFixed(2) + ' m left of the middle and ended ' + (-wrong.a.seatAt).toFixed(2) + ' m right of it');
ok('with the setting on Walk round: round the car to the driver\'s door', wrong.b.how === 'walk round' && wrong.b.pdoor === 0 && wrong.b.secs > wrong.a.secs, wrong.b.secs.toFixed(2) + ' s');
// the same on screen: half way through, the passenger door is open in the picture and the figure is going in on that side
await q(() => { const Q = window.QR, W = Q.walker; Q.handle(['enter']); Q.run(260, () => ({ steer: 0, throttle: 0, brake: 0, handbrake: 1, direct: true })); W.placeBeside(1, 0.55); Q.run(5, () => ({ steer: 0, throttle: 0, brake: 0, handbrake: 1, direct: true })); Q.handle(['enter']); Q.run(75, () => ({ steer: 0, throttle: 0, brake: 0, handbrake: 1, direct: true })); }); await frames(2);
const pic = await q(() => { const Q = window.QR; return { left: Q.pcar.doors[1].piv.rotation.y, right: Q.pcar.doors[0].piv.rotation.y, fig: Q.wfig.group.visible, phase: Q.walker.phase }; });
ok('drawn: the passenger door swings open (the other way from the driver\'s) and the figure gets in there', pic.left < -0.9 && pic.right === 0 && pic.fig, `hinge at ${(pic.left * 57.3).toFixed(0)} degrees, phase ${pic.phase}`);
await q(() => { const Q = window.QR; Q.run(300, () => ({ steer: 0, throttle: 0, brake: 0, handbrake: 1, direct: true })); }); await frames(2);
ok('and ends in the driving seat', await q(() => window.QR.walker.state === 'drive' && window.QR.pcar.parts.driver.visible && window.QR.pcar.parts.driver.position.x === 0 && window.QR.pcar.doors[1].piv.rotation.y === 0));
// a controller: Y gets out and in, the left stick walks where it points on screen
await q(() => { window.QR.hold = false; }); await pad({}); await frames(2); await pad({ b: { 3: 1 } }); await frames(3); await pad({}); await frames(2);
await page.waitForFunction(() => window.QR.walker.state === 'foot', null, { timeout: 60000 });
const stick = await q(async () => { const Q = window.QR, W = Q.walker; Q.hold = true; Q.run(120, () => ({ steer: 0, throttle: 0, brake: 0, handbrake: 1, direct: true })); const x0 = W.x, z0 = W.z, yaw = Q.cam.yaw + Q.cam.free; return { x0, z0, yaw }; });
await pad({ y: -1 }); await frames(2);          // stick pushed up: away from the camera
const stick2 = await q((s) => { const Q = window.QR, W = Q.walker; Q.input.poll(); Q.run(180, () => ({ steer: 0, throttle: 0, brake: 0, handbrake: 1, direct: true })); const dx = W.x - s.x0, dz = W.z - s.z0, d = Math.hypot(dx, dz); return { d, along: (dx * Math.sin(s.yaw) + dz * Math.cos(s.yaw)) / (d || 1), dev: Q.input.device }; }, stick);
ok('controller: Y gets out; the left stick walks where it points, seen from the camera', stick2.dev === 'Controller' && stick2.d > 2 && stick2.along > 0.9, `${stick2.d.toFixed(1)} m in 1.5 s, ${(stick2.along * 100).toFixed(0)}% of it straight away from the camera`);
await pad({ gone: true }); await q(() => { const Q = window.QR; Q.input.poll(); Q.input.down = {}; Q.walker.seat(); Q.run(5, () => ({ steer: 0, throttle: 0, brake: 0, handbrake: 1, direct: true })); });

// ---- B4 in the page: the test button, the lights, the light at the edge of the screen, caught
await q(() => { const Q = window.QR; Q.car.reset(20, -58.35, -Math.PI / 2, 0); Q.sim.proxy.sync(); Q.cam.reset(Q.car); Q.police.cool = 0; Q.run(5, () => ({ steer: 0, throttle: 0, brake: 0, handbrake: 1, direct: true })); });
await page.keyboard.press('KeyY'); await frames(3);
const ch = await q(() => { const Q = window.QR, P = Q.police; const lampsSeen = new Set(); let heat = new Set(), toast = document.getElementById('toast').textContent; for (let i = 0; i < 40; i++) { Q.run(6, () => ({ steer: 0, throttle: 0, brake: 0, handbrake: 1, direct: true })); } return { state: P.state, lights: P.lights, why: P.why, sees: P.sees, toast }; });
ok('Y starts a chase: the police car has its lights on and can see the player', ch.state === 'chase' && ch.lights && ch.why === 'test button' && /Police chase started/.test(ch.toast), ch.toast);
await frames(4);                                  // the world stays frozen: the lamps, the edge light and the siren are drawn and sounded every frame all the same
const heat = await q(() => { const Q = window.QR, el = document.getElementById('heat'); return { cls: el.className, shown: getComputedStyle(el).display !== 'none', sees: Q.police.sees, lampA: Q.pol.lamps[0].material.color.b, lampB: Q.pol.lamps[1].material.color.b, siren: Q.audio.siren ? Q.audio.siren.g.gain.value : -1, audio: Q.audio.ok }; });
ok('while it sees the player a blue light shows at the edge of the screen, on the side it is', heat.sees && /^[tblr]$/.test(heat.cls) && heat.shown, 'edge: ' + ({ t: 'top (ahead)', b: 'bottom (behind)', l: 'left', r: 'right' })[heat.cls]);
// flashing: over a second of frames each roof lamp is seen both lit and dark
const flash = await q(async () => { const Q = window.QR; const seen = [new Set(), new Set()]; for (let i = 0; i < 40; i++) { await new Promise((r) => requestAnimationFrame(r)); for (let k = 0; k < 2; k++) seen[k].add(Q.pol.lamps[k].material.color.b > 1 ? 'lit' : 'dark'); } return seen.map((s) => [...s].sort().join('+')); });
ok('its two roof lamps flash', flash[0] === 'dark+lit' && flash[1] === 'dark+lit', flash.join(' / '));
ok('the siren sounds while the lights are on', !heat.audio || heat.siren > 0.005, heat.audio ? 'siren level ' + heat.siren.toFixed(3) : 'no sound device in this browser: not checked');
// out of its sight the light goes off: the player is put round a corner, behind a building
await q(() => { const Q = window.QR; Q.hold = true; Q.car.reset(33, -181.7, Math.PI / 2, 0); Q.sim.proxy.sync(); Q.cam.reset(Q.car); const v = Q.police.F.veh; v.reset(-40, -1.65, Math.PI / 2, 0); Q.police.F.proxy.sync(); Q.police.F.mirror(); Q.run(3, () => ({ steer: 0, throttle: 0, brake: 0, handbrake: 1, direct: true })); }); await frames(3);
ok('out of its sight the light goes off (nothing else is drawn for the chase, and there is no map)', await q(() => !window.QR.police.sees && document.getElementById('heat').className === '' && getComputedStyle(document.getElementById('heat')).display === 'none' && !document.querySelector('#map, #minimap, .minimap')));
// staying out of sight for 20 seconds: escaped
const esc = await q(() => { const Q = window.QR; Q.hold = true; let n = 0; while (Q.police.state === 'chase' && n < 4000) { Q.run(1, () => ({ steer: 0, throttle: 0, brake: 0, handbrake: 1, direct: true })); const v = Q.police.F.veh; if (n % 120 === 0) { v.reset(-40, -1.65, Math.PI / 2, 0); Q.police.F.proxy.sync(); Q.police.F.mirror(); } n++; } return { state: Q.police.state, res: Q.police.result, toast: document.getElementById('toast').textContent, lights: Q.police.lights }; });
ok('20 seconds out of its sight: escaped, lights off, the page says so', esc.res && esc.res.result === 'escaped' && esc.res.secs >= 20 && !esc.lights && esc.toast === 'You got away', esc.res ? esc.res.secs.toFixed(1) + ' s chase' : '');
// and caught: the button on the menu this time, the player stays put
await page.keyboard.press('Escape'); await q(() => { const Q = window.QR; Q.police.cool = 0; Q.police.state = 'patrol'; Q.car.reset(20, -58.35, -Math.PI / 2, 0); Q.sim.proxy.sync(); Q.cam.reset(Q.car); });
await page.click('#b-chase'); await frames(2);
const cau = await q(() => { const Q = window.QR; Q.hold = true; let n = 0; while (Q.police.state === 'chase' && n < 6000) { Q.run(1, () => ({ steer: 0, throttle: 0, brake: 0, handbrake: 1, direct: true })); n++; } return { mode: Q.mode, res: Q.police.result, toast: document.getElementById('toast').textContent, dist: Q.police.dist }; });
ok('the menu button starts one too; staying put, the player is caught', cau.mode === 'drive' && cau.res && cau.res.result === 'caught' && cau.toast === 'Caught' && cau.dist < 9.5, cau.res ? `${cau.res.secs.toFixed(1)} s, police car ${cau.dist.toFixed(1)} m away` : '');

// ---- B3 in the page: each stage shows on the car and is felt
const dmg = await q(() => {
  const Q = window.QR, S = Q.sim, car = Q.car, MPH = 2.23694, PK = S.traffic.parked[0], out = [];
  const idle = { steer: 0, throttle: 0, brake: 0, handbrake: 0, direct: true };
  for (const mph of [3, 10, 22, 40]) {
    Q.pcar.repair(); S.player.dmg.reset(); document.getElementById('toast').textContent = '';
    const b = PK, v = mph / MPH, d0 = b.hl + 1.98 + Math.max(1.2, v * 0.5); b.x = b.home[0]; b.z = b.home[1]; b.yaw = b.home[2]; b.vx = b.vz = b.wy = 0; b.sync();
    car.reset(b.x - Math.sin(b.yaw) * d0, b.z - Math.cos(b.yaw) * d0, b.yaw, v); S.proxy.sync();
    let hit = null, n = 0; while (!hit && n < 600) { Q.run(1, () => ({ steer: 0, throttle: Math.max(0, Math.min(1, 0.15 + (v - car.speed) * 0.8)), brake: 0, handbrake: 0, direct: true })); for (const e of S.events) if (e.type === 'hit' && e.car === S.player) hit = e; n++; }
    Q.run(60, () => idle);
    const D = S.player.dmg, M = Q.pcar.dmg;
    out.push({ aimed: mph, mph: hit ? hit.mph : 0, st: hit ? hit.st : -1, name: hit ? Q.STAGE_NAME[hit.st] : '', points: D.points, pull: D.pull, bias: car.steerBias, power: D.power, scale: car.powerScale, dead: D.dead, smoke: D.smoke, dent: M.total, hang: M.hangF, glass: M.glass.front, broken: Object.keys(M.broken).length, toast: document.getElementById('toast').textContent });
  }
  // R mends the picture and the car
  Q.handle(['repair']); const D = S.player.dmg, M = Q.pcar.dmg; Q.run(2, () => idle);
  return { out, repaired: { points: D.points, dead: D.dead, pull: car.steerBias, power: car.powerScale, dent: M.total, hang: M.hangF, broken: Object.keys(M.broken).length } };
});
const [g0, g1, g2, g3] = dmg.out;
ok('under 5 mph: nothing shows and nothing changes', g0.st === 0 && g0.dent === 0 && g0.points === 0 && g0.broken === 0, g0.mph.toFixed(1) + ' mph: ' + g0.name);
ok('5 to 15 mph: a dent shows on the body; the car drives as before', g1.st === 1 && g1.dent > 0.01 && g1.dent < 0.04 && g1.points === 1 && g1.bias === 0 && g1.scale === 1, `${g1.mph.toFixed(1)} mph: ${g1.name}, ${(g1.dent * 100).toFixed(1)} cm deep, ${g1.broken} lamp(s) broken`);
ok('15 to 30 mph: crumpled, the bumper hangs, the steering pulls and the engine loses power', g2.st === 2 && g2.dent > 0.04 && g2.hang !== 0 && Math.abs(g2.bias) > 0.005 && g2.bias === g2.pull && g2.scale < 1 && !g2.dead, `${g2.mph.toFixed(1)} mph: ${g2.name}, ${(g2.dent * 100).toFixed(1)} cm deep, pull ${(Math.abs(g2.bias) * 57.3).toFixed(1)} degrees, engine at ${Math.round(g2.scale * 100)}%, ${g2.broken} lamp(s) broken`);
ok('over about 35 mph: it will not drive on, it smokes, and the page says so', g3.st === 3 && g3.dead && g3.scale === 0 && g3.smoke === 1 && g3.glass === 1 && /will not drive on/.test(g3.toast), `${g3.mph.toFixed(1)} mph: ${g3.name}; "${g3.toast}"`);
ok('R repairs the body and the car', dmg.repaired.points === 0 && !dmg.repaired.dead && dmg.repaired.pull === 0 && dmg.repaired.power === 1 && dmg.repaired.dent === 0 && dmg.repaired.hang === 0 && dmg.repaired.broken === 0);

// ---- the traffic lights are drawn from the same clock the traffic obeys
const sig = await q(() => { const Q = window.QR, seen = [new Set(), new Set()]; let bad = 0; for (let i = 0; i < 40; i++) { Q.run(120, () => ({ steer: 0, throttle: 0, brake: 0, handbrake: 1, direct: true })); Q.sigs.update(Q.sim.time); for (let g = 0; g < 2; g++) { const L = Q.sigs.lit, s = (L.red[g] ? 'R' : '') + (L.amber[g] ? 'A' : '') + (L.green[g] ? 'G' : ''); seen[g].add(s); } if (Q.sigs.lit.green[0] && Q.sigs.lit.green[1]) bad++; } return { seen: seen.map((s) => [...s].sort().join(' ')), bad, heads: Q.sigs.points.length / 3 }; });
ok('traffic lights: four poles with two heads each; red, red and amber, green, amber; never green both ways', sig.heads === 8 && sig.bad === 0 && sig.seen[0] === 'A G R RA' && sig.seen[1] === 'A G R RA', sig.seen[0]);

// ---- nothing in part B disturbs the scripted drives
await q(() => { const Q = window.QR; Q.hold = false; Q.handle(['enter']); }); await frames(3);
await page.keyboard.press('Escape'); await frames(2);
await page.click('[data-sheet="drives"]'); await page.click('#b-D3');
await page.waitForFunction(() => !document.getElementById('results').hidden && window.QR.mode === 'testdone', null, { timeout: 600000 });
ok('D3 run again after all of that, started while on foot with a damaged car: the same file, bit for bit', (await q(() => window.QR.results.digest(['D3']))) === d3 && await q((t) => window.QR.results.runs.D3.toCSV() === t, fs.readFileSync('round3/telemetry/D3.csv', 'utf8')), d3);
await page.click('#res-close');
ok('no errors or warnings in the console', errs.length === 0, errs.join(' | '));
console.log(fails ? fails + ' FAILED' : 'all passed');
await browser.close(); server.close(); process.exit(fails ? 1 : 0);
