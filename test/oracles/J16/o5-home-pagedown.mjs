// J16c-O5: Home in Settings lands on a non-owning item, and the PageDown after it pages the panel.
// Source: advisor's ruling of 14 Dec 2026 (Home and End land on the first and last item that does not own the
// page keys, the same rule PageUp and PageDown follow); Claude check 1 MUST 1 (an oracle that presses Home and
// then PageDown on the Settings panel and asserts the select value is unchanged and the focus moves); AX-06
// (keys alone); J16's ownsPageKeys guard.
// Expected: Home puts the focus on the first Settings item that does not own the page keys (index 3, the
// chatter checkbox, visible). The following PageDown is taken by the panel, not by a control: the focus moves
// to another non-owning item, in sight, the panel scrolls by a page, and the subtitle size select keeps its
// value. On J16b's branch Home lands on the subSize select (index 0, an owning control), so the following
// PageDown is left to the select, which changes its own value and keeps the focus: this oracle fails there and
// passes on J16c's branch. The oracle also checks the ruling's second sentence: a menu whose every item owns the
// page keys leaves focus where it is (the panel's items are replaced here with a slider, a text box and a
// select, none in focus; Home and End leave focus outside them).
import { distOf, openGame, report, guarded, installKeyProbe, lastKey } from './lib.mjs';
const SOURCE = "advisor's ruling 14 Dec 2026; Claude check 1 MUST 1; AX-06 keys alone";
const read = (page) =>
  page.evaluate(() => {
    const book = document.getElementById('book');
    const items = [...book.querySelectorAll('button, [data-act], input, select')].filter((e) => !e.disabled && e.offsetParent !== null);
    const owns = (e) => {
      if (!e) return false;
      if (e.isContentEditable) return true;
      const tag = e.tagName;
      if (tag === 'TEXTAREA' || tag === 'SELECT') return true;
      if (tag === 'INPUT') return !['checkbox', 'radio', 'button', 'submit', 'reset', 'image'].includes((e.type || 'text').toLowerCase());
      return false;
    };
    const free = items.map((e, i) => (owns(e) ? -1 : i)).filter((i) => i >= 0);
    const a = document.activeElement;
    const br = book.getBoundingClientRect();
    const ar = a ? a.getBoundingClientRect() : null;
    const sel = document.querySelector('#book select[data-set="subSize"]');
    return {
      activeTag: a ? a.tagName : null,
      activeSet: a && a.dataset ? a.dataset.set || null : null,
      activeId: a ? a.id || null : null,
      activeType: a && a.type ? a.type : null,
      owns: owns(a),
      index: items.indexOf(a),
      count: items.length,
      firstFree: free.length ? free[0] : -1,
      lastFree: free.length ? free[free.length - 1] : -1,
      scrollTop: +book.scrollTop.toFixed(1),
      selectValue: sel ? sel.value : null,
      visible: !!ar && ar.top >= br.top + book.clientTop - 0.5 && ar.bottom <= br.top + book.clientTop + book.clientHeight + 0.5,
    };
  });
await guarded('J16c-O5 Home then PageDown in Settings', SOURCE, async () => {
  const dist = distOf(process.argv);
  const g = await openGame(dist, { launch: false, width: 1280, height: 720, tag: 'j16c-o5' });
  try {
    const labels = await g.page.$$eval('#tmenu button', (bs) => bs.map((b) => b.textContent.trim()));
    const i = labels.indexOf('Settings');
    await g.page.click(`#tmenu button:nth-child(${i + 1})`);
    await g.page.waitForTimeout(300);
    await installKeyProbe(g.page);
    await g.page.keyboard.press('Home');
    await g.page.waitForTimeout(200);
    const home = await read(g.page);
    const keyHome = await lastKey(g.page);
    await g.page.keyboard.press('PageDown');
    await g.page.waitForTimeout(200);
    const down = await read(g.page);
    const keyDown = await lastKey(g.page);
    const homeOk = home.firstFree >= 0 && home.index === home.firstFree && !home.owns && home.visible;
    const pageDownOk =
      !down.owns && down.visible && down.index !== home.index && down.index >= 0 &&
      down.selectValue === home.selectValue &&
      keyDown && keyDown.code === 'PageDown' && keyDown.prevented &&
      (down.scrollTop !== home.scrollTop || down.index !== home.index);
    // Ruling: a menu whose every item owns the page keys leaves focus where it is.
    await g.page.evaluate(() => {
      const book = document.getElementById('book');
      book.innerHTML = '<input type="range" min="0" max="1" value="0.5"><input type="text" value="x"><select><option>a</option><option>b</option></select>';
      if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
    });
    const allOwnsStart = await g.page.evaluate(() => ({
      activeTag: document.activeElement ? document.activeElement.tagName : null,
      inBook: !!(document.activeElement && document.activeElement.closest && document.activeElement.closest('#book')),
    }));
    await g.page.keyboard.press('Home');
    await g.page.waitForTimeout(150);
    const allOwnsHome = await g.page.evaluate(() => ({
      activeTag: document.activeElement ? document.activeElement.tagName : null,
      inBook: !!(document.activeElement && document.activeElement.closest && document.activeElement.closest('#book')),
    }));
    await g.page.keyboard.press('End');
    await g.page.waitForTimeout(150);
    const allOwnsEnd = await g.page.evaluate(() => ({
      activeTag: document.activeElement ? document.activeElement.tagName : null,
      inBook: !!(document.activeElement && document.activeElement.closest && document.activeElement.closest('#book')),
    }));
    const allOwnsOk = !allOwnsStart.inBook && !allOwnsHome.inBook && !allOwnsEnd.inBook;
    report('J16c-O5 Home then PageDown in Settings', SOURCE, !!(homeOk && pageDownOk && allOwnsOk), {
      openedSettings: i >= 0,
      Home: { ...home, key: keyHome },
      PageDown: { ...down, key: keyDown },
      allOwningMenu: { start: allOwnsStart, Home: allOwnsHome, End: allOwnsEnd, ok: allOwnsOk },
      pass: { homeOk, pageDownOk, allOwnsOk },
    });
  } finally {
    await g.close();
  }
});
