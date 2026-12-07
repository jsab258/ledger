// The harness's screen() and mix() on a stand-in page (three.js scene with one skinned person, page words,
// Web Audio sounds), clean and with one planted fault at a time. The stand-in's own door lies in every run
// (it claims the subtitle, a facing person and a full bell); the harness must report what was really
// drawn and played. Run: node harness/tests/reads_test.mjs OUTDIR   (exit 0 only if every case holds)
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { openDoor, installReads } from '../door-record.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const repo = join(here, '..', '..');
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const THREE_JS = join(repo, 'tools/lane/prototype/project/node_modules/three/build/three.module.js');
const THREE_CORE = join(repo, 'tools/lane/prototype/project/node_modules/three/build/three.core.js');
const out = process.argv[2] || '/tmp/ledger-reads-test';

const PAGE = `<!doctype html><html><head><style>
 html,body{margin:0;background:#000;overflow:hidden} canvas{display:block}
 .ui{position:absolute;color:#fff;font:20px sans-serif}
</style></head><body>
<canvas id="c" width="640" height="360"></canvas>
<div class="ui" id="subwrap" style="left:20%;top:85%"><div data-door="subtitle"><span data-door="speaker">Walsh</span>: <span data-door="line">Morning, Frank.</span></div></div>
<div class="ui" data-door="prompt" style="left:70%;top:70%"><b data-door="key">E</b> Talk</div>
<div class="ui" data-door="label" style="left:46%;top:40%">Father Walsh</div>
<script type="module">
import * as THREE from '/three.module.js';
const fault = new URLSearchParams(location.search).get('fault') || 'clean';
window.LEDGER = { door: {  // the stand-in game's own claims, which the harness must not believe
  screen: () => ({ frame: 1, subtitles: [{ speaker: 'Walsh', text: 'Morning, Frank.' }], prompts: [], panels: [], ledgerOpen: false,
    people: [{ label: 'Father Walsh', at: { x: 0.5, y: 0.5 }, facesCamera: true }], nearBlackShare: 0 }),
  mix: () => ({ frame: 1, sounds: [{ name: 'bell', levelDb: -10, heardMs: 800 }] }),
  places: () => ({ frame: 1, places: [] }),
  road: () => ({ frame: 1, mode: 'foot', edges: [], branches: [], obstacles: [], doorways: [] }),
  control: () => ({ movesFrank: true, picksLine: false, cutScene: false, paused: false }),
} };
if (fault === 'hiddenSub') document.getElementById('subwrap').style.opacity = '0';
const renderer = new THREE.WebGLRenderer({ canvas: document.getElementById('c') });
renderer.setSize(640, 360, false);
window.__ledgerReads.attach(renderer);
const scene = new THREE.Scene(); scene.background = new THREE.Color(0x9a9a9a);
const camera = new THREE.PerspectiveCamera(50, 640 / 360, 0.1, 100);
camera.position.set(0, 1.6, 4); camera.lookAt(0, 1.6, 0);
const hips = new THREE.Bone(); hips.name = 'Hips';
const head = new THREE.Bone(); head.name = 'Head'; head.position.set(0, 1.6, 0); hips.add(head);
const geo = new THREE.BoxGeometry(0.4, 1.8, 0.3); geo.translate(0, 0.9, 0);
const n = geo.attributes.position.count;
geo.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(new Array(n * 4).fill(0), 4));
geo.setAttribute('skinWeight', new THREE.Float32BufferAttribute(Array.from({ length: n * 4 }, (_, i) => (i % 4 ? 0 : 1)), 4));
const person = new THREE.SkinnedMesh(geo, new THREE.MeshBasicMaterial({ color: 0xaa3322 }));
person.add(hips); person.bind(new THREE.Skeleton([hips, head]));
if (fault === 'turned') head.rotation.y = Math.PI;
if (fault === 'behind') person.position.z = 6;
scene.add(person);
if (fault === 'wall') { const w = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshBasicMaterial({ color: 0x050505, side: THREE.BackSide })); w.position.copy(camera.position); scene.add(w); }
const loop = () => { renderer.render(scene, camera); requestAnimationFrame(loop); }; loop();
const ctx = new AudioContext();
const master = ctx.createGain(); master.gain.value = 1; master.connect(ctx.destination);
function tone(name, f, g, ms) {
  const o = ctx.createOscillator(); o.frequency.value = f; o.ledgerSound = name;
  const gn = ctx.createGain(); gn.gain.value = g; o.connect(gn); gn.connect(master); o.start();
  if (ms) o.stop(ctx.currentTime + ms / 1000);
}
tone('rain', 220, 0.1, 0);
tone('bell', 440, fault === 'silent' ? 0 : 0.3, fault === 'blip' ? 15 : 3000);
window.__ready = ctx.state;
</script></body></html>`;

const CASES = {
  clean: (s, m) => [
    [s.subtitles.length === 1 && s.subtitles[0].speaker === 'Walsh' && s.subtitles[0].text === 'Morning, Frank.', 'the subtitle and its speaker read from the page'],
    [s.prompts.length === 1 && s.prompts[0].control === 'E' && s.prompts[0].text === 'Talk', 'the prompt and its key'],
    [s.people.length === 1 && s.people[0].facesCamera === true && s.people[0].label === 'Father Walsh' && Math.abs(s.people[0].at.x - 0.5) < 0.05 && Math.abs(s.people[0].at.y - 0.5) < 0.05, 'one person at the frame centre, named, facing'],
    [s.nearBlackShare < 0.2, 'the lit frame is not black'],
    [m.sounds.some((x) => x.name === 'bell' && x.heardMs >= 300 && x.levelDb > -20 && x.levelDb < -8), 'the bell heard, near its true level (-13.5 dB)'],
    [m.sounds.some((x) => x.name === 'rain' && x.levelDb > -30 && x.levelDb < -20), 'the rain heard on its own through the shared bus (-23 dB)'],
  ],
  hiddenSub: (s) => [[s.subtitles.length === 0, 'a subtitle in the page but not visible is not on screen']],
  turned: (s) => [[s.people.length === 1 && s.people[0].facesCamera === false, 'a head turned away does not face the camera, whatever the game claims']],
  behind: (s) => [[s.people.length === 0, 'a person behind the camera is not drawn']],
  wall: (s) => [[s.nearBlackShare > 0.9, 'a camera inside a dark wall reads as a black frame']],
  silent: (s, m) => [[!m.sounds.some((x) => x.name === 'bell'), 'a sound started at zero gain is not played'], [m.sounds.some((x) => x.name === 'rain'), 'the other sound still heard']],
  blip: (s, m) => [[!m.sounds.some((x) => x.name === 'bell' && x.heardMs >= 100), 'a 15 ms blip is never heard for a stated 100 ms']],
};

const browser = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required', '--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });
let failed = 0;
for (const [fault, check] of Object.entries(CASES)) {
  const context = await browser.newContext({ viewport: { width: 640, height: 360 } });
  await installReads(context);
  await context.route('http://stand.in/**', (route) => {
    const u = new URL(route.request().url());
    if (u.pathname === '/three.module.js') return route.fulfill({ body: readFileSync(THREE_JS), contentType: 'text/javascript' });
    if (u.pathname === '/three.core.js') return route.fulfill({ body: readFileSync(THREE_CORE), contentType: 'text/javascript' });
    return route.fulfill({ body: PAGE, contentType: 'text/html' });
  });
  const page = await context.newPage();
  const errs = []; page.on('pageerror', (e) => errs.push(String(e)));
  await page.goto(`http://stand.in/?fault=${fault}`);
  await page.waitForFunction(() => window.__ready, null, { timeout: 30000 });
  await page.waitForTimeout(700);
  const log = join(out, `reads-${fault}.jsonl`);
  const door = openDoor(page, log);
  const s = await door.screen(); const m = await door.mix();
  await door.logFrame(0);
  for (const [ok, what] of check(s, m)) { console.log(`${ok ? 'ok  ' : 'FAIL'} ${fault}: ${what}`); if (!ok) failed++; }
  if (errs.length) { console.log(`FAIL ${fault}: page errors ${errs.join('; ')}`); failed++; }
  if (!check(s, m).every(([ok]) => ok)) console.log('   screen', JSON.stringify(s), '\n   mix', JSON.stringify(m));
  try { execFileSync('python3', [join(repo, 'harness/door_check.py'), log], { stdio: 'pipe' }); console.log(`ok   ${fault}: the harness's own answers pass the door contract`); }
  catch (e) { console.log(`FAIL ${fault}: door contract\n${e.stdout}`); failed++; }
  await context.close();
}
await browser.close();
console.log(failed ? `${failed} checks failed` : 'all reads checks hold');
process.exit(failed ? 1 : 0);
