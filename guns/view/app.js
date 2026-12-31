// app.js - the page: keys, mouse, pad; the loop; what stands written on the picture.
import { Show } from './show.js';
import { Game } from '../sim/game.js';

const $ = i => document.getElementById(i), Q = new URLSearchParams(location.search), DRIVE = Q.has('drive'), DT = 1 / 60;
const show = new Show($('c'), { keep: DRIVE, aa: !DRIVE || Q.has('aa'), plain: Q.has('plain') }); const size = () => show.size(innerWidth, innerHeight, DRIVE ? +(Q.get('ratio') || 1) : Math.min(devicePixelRatio, 1.5)); addEventListener('resize', size); size();
let game = null; const none = () => ({ f: 0, r: 0, dyaw: 0, dpitch: 0 }), hands = none();
function begin(o) { game = new Game(o); show.begin(game); show.frame(0); return game; }
function step(h) { const ev = game.step(h); show.events(ev); show.frame(DT); return ev; }
begin({ seed: +(Q.get('seed') || 1), scene: 'range' });
window.yard = { show, begin, step, draw: () => show.draw(), hands, get game() { return game; } };
