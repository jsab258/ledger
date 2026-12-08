// Presentation: the on-screen layer a player reads (TECH-PLAN section 2, layer 5;
// blueprint TP-02.5). It only reads state and writes its own view (DOM). It never
// writes LEDGER.G. FAULTS are drawn here so a fault is never unseen (8.11.2 Prep,
// TECH-PLAN 2; the A1 oracle O6 reads them back through the harness's screen()).

let els = null;

// Build the HUD once, inside the given container. data-door attributes are the
// contract the harness's screen() reads (harness/reads/reads.js).
export function init(container) {
  const style = document.createElement('style');
  style.textContent = [
    '#ledger-hud { position: fixed; left: 8px; top: 8px; color: #e8e6e0; font: 14px/1.4 system-ui, sans-serif; pointer-events: none; z-index: 10; }',
    '#ledger-faults { position: fixed; left: 8px; bottom: 8px; max-width: 60%; background: rgba(60, 0, 0, 0.82); color: #ffd9d9; font: 13px/1.4 system-ui, sans-serif; padding: 6px 10px; border: 1px solid #a33; z-index: 10; }',
    '#ledger-faults .title { color: #ff9d9d; font-weight: 600; }',
  ].join('\n');
  container.appendChild(style);

  const hud = document.createElement('div');
  hud.id = 'ledger-hud';
  container.appendChild(hud);

  const faults = document.createElement('div');
  faults.id = 'ledger-faults';
  faults.setAttribute('data-door', 'panel');
  const title = document.createElement('span');
  title.className = 'title';
  title.setAttribute('data-door', 'title');
  title.textContent = 'FAULTS';
  const lines = document.createElement('div');
  lines.id = 'ledger-fault-lines';
  faults.appendChild(title);
  faults.appendChild(lines);
  container.appendChild(faults);

  els = { hud, faults, lines };
  return els;
}

// Re-draw the HUD from the current state. Called by the render loop and by the
// door after each tick batch, so the harness's screen() reads what just changed.
export function update(faults, world) {
  if (!els) return;
  const gameMinutes = world.gameMinutes;
  const clockText = gameMinutes == null ? '' : formatClock(gameMinutes);
  els.hud.textContent = 'LEDGER · ' + clockText;
  els.lines.textContent = '';
  const list = Array.isArray(faults) ? faults : [];
  for (const f of list) {
    const row = document.createElement('div');
    row.textContent = String(f);
    els.lines.appendChild(row);
  }
}

function formatClock(minutes) {
  const h = Math.floor(minutes / 60) % 24;
  const m = Math.floor(minutes % 60);
  return String(h).padStart(2, '0') + ':' + String(m).padStart(2, '0');
}
