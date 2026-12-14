// Round two, driven the way a person would in a real (headless) browser: the Drives menu, a full "Run all",
// repeatability against the published files, downloads, the tuning panel, a mock controller, and the notes.
//   CHROMIUM_WEBGL_RENDERER=lavapipe node test/r2.mjs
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
const pub = JSON.parse(fs.readFileSync('round2/published.json', 'utf8'));

// ---- Drives menu
await page.click('[data-sheet="drives"]');
ok('Drives sheet opens with a button per drive and Run all', await q(() => document.querySelectorAll('#drive-list button').length === 8 && getComputedStyle(document.getElementById('sheet-drives')).display !== 'none' && !!document.getElementById('b-runall')));
ok('target set defaults to ordinary, speed to real time', await q(() => window.QR.S.tset === 0 && window.QR.S.dspeed === 0 && document.querySelector('#sheet-drives [data-set="tset"] [aria-pressed="true"]').textContent === 'Ordinary'));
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
ok('one drive offers two downloads: telemetry CSV and results JSON', saved[0].filename === 'D5.csv' && saved[1].filename === 'browser-round2-results.json', JSON.stringify(saved));
ok('the saved CSV is the published D5 file, byte for byte', (await q(() => window.__saved[0].text)) === fs.readFileSync('round2/telemetry/D5.csv', 'utf8'));
await page.click('#res-close');
ok('back to the Drives sheet', await shownId('sheet-drives') && await q(() => window.QR.mode === 'menu'));

// ---- Run all, as fast as the machine allows
await page.click('#sheet-drives [data-set="dspeed"] [data-v="2"]');
const t0 = Date.now(); await page.click('#b-runall'); await waitResults(); const secs = (Date.now() - t0) / 1000;
const all = await q(() => ({ dig: window.QR.results.digest(null), names: window.QR.results.names, res: window.QR.results.resultsJSON('ordinary'), sub: document.getElementById('res-sub').textContent, rows: document.querySelectorAll('#res-table tr.in, #res-table tr.out, #res-table tr.none').length, ins: document.querySelectorAll('#res-table tr.in').length, outs: document.querySelectorAll('#res-table tr.out').length }));
ok('Run all completes', all.names.length >= 14, all.names.length + ' runs in ' + secs.toFixed(0) + ' s: ' + all.sub);
ok('all 37 results listed, every target of the ordinary set inside', all.rows === 37 && all.outs === 0 && all.ins === 28, all.ins + ' inside, ' + all.outs + ' outside, ' + all.rows + ' rows');
ok('the page reproduces the published run exactly (same telemetry digest as the files made in Node)', all.dig === pub.digest && /Identical to the published run/.test(all.sub), all.dig + ' vs ' + pub.digest);
ok('results JSON equals the published results.json', JSON.stringify(all.res) === JSON.stringify(pub.results));
// zip with everything
await q(() => { window.__saved.length = 0; }); await page.click('#res-zip'); await page.waitForFunction(() => window.__saved.length === 1, null, { timeout: 120000 });
const z = await q(() => window.__saved[0]); fs.mkdirSync('out/zip', { recursive: true }); fs.writeFileSync('out/zip/all.zip', Buffer.from(z.b64, 'base64'));
const listing = execFileSync('python3', ['-c', 'import zipfile,sys,json\nz=zipfile.ZipFile("out/zip/all.zip")\nprint(json.dumps({"bad":z.testzip(),"names":z.namelist(),"d7":z.read("telemetry/D7.csv").decode()[:200],"res":json.loads(z.read("results.json")),"set":json.loads(z.read("settings.json"))["format"],"size":sum(i.file_size for i in z.infolist()),"packed":sum(i.compress_size for i in z.infolist())}))']).toString();
const L = JSON.parse(listing);
ok('Run all offers one zip: results, settings and a CSV per run', z.filename === 'browser-round2-all-drives.zip' && L.bad === null && L.names.includes('results.json') && L.names.includes('settings.json') && L.names.filter((n) => /^telemetry\/D.*\.csv$/.test(n)).length === all.names.length, L.names.length + ' files, ' + (L.size / 1e6).toFixed(1) + ' MB packed to ' + (L.packed / 1e6).toFixed(1) + ' MB');
ok('zip contents are the published ones', JSON.stringify(L.res) === JSON.stringify(pub.results) && L.set === 'quay-run-settings-2' && L.d7.startsWith('# max_steer_deg='));
// a second full run gives exactly the same numbers
await page.click('#res-again'); await waitResults();
ok('a second Run all gives exactly the same telemetry', (await q(() => window.QR.results.digest(null))) === all.dig);
// target set "fast": same numbers, checked against the other ranges
await page.click('#res-close'); await page.click('#sheet-drives [data-set="tset"] [data-v="1"]'); await page.click('#b-lastres'); await frames(1);
const fast = await q(() => ({ outs: document.querySelectorAll('#res-table tr.out').length, none: [...document.querySelectorAll('#res-table tr.none td:first-child')].map((e) => e.textContent), head: document.querySelector('#res-table th:nth-child(3)').textContent, json: window.QR.results.resultsJSON('fast').target_set }));
ok('choosing the fast set checks the same results against the fast ranges', fast.outs > 0 && /fast/i.test(fast.head) && fast.json === 'fast' && fast.none.includes('0 to 30 mph') && fast.none.includes('Speed after 100 m'), fast.outs + ' outside; head ' + fast.head);
await page.click('#res-close'); await page.click('#sheet-drives [data-set="tset"] [data-v="0"]');
await page.screenshot({ path: 'shots/r2_drives_sheet.png' });

// ---- tuning panel: menu button and key, live sliders, save, load, reset, export
await page.click('#sheet-drives [data-home]'); await page.click('#b-tune');
ok('the menu button opens the tuning panel', await shownId('tune'));
await page.keyboard.press('KeyT'); ok('T closes it', !(await shownId('tune'))); await page.keyboard.press('KeyT'); ok('and T opens it', await shownId('tune'));
const nP = await q(() => [document.querySelectorAll('#tune .prm input[type="range"]').length, document.querySelectorAll('#tune .prm input[type="number"]').length]);
ok('every setting has a slider and a number box', nP[0] === nP[1] && nP[0] > 100, nP.join(' sliders, ') + ' boxes');
const need = ['mass', 'frontWeight', 'cgHeight', 'muLat', 'peakSlipAngle', 'maxSteer', 'steerSpeed', 'steerReturn', 'engineScale', 'muLong', 'cdA', 'brakeTorque', 'brakeBias', 'handbrakeGrip', 'springF', 'arbF', 'bumpF', 'wetGrip', 'camDist', 'camHeight', 'camLag', 'camFovRest', 'camFovSpeed', 'padDeadzone', 'padCurve', 'padTrigger', 'keySteerIn', 'keySteerOut', 'keyThrottleIn', 'keyBrakeIn'];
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
await page.click('#b-defaults'); ok('Reset to defaults', await q(() => window.QR.params.mass === 950 && window.QR.car.d.m === 1025 && window.QR.params.camDist === 6 && document.getElementById('p-mass').value === '950'));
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

// ---- controller (standard mapping), keyboard ramps, which input is active
await page.click('#sheet-drives [data-home]'); await page.click('#b-drive'); await frames(3);
ok('back in the town for hand driving', await q(() => window.QR.mode === 'drive' && window.QR.world === 'town' && Math.abs(window.QR.car.pos[0]) < 200));
ok('on-screen note until a controller is seen', await q(() => document.getElementById('in-pad').textContent === 'Controller not detected yet: press any button on it' && document.getElementById('in-dev').textContent === 'Keyboard'));
const pad = (o = {}) => q((o) => { const b = []; for (let i = 0; i < 17; i++) b.push({ pressed: false, touched: false, value: 0 }); for (const k in (o.b || {})) { b[k].value = o.b[k]; b[k].pressed = o.b[k] > 0.5; } window.__pads[o.slot || 0] = o.gone ? null : { id: 'Test pad (STANDARD GAMEPAD)', index: 0, connected: true, mapping: o.mapping === undefined ? 'standard' : o.mapping, axes: [o.x || 0, 0, 0, 0], buttons: b, timestamp: performance.now() }; }, o);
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
ok('a scripted drive ignores a controller held at full lock and full brake', (await q(() => window.QR.results.digest(['D7']))) === (await q(() => { return null; }), fs.existsSync('round2/telemetry/D7.csv') ? await q((t) => { const R = window.QR.results; return R.runs.D7.toCSV() === t ? R.digest(['D7']) : 'differs'; }, fs.readFileSync('round2/telemetry/D7.csv', 'utf8')) : ''));
await pad({ gone: true }); await page.click('#res-close');

// ---- notes
await page.click('#sheet-drives [data-home]'); await page.click('[data-sheet="how"]');
const notes = await q(() => { const s = document.getElementById('sheet-how'); return { first: s.querySelector('h3').textContent, planned: s.querySelectorAll('ol li').length, count: (s.querySelector('#r2-targets .count') || {}).textContent, rows: s.querySelectorAll('#r2-targets tr.in').length, files: s.querySelectorAll('#r2-files button').length, dash: /—/.test(s.textContent), it: s.querySelectorAll('i, em').length }; });
ok('the notes open with the dated Round two note', /^Round two, 18 November 2026$/.test(notes.first), notes.first);
ok('it says which targets are met, with the numbers', /All 28 targets of the ordinary set are met/.test(notes.count || '') && notes.rows === 28, notes.count);
ok('the eleven planned features are listed', notes.planned === 11);
ok('the published files are listed', notes.files === pub.files.length, notes.files + ' files');
ok('no em-dashes or italics in the notes', !notes.dash && notes.it === 0);
await page.screenshot({ path: 'shots/r2_notes.png' });
console.log(errs.length ? '--- console (' + errs.length + ')\n' + [...new Set(errs)].slice(0, 12).join('\n') : 'no console errors');
console.log(fails ? fails + ' FAILED' : 'all passed');
await browser.close(); server.close();
process.exit(fails || errs.length ? 1 : 0);
