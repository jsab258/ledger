// J14-O5: a page key in Settings moves the view and the focus together, and Home and End work.
// Source: J10's FINDINGS-DRAFT F5 (origin/flash-lane/J10); AX-06 (the focused item is always visible, keys
// alone); keyframe rubric "interface legible and unclipped".
// Expected: with the focus walked down Settings, PageDown leaves the focused control inside the panel's visible
// box and moves it (or leaves both alone); End puts the focus on the last item, in sight; Home on the first, in
// sight; PageUp from there leaves both alone. Before J14: End scrolled the box to its foot while the focused
// control stayed at y -730.9, and Home left the focus on that control.
import { distOf, openGame, report, guarded } from './lib.mjs';
const SOURCE = "J10 FINDINGS-DRAFT F5; AX-06 focus visible and keys alone; keyframe rubric legibility";
const read = (page) =>
  page.evaluate(() => {
    const book = document.getElementById('book');
    const items = [...book.querySelectorAll('button, [data-act], input, select')].filter((e) => !e.disabled && e.offsetParent !== null);
    const a = document.activeElement;
    const br = book.getBoundingClientRect();
    const ar = a ? a.getBoundingClientRect() : null;
    return {
      active: a && (a.dataset && a.dataset.set ? a.dataset.set : a.textContent.trim().slice(0, 30)),
      index: items.indexOf(a),
      count: items.length,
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
    // J16: PageDown can land on a slider or a text box, which now keeps its own Home, End, PageUp and PageDown.
    // Step off such a control so this oracle still checks the panel's End, Home and PageUp on the panel's own items.
    const editable = () =>
      g.page.evaluate(() => {
        const a = document.activeElement;
        if (!a) return false;
        if (a.isContentEditable) return true;
        if (a.tagName === 'TEXTAREA' || a.tagName === 'SELECT') return true;
        if (a.tagName === 'INPUT') return !['checkbox', 'radio', 'button', 'submit', 'reset', 'image'].includes((a.type || 'text').toLowerCase());
        return false;
      });
    for (let k = 0; k < 4 && (await editable()); k++) {
      await g.page.keyboard.press('ArrowDown');
      await g.page.waitForTimeout(100);
    }
    seq.End = await press('End');
    seq.Home = await press('Home');
    seq.PageUp = await press('PageUp');
    const pd = seq.PageDown;
    const okPageDown = pd.after.visible && (pd.after.index !== pd.before.index || pd.after.scrollTop !== pd.before.scrollTop);
    const okEnd = seq.End.index === seq.End.count - 1 && seq.End.visible;
    const okHome = seq.Home.index === 0 && seq.Home.visible;
    const okPageUp = seq.PageUp.visible && seq.PageUp.index === 0;
    report('J14-O5 settings page keys', SOURCE, !!(okPageDown && okEnd && okHome && okPageUp), {
      openedSettings: i >= 0,
      before,
      PageDown: { movedFocus: pd.after.index !== pd.before.index, scrollFrom: pd.before.scrollTop, scrollTo: pd.after.scrollTop, visible: pd.after.visible },
      End: { index: seq.End.index, count: seq.End.count, visible: seq.End.visible, activeTop: seq.End.activeTop, boxTop: seq.End.boxTop, boxBottom: seq.End.boxBottom },
      Home: { index: seq.Home.index, visible: seq.Home.visible },
      PageUp: { index: seq.PageUp.index, visible: seq.PageUp.visible },
      pass: { okPageDown, okEnd, okHome, okPageUp },
    });
  } finally {
    await g.close();
  }
});
