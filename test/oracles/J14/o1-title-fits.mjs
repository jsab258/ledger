// J14-O1: the title fits its window at 1280 by 720.
// Source: J10's FINDINGS-DRAFT F1 (origin/flash-lane/J10) and the keyframe rubric's "interface legible and
// unclipped"; A6's title screen names the items the player needs (Continue, New game, Load game and the rest).
// Expected: at the default 1280 by 720 the title's cover, every menu item, the "Read the menus aloud?" box and
// the whole foot blurb lie inside the window, and nothing is hidden below its edge (the page does not scroll).
// Before J14: the foot blurb ran to y 774.7 and the cover began at y -54.7, both cut by the window.
import { distOf, openGame, report, guarded, rect, insideWindow } from './lib.mjs';
const SOURCE = "J10 FINDINGS-DRAFT F1; keyframe rubric 'interface legible and unclipped'; A6 title screen";
await guarded('J14-O1 title fits 1280 by 720', SOURCE, async () => {
  const dist = distOf(process.argv);
  const W = 1280,
    H = 720;
  const g = await openGame(dist, { launch: false, width: W, height: H, tag: 'j14-o1' });
  try {
    const t = await g.page.evaluate(() => {
      const title = document.getElementById('title');
      return { scrollH: title.scrollHeight, clientH: title.clientHeight, overflowY: getComputedStyle(title).overflowY };
    });
    const cover = await rect(g.page, '#title .cover');
    const menu = await rect(g.page, '#title .menu');
    const foot = await rect(g.page, '#title .foot');
    const buttons = await g.page.$$eval('#tmenu button', (bs) =>
      bs.map((b) => {
        const r = b.getBoundingClientRect();
        return { t: b.textContent.trim().slice(0, 40), top: +r.top.toFixed(1), bottom: +r.bottom.toFixed(1), left: +r.left.toFixed(1), right: +r.right.toFixed(1) };
      }),
    );
    const bad = [];
    if (!insideWindow(cover, W, H)) bad.push({ what: 'cover', cover });
    if (!insideWindow(menu, W, H)) bad.push({ what: 'menu', menu });
    if (!insideWindow(foot, W, H)) bad.push({ what: 'foot blurb', foot });
    for (const b of buttons) if (!insideWindow(b, W, H)) bad.push({ what: 'menu item ' + b.t, box: b });
    const fits = t.scrollH <= t.clientH + 1;
    if (!fits) bad.push({ what: 'title scrolls', scrollH: t.scrollH, clientH: t.clientH });
    report('J14-O1 title fits 1280 by 720', SOURCE, bad.length === 0 && buttons.length > 0, {
      window: `${W} by ${H}`,
      titleBox: cover,
      menuItems: buttons.length,
      footBox: foot,
      titleScroll: { scrollH: t.scrollH, clientH: t.clientH, overflowY: t.overflowY },
      bad,
    });
  } finally {
    await g.close();
  }
});
