import { open } from './lib.mjs';
const g = await open(process.argv[2] || 'dist', { seed: 1990, label: 'settings4' });
const page = g.page;
const read = () => page.evaluate(() => { const a=document.activeElement,b=a&&a.getBoundingClientRect(),bk=document.getElementById('book'); return {active:a&&(a.dataset&&a.dataset.set||a.textContent||a.tagName).replace(/\s+/g,' ').slice(0,25),tag:a&&a.tagName,top:b&&+b.top.toFixed(1),bookScroll:bk&&+bk.scrollTop.toFixed(1)}; });
for (let k=0;k<3;k++) await page.keyboard.press('ArrowDown');
await page.keyboard.press('Enter');
await page.waitForTimeout(300);
console.log('open', JSON.stringify(await read()));
for (let k=0;k<12;k++){await page.keyboard.press('ArrowDown');await page.waitForTimeout(30);}
console.log('after 12 Down', JSON.stringify(await read()));
await page.keyboard.press('PageDown'); await page.waitForTimeout(200);
console.log('PageDown', JSON.stringify(await read()));
await page.keyboard.press('Home'); await page.waitForTimeout(200);
console.log('Home', JSON.stringify(await read()));
await page.keyboard.press('End'); await page.waitForTimeout(200);
console.log('End', JSON.stringify(await read()));
await g.close();
