// Round three, driven the way a person would in a real (headless) browser: the defaults, the Drives menu, a full
// "Run all" against the published files, the reference set, downloads, the tuning panel, a mock controller, the
// camera and sound settings, motion blur, saving the page and running the saved copy from a file, and the notes.
//   CHROMIUM_WEBGL_RENDERER=lavapipe node test/r3.mjs
import fs from 'fs';
import { execFileSync } from 'child_process';
import { chromium } from 'playwright';
import { serve } from './serve.mjs';
const { server, url } = await serve('dist');
const browser = await chromium.launch({ headless: true, args: ['--enable-unsafe-swiftshader', '--autoplay-policy=no-user-gesture-required'] });
const ctx = await browser.newContext({ viewport: { width: 900, height: 520 }, deviceScaleFactor: 1 });
await ctx.grantPermissions(['clipboard-read', 'clipboard-write']).catch(() => {});
const page = await ctx.newPage();
const errs = []; let fails = 0;
page.on('console', (m) => { const t = m.text(); if ((m.type() === 'error' || m.type() === 'warning') && !/GPU stall|ReadPixels|ERR_TUNNEL|fonts\.g|net::ERR/.test(t)) errs.push(m.type() + ': ' + t.slice(0, 500)); });
page.on('pageerror', (e) => errs.push('PAGEERROR: ' + String(e.stack || e).slice(0, 900)));
// the page's file saving goes through Claude's "downloads" capability: stand in for it and keep what is saved;
// and stand in for the browser's controller list, so a controller can be "plugged in" later
await page.addInitScript(() => {
  window.__saved = [];
  window.claude = { use: async (n) => (n === 'downloads' ? { save: async ({ filename, data }) => { let b64 = null, text = null; if (typeof data === 'string') text = data; else { const u = new Uint8Array(data instanceof Blob ? await data.arrayBuffer() : data.buffer || data); let s = ''; for (let i = 0; i < u.length; i += 0x8000) s += String.fromCharCode.apply(null, u.subarray(i, i + 0x8000)); b64 = btoa(s); } window.__saved.push({ filename, text, b64 }); return { status: 'saved' }; } } : null) };
  window.__pads = [null, null, null, null];
  navigator.getGamepads = () => window.__pads;
});
const ok = (name, cond, extra = '') => { if (!cond) fails++; console.log((cond ? 'ok   ' : 'FAIL ') + name + (extra ? '  ' + extra : '')); };
const q = (fn, arg) => page.evaluate(fn, arg);
const frames = async (n = 3) => { await q(() => { window.QR.frames = 0; }); await page.waitForFunction((k) => window.QR.frames > k, n, { timeout: 180000 }); };
const shownId = (id) => q((i) => getComputedStyle(document.getElementById(i)).display !== 'none', id);
const waitResults = () => page.waitForFunction(() => !document.getElementById('results').hidden, null, { timeout: 600000 });
await page.goto(url); await page.waitForFunction(() => window.QR && window.QR.frames > 2, null, { timeout: 240000 });
const pub = JSON.parse(fs.readFileSync('round3/published.json', 'utf8'));

// ---- A2: the defaults a new player gets
ok('automatic gearbox and mild driver aids are the defaults', await q(() => window.QR.S.auto === 1 && window.QR.S.assists === 1 && window.QR.car.auto === true && window.QR.car.assists === 1));

// ---- Drives menu
await page.click('[data-sheet="drives"]');
ok('Drives sheet opens with a button per drive and Run all', await q(() => document.querySelectorAll('#drive-list button').length === 8 && getComputedStyle(document.getElementById('sheet-drives')).display !== 'none' && !!document.getElementById('b-runall')));
ok('target set defaults to game, speed to real time, drives use the mild aids', await q(() => window.QR.S.tset === 0 && window.QR.S.dspeed === 0 && window.QR.S.daids === 1 && document.querySelector('#sheet-drives [data-set="tset"] [aria-pressed="true"]').textContent === 'Game' && document.querySelector('#sheet-drives [data-set="daids"] [aria-pressed="true"]').textContent === 'Mild'));
// one drive in real time for a moment: name, stage and live numbers on screen, player input ignored
await page.click('#b-D5'); await frames(4);
ok('a drive shows its name, stage and live numbers', await q(() => { const d = document.getElementById('drv'); return !d.hidden && /D5 Step steer/i.test(document.getElementById('drv-name').textContent) && /Stage: approach/.test(document.getElementById('drv-stage').textContent) && /speed/.test(document.getElementById('drv-live').textContent) && window.QR.mode === 'test' && window.QR.world === 'test'; }), await q(() => document.getElementById('drv-stage').textContent));
ok('the input note says Script and shows the controller note', await q(() => document.getElementById('in-dev').textContent === 'Script' && document.getElementById('in-pad').textContent === 'Controller not detected yet: press any button on it' && !document.getElementById('inputnote').hidden));
await page.keyboard.down('KeyA'); await page.keyboard.down('KeyS'); await page.keyboard.down('Space'); await frames(6);
await page.click('#drv [data-set="dspeed"] [data-v="2"]'); await waitResults();
await page.keyboard.up('KeyA'); await page.keyboard.up('KeyS'); await page.keyboard.up('Space');
const d5 = await q(() => ({ dig: window.QR.results.digest(['D5']), m: window.QR.results.metrics(), rows: document.querySelectorAll('#res-table tr').length, mode: window.QR.mode }));
ok('D5 finishes and shows results beside the target ranges', d5.rows >= 3 && d5.mode === 'testdone', await q(() => document.getElementById('res-table').innerText.replace(/\s+/g, ' ').slice(0, 200)));
ok('green inside, red outside', await q(() => { const tr = document.querySelector('#res-table tr.in td.v'); return tr && getComputedStyle(tr).color === 'rgb(76, 199, 111)'; }));
ok('keys held during the drive changed nothing (same result as the published run)', d5.m['M5.yaw_63_s'] === pub.results.metrics['M5.yaw_63_s'] && d5.m['M5.self_centre_s'] === pub.results.metrics['M5.self_centre_s'], JSON.stringify([d5.m['M5.yaw_63_s'], d5.m['M5.self_centre_s']]));
// two downloads for one drive
await page.click('#res-tel'); await page.waitForFunction(() => window.__saved.length === 1); await page.click('#res-json'); await page.waitForFunction(() => window.__saved.length === 2);
let saved = await q(() => window.__saved.map((s) => ({ filename: s.filename, n: (s.text || s.b64).length, head: (s.text || '').slice(0, 60) })));
ok('one drive offers two downloads: telemetry CSV and results JSON', saved[0].filename === 'D5.csv' && saved[1].filename === 'browser-round3-results.json', JSON.stringify(saved));
ok('the saved CSV is the published D5 file, byte for byte', (await q(() => window.__saved[0].text)) === fs.readFileSync('round3/telemetry/D5.csv', 'utf8'));
await page.click('#res-close');
ok('back to the Drives sheet', await shownId('sheet-drives') && await q(() => window.QR.mode === 'menu'));

// ---- Run all, as fast as the machine allows
await page.click('#sheet-drives [data-set="dspeed"] [data-v="2"]');
const t0 = Date.now(); await page.click('#b-runall'); await waitResults(); const secs = (Date.now() - t0) / 1000;
const all = await q(() => ({ dig: window.QR.results.digest(null), names: window.QR.results.names, res: window.QR.results.resultsJSON('game'), sub: document.getElementById('res-sub').textContent, rows: document.querySelectorAll('#res-table tr.in, #res-table tr.out, #res-table tr.none').length, ins: document.querySelectorAll('#res-table tr.in').length, outs: document.querySelectorAll('#res-table tr.out').length }));
ok('Run all completes', all.names.length >= 14, all.names.length + ' runs in ' + secs.toFixed(0) + ' s: ' + all.sub);
ok('all 37 results listed, every target of the game set inside', all.rows === 37 && all.outs === 0 && all.ins === 28, all.ins + ' inside, ' + all.outs + ' outside, ' + all.rows + ' rows');
const refc = await q(() => ({ head: [...document.querySelectorAll('#res-table th')].map((e) => e.textContent), rin: document.querySelectorAll('#res-table td.r.in').length, rout: document.querySelectorAll('#res-table td.r.out').length, sub: document.getElementById('res-sub').textContent }));
ok('the results screen shows the ordinary set beside the game set, for reference', refc.head.length === 5 && /ordinary/.test(refc.head[4]) && /game/.test(refc.head[2]) && refc.rin + refc.rout === 28 && refc.rout > 0 && new RegExp('against the ordinary set: ' + refc.rin + ' inside, ' + refc.rout + ' outside').test(refc.sub) && /Driver aids in these drives: mild/.test(refc.sub), refc.rin + ' inside, ' + refc.rout + ' outside the ordinary set');
ok('the page reproduces the published run exactly (same telemetry digest as the files made in Node)', all.dig === pub.digest && /Identical to the published run/.test(all.sub), all.dig + ' vs ' + pub.digest);
ok('results JSON equals the published results.json', JSON.stringify(all.res) === JSON.stringify(pub.results));
// zip with everything
await q(() => { window.__saved.length = 0; }); await page.click('#res-zip'); await page.waitForFunction(() => window.__saved.length === 1, null, { timeout: 120000 });
const z = await q(() => window.__saved[0]); fs.mkdirSync('out/zip', { recursive: true }); fs.writeFileSync('out/zip/all.zip', Buffer.from(z.b64, 'base64'));
const listing = execFileSync('python3', ['-c', 'import zipfile,sys,json\nz=zipfile.ZipFile("out/zip/all.zip")\nprint(json.dumps({"bad":z.testzip(),"names":z.namelist(),"d7":z.read("round3/telemetry/D7.csv").decode()[:200],"res":json.loads(z.read("round3/results.json")),"set":json.loads(z.read("round3/settings.json"))["format"],"size":sum(i.file_size for i in z.infolist()),"packed":sum(i.compress_size for i in z.infolist())}))']).toString();
const L = JSON.parse(listing);
ok('Run all offers one zip: results, settings and a CSV per run', z.filename === 'browser-round3-all-drives.zip' && L.bad === null && L.names.includes('round3/results.json') && L.names.includes('round3/settings.json') && L.names.filter((n) => /^round3\/telemetry\/D.*\.csv$/.test(n)).length === all.names.length, L.names.length + ' files, ' + (L.size / 1e6).toFixed(1) + ' MB packed to ' + (L.packed / 1e6).toFixed(1) + ' MB');
ok('zip contents are the published ones', JSON.stringify(L.res) === JSON.stringify(pub.results) && L.set === 'quay-run-settings-2' && L.d7.startsWith('# max_steer_deg='));
// a second full run gives exactly the same numbers
await page.click('#res-again'); await waitResults();
ok('a second Run all gives exactly the same telemetry', (await q(() => window.QR.results.digest(null))) === all.dig);
// target set "fast": same numbers, checked against the other ranges
await page.click('#res-close'); await page.click('#sheet-drives [data-set="tset"] [data-v="2"]'); await page.click('#b-lastres'); await frames(1);
const fast = await q(() => ({ outs: document.querySelectorAll('#res-table tr.out').length, none: [...document.querySelectorAll('#res-table tr.none td:first-child')].map((e) => e.textContent), head: document.querySelector('#res-table th:nth-child(3)').textContent, json: window.QR.results.resultsJSON('fast').target_set }));
ok('choosing the fast set checks the same results against the fast ranges', fast.outs > 0 && /fast/i.test(fast.head) && fast.json === 'fast' && fast.none.includes('0 to 30 mph') && fast.none.includes('Speed after 100 m'), fast.outs + ' outside; head ' + fast.head);
await page.click('#res-close'); await page.click('#sheet-drives [data-set="tset"] [data-v="0"]');
// the ordinary set chosen: checked against it, with no second column
await page.click('#sheet-drives [data-set="tset"] [data-v="1"]'); await page.click('#b-lastres'); await frames(1);
const ordc = await q(() => ({ head: [...document.querySelectorAll('#res-table th')].map((e) => e.textContent), outs: document.querySelectorAll('#res-table tr.out').length, json: window.QR.results.resultsJSON('ordinary').target_set }));
ok('the ordinary set can still be chosen as the set to check against', ordc.head.length === 4 && /ordinary/.test(ordc.head[2]) && ordc.outs === refc.rout && ordc.json === 'ordinary', ordc.outs + ' outside');
await page.click('#res-close'); await page.click('#sheet-drives [data-set="tset"] [data-v="0"]');
await page.screenshot({ path: 'shots/r3_drives_sheet.png' });

// ---- tuning panel: menu button and key, live sliders, save, load, reset, export
await page.click('#sheet-drives [data-home]'); await page.click('#b-tune');
ok('the menu button opens the tuning panel', await shownId('tune'));
await page.keyboard.press('KeyT'); ok('T closes it', !(await shownId('tune'))); await page.keyboard.press('KeyT'); ok('and T opens it', await shownId('tune'));
const nP = await q(() => [document.querySelectorAll('#tune .prm input[type="range"]').length, document.querySelectorAll('#tune .prm input[type="number"]').length]);
ok('every setting has a slider and a number box', nP[0] === nP[1] && nP[0] > 100, nP.join(' sliders, ') + ' boxes');
const need = ['mass', 'frontWeight', 'cgHeight', 'muLat', 'peakSlipAngle', 'maxSteer', 'steerSpeed', 'steerReturn', 'engineScale', 'muLong', 'cdA', 'brakeTorque', 'brakeBias', 'handbrakeGrip', 'handbrakeDrag', 'lockGrip', 'absSlip', 'tcSlip', 'escHold', 'springF', 'arbF', 'bumpF', 'wetGrip', 'camDist', 'camHeight', 'camLag', 'camFovRest', 'camFovSpeed', 'padDeadzone', 'padCurve', 'padTrigger', 'keySteerIn', 'keySteerOut', 'keyThrottleIn', 'keyBrakeIn'];
ok('the settings the spec names are all there', await q((ks) => ks.every((k) => document.getElementById('p-' + k) && document.getElementById('r-' + k)), need));
ok('controller defaults: dead zone 0.10, curve 1.5', await q(() => window.QR.params.padDeadzone === 0.1 && window.QR.params.padCurve === 1.5));
await q(() => { const d = document.getElementById('p-mass').closest('details'); d.open = true; });
await page.fill('#p-mass', '1100'); ok('a number box acts at once', await q(() => window.QR.car.d.m === 1175 && window.QR.params.mass === 1100 && document.getElementById('r-mass').value === '1100'));
await q(() => { const r = document.getElementById('r-camDist'); r.closest('details').open = true; r.value = '8'; r.dispatchEvent(new Event('input', { bubbles: true })); });
ok('a slider acts at once', await q(() => window.QR.params.camDist === 8 && document.getElementById('p-camDist').value === '8'));
ok('a change marks the kept results as measured with other settings', await q(() => window.QR.results.stale === true));
await page.fill('#tune-name', 'heavy car');
await page.click('#b-savesettings'); const setText = await q(() => document.getElementById('ex-text').value); let sj = null; try { sj = JSON.parse(setText); } catch (e) { /* below */ }
ok('Save settings gives JSON with every value, the name and the date', !!sj && sj.format === 'quay-run-settings-2' && sj.values.mass === 1100 && sj.values.camDist === 8 && sj.name === 'heavy car' && !isNaN(Date.parse(sj.date)) && Object.keys(sj.values).length === nP[0] && sj.changed_from_defaults.mass.default === 950, sj ? Object.keys(sj).join(',') : setText.slice(0, 100));
await q(() => { window.__saved.length = 0; }); await page.click('#ex-save'); await page.waitForFunction(() => window.__saved.length === 1);
ok('and saves it as a file', (await q(() => window.__saved[0].filename)) === 'quay-run-settings-heavy-car.json');
await page.click('#ex-close');
await page.click('#b-exportall'); const both = JSON.parse(await q(() => document.getElementById('ex-text').value));
ok('Export settings and results: one JSON with the full settings, the latest results, the date and the name', both.settings.values.mass === 1100 && both.results.format === 'ledger-driving-result-1' && both.results.metrics['M1.0_30_s'] === pub.results.metrics['M1.0_30_s'] && both.name === 'heavy car' && !isNaN(Date.parse(both.date)) && both.results_match_settings === false, Object.keys(both).join(','));
await page.click('#ex-close');
await page.click('#b-defaults'); ok('Reset to defaults', await q(() => window.QR.params.mass === 950 && window.QR.car.d.m === 1025 && window.QR.params.camDist === 5.8 && document.getElementById('p-mass').value === '950'));
fs.writeFileSync('out/zip/settings-test.json', setText);
await page.setInputFiles('#f-settings', 'out/zip/settings-test.json'); await page.waitForFunction(() => window.QR.params.mass === 1100, null, { timeout: 20000 });
ok('Load settings reads the saved file back', await q(() => window.QR.params.camDist === 8 && window.QR.car.d.m === 1175 && document.getElementById('tune-name').value === 'heavy car' && /Loaded \d+ settings/.test(document.getElementById('tune-msg').textContent)), await q(() => document.getElementById('tune-msg').textContent));
await page.setInputFiles('#f-settings', { name: 'bad.json', mimeType: 'application/json', buffer: Buffer.from('not json') }); await page.waitForFunction(() => /not valid JSON/.test(document.getElementById('tune-msg').textContent), null, { timeout: 20000 });
ok('a bad file is refused with a plain message and changes nothing', await q(() => window.QR.params.mass === 1100));
// a changed car gives changed numbers, and the results say so
await page.keyboard.press('KeyT'); await page.click('[data-sheet="drives"]'); await page.click('#b-D1'); await waitResults();
const heavy = await q(() => ({ t: window.QR.results.metrics()['M1.0_60_s'], sub: document.getElementById('res-sub').textContent }));
ok('a heavier car is slower, and the results screen says the settings differ', heavy.t > pub.results.metrics['M1.0_60_s'] + 0.5 && /2 settings differ from the defaults/.test(heavy.sub), heavy.t + ' s; ' + heavy.sub);
await page.click('#res-close'); await page.keyboard.press('KeyT'); await page.click('#b-defaults'); await page.keyboard.press('KeyT');

// the bare car: the same drive with the driver aids off gives other numbers, and the screen says so
await page.click('#sheet-drives [data-set="daids"] [data-v="0"]'); await page.click('#b-D2'); await waitResults();
const bare = await q(() => ({ m: window.QR.results.metrics(), sub: document.getElementById('res-sub').textContent, note: document.getElementById('drives-note').textContent, names: window.QR.results.names }));
ok('the drives can be rerun on the bare car (aids off), and the results say which was used', bare.m['M3.brake_70_m'] < pub.results.metrics['M3.brake_70_m'] - 1 && /Driver aids in these drives: none/.test(bare.sub) && bare.names.every((n) => /^D2/.test(n)), 'braking from 70: ' + bare.m['M3.brake_70_m'] + ' m bare, ' + pub.results.metrics['M3.brake_70_m'] + ' m with the aids');
await page.click('#res-close'); await page.click('#sheet-drives [data-set="daids"] [data-v="1"]');
// ---- controller (standard mapping), keyboard ramps, which input is active
await page.click('#sheet-drives [data-home]'); await page.click('#b-drive'); await frames(3);
ok('back in the town for hand driving', await q(() => window.QR.mode === 'drive' && window.QR.world === 'town' && Math.abs(window.QR.car.pos[0]) < 200));
ok('on-screen note until a controller is seen', await q(() => document.getElementById('in-pad').textContent === 'Controller not detected yet: press any button on it' && document.getElementById('in-dev').textContent === 'Keyboard'));
const pad = (o = {}) => q((o) => { const b = []; for (let i = 0; i < 17; i++) b.push({ pressed: false, touched: false, value: 0 }); for (const k in (o.b || {})) { b[k].value = o.b[k]; b[k].pressed = o.b[k] > 0.5; } window.__pads[o.slot || 0] = o.gone ? null : { id: 'Test pad (STANDARD GAMEPAD)', index: 0, connected: true, mapping: o.mapping === undefined ? 'standard' : o.mapping, axes: [o.x || 0, o.y || 0, o.rx || 0, o.ry || 0], buttons: b, timestamp: performance.now() }; }, o);
await pad({ mapping: '' }); await frames(3);
ok('a controller that is not in the standard mapping is not used, and the note says so', await q(() => /not in the standard layout/.test(document.getElementById('in-pad').textContent) && window.QR.input.pad === null));
await pad({}); await frames(3);
ok('a standard controller is seen: the note goes away, input stays on Keyboard until it is used', await q(() => document.getElementById('in-pad').textContent === '' && document.getElementById('in-dev').textContent === 'Keyboard' && window.QR.input.padSeen));
await pad({ b: { 7: 0.6 } }); await frames(4);
ok('right trigger (button 7) is throttle, as an analogue value, and the screen says Controller', await q(() => { const e = (0.6 - 0.05) / 0.95; return Math.abs(window.QR.car.ctl.throttle - e) < 0.02 && document.getElementById('in-dev').textContent === 'Controller'; }), 'throttle ' + (await q(() => window.QR.car.ctl.throttle)).toFixed(3));
await pad({ b: { 6: 0.4 } }); await frames(4);
ok('left trigger (button 6) is brake', await q(() => Math.abs(window.QR.car.ctl.brake - (0.4 - 0.05) / 0.95) < 0.02 && window.QR.car.ctl.throttle < 0.01), 'brake ' + (await q(() => window.QR.car.ctl.brake)).toFixed(3));
await pad({ b: { 0: 1 } }); await frames(3); const hb0 = await q(() => window.QR.car.ctl.handbrake); await pad({ b: { 5: 1 } }); await frames(3); const hb5 = await q(() => window.QR.car.ctl.handbrake);
ok('handbrake on button 0, and on button 5 too', hb0 === 1 && hb5 === 1);
await pad({ x: 0.08 }); await frames(3); const s0 = await q(() => window.QR.input.out.steer);
await pad({ x: 0.55 }); await frames(3); const s1 = await q(() => window.QR.input.out.steer);
await pad({ x: -1 }); await frames(3); const s2 = await q(() => window.QR.input.out.steer);
ok('left stick axis 0 steers: dead zone 0.10, curve 1.5, right is right', s0 === 0 && Math.abs(s1 + Math.pow(0.5, 1.5)) < 1e-6 && s2 === 1, [s0, s1, s2].join(' '));
await q(() => { window.QR.params.padCurve = 1; window.QR.params.padDeadzone = 0.3; }); await pad({ x: 0.65 }); await frames(3);
ok('dead zone and curve follow the tuning panel live', Math.abs((await q(() => window.QR.input.out.steer)) + 0.5) < 1e-6); await q(() => { window.QR.params.padCurve = 1.5; window.QR.params.padDeadzone = 0.1; });
await pad({}); await page.keyboard.down('KeyW'); await frames(3);
ok('pressing a key switches the screen back to Keyboard', await q(() => document.getElementById('in-dev').textContent === 'Keyboard'));
await page.keyboard.up('KeyW'); await frames(2);
// the ramps themselves, one physics step at a time, at the rates in the tuning panel
const ramp = await q(() => { const I = window.QR.input, P = window.QR.params, dt = 1 / 120, keep = { ...I.down }; I.device = 'Keyboard'; I.k.thr = I.k.brk = I.k.steer = 0; I.ease = 0; I.spin = 0;
  I.down = { thr: true, left: true }; const a = { ...I.step(dt) }, b = { ...I.step(dt) };
  for (let i = 0; i < 200; i++) I.step(dt); const full = { ...I.out };
  I.down = { brk: true }; const c = { ...I.step(dt) }; for (let i = 0; i < 200; i++) I.step(dt); const d = { ...I.out };
  const si = P.keySteerIn; P.keySteerIn = 1.2; I.k.steer = 0; I.down = { right: true }; const e = I.step(dt).steer; P.keySteerIn = si; I.down = keep; I.k.thr = I.k.brk = I.k.steer = 0;
  return { a, b, full, c, d, e, P: { ti: P.keyThrottleIn, si: P.keySteerIn, so: P.keySteerOut, to: P.keyThrottleOut, bm: P.keyBrakeMax } }; });
const near = (x, y) => Math.abs(x - y) < 1e-9;
ok('held keys ramp into analogue values at the set rates', near(ramp.a.throttle, ramp.P.ti / 120) && near(ramp.b.throttle, 2 * ramp.P.ti / 120) && near(ramp.a.steer, ramp.P.si / 120) && ramp.full.throttle === 1 && ramp.full.steer === 1, JSON.stringify([ramp.a.throttle, ramp.b.throttle, ramp.a.steer]));
ok('released keys ramp back: steering returns to centre, throttle falls, the brake key stops at its limit', near(ramp.c.steer, 1 - ramp.P.so / 120) && near(ramp.c.throttle, 1 - ramp.P.to / 120) && ramp.d.steer === 0 && ramp.d.throttle === 0 && near(ramp.d.brake, ramp.P.bm), JSON.stringify([ramp.c.steer, ramp.c.throttle, ramp.d.brake]));
ok('the ramp rates follow the tuning panel live', near(ramp.e, -1.2 / 120));
await pad({ gone: true }); await frames(3);
ok('unplugging the controller mid-game is handled', await q(() => window.QR.input.pad === null && document.getElementById('in-dev').textContent === 'Keyboard' && isFinite(window.QR.car.pos[0])));
await pad({ b: { 7: 1 } }); await frames(3);
ok('and plugging it back in works straight away', await q(() => window.QR.car.ctl.throttle > 0.9 && document.getElementById('in-dev').textContent === 'Controller'));
await pad({ gone: true });
// a scripted drive ignores the controller as well
await page.keyboard.press('Escape'); await page.click('[data-sheet="drives"]'); await pad({ b: { 6: 1, 0: 1 }, x: 1 }); await page.click('#b-D7'); await waitResults();
ok('a scripted drive ignores a controller held at full lock and full brake', (await q(() => window.QR.results.digest(['D7']))) === (await q(() => { return null; }), fs.existsSync('round3/telemetry/D7.csv') ? await q((t) => { const R = window.QR.results; return R.runs.D7.toCSV() === t ? R.digest(['D7']) : 'differs'; }, fs.readFileSync('round3/telemetry/D7.csv', 'utf8')) : ''));
await pad({ gone: true }); await page.click('#res-close');

// ---- notes
await page.click('#sheet-drives [data-home]'); await page.click('[data-sheet="how"]');
const notes = await q(() => { const s = document.getElementById('sheet-how'); return { first: s.querySelector('h3').textContent, count: (s.querySelector('#r3-targets .count') || {}).textContent, text: s.querySelector('#r3-targets').textContent, rows: s.querySelectorAll('#r3-targets tr.in').length, files: s.querySelectorAll('#r3-files button').length, dash: /\u2014/.test(s.textContent), it: s.querySelectorAll('i, em').length, note: s.querySelector('#r3-note').textContent.length }; });
ok('the notes open with the dated Round three note', /^Round three, 18 November 2026$/.test(notes.first) && notes.note > 400, notes.first);
ok('it says which game targets are met, with the numbers, and shows the ordinary set for reference', /All 28 targets of the game set are met/.test(notes.count || '') && notes.rows === 28 && /against the ordinary set, for reference only/.test(notes.text) && /driver aids switched off/.test(notes.text), notes.count);
ok('the published files are listed', notes.files === pub.files.length && notes.files >= 20, notes.files + ' files');
// part B in the note: what was added, the measured lines, what fought, what does not feel right yet
const nb = await q(() => { const s = document.getElementById('sheet-how'); return { lines: [...s.querySelectorAll('#r3-partb li')].map((l) => l.textContent), shown: !s.querySelector('#r3-partb').hidden, heads: [...s.querySelectorAll('h3')].map((h) => h.textContent), partbFile: [...s.querySelectorAll('#r3-files button')].some((b) => b.textContent === 'round3/partb.json'), order: [...s.querySelectorAll('h3, #r3-targets, #r3-partb')].map((e) => e.id || e.textContent) }; });
const pbAll = nb.lines.join(' ');
ok('the note gives the enter and exit times, the traffic counts, the typical chase length and the escape rate, as measured', nb.shown && nb.lines.length === pub.partb.length && nb.lines.every((l, i) => l === pub.partb[i]) && /getting out takes \d\.\d\d s/.test(pbAll) && /slide across, \d\.\d\d s/.test(pbAll) && /\d+ cars driving, \d+ parked/.test(pbAll) && /\d+% escaped/.test(pbAll) && /typically after \d+ s/.test(pbAll) && /Typical time to be caught: \d+ s/.test(pbAll), nb.lines.length + ' measured lines');
ok('and what was added, what fought and what does not feel right yet, in that order after the targets', nb.heads.includes('Part B, measured') && ['Part A: what changed and was added', 'Part B: what was added', 'r3-targets', 'r3-partb-h', 'r3-partb', 'What fought, and how it was chosen', 'What does not feel right yet', 'Not in this round, and what could not be done'].every((h, i, a) => nb.order.indexOf(h) >= 0 && (i === 0 || nb.order.indexOf(h) > nb.order.indexOf(a[i - 1]))) && nb.partbFile, nb.order.slice(0, 9).join(' > '));
ok('no em-dashes or italics in the notes', !notes.dash && notes.it === 0);
await page.click('#r3-files button:nth-child(2)'); await page.waitForFunction(() => !document.getElementById('export').hidden, null, { timeout: 20000 });
ok('a published file opens from the notes', (await q(() => document.getElementById('ex-text').value)) === fs.readFileSync('round3/results.json', 'utf8'));
await page.click('#ex-close');
await page.screenshot({ path: 'shots/r3_notes.png' });

// ---- A2: the gearbox choice is remembered
await page.click('#sheet-how [data-home]'); await page.click('#b-drive'); await frames(2);
await page.keyboard.press('KeyG'); await frames(2);
ok('G switches to the manual gearbox', await q(() => window.QR.S.auto === 0 && window.QR.car.auto === false && JSON.parse(localStorage.getItem('quayrun.settings3')).auto === 0));
await page.reload(); await page.waitForFunction(() => window.QR && window.QR.frames > 2, null, { timeout: 240000 });
ok('and the choice is remembered on the next visit', await q(() => window.QR.S.auto === 0 && window.QR.car.auto === false && document.querySelector('#sheet-settings [data-set="auto"] [aria-pressed="true"]').textContent === 'Manual'));
await page.click('[data-sheet="settings"]'); await page.click('#sheet-settings [data-set="auto"] [data-v="1"]');
ok('Settings switches it back to automatic', await q(() => window.QR.S.auto === 1 && window.QR.car.auto === true));

// ---- A3, A4, A5 settings: camera shake, motion blur, three volumes
await page.click('#sheet-settings [data-set="shake"] [data-v="0"]'); const sh0 = await q(() => window.QR.cam.shake); await page.click('#sheet-settings [data-set="shake"] [data-v="1"]');
ok('a setting turns the camera shake off and on', sh0 === false && await q(() => window.QR.cam.shake === true && window.QR.S.shake === 1));
await q(() => { for (const [id, v] of [['volE', 30], ['volT', 60], ['volW', 90]]) { const e = document.getElementById(id); e.value = v; e.dispatchEvent(new Event('input', { bubbles: true })); } });
ok('volume settings for engine, tyres and world', await q(() => { const v = window.QR.audio.vols, S = window.QR.S; return Math.abs(v.engine - 0.3) < 1e-9 && Math.abs(v.tyres - 0.6) < 1e-9 && Math.abs(v.world - 0.9) < 1e-9 && S.volE === 0.3 && S.volT === 0.6 && S.volW === 0.9; }));
await q(() => { for (const id of ['volE', 'volT', 'volW']) { const e = document.getElementById(id); e.value = 100; e.dispatchEvent(new Event('input', { bubbles: true })); } });
await page.screenshot({ path: 'shots/r3_settings.png' });
// the mix itself, rendered offline through the real sound system: road and wind rise with speed, the wet road
// hisses, each volume acts on its own group, and impacts grow with speed
const mix = await q(async () => {
  const A = window.QR.audio.constructor, sr = 44100;
  const run = async (secs, st, vols, ev) => { const oc = new OfflineAudioContext(2, sr * secs, sr), a = new A(); a.vol = 1; await a.init(oc); if (vols) a.setVolumes(vols);
    a.update(0.05, st); if (ev) oc.suspend(1).then(() => { ev(a); oc.resume(); });      // the state is steady, so it is set once; an impact is fired at one second
    const buf = await oc.startRendering(), d = buf.getChannelData(0), from = Math.floor(sr * 0.8); let s = 0, hi = 0, pk = 0, lp = 0; for (let i = from; i < d.length; i++) { const v = d[i]; s += v * v; lp += (v - lp) * 0.35; const h = v - lp; hi += h * h; if (Math.abs(v) > pk) pk = Math.abs(v); }
    return { rms: Math.sqrt(s / (d.length - from)), hi: Math.sqrt(hi / (d.length - from)), pk }; };
  const base = { rpm: 850, load: 0, cut: false, speed: 0, use: 0, slip: 0, wet: 0, rain: 0, cobble: 0, puddle: 0, scrape: 0, steam: 0, horn: false, siren: null };
  const quiet = { engine: 0, tyres: 1, world: 1 }, out = {};
  out.r30 = await run(2, { ...base, speed: 13.4 }, quiet); out.r60 = await run(2, { ...base, speed: 26.8 }, quiet); out.r90 = await run(2, { ...base, speed: 40.2 }, quiet);
  out.wet60 = await run(2, { ...base, speed: 26.8, wet: 1 }, quiet);
  out.wind60 = await run(2, { ...base, speed: 26.8 }, { engine: 0, tyres: 0, world: 1 }); out.wind90 = await run(2, { ...base, speed: 40.2 }, { engine: 0, tyres: 0, world: 1 });
  out.eng = await run(2, { ...base, rpm: 3500, load: 0.8 }, { engine: 1, tyres: 0, world: 0 }); out.engOff = await run(2, { ...base, rpm: 3500, load: 0.8 }, { engine: 0, tyres: 0, world: 0 });
  out.sq0 = await run(2, { ...base, speed: 6, use: 0.78 }, { engine: 0, tyres: 1, world: 0 }); out.sq1 = await run(2, { ...base, speed: 6, use: 0.9 }, { engine: 0, tyres: 1, world: 0 }); out.sq2 = await run(2, { ...base, speed: 6, use: 1 }, { engine: 0, tyres: 1, world: 0 }); out.sq3 = await run(2, { ...base, speed: 6, use: 1, slip: 0.7 }, { engine: 0, tyres: 1, world: 0 });
  for (const [k, v] of [['tap', 1.5], ['thump', 4.5], ['crunch', 9], ['glass', 16]]) out[k] = await run(1.6, base, { engine: 0, tyres: 0, world: 1 }, (a) => { out[k + 'T'] = a.impact(v, 'wall'); });
  return out;
});
ok('road noise rises with speed', mix.r60.rms > mix.r30.rms * 1.3 && mix.r90.rms > mix.r60.rms * 1.15, [mix.r30.rms, mix.r60.rms, mix.r90.rms].map((v) => v.toFixed(4)).join(' at 30, 60, 90 mph: '));
ok('a wet road adds a hiss on top of it', mix.wet60.hi > mix.r60.hi * 1.5, 'high part ' + mix.r60.hi.toFixed(4) + ' dry, ' + mix.wet60.hi.toFixed(4) + ' wet');
ok('wind noise grows with speed', mix.wind90.rms > mix.wind60.rms * 1.5 && mix.wind60.rms > 0.001, mix.wind60.rms.toFixed(4) + ' at 60, ' + mix.wind90.rms.toFixed(4) + ' at 90 mph');
ok('the engine volume acts on the engine alone', mix.eng.rms > 0.02 && mix.engOff.rms < mix.eng.rms * 0.01, mix.eng.rms.toFixed(4) + ' against ' + mix.engOff.rms.toFixed(6));
ok('tyre squeal: nothing below 80% of the grip limit, then louder to the limit and louder again with slip', mix.sq1.hi > mix.sq0.hi * 1.5 && mix.sq2.hi > mix.sq1.hi * 1.3 && mix.sq3.hi > mix.sq2.hi * 1.3, 'upper part of the sound at 78%, 90%, 100% of grip and sliding: ' + [mix.sq0.hi, mix.sq1.hi, mix.sq2.hi, mix.sq3.hi].map((v) => v.toFixed(4)).join(' / '));
ok('impact sounds grow with impact speed: tap, thump, crunch, glass', mix.tapT === 'tap' && mix.thumpT === 'thump' && mix.crunchT === 'crunch' && mix.glassT === 'glass' && mix.thump.pk > mix.tap.pk * 1.5 && mix.crunch.pk > mix.thump.pk && mix.glass.hi > mix.crunch.hi, ['tap', 'thump', 'crunch', 'glass'].map((k) => k + ' ' + mix[k].pk.toFixed(3)).join(', '));

// ---- A3 in the page: look behind on a key, free look on the right stick
await page.click('#sheet-settings [data-home]'); await page.click('#b-drive'); await frames(2);
await page.keyboard.down('KeyB'); await frames(8); const back1 = await q(() => window.QR.cam.back); await page.keyboard.up('KeyB'); await frames(10); const back0 = await q(() => window.QR.cam.back);
ok('B held looks behind, released looks ahead again', back1 > 0.5 && back0 < back1 * 0.6, back1.toFixed(2) + ' then ' + back0.toFixed(2));
await pad({ rx: 1 }); await frames(6); const fr1 = await q(() => window.QR.cam.free); await pad({ rx: -1 }); await frames(12); const fr2 = await q(() => window.QR.cam.free); await pad({ b: { 4: 1 } }); await frames(8); const back2 = await q(() => window.QR.cam.back);
ok('the right stick swings the view round the car, both ways; LB looks behind', fr1 < -0.02 && fr2 > fr1 && back2 > 0.5, fr1.toFixed(2) + ' then ' + fr2.toFixed(2));
await pad({ gone: true }); await frames(2);

// ---- A5: motion blur smears the edges of the view at speed and leaves the middle alone; a setting turns it off
const blurT = await q(() => {
  const Q = window.QR, g = Q.core.renderer.getContext(), w = g.drawingBufferWidth, h = g.drawingBufferHeight;
  if (!Q.blur) return null;
  const inp = { steer: 0, throttle: 1, brake: 0, handbrake: 0, direct: false, analog: true }; Q.run(700, () => inp);
  const detail = (k) => { Q.blur.render(Q.core.scene, Q.core.camera, k, 0.5, 0.5); const px = new Uint8Array(w * h * 4); g.readPixels(0, 0, w, h, g.RGBA, g.UNSIGNED_BYTE, px);
    const grad = (x0, x1, y0, y1) => { let s = 0, n = 0; for (let y = y0; y < y1; y += 2) for (let x = x0; x < x1 - 1; x++) { const i = (y * w + x) * 4; s += Math.abs(px[i] - px[i + 4]) + Math.abs(px[i + 1] - px[i + 5]); n++; } return s / n; };
    return { edge: grad(0, Math.floor(w * 0.12), Math.floor(h * 0.25), Math.floor(h * 0.9)) + grad(Math.floor(w * 0.88), w, Math.floor(h * 0.25), Math.floor(h * 0.9)), mid: grad(Math.floor(w * 0.42), Math.floor(w * 0.58), Math.floor(h * 0.3), Math.floor(h * 0.6)) }; };
  return { off: detail(0), on: detail(0.05), mph: Q.car.speed * 2.237 };
});
ok('motion blur softens the edges of the view at speed and leaves the middle sharp', !!blurT && blurT.on.edge < blurT.off.edge * 0.9 && Math.abs(blurT.on.mid - blurT.off.mid) < blurT.off.mid * 0.05 + 0.05, blurT ? `at ${blurT.mph.toFixed(0)} mph: edge detail ${blurT.off.edge.toFixed(2)} without, ${blurT.on.edge.toFixed(2)} with; middle ${blurT.off.mid.toFixed(2)} and ${blurT.on.mid.toFixed(2)}` : 'no blur on this graphics card');
await page.keyboard.press('Escape'); await page.click('[data-sheet="settings"]'); await page.click('#sheet-settings [data-set="blur"] [data-v="0"]');
ok('a setting switches motion blur off', await q(() => window.QR.S.blur === 0)); await page.click('#sheet-settings [data-set="blur"] [data-v="1"]');
await page.click('#sheet-settings [data-home]');

// ---- A6: save the page, and run the saved copy from a local file with a controller
await q(() => { window.__saved.length = 0; }); await page.click('#b-savepage'); await page.waitForFunction(() => window.__saved.length === 1, null, { timeout: 60000 });
const sp = await q(() => ({ name: window.__saved[0].filename, b64: window.__saved[0].b64, text: window.__saved[0].text, msg: document.getElementById('save-msg').textContent, line: document.getElementById('save-line').textContent, btn: document.getElementById('b-savepage').textContent }));
const savedBytes = sp.b64 ? Buffer.from(sp.b64, 'base64') : Buffer.from(sp.text, 'utf8'), built = fs.readFileSync('dist/index.html');
ok('the menu has "Save this page to play with a controller", with a line about Chrome or Edge', /^Save this page to play with a controller/.test(sp.btn) && /Chrome or Edge/.test(sp.line) && /Chrome or Edge/.test(sp.msg), sp.msg);
ok('it saves the whole page as one file, identical to the published page', sp.name === 'quay-run.html' && savedBytes.equals(built), savedBytes.length + ' bytes saved, ' + built.length + ' published');
fs.mkdirSync('out/saved', { recursive: true }); fs.writeFileSync('out/saved/quay-run.html', savedBytes);
{
  const ctx2 = await browser.newContext({ viewport: { width: 900, height: 520 }, deviceScaleFactor: 1 }), p2 = await ctx2.newPage(), e2 = [];
  p2.on('console', (m) => { const t = m.text(); if ((m.type() === 'error' || m.type() === 'warning') && !/GPU stall|ReadPixels|ERR_TUNNEL|fonts\.g|net::ERR|ERR_FILE_NOT_FOUND|ERR_INTERNET/.test(t)) e2.push(m.type() + ': ' + t.slice(0, 300)); });
  p2.on('pageerror', (e) => e2.push('PAGEERROR: ' + String(e.stack || e).slice(0, 600)));
  await p2.addInitScript(() => { window.__pads = [null, null, null, null]; navigator.getGamepads = () => window.__pads; });
  await p2.goto('file://' + process.cwd() + '/out/saved/quay-run.html'); await p2.waitForFunction(() => window.QR && window.QR.frames > 2, null, { timeout: 240000 });
  const f2 = async (n = 3) => { await p2.evaluate(() => { window.QR.frames = 0; }); await p2.waitForFunction((k) => window.QR.frames > k, n, { timeout: 180000 }); };
  const s1 = await p2.evaluate(() => ({ proto: location.protocol, note: document.getElementById('padnote').textContent, line: document.getElementById('save-line').textContent, pub: !!window.QR_PUBLISHED, rows: document.querySelectorAll('#r3-targets tr.in').length }));
  ok('the saved copy runs from a local file', s1.proto === 'file:' && s1.pub && s1.rows === 28 && e2.length === 0, e2.slice(0, 3).join(' | ') || 'no errors, notes and published numbers present');
  ok('saved copy, no controller yet: the Controls note says to press a button', /saved copy/.test(s1.note) && /Controller not detected yet/.test(s1.note) && /saved copy/.test(s1.line), s1.note);
  await p2.click('#b-drive'); await f2(2);
  await p2.evaluate(() => { const b = []; for (let i = 0; i < 17; i++) b.push({ pressed: false, touched: false, value: 0 }); b[7] = { pressed: true, touched: true, value: 0.8 }; window.__pads[0] = { id: 'Test pad (STANDARD GAMEPAD Vendor: 045e)', index: 0, connected: true, mapping: 'standard', axes: [0, 0, 0, 0], buttons: b, timestamp: performance.now() }; });
  await f2(4);
  const s2 = await p2.evaluate(() => ({ note: document.getElementById('padnote').textContent, dev: document.getElementById('in-dev').textContent, thr: window.QR.car.ctl.throttle, short: document.getElementById('in-pad').textContent }));
  ok('the saved copy sees a controller and drives with it; the note says it is in use', /^Controller in use: Test pad/.test(s2.note) && s2.dev === 'Controller' && s2.thr > 0.7 && s2.short === '', s2.note + ' throttle ' + s2.thr.toFixed(2));
  await p2.evaluate(() => { window.__pads[0] = { ...window.__pads[0], mapping: '' }; }); await f2(3);
  ok('a controller in a layout that is not standard: the note says it is not used', /not in the standard layout/.test(await p2.evaluate(() => document.getElementById('padnote').textContent)));
  await ctx2.close();
}
// the same page where the view blocks controllers (as the Claude view does)
{
  const ctx3 = await browser.newContext({ viewport: { width: 900, height: 520 }, deviceScaleFactor: 1 }), p3 = await ctx3.newPage();
  await p3.addInitScript(() => { navigator.getGamepads = () => { throw new DOMException('Access to the feature "gamepad" is disallowed by permissions policy.', 'SecurityError'); }; });
  await p3.goto(url); await p3.waitForFunction(() => window.QR && window.QR.frames > 2, null, { timeout: 240000 });
  const s3 = await p3.evaluate(() => ({ note: document.getElementById('padnote').textContent, short: document.getElementById('in-pad').textContent, ok: isFinite(window.QR.car.pos[0]) }));
  ok('where the view blocks controllers, the Controls note says so and points to the save button', /does not let the page see a controller/.test(s3.note) && /Save this page to play with a controller/.test(s3.note) && /Chrome or Edge/.test(s3.note) && /No controller in this view/.test(s3.short) && s3.ok, s3.note);
  await ctx3.close();
}
ok('in an ordinary browser tab the note waits for a button press', /^Controller not detected yet/.test(await q(() => document.getElementById('padnote').textContent)));
console.log(errs.length ? '--- console (' + errs.length + ')\n' + [...new Set(errs)].slice(0, 12).join('\n') : 'no console errors');
console.log(fails ? fails + ' FAILED' : 'all passed');
await browser.close(); server.close();
process.exit(fails || errs.length ? 1 : 0);
