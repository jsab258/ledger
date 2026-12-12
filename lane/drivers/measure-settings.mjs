// J14 probe: Settings page keys (PageDown, Home, End), measured from the built page (read only).
import { open } from './lib.mjs';
const g = await open(process.argv[2] || 'dist', { seed: 1990, launch: false, label: 'measure-settings' });
const page = g.page;
const read = () => page.evaluate(() => {
  const a = document.activeElement;
  const b = a && a.getBoundingClientRect();
  const book = document.getElementById('book');
  return {
    active: a && (a.dataset.set || a.textContent || a.tagName).slice(0, 40),
    activeTag: a && a.tagName,
    rect: b ? { top: +b.top.toFixed(1), bottom: +b.bottom.toFixed(1) } : null,
    bookScroll: book ? book.scrollTop : null,
    bookScrollH: book ? book.scrollHeight : null,
    bookClientH: book ? book.clientHeight : null,
    docScroll: document.scrollingElement ? document.scrollingElement.scrollTop : null,
    modal: window.LEDGER && window.LEDGER.ui ? window.LEDGER.ui.modal : undefined,
  };
});
// open Settings from the title by clicking its button
const btns = await page.$$eval('#tmenu button', (bs) => bs.map((b) => b.textContent));
const i = btns.indexOf('Settings');
await page.click(`#tmenu button:nth-child(${i + 1})`);
await page.waitForTimeout(300);
console.log('after open', JSON.stringify(await read()));
for (let k = 0; k < 8; k++) await page.keyboard.press('ArrowDown');
console.log('after 8 Down', JSON.stringify(await read()));
await page.keyboard.press('PageDown');
await page.waitForTimeout(200);
console.log('after PageDown', JSON.stringify(await read()));
await page.keyboard.press('End');
await page.waitForTimeout(200);
console.log('after End', JSON.stringify(await read()));
await page.keyboard.press('Home');
await page.waitForTimeout(200);
console.log('after Home', JSON.stringify(await read()));
await page.keyboard.press('PageUp');
await page.waitForTimeout(200);
console.log('after PageUp', JSON.stringify(await read()));
await g.close();
