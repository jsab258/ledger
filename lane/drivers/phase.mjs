import { open } from './lib.mjs';
for (const launch of [false, true]) {
  const g = await open(process.argv[2] || 'dist', { seed: 1990, launch, label: 'phase' });
  const r = await g.page.evaluate(() => ({ phase: window.LEDGER && window.LEDGER.G && window.LEDGER.G.story.phase, titleHidden: document.getElementById('title').classList.contains('hidden'), active: document.activeElement.tagName }));
  console.log(launch, JSON.stringify(r));
  await g.close();
}
