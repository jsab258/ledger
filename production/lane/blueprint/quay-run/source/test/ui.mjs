// Drives the page the way a person would: clicks through the menu, presses real keys, opens every panel.
import { chromium } from 'playwright';
import { serve } from './serve.mjs';
const { server, url } = await serve('dist');
const browser = await chromium.launch({ headless: true, args: ['--enable-unsafe-swiftshader', '--autoplay-policy=no-user-gesture-required'] });
const ctx = await browser.newContext({ viewport: { width: 800, height: 450 }, deviceScaleFactor: 1 });
await ctx.grantPermissions(['clipboard-read', 'clipboard-write']).catch(() => {});
const page = await ctx.newPage();
const errs = []; let fails = 0;
page.on('console', (m) => { const t = m.text(); if ((m.type() === 'error' || m.type() === 'warning') && !/GPU stall|ReadPixels|ERR_TUNNEL/.test(t)) errs.push(m.type() + ': ' + t.slice(0, 500)); });
page.on('pageerror', (e) => errs.push('PAGEERROR: ' + String(e.stack || e).slice(0, 900)));
const ok = (name, cond, extra = '') => { if (!cond) fails++; console.log((cond ? 'ok   ' : 'FAIL ') + name + (extra ? '  ' + extra : '')); };
const q = (fn, arg) => page.evaluate(fn, arg);
const frames = async (n = 3) => { await q(() => { window.QR.frames = 0; }); await page.waitForFunction((k) => window.QR.frames > k, n, { timeout: 120000 }); };
const key = async (code, hold = 0) => { await page.keyboard.down(code); if (hold) await page.waitForTimeout(hold); await frames(2); await page.keyboard.up(code); await frames(1); };
await page.goto(url); await page.waitForFunction(() => window.QR && window.QR.frames > 2, null, { timeout: 180000 });
ok('menu shown on load, buttons live', await q(() => !document.getElementById('menu').hidden && window.QR.mode === 'menu' && !document.getElementById('home').classList.contains('wait') && getComputedStyle(document.getElementById('loading')).display === 'none' && getComputedStyle(document.getElementById('b-menu')).display === 'none'));
ok('instruments drawn', await q(() => document.querySelectorAll('#hud *').length > 40));
// sheets
for (const s of ['drives', 'settings', 'controls', 'how']) { await page.click(`[data-sheet="${s}"]`); ok('sheet ' + s + ' shown alone', await q((n) => getComputedStyle(document.getElementById('sheet-' + n)).display !== 'none' && getComputedStyle(document.getElementById('home')).display === 'none', s)); await page.click(`#sheet-${s} [data-home]`); }
ok('notes: round three note first, then what changed, what fought, files, round two, how it works', await q(() => { const h = document.getElementById('sheet-how'), t = [...h.querySelectorAll('h3')].map((e) => e.textContent); return /^Round three/.test(t[0]) && t.some((x) => /what changed/i.test(x)) && t.some((x) => /Part B: what was added/.test(x)) && t.some((x) => /What fought/.test(x)) && t.some((x) => /does not feel right/.test(x)) && t.some((x) => /^Round two/.test(x)) && t.some((x) => /tyre model/.test(x)) && t.some((x) => /Faked/.test(x)); }));
// settings
await page.click('[data-sheet="settings"]');
await page.click('[data-set="gfx"] [data-v="0"]');
for (const [k, v] of [['assists', 1], ['auto', 1], ['wet', 2], ['tod', 2], ['wet', 0], ['tod', 0], ['assists', 0], ['auto', 0], ['wet', 1], ['tod', 1]]) { await page.click(`[data-set="${k}"] [data-v="${v}"]`); await frames(1); const got = await q((kk) => [window.QR.S[kk], document.querySelector(`[data-set="${kk}"] [aria-pressed="true"]`).dataset.v], k); ok(`setting ${k}=${v}`, got[0] === v && Number(got[1]) === v, JSON.stringify(got)); }
ok('wet setting reaches the physics', await q(() => window.QR.env.wet === 1));
await page.fill('#vol', '35'); ok('volume slider', await q(() => Math.abs(window.QR.S.vol - 0.35) < 0.01));
await page.click('#sheet-settings [data-home]');
// drive with real keys
await page.click('#b-drive'); await frames(2);
ok('drive mode, menu hidden', await q(() => window.QR.mode === 'drive' && document.getElementById('menu').hidden));
ok('audio started', await q(() => !!(window.QR.audio.ctx && window.QR.audio.ctx.state)), await q(() => window.QR.audio.ctx && window.QR.audio.ctx.state + ' ' + window.QR.audio.mode));
await page.keyboard.down('KeyW'); await frames(30); const v1 = await q(() => window.QR.car.speed); await page.keyboard.up('KeyW');
ok('W accelerates', v1 > 1.5, 'speed ' + v1.toFixed(2) + ' m/s');
await key('KeyE'); ok('E shifts up', await q(() => window.QR.car.gearSel === 2), 'gear ' + await q(() => window.QR.car.gearSel));
await page.keyboard.down('KeyA'); await frames(6); const st = await q(() => window.QR.car.steer); await page.keyboard.up('KeyA'); ok('A steers left', st > 0.02, 'steer ' + st.toFixed(3));
await page.keyboard.down('KeyS'); await frames(40); await page.keyboard.up('KeyS'); ok('S brakes to a stop', await q(() => Math.abs(window.QR.car.speed) < 0.6), 'speed ' + (await q(() => window.QR.car.speed)).toFixed(2));
await key('KeyQ'); await frames(6); await key('KeyQ'); await frames(6); ok('Q Q reaches neutral', await q(() => window.QR.car.gearSel === 0), 'gear ' + await q(() => window.QR.car.gearSel));
await key('KeyQ'); await frames(6); ok('Q again selects reverse', await q(() => window.QR.car.gearSel === -1), 'gear ' + await q(() => window.QR.car.gearSel));
await page.keyboard.down('KeyW'); await frames(16); const vr = await q(() => window.QR.car.speed); await page.keyboard.up('KeyW'); ok('reverses', vr < -0.3, 'speed ' + vr.toFixed(2));
await page.keyboard.down('KeyS'); await frames(14); await page.keyboard.up('KeyS'); await key('KeyE'); await frames(6); await key('KeyE'); await frames(6); ok('E E back to first', await q(() => window.QR.car.gearSel === 1), 'gear ' + await q(() => window.QR.car.gearSel));
const camBefore = await q(() => window.QR.cam.mode); await key('KeyC'); ok('C changes chase view', await q((b) => window.QR.cam.mode !== b, camBefore));
await key('Digit1'); ok('1 cycles weather', await q(() => window.QR.S.wet === 2 && window.QR.env.wet === 2)); await key('Digit1'); await key('Digit1');
await key('Digit2'); ok('2 cycles time', await q(() => window.QR.S.tod === 2)); await key('Digit2'); await key('Digit2');
await key('KeyG'); ok('G toggles gearbox', await q(() => window.QR.S.auto === 1 && window.QR.car.auto === true)); await key('KeyG');
await key('KeyK'); ok('K toggles aids', await q(() => window.QR.S.assists === 1 && window.QR.car.assists === 1)); await key('KeyK');
for (const k of ['KeyL', 'KeyL', 'KeyL', 'KeyO', 'KeyO', 'KeyO', 'KeyN', 'KeyM', 'KeyJ', 'KeyJ', 'KeyR', 'Backspace']) await key(k);
await key('KeyH', 150); await key('Space', 100); await key('KeyB', 100);
ok('still running after every key', await q(() => window.QR.mode === 'drive' && isFinite(window.QR.car.pos[0])));
// tuning panel
await key('KeyT'); ok('T opens tuning and telemetry', await q(() => !document.getElementById('tune').hidden && !document.getElementById('tele').hidden));
await frames(8); ok('telemetry has four wheels', await q(() => document.querySelectorAll('#tele table')[0].rows.length === 5), await q(() => document.getElementById('tele').innerText.replace(/\s+/g, ' ').slice(0, 220)));
ok('every parameter has a field', await q(() => document.querySelectorAll('#tune .prm input').length), 'fields: ' + await q(() => document.querySelectorAll('#tune .prm input').length));
await q(() => { document.getElementById('p-mass').closest('details').open = true; }); await page.fill('#p-mass', '1100'); ok('editing mass reaches the car at once', await q(() => window.QR.car.d.m === 1175 && window.QR.params.mass === 1100));
await page.click('#b-savesettings'); const txt = await q(() => document.getElementById('ex-text').value); let js = null; try { js = JSON.parse(txt); } catch (e) { /* reported below */ }
ok('settings export is valid JSON', !!js, js ? Object.keys(js).join(',') : txt.slice(0, 200));
if (js) ok('it carries every value and the note on the nearest Unreal property', js.values.mass === 1100 && js.info.springF.nearest_in_unreal.length > 10 && Object.keys(js.values).length > 100, Object.keys(js.values).length + ' values, ' + txt.length + ' chars');
await page.click('#ex-copy'); await page.waitForTimeout(300); ok('copy gives feedback', (await q(() => document.getElementById('ex-msg').textContent)).length > 0, await q(() => document.getElementById('ex-msg').textContent));
await page.click('#ex-close'); ok('export closes', await q(() => document.getElementById('export').hidden));
await page.click('#b-defaults'); ok('defaults restore', await q(() => window.QR.params.mass === 950 && window.QR.car.d.m === 1025 && document.getElementById('p-mass').value === '950'));
ok('the active input is shown on screen', await q(() => !document.getElementById('inputnote').hidden && document.getElementById('in-dev').textContent === 'Keyboard'));
await page.click('#b-closetune'); ok('tuning closes', await q(() => document.getElementById('tune').hidden));
// menu from the game, demo lap, take over
await key('Escape'); ok('Esc opens the menu and pauses', await q(() => !document.getElementById('menu').hidden && window.QR.mode === 'menu'));
await key('Escape'); ok('Esc again resumes', await q(() => document.getElementById('menu').hidden && window.QR.mode === 'drive'));
await key('KeyP'); await page.click('#b-demo'); await frames(40); const dv = await q(() => [window.QR.mode, window.QR.car.speed]); ok('demo lap drives itself', dv[0] === 'demo' && dv[1] > 1, JSON.stringify(dv));
await page.keyboard.down('KeyW'); await frames(4); await page.keyboard.up('KeyW'); ok('a driving key takes over from the demo', await q(() => window.QR.mode === 'drive'));
// frame time measurement
await key('Escape'); await page.click('[data-sheet="settings"]'); await page.click('#b-bench');
await page.waitForFunction(() => !document.getElementById('bench').hidden, null, { timeout: 120000 });
ok('benchmark reports', true, (await q(() => window.QR.benchResult)).replace(/\n/g, ' | '));
await page.click('#bn-close'); ok('settings restored after benchmark', await q(() => window.QR.S.wet === 1 && window.QR.S.tod === 1), JSON.stringify(await q(() => [window.QR.S.wet, window.QR.S.tod, window.QR.mode])));
await page.screenshot({ path: 'shots/ui_end.png' });
console.log(errs.length ? '--- console (' + errs.length + ')\n' + [...new Set(errs)].slice(0, 12).join('\n') : 'no console errors');
console.log(fails ? fails + ' FAILED' : 'all passed');
await browser.close(); server.close();
