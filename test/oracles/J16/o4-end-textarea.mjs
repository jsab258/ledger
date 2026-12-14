// J16b-O4: the R15 review's untested text area on the in-play path (src/player.js): the end screen's playtest
// boxes keep their own PageUp and PageDown, which the in-play page-key guard must leave alone.
// Source: R15 review of J16 ("No test for select, textarea or contenteditable"); AX-06 (keys alone); the end
// screen's playtest boxes (src/end_screen.js).
// Expected, with a playtest box focused: PageUp and PageDown are not prevented, the focus stays in the box and
// its text is unchanged (the caret may move: that is the box's own key). Before J16b's guard (J14's build) the
// in-play listener prevented both keys and the panel took the focus. The text typed has no space ("Meridian1990")
// because the in-play key listener still prevents Space in this text area: a real defect recorded in
// lane/REPORT.md as an observation for the next order, outside this brief and left untouched.
import { distOf, openGame, report, guarded, installKeyProbe, lastKey } from './lib.mjs';
const SOURCE = 'R15 review of J16: textarea untested; AX-06 keys alone; end screen playtest box';
const read = (page) =>
  page.evaluate(() => {
    const a = document.activeElement;
    return {
      activeId: a ? a.id || null : null,
      activeTag: a ? a.tagName : null,
      activePt: a && a.dataset ? a.dataset.pt || null : null,
      value: a && 'value' in a ? a.value : null,
      selStart: a && 'selectionStart' in a ? a.selectionStart : null,
    };
  });
await guarded('J16b-O4 end-screen text area', SOURCE, async () => {
  const dist = distOf(process.argv);
  const g = await openGame(dist, { seed: 1990, launch: true, width: 1280, height: 720, tag: 'j16b-o4' });
  try {
    // open the end screen (its playtest panel holds the text areas) through the game's own end hook; the
    // end-of-week route goes into Act II first in this build, so the screen itself is what this case needs
    await g.page.evaluate(() => {
      window.LEDGER.G.hooks.end();
    });
    await g.page.waitForSelector('#book textarea[data-pt="0"]', { timeout: 10000 });
    await g.page.waitForTimeout(300);
    await installKeyProbe(g.page);
    const sel = '#book textarea[data-pt="0"]';
    await g.page.focus(sel);
    await g.page.keyboard.type('Meridian1990');
    await g.page.evaluate((s) => document.querySelector(s).setSelectionRange(4, 4), sel);
    const start = await read(g.page);
    const press = async (key) => {
      await g.page.keyboard.press(key);
      await g.page.waitForTimeout(150);
      return { at: await read(g.page), key: await lastKey(g.page) };
    };
    const pageUp = await press('PageUp');
    const pageDown = await press('PageDown');
    const value = 'Meridian1990';
    const ok =
      start.activePt === '0' && start.value === value &&
      pageUp.at.activePt === '0' && pageUp.key && !pageUp.key.prevented && pageUp.at.value === value &&
      pageDown.at.activePt === '0' && pageDown.key && !pageDown.key.prevented && pageDown.at.value === value;
    report('J16b-O4 end-screen text area', SOURCE, !!ok, { start, PageUp: pageUp, PageDown: pageDown, ok });
  } finally {
    await g.close();
  }
});
