// J14-O2: in a talk the own-words label is drawn whole at 1280 by 720.
// Source: J10's FINDINGS-DRAFT F2 (origin/flash-lane/J10); keyframe rubric "interface legible and unclipped";
// A5's panel with the greeting, Leave and the suggested lines all readable.
// Expected: the talk's own-words box shows its full placeholder "Say something in your own words.": the text's
// measured width is no wider than the box's content width, and the box lies inside the talk panel.
// Before J14: the placeholder measured 460.5 px in a box with 329 px of content, so it clipped to "Say something
// in your ow". The label's own words are asserted too, so shortening the text is not a pass.
import { pathToFileURL } from 'node:url';
import { join } from 'node:path';
import { distOf, openGame, report, guarded, HERE } from './lib.mjs';
const SOURCE = "J10 FINDINGS-DRAFT F2; keyframe rubric 'interface legible and unclipped'; A5 panel";
await guarded('J14-O2 talk own-words label', SOURCE, async () => {
  const dist = distOf(process.argv);
  const g = await openGame(dist, { seed: 1990, width: 1280, height: 720, tag: 'j14-o2' });
  try {
    const drv = await import(pathToFileURL(join(HERE, '..', '..', '..', 'test', 'drivers', 'S01', 'to-sheila.mjs')).href);
    await drv.default(g.door, { seed: 1990 });
    await g.door.press({ device: 'keyboard', control: 'KeyE', action: 'tap' });
    await g.door.tick({ steps: 6 });
    const m = await g.page.evaluate(() => {
      const talk = document.getElementById('talk');
      const tin = document.getElementById('tin');
      const who = document.getElementById('twho');
      const cs = getComputedStyle(tin);
      const cv = document.createElement('canvas').getContext('2d');
      cv.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
      const b = tin.getBoundingClientRect();
      const tb = talk.getBoundingClientRect();
      return {
        talkOpen: !talk.classList.contains('hidden'),
        who: who ? who.textContent.trim() : '',
        placeholder: tin.placeholder,
        fontPx: parseFloat(cs.fontSize),
        textWidth: +cv.measureText(tin.placeholder).width.toFixed(1),
        contentWidth: +(tin.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight)).toFixed(1),
        box: { top: +b.top.toFixed(1), bottom: +b.bottom.toFixed(1), left: +b.left.toFixed(1), right: +b.right.toFixed(1) },
        talkBox: { top: +tb.top.toFixed(1), bottom: +tb.bottom.toFixed(1), left: +tb.left.toFixed(1), right: +tb.right.toFixed(1) },
      };
    });
    const label = 'Say something in your own words.';
    const pass =
      m.talkOpen &&
      /sheila/i.test(m.who) &&
      m.placeholder === label &&
      m.textWidth <= m.contentWidth + 1 &&
      m.box.top >= m.talkBox.top - 0.5 &&
      m.box.bottom <= m.talkBox.bottom + 0.5;
    report('J14-O2 talk own-words label', SOURCE, pass, {
      talkOpen: m.talkOpen,
      panel: m.who,
      labelWhole: m.placeholder === label,
      textWidth: m.textWidth,
      contentWidth: m.contentWidth,
      clippedBy: +(m.textWidth - m.contentWidth).toFixed(1),
      fontPx: m.fontPx,
    });
  } finally {
    await g.close();
  }
});
