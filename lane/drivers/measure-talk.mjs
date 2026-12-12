// J14 probe: the talk panel and the settings page, measured from the built page (read only).
import { open, shot } from './lib.mjs';
import { pathToFileURL } from 'node:url';
const g = await open(process.argv[2] || 'dist', { seed: 1990, label: 'measure-talk' });
const drv = await import(pathToFileURL(new URL('../../test/drivers/S01/to-sheila.mjs', import.meta.url).pathname).href);
await drv.default(g.door, { seed: 1990 });
await g.door.press({ device: 'keyboard', control: 'KeyE', action: 'tap' });
await g.door.tick({ steps: 6 });
const m = async (w, h) => {
  await g.page.setViewportSize({ width: w, height: h });
  await new Promise((r) => setTimeout(r, 400));
  return g.page.evaluate(() => {
    const r = (el) => { if (!el) return null; const b = el.getBoundingClientRect(); return { x: +b.x.toFixed(1), top: +b.top.toFixed(1), bottom: +b.bottom.toFixed(1), w: +b.width.toFixed(1), h: +b.height.toFixed(1) }; };
    const talk = document.getElementById('talk');
    const tin = document.getElementById('tin');
    const cs = getComputedStyle(tin);
    const cv = document.createElement('canvas').getContext('2d');
    cv.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
    const ph = tin.placeholder;
    return {
      vw: innerWidth, vh: innerHeight,
      talk: r(talk),
      talkOverflow: getComputedStyle(talk).overflow,
      log: r(document.getElementById('tlog')),
      foot: r(talk.querySelector('.talkfoot')),
      slip: r(document.getElementById('tslip')),
      inrow: r(talk.querySelector('.inrow')),
      tin: { ...r(tin), font: cs.fontSize, family: cs.fontFamily, padL: cs.paddingLeft, padR: cs.paddingRight, clientW: tin.clientWidth, scrollW: tin.scrollWidth },
      placeholder: ph,
      placeholderWidth: +cv.measureText(ph).width.toFixed(1),
      placeholderSpace: +(tin.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight)).toFixed(1),
      buttons: [...talk.querySelectorAll('.inrow button')].map((b) => ({ t: b.textContent, r: r(b), font: getComputedStyle(b).fontSize })),
      docScrollH: document.documentElement.scrollHeight,
    };
  });
};
console.log(JSON.stringify({ at1280: await m(1280, 720) }, null, 1));
console.log(JSON.stringify({ at640: await m(640, 360) }, null, 1));
await shot(g.page, 'j14-talk-640');
await g.page.setViewportSize({ width: 1280, height: 720 });
await new Promise((r) => setTimeout(r, 300));
await shot(g.page, 'j14-talk-1280');
await g.close();
