// J14 probe: the title and the talk at 1280 by 720 and 640 by 360, measured from the built page (read only).
import { open } from './lib.mjs';
const g = await open(process.argv[2] || 'dist', { seed: 1990, width: 1280, height: 720, launch: false, label: 'measure' });
const m = async (w, h) => {
  await g.page.setViewportSize({ width: w, height: h });
  await new Promise((r) => setTimeout(r, 300));
  return g.page.evaluate(() => {
    const r = (el) => { if (!el) return null; const b = el.getBoundingClientRect(); return { x: +b.x.toFixed(1), y: +b.y.toFixed(1), w: +b.width.toFixed(1), h: +b.height.toFixed(1), top: +b.top.toFixed(1), bottom: +b.bottom.toFixed(1), right: +b.right.toFixed(1) }; };
    const title = document.getElementById('title');
    const out = {
      vw: innerWidth, vh: innerHeight,
      docScrollH: document.documentElement.scrollHeight,
      title: r(title),
      titleScrollH: title.firstElementChild ? null : null,
      cover: r(title.querySelector('.cover')),
      menu: r(title.querySelector('.menu')),
      foot: r(title.querySelector('.foot')),
      buttons: [...title.querySelectorAll('#tmenu button')].map((b) => ({ t: b.textContent.slice(0, 30), r: r(b), font: getComputedStyle(b).fontSize })),
      fonts: {
        t: getComputedStyle(title.querySelector('.t')).fontSize,
        s: getComputedStyle(title.querySelector('.s')).fontSize,
        foot: getComputedStyle(title.querySelector('.foot')).fontSize,
        btn: getComputedStyle(title.querySelector('#tmenu button')).fontSize,
      },
      titleStyle: { overflow: getComputedStyle(title).overflow, justify: getComputedStyle(title).justifyContent, pad: getComputedStyle(title).padding, gap: getComputedStyle(title.querySelector('.menu')).gap },
      focus: document.activeElement && document.activeElement.tagName,
    };
    return out;
  });
};
console.log(JSON.stringify({ at1280: await m(1280, 720) }, null, 1));
console.log(JSON.stringify({ at640: await m(640, 360) }, null, 1));
await g.close();
