import { open } from './lib.mjs';
const g = await open(process.argv[2] || 'dist', { seed: 1990, launch: false, label: 'css' });
const r = await g.page.evaluate(() => ({ safe: CSS.supports('justify-content', 'safe center'), dvh: CSS.supports('height','100dvh'), chrome: navigator.userAgent }));
console.log(JSON.stringify(r));
await g.close();
