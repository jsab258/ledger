import { open } from './lib.mjs';
const g = await open(process.argv[2] || 'dist', { seed: 1990, launch: false, label: 'trycss' });
const css = process.argv[3] || '';
if (css) await g.page.addStyleTag({ content: css });
const m = async (w, h) => {
  await g.page.setViewportSize({ width: w, height: h });
  await new Promise((r) => setTimeout(r, 300));
  return g.page.evaluate(() => {
    const r=(el)=>{if(!el)return null;const b=el.getBoundingClientRect();return {top:+b.top.toFixed(1),bottom:+b.bottom.toFixed(1),h:+b.height.toFixed(1),x:+b.x.toFixed(1),w:+b.width.toFixed(1)};};
    const t=document.getElementById('title');
    const btns=[...t.querySelectorAll('#tmenu button')].map(b=>({t:b.textContent.slice(0,24),r:r(b)}));
    const foot=r(t.querySelector('.foot'));
    return {vw:innerWidth,vh:innerHeight,scrollH:t.scrollHeight,clientH:t.clientHeight,scrollTop:t.scrollTop,cover:r(t.querySelector('.cover')),menu:r(t.querySelector('.menu')),foot,allIn:btns.every(b=>b.r.top>=0&&b.r.bottom<=innerHeight)&&foot.top>=0&&foot.bottom<=innerHeight,btns};
  });
};
console.log('1280',JSON.stringify(await m(1280,720)));
console.log('640',JSON.stringify(await m(640,360)));
await g.close();
