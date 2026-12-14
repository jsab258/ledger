// J14-O5: a page key in Settings moves the view and the focus together, and Home and End work.
// Source: J10's FINDINGS-DRAFT F5 (origin/flash-lane/J10); AX-06 (the focused item is always visible, keys
// alone); keyframe rubric "interface legible and unclipped".
// Expected: with the focus walked down Settings, PageDown leaves the focused control inside the panel's visible
// box and moves it (or leaves both alone); End puts the focus on the last item that does not own the page keys,
// in sight; Home on the first item that does not own the page keys, in sight; PageUp from there leaves both
// alone. Advisor's ruling of 14 Dec 2026: Home and End land on the first and last item that does not own the
// page keys, the same rule PageUp and PageDown follow (J14-O5's Home and End expectations move from index 0 and
// the last item to those non-owning items; this is the advisor's change to the test, not a softening). Before
// J14: End scrolled the box to its foot while the focused control stayed at y -730.9, and Home left the focus
// on that control.
import { distOf, openGame, report, guarded } from './lib.mjs';
const SOURCE = "J10 FINDINGS-DRAFT F5; AX-06 focus visible and keys alone; keyframe rubric legibility";
const read = (page) =>
  page.evaluate(() => {
    const book = document.getElementById('book');
    const items = [...book.querySelectorAll('button, [data-act], input, select')].filter((e) => !e.disabled && e.offsetParent !== null);
    const a = document.activeElement;
    const br = book.getBoundingClientRect();
    const ar = a ? a.getBoundingClientRect() : null;
    // Advisor's ruling of 14 Dec 2026: the first and last items that do not own the page keys.
    const owns = (e) => {
      if (!e) return false;
      if (e.isContentEditable) return true;
      const tag = e.tagName;
      if (tag === 'TEXTAREA' || tag === 'SELECT') return true;
      if (tag === 'INPUT') return !['checkbox', 'radio', 'button', 'submit', 'reset', 'image'].includes((e.type || 'text').toLowerCase());
      return false;
    };
    const free = items.map((e, i) => (owns(e) ? -1 : i)).filter((i) => i >= 0);
    return {
      active: a && (a.dataset && a.dataset.set ? a.dataset.set : a.textContent.trim().slice(0, 30)),
      index: items.indexOf(a),
      count: items.length,
      firstFree: free.length ? free[0] : -1,
      lastFree: free.length ? free[free.length - 1] : -1,
      scrollTop: +book.scrollTop.toFixed(1),
      visible:
        !!ar && ar.top >= br.top + book.clientTop - 0.5 && ar.bottom <= br.top + book.clientTop + book.clientHeight + 0.5,
      activeTop: ar ? +ar.top.toFixed(1) : null,
      boxTop: +br.top.toFixed(1),
      boxBottom: +(br.top + book.clientTop + book.clientHeight).toFixed(1),
    };
  });
await guarded('J14-O5 settings page keys', SOURCE, async () => {
  const dist = distOf(process.argv);
  // launched, as J10's run was: the browser's own page-key scroll of the box needs that first tap to be in effect
  const g = await openGame(dist, { launch: true, width: 1280, height: 720, tag: 'j14-o5' });
  try {
    const labels = await g.page.$$eval('#tmenu button', (bs) => bs.map((b) => b.textContent.trim()));
    const i = labels.indexOf('Settings');
    await g.page.click(`#tmenu button:nth-child(${i + 1})`);
    await g.page.waitForTimeout(300);
    for (let k = 0; k < 12; k++) await g.page.keyboard.press('ArrowDown');
    await g.page.waitForTimeout(100);
    const before = await read(g.page);
    const seq = {};
    const press = async (key) => {
      await g.page.keyboard.press(key);
      await g.page.waitForTimeout(200);
      return read(g.page);
    };
    seq.PageDown = { before: before, after: await press('PageDown') };
    seq.End = await press('End');
    seq.Home = await press('Home');
    seq.PageUp = await press('PageUp');
    const pd = seq.PageDown;
    const okPageDown = pd.after.visible && (pd.after.index !== pd.before.index || pd.after.scrollTop !== pd.before.scrollTop);
    const firstFree = seq.Home.firstFree;
    const lastFree = seq.Home.lastFree;
    const okEnd = lastFree >= 0 && seq.End.index === lastFree && seq.End.visible;
    const okHome = firstFree >= 0 && seq.Home.index === firstFree && seq.Home.visible;
    const okPageUp = seq.PageUp.visible && seq.PageUp.index === firstFree;
    report('J14-O5 settings page keys', SOURCE, !!(okPageDown && okEnd && okHome && okPageUp), {
      openedSettings: i >= 0,
      before,
      PageDown: { movedFocus: pd.after.index !== pd.before.index, scrollFrom: pd.before.scrollTop, scrollTo: pd.after.scrollTop, visible: pd.after.visible },
      End: { index: seq.End.index, count: seq.End.count, visible: seq.End.visible, activeTop: seq.End.activeTop, boxTop: seq.End.boxTop, boxBottom: seq.End.boxBottom },
      Home: { index: seq.Home.index, firstFree, visible: seq.Home.visible },
      PageUp: { index: seq.PageUp.index, visible: seq.PageUp.visible },
      pass: { okPageDown, okEnd, okHome, okPageUp },
    });
  } finally {
    await g.close();
  }
});
