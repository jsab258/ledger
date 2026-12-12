// J14 probe 2: does PageDown scroll the Settings box at all (real key events)?
import { open } from './lib.mjs';
const g = await open(process.argv[2] || 'dist', { seed: 1990, launch: false, label: 'measure-settings2' });
const page = g.page;
const read = () => page.evaluate(() => {
  const a = document.activeElement, b = a && a.getBoundingClientRect(), book = document.getElementById('book');
  return { active: a && (a.dataset.set || a.textContent || a.tagName).slice(0, 30), tag: a && a.tagName, top: b && +b.top.toFixed(1), bookScroll: book && +book.scrollTop.toFixed(1), docScroll: document.scrollingElement.scrollTop };
});
const btns = await page.$$eval('#tmenu button', (bs) => bs.map((b) => b.textContent));
const i = btns.indexOf('Settings');
await page.click(`#tmenu button:nth-child(${i + 1})`);
await page.waitForTimeout(200);
// put focus on the first range slider by Tab/click, then PageDown
await page.focus('#book [data-set="bright"]');
console.log('focus bright', JSON.stringify(await read()));
await page.keyboard.press('PageDown');
await page.waitForTimeout(300);
console.log('PageDown on range', JSON.stringify(await read()));
// focus a checkbox
await page.focus('#book [data-set="autoRes"]');
console.log('focus checkbox', JSON.stringify(await read()));
await page.keyboard.press('PageDown');
await page.waitForTimeout(300);
console.log('PageDown on checkbox', JSON.stringify(await read()));
// focus a select
await page.focus('#book [data-set="layout"]');
console.log('focus select', JSON.stringify(await read()));
await page.keyboard.press('PageDown');
await page.waitForTimeout(300);
console.log('PageDown on select', JSON.stringify(await read()));
// focus the Back button at the bottom
await page.focus('#book [data-act="back"]');
console.log('focus back', JSON.stringify(await read()));
await page.keyboard.press('PageDown');
await page.waitForTimeout(300);
console.log('PageDown on button', JSON.stringify(await read()));
await g.close();
