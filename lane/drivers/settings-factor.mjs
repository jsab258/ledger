import { open } from './lib.mjs';
const dist = process.argv[2] || 'dist';
const cases = [[false,'click'],[true,'click'],[true,'key'],[false,'key']];
for (const [launch,how] of cases) {
  const g = await open(dist, { seed: 1990, launch, label: 'factor' });
  const page=g.page;
  if (how==='click') { const ls=await page.$$eval('#tmenu button',bs=>bs.map(b=>b.textContent.trim())); await page.click(`#tmenu button:nth-child(${ls.indexOf('Settings')+1})`); }
  else { for(let k=0;k<3;k++) await page.keyboard.press('ArrowDown'); await page.keyboard.press('Enter'); }
  await page.waitForTimeout(300);
  for(let k=0;k<12;k++) await page.keyboard.press('ArrowDown');
  await page.waitForTimeout(100);
  const b=await page.evaluate(()=>{const bk=document.getElementById('book');const a=document.activeElement;const r=a.getBoundingClientRect();return {scroll:bk.scrollTop,top:r.top,active:a.dataset.set||a.textContent.trim().slice(0,15)};});
  await page.keyboard.press('End'); await page.waitForTimeout(200);
  const e=await page.evaluate(()=>{const bk=document.getElementById('book');const a=document.activeElement;const r=a.getBoundingClientRect();return {scroll:bk.scrollTop,top:r.top,active:a.dataset.set||a.textContent.trim().slice(0,15)};});
  console.log(JSON.stringify({launch,how,before:b,afterEnd:e}));
  await g.close();
}
