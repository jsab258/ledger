// J16 measurement: the title's menu button hit-target size against the house floor.
// House floor: a11y-pc.json AX-028 (Game Accessibility Guidelines basic): "Menu targets are at least 44 px at
// 1080p and not packed together." Measured on the drawn page at three window heights; report only.
//   node test/oracles/J16/measure-target.mjs DIST
import { distOf, openGame, report, guarded } from './lib.mjs';
const SOURCE = 'a11y-pc.json AX-028 (GAG basic: menu targets at least 44 px at 1080p, not packed together)';
await guarded('J16 target size', SOURCE, async () => {
  const dist = distOf(process.argv);
  const out = [];
  for (const height of [720, 800, 900, 1080]) {
    const g = await openGame(dist, { launch: false, width: 1280, height, tag: 'j16-target-' + height });
    try {
      const m = await g.page.evaluate(() => {
        const menu = document.getElementById('tmenu');
        const cs = getComputedStyle(menu);
        const gap = parseFloat(cs.rowGap || cs.gap || '0');
        const bs = [...menu.querySelectorAll('button')].map((b) => {
          const r = b.getBoundingClientRect();
          const s = getComputedStyle(b);
          return {
            text: b.textContent.trim().slice(0, 30),
            width: +r.width.toFixed(1),
            height: +r.height.toFixed(1),
            paddingTop: s.paddingTop,
            paddingBottom: s.paddingBottom,
            fontSize: s.fontSize,
            lineHeight: s.lineHeight,
          };
        });
        const heights = bs.map((b) => b.height);
        return {
          gap: +gap.toFixed(1),
          buttons: bs,
          minHeight: +Math.min(...heights).toFixed(1),
          maxHeight: +Math.max(...heights).toFixed(1),
          minWidth: +Math.min(...bs.map((b) => b.width)).toFixed(1),
        };
      });
      out.push({ width: 1280, height, titleMenu: m });
    } finally {
      await g.close();
    }
  }
  const floor = 44;
  const rows = out.map((o) => ({
    window: `${o.width} by ${o.height}`,
    buttonHeight: o.titleMenu.minHeight,
    buttonHeightMax: o.titleMenu.maxHeight,
    buttonWidth: o.titleMenu.minWidth,
    gap: o.titleMenu.gap,
    meetsHeightFloor: o.titleMenu.minHeight >= floor,
    sample: o.titleMenu.buttons[0],
  }));
  report('J16 title button hit target', SOURCE, true, { floorPx: floor, rows, note: 'every menu button the same height; measured from getBoundingClientRect on the built page' });
});
