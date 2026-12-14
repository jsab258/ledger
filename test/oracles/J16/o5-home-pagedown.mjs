// J16b-O5: on the Settings panel, Home must not leave the focus on a control that keeps the next page key.
// Source: Claude check 1 of J16b (MUST 1), J16b brief task 1 ("never into a control that then eats them");
// J14-O5's Home and PageUp assertions; J16's ownsPageKeys guard.
// Expected: after Home the focused item is not a control that owns the page keys (not a select, slider, text box
// or text area), and the next PageDown leaves the subSize select's value unchanged and moves the focus to
// another visible item. On J14's build (no guard) Home lands on the select, so the first check fails. On J16's
// un-mended build (5ab96a0545ce) Home lands on the select and PageDown changes its value, so the value and
// focus checks fail. Note for the verifier: J14-O5 (unchanged) requires Home to land on index 0, which is the
// subSize select; this oracle and that assertion cannot both pass while the select keeps the page keys. See
// lane/REPORT.md, J16b fix round 1.
import { distOf, openGame, report, guarded, installKeyProbe, lastKey } from './lib.mjs';
const SOURCE = 'Claude check 1 of J16b MUST 1; J16b brief task 1; AX-06 keys alone';
const read = (page) =>
  page.evaluate(() => {
    const book = document.getElementById('book');
    const items = [...book.querySelectorAll('button, [data-act], input, select')].filter((e) => !e.disabled && e.offsetParent !== null);
    const a = document.activeElement;
    const br = book.getBoundingClientRect();
    const ar = a ? a.getBoundingClientRect() : null;
    const sel = document.querySelector('#book select[data-set="subSize"]');
    return {
      activeTag: a ? a.tagName : null,
      activeSet: a && a.dataset ? a.dataset.set || null : null,
      activeId: a ? a.id || null : null,
      activeType: a && a.type ? a.type : null,
      index: items.indexOf(a),
      count: items.length,
      selectValue: sel ? sel.value : null,
      visible: !!ar && ar.top >= br.top + book.clientTop - 0.5 && ar.bottom <= br.top + book.clientTop + book.clientHeight + 0.5,
    };
  });
const readOwns = (page) =>
  page.evaluate(() => {
    const a = document.activeElement;
    if (!a) return { owns: false, tag: null, type: null };
    let own = false;
    if (a.isContentEditable) own = true;
    else if (a.tagName === 'TEXTAREA' || a.tagName === 'SELECT') own = true;
    else if (a.tagName === 'INPUT') own = !['checkbox', 'radio', 'button', 'submit', 'reset', 'image'].includes((a.type || 'text').toLowerCase());
    return { owns: own, tag: a.tagName, type: a.type || null };
  });
await guarded('J16b-O5 Home then PageDown in Settings', SOURCE, async () => {
  const dist = distOf(process.argv);
  const g = await openGame(dist, { launch: false, width: 1280, height: 720, tag: 'j16b-o5' });
  try {
    const labels = await g.page.$$eval('#tmenu button', (bs) => bs.map((b) => b.textContent.trim()));
    const i = labels.indexOf('Settings');
    await g.page.click(`#tmenu button:nth-child(${i + 1})`);
    await g.page.waitForTimeout(300);
    await installKeyProbe(g.page);
    await g.page.keyboard.press('Home');
    await g.page.waitForTimeout(200);
    const home = await read(g.page);
    const homeOwns = await readOwns(g.page);
    const keyHome = await lastKey(g.page);
    await g.page.keyboard.press('PageDown');
    await g.page.waitForTimeout(200);
    const down = await read(g.page);
    const keyDown = await lastKey(g.page);
    const homeSafe = home.visible && !homeOwns.owns;
    const pageOk =
      down.selectValue === home.selectValue &&
      down.index >= 0 && down.index !== home.index &&
      down.visible &&
      keyDown && keyDown.code === 'PageDown' && keyDown.prevented;
    report('J16b-O5 Home then PageDown in Settings', SOURCE, !!(homeSafe && pageOk), {
      openedSettings: i >= 0,
      Home: { ...home, homeOwns, key: keyHome },
      PageDown: { ...down, key: keyDown },
      pass: { homeSafe, pageOk },
    });
  } finally {
    await g.close();
  }
});
