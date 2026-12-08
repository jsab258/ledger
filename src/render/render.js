// Presentation: the render loop (TECH-PLAN section 5, layer 5). It reads LEDGER.G
// after the steps and draws; it never writes game state. A1's picture is a small
// top-down street view (the fixed step is the step's subject, not the art): the
// lead and the walkers as dots, and the FAULTS panel beside it. Art is owed in
// build/HANDOFF.json; nothing is fetched here.
import { init as uiInit, update as uiUpdate } from '../ui.js';

const WORLD_X = 24; // half the drawn street width, metres

export function start(getView, onFrame) {
  const container = document.body;
  uiInit(container);

  const canvas = document.createElement('canvas');
  canvas.id = 'ledger-view';
  Object.assign(canvas.style, {
    position: 'fixed', left: '0', top: '0', width: '100vw', height: '100vh',
    background: '#0d0f13', zIndex: '0',
  });
  container.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  function frame() {
    if (onFrame) onFrame();
    const view = getView();
    resize(canvas);
    draw(ctx, canvas, view);
    uiUpdate(view.faults, view);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  // A synchronous re-read the door calls after a tick or launch, so the harness's
  // screen() sees a change the moment it happened (O6 plants a fault and reads
  // the drawn page within a few steps).
  return {
    refresh() {
      const view = getView();
      uiUpdate(view.faults, view);
    },
  };
}

function resize(canvas) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = Math.floor(window.innerWidth * dpr);
  const h = Math.floor(window.innerHeight * dpr);
  if (canvas.width !== w || canvas.height !== h) {
    canvas.width = w;
    canvas.height = h;
  }
}

function draw(ctx, canvas, view) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = canvas.width / dpr, h = canvas.height / dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);

  // the street: a dark road with a wet hint (the look's day-one darker street)
  ctx.fillStyle = '#16181d';
  ctx.fillRect(0, h * 0.42, w, h * 0.16);
  ctx.fillStyle = '#20242c';
  ctx.fillRect(0, h * 0.42, w, 2);

  const px = (x) => (0.5 + (x / WORLD_X) * 0.45) * w;
  const py = h * 0.5;

  const people = view.G.people || {};
  ctx.fillStyle = '#7f8790';
  for (const p of Object.values(people)) {
    dot(ctx, px(p.x), py, 3);
  }
  const tom = view.G.tom;
  if (tom) {
    ctx.fillStyle = '#d8b46a';
    dot(ctx, px(tom.x), py, 5);
  }
}

function dot(ctx, x, y, r) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}
