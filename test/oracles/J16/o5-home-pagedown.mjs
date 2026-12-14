// J16b-O5: Home in Settings, then PageDown: the first item is the subSize select, an accepted known shortfall.
// Source: R15 review point 1 ("Either panel paging should land on a non-owning item, or this should be accepted
// and written down"); J16b brief tasks 1 and 2; Claude check 1 MUST 1 and check 2 MUST 1 option (b); AX-06 (keys
// alone); J16's ownsPageKeys guard.
// Expected, accepted behaviour under option (b): Home goes to the first Settings item (index 0, the subSize
// select, visible), because restored J14-O5 requires index 0 and may not be softened. The select keeps its own
// page keys: the following PageDown is not prevented, the focus stays on the select, and the select changes its
// own choice (Chromium moves Standard to Large; the value is reported, not fixed by the game). The known
// shortfall, Home landing on a control that owns the page keys, is recorded in lane/REPORT.md. On J14's branch
// the panel prevented PageDown and moved the focus to another item, so this oracle fails there; it passes on
// this branch. It guards the guard: after the panel's Home the owning control, not the panel, receives the key.
import { distOf, openGame, report, guarded, installKeyProbe, lastKey } from './lib.mjs';
const SOURCE = 'R15 review point 1; J16b brief tasks 1 and 2; check 2 MUST 1 option (b); AX-06 keys alone';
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
await guarded('J16b-O5 Home then PageDown in Settings (accepted shortfall)', SOURCE, async () => {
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
    const homeOk = home.index === 0 && home.visible;
    const controlKeepsKey =
      down.activeTag === home.activeTag && down.activeSet === home.activeSet &&
      keyDown && keyDown.code === 'PageDown' && !keyDown.prevented;
    report('J16b-O5 Home then PageDown in Settings (accepted shortfall)', SOURCE, !!(homeOk && controlKeepsKey), {
      openedSettings: i >= 0,
      Home: { ...home, homeOwns, key: keyHome },
      PageDown: { ...down, key: keyDown },
      knownShortfall: {
        homeLandsOnOwningControl: homeOwns.owns,
        tag: homeOwns.tag,
        accepted: 'option (b): accepted and written down in lane/REPORT.md; J14-O5 requires Home at index 0',
      },
      pass: { homeOk, controlKeepsKey },
    });
  } finally {
    await g.close();
  }
});
