// J16b-O3: the R15 review's untested controls on the title path: PageUp and PageDown in a text box, a text
// area and a select keep their own meaning and are not prevented by the title's page-key guard.
// Source: R15 review of J16 ("No test for select, textarea or contenteditable", "No test for a text box on the
// title path"); AX-06 (keys alone); J16's guard in src/main.js.
// Expected, with each control focused: PageUp and PageDown are not prevented (the game leaves them to the
// browser) and the focus stays on the control. The text box and the text area keep their text; a one-line text
// box also keeps its caret at 4 because Chromium does not move the caret on PageUp or PageDown in a single-line
// input (this caret assertion depends on that browser behaviour). A text area moves its own caret natively,
// and the select may change its own choice (in the last run PageDown moved Standard to Large and PageUp to
// Small), which the oracle reports and does not forbid: leaving the key to the control is the point. Before J16b's guard (J14's build)
// the title guard prevented every page key and the panel took the focus. The text box and the text area are
// added to the open Settings panel by this oracle: the game has no title-path text box of its own, and the
// review asked for one.
import { distOf, openGame, report, guarded, installKeyProbe, lastKey } from './lib.mjs';
const SOURCE = 'R15 review of J16: select, textarea and title-path text box untested; AX-06 keys alone';
const read = (page) =>
  page.evaluate(() => {
    const a = document.activeElement;
    const el = a;
    return {
      activeId: a ? a.id || null : null,
      activeTag: a ? a.tagName : null,
      activeSet: a && a.dataset ? a.dataset.set || null : null,
      value: el && 'value' in el ? el.value : null,
      selStart: el && 'selectionStart' in el ? el.selectionStart : null,
      selEnd: el && 'selectionEnd' in el ? el.selectionEnd : null,
    };
  });
await guarded('J16b-O3 title path controls', SOURCE, async () => {
  const dist = distOf(process.argv);
  const g = await openGame(dist, { launch: false, width: 1280, height: 720, tag: 'j16b-o3' });
  try {
    const labels = await g.page.$$eval('#tmenu button', (bs) => bs.map((b) => b.textContent.trim()));
    const i = labels.indexOf('Settings');
    await g.page.click(`#tmenu button:nth-child(${i + 1})`);
    await g.page.waitForTimeout(300);
    // the review's missing text box and text area: the game has none on the title path, so the oracle adds them
    await g.page.evaluate(() => {
      const book = document.getElementById('book');
      const t = document.createElement('input');
      t.type = 'text';
      t.id = 'j16b-text';
      const a = document.createElement('textarea');
      a.id = 'j16b-area';
      book.appendChild(t);
      book.appendChild(a);
    });
    await installKeyProbe(g.page);
    const press = async (key) => {
      await g.page.keyboard.press(key);
      await g.page.waitForTimeout(150);
      return { at: await read(g.page), key: await lastKey(g.page) };
    };
    // a text box
    await g.page.focus('#j16b-text');
    await g.page.keyboard.type('Meridian1990');
    await g.page.evaluate(() => document.getElementById('j16b-text').setSelectionRange(4, 4));
    const textStart = await read(g.page);
    const textUp = await press('PageUp');
    const textDown = await press('PageDown');
    const text = { start: textStart, PageUp: textUp, PageDown: textDown };
    // selStart === 4 after PageUp and PageDown rests on Chromium's handling of page keys in a single-line input
    // (they do not move the caret there)
    const textOk =
      textStart.selStart === 4 && textStart.value === 'Meridian1990' &&
      textUp.at.activeId === 'j16b-text' && textUp.key && !textUp.key.prevented && textUp.at.value === 'Meridian1990' && textUp.at.selStart === 4 &&
      textDown.at.activeId === 'j16b-text' && textDown.key && !textDown.key.prevented && textDown.at.value === 'Meridian1990' && textDown.at.selStart === 4;
    // a text area
    await g.page.focus('#j16b-area');
    await g.page.keyboard.type('Meridian1990');
    await g.page.evaluate(() => { const a = document.getElementById('j16b-area'); a.setSelectionRange(4, 4); });
    const areaStart = await read(g.page);
    const areaUp = await press('PageUp');
    const areaDown = await press('PageDown');
    const area = { start: areaStart, PageUp: areaUp, PageDown: areaDown };
    const areaOk =
      areaStart.value === 'Meridian1990' &&
      areaUp.at.activeId === 'j16b-area' && areaUp.key && !areaUp.key.prevented && areaUp.at.value === 'Meridian1990' &&
      areaDown.at.activeId === 'j16b-area' && areaDown.key && !areaDown.key.prevented && areaDown.at.value === 'Meridian1990';
    // a select (the real Settings control)
    await g.page.focus('#book select[data-set="subSize"]');
    const selectStart = await read(g.page);
    const selectDown = await press('PageDown');
    const selectUp = await press('PageUp');
    const select = { start: selectStart, PageDown: selectDown, PageUp: selectUp };
    const selectOk =
      selectStart.activeSet === 'subSize' &&
      selectDown.at.activeSet === 'subSize' && selectDown.key && !selectDown.key.prevented &&
      selectUp.at.activeSet === 'subSize' && selectUp.key && !selectUp.key.prevented;
    report('J16b-O3 title path controls', SOURCE, !!(textOk && areaOk && selectOk), { text, area, select, pass: { textOk, areaOk, selectOk } });
  } finally {
    await g.close();
  }
});
