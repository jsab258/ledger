// J14-O3: at 640 by 360 the title and the talk keep every item reachable and the mouse can start a game.
// Source: J10's FINDINGS-DRAFT F3 (origin/flash-lane/J10); keyframe rubric "interface legible and unclipped";
// A6 (the title's items are the only way into the game); A5 (the panel is the whole of the talk).
// Expected at 640 by 360: every title item can be scrolled into the window, and clicking the centre of New game
// starts the game; an open talk's panel lies inside the window and its top (the speaker's name and first lines)
// and its own-words box can each be scrolled into sight. Before J14: the title had no scroll box (New game's
// centre at y -18.7, Quit and the read-aloud box below 360), and the talk's top was at y -314.8.
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { distOf, openGame, report, guarded, HERE } from './lib.mjs';
const SOURCE = "J10 FINDINGS-DRAFT F3; keyframe rubric 'interface legible and unclipped'; A6 title; A5 talk panel";
await guarded('J14-O3 small window 640 by 360', SOURCE, async () => {
  const dist = distOf(process.argv);
  const W = 640,
    H = 360;
  const titlePart = async () => {
    const g = await openGame(dist, { launch: false, width: W, height: H, tag: 'j14-o3-title' });
    try {
      const reach = [];
      const labels = await g.page.$$eval('#tmenu button', (bs) => bs.map((b) => b.textContent.trim().slice(0, 40)));
      for (const label of labels) {
        const r = await g.page.evaluate((text) => {
          const b = [...document.querySelectorAll('#tmenu button')].find((x) => x.textContent.trim().slice(0, 40) === text);
          if (!b) return null;
          b.scrollIntoView({ block: 'nearest' });
          const q = b.getBoundingClientRect();
          return { top: +q.top.toFixed(1), bottom: +q.bottom.toFixed(1), left: +q.left.toFixed(1), right: +q.right.toFixed(1) };
        }, label);
        reach.push({ label, r, seen: !!r && r.top >= -0.5 && r.bottom <= H + 0.5 && r.left >= -0.5 && r.right <= W + 0.5 });
      }
      const foot = await g.page.evaluate(() => {
        const f = document.querySelector('#title .foot');
        f.scrollIntoView({ block: 'nearest' });
        const b = f.getBoundingClientRect();
        return { top: +b.top.toFixed(1), bottom: +b.bottom.toFixed(1), seen: b.top >= -0.5 && b.bottom <= innerHeight + 0.5 };
      });
      // the mouse starts a game: scroll New game into the window and click its centre
      const ng = await g.page.evaluate(() => {
        const b = [...document.querySelectorAll('#tmenu button')].find((x) => /new game/i.test(x.textContent));
        if (!b) return null;
        b.scrollIntoView({ block: 'nearest' });
        const r = b.getBoundingClientRect();
        return { x: r.left + r.width / 2, y: r.top + r.height / 2, top: r.top, bottom: r.bottom };
      });
      let started = null;
      if (ng && ng.y > 0 && ng.y < H) {
        await g.page.mouse.click(ng.x, ng.y);
        await g.page.waitForTimeout(600);
        await g.door.tick({ steps: 2 });
        const c = await g.door.control();
        started = { clickedAt: { x: +ng.x.toFixed(1), y: +ng.y.toFixed(1) }, cutScene: c && c.cutScene };
      } else started = { clickedAt: ng, refused: 'New game was not inside the window to click' };
      const unseen = reach.filter((x) => !x.seen).map((x) => x.label);
      const pass = unseen.length === 0 && foot.seen && started && started.cutScene === true;
      return { pass, unseen, foot, started, items: reach.length };
    } finally {
      await g.close();
    }
  };
  const talkPart = async () => {
    const g = await openGame(dist, { seed: 1990, width: 1280, height: 720, tag: 'j14-o3-talk' });
    try {
      const drv = await import(pathToFileURL(join(HERE, '..', '..', '..', 'test', 'drivers', 'S01', 'to-sheila.mjs')).href);
      await drv.default(g.door, { seed: 1990 });
      await g.door.press({ device: 'keyboard', control: 'KeyE', action: 'tap' });
      await g.door.tick({ steps: 6 });
      await g.page.setViewportSize({ width: W, height: H });
      await g.page.waitForTimeout(400);
      const m = await g.page.evaluate(() => {
        const talk = document.getElementById('talk');
        const tb = talk.getBoundingClientRect();
        const inside = (el) => {
          const b = el.getBoundingClientRect();
          return b.top >= -0.5 && b.bottom <= innerHeight + 0.5;
        };
        talk.scrollTop = 0;
        const top = { who: document.getElementById('twho').textContent.trim(), seen: inside(document.getElementById('twho')) };
        const whoBox = document.getElementById('twho').getBoundingClientRect();
        talk.scrollTop = talk.scrollHeight;
        const tin = document.getElementById('tin');
        const tinBox = tin.getBoundingClientRect();
        return {
          open: !talk.classList.contains('hidden'),
          panel: { top: +tb.top.toFixed(1), bottom: +tb.bottom.toFixed(1), height: +tb.height.toFixed(1), scrollH: talk.scrollHeight, clientH: talk.clientHeight },
          panelInside: tb.top >= -0.5 && tb.bottom <= innerHeight + 0.5,
          top: { ...top, boxTop: +whoBox.top.toFixed(1) },
          input: { seen: tinBox.top >= -0.5 && tinBox.bottom <= innerHeight + 0.5, top: +tinBox.top.toFixed(1), bottom: +tinBox.bottom.toFixed(1) },
        };
      });
      const pass = m.open && /sheila/i.test(m.top.who) && m.panelInside && m.top.seen && m.input.seen;
      return { pass, ...m };
    } finally {
      await g.close();
    }
  };
  const title = await titlePart();
  const talk = await talkPart();
  report('J14-O3 small window 640 by 360', SOURCE, title.pass && talk.pass, { title, talk });
});
