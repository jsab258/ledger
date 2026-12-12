import { open } from './lib.mjs';
import { pathToFileURL } from 'node:url';
const g = await open(process.argv[2] || 'dist', { seed: 1990, label: 'trytalk' });
if (process.argv[3]) await g.page.addStyleTag({ content: process.argv[3] });
const drv = await import(pathToFileURL(new URL('../../test/drivers/S01/to-sheila.mjs', import.meta.url).pathname).href);
await drv.default(g.door, { seed: 1990 });
await g.door.press({ device: 'keyboard', control: 'KeyE', action: 'tap' });
await g.door.tick({ steps: 6 });
const m = async (w, h) => {
  await g.page.setViewportSize({ width: w, height: h });
  await new Promise((r) => setTimeout(r, 350));
  return g.page.evaluate(() => {
    const r=(el)=>{if(!el)return null;const b=el.getBoundingClientRect();return {top:+b.top.toFixed(1),bottom:+b.bottom.toFixed(1),h:+b.height.toFixed(1),w:+b.width.toFixed(1)};};
    const t=document.getElementById('talk'), tin=document.getElementById('tin'), cs=getComputedStyle(tin);
    const cv=document.createElement('canvas').getContext('2d');cv.font=`${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
    return {vw:innerWidth,vh:innerHeight,talk:r(t),over:getComputedStyle(t).overflowY,scrollH:t.scrollHeight,clientH:t.clientHeight,log:r(document.getElementById('tlog')),foot:r(t.querySelector('.talkfoot')),tin:{...r(tin),clientW:tin.clientWidth,pad:(parseFloat(cs.paddingLeft)+parseFloat(cs.paddingRight))},phW:+cv.measureText(tin.placeholder).width.toFixed(1),inrow:r(t.querySelector('.inrow'))};
  });
};
console.log('1280',JSON.stringify(await m(1280,720)));
console.log('640',JSON.stringify(await m(640,360)));
await g.close();
