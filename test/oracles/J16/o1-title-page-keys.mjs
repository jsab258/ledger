// J16-O1: on the title path (main.js), Settings' slider keeps its native Home, End, PageUp and PageDown, and
// PageUp after End really moves the panel focus.
// Source: R14 review of J14 F5; AX-06 (the focused item is always visible, keys alone); house target floor
// (a11y-pc.json AX-028).
// Expected: with the brightness slider focused, End sets its value to max, Home to min, PageUp raises it and
// PageDown lowers it, and the focus stays on the slider throughout; then End puts focus on the last panel item
// in sight and PageUp from there moves the focus to a different, visible item. Before J16: each page key on the
// slider was prevented and sent to the panel, which moved the focus to the last or first item and left the
// value alone.
import { distOf, openGame, report, guarded, installKeyProbe, lastKey } from './lib.mjs';
const SOURCE = 'R14 review F5; AX-06 page keys in panels; slider native keys';
const readSlider = (page) =>
  page.evaluate(() => {
    const a = document.activeElement;
    const book = document.getElementById('book');
    const items = [...book.querySelectorAll('button, [data-act], input, select')].filter((e) => !e.disabled && e.offsetParent !== null);
    return {
      activeTag: a ? a.tagName : null,
      activeSet: a && a.dataset ? a.dataset.set || null : null,
      onSlider: !!a && a.tagName === 'INPUT' && a.type === 'range',
      value: a && a.type === 'range' ? +a.value : null,
      min: a && a.type === 'range' ? +a.min : null,
      max: a && a.type === 'range' ? +a.max : null,
      itemIndex: items.indexOf(a),
    };
  });
const readPanel = (page) =>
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
      visible: !!ar && ar.top >= br.top + book.clientTop - 0.5 && ar.bottom <= br.top + book.clientTop + book.clientHeight + 0.5,
      activeTop: ar ? +ar.top.toFixed(1) : null,
      boxTop: +br.top.toFixed(1),
      boxBottom: +(br.top + book.clientTop + book.clientHeight).toFixed(1),
    };
  });
await guarded('J16-O1 title path page keys', SOURCE, async () => {
  const dist = distOf(process.argv);
  const g = await openGame(dist, { launch: false, width: 1280, height: 720, tag: 'j16-o1' });
  try {
    const labels = await g.page.$$eval('#tmenu button', (bs) => bs.map((b) => b.textContent.trim()));
    const i = labels.indexOf('Settings');
    await g.page.click(`#tmenu button:nth-child(${i + 1})`);
    await g.page.waitForTimeout(300);
    const sel = '#book input[type="range"][data-set="bright"]';
    await g.page.focus(sel);
    await installKeyProbe(g.page);
    const start = await readSlider(g.page);
    const press = async (key) => {
      await g.page.keyboard.press(key);
      await g.page.waitForTimeout(120);
      return { at: await readSlider(g.page), key: await lastKey(g.page) };
    };
    const un = (r, code) => !!(r.key && r.key.code === code && !r.key.prevented);
    const end = await press('End');
    const home = await press('Home');
    // place the slider mid-way, then check PageUp raises and PageDown lowers
    await g.page.evaluate((s) => {
      const el = document.querySelector(s);
      el.value = String((+el.min + +el.max) / 2);
      el.dispatchEvent(new Event('input', { bubbles: true }));
    }, sel);
    const mid = await readSlider(g.page);
    const pageUp = await press('PageUp');
    const pageDown = await press('PageDown');
    // J16b fix round 1 (NOTE 7): the slider keeps the keys themselves, so the game must not prevent them
    const sliderOk =
      start.onSlider &&
      end.at.onSlider && Math.abs(end.at.value - end.at.max) < 1e-6 && un(end, 'End') &&
      home.at.onSlider && Math.abs(home.at.value - home.at.min) < 1e-6 && un(home, 'Home') &&
      pageUp.at.onSlider && pageUp.at.value > mid.value && un(pageUp, 'PageUp') &&
      pageDown.at.onSlider && pageDown.at.value < pageUp.at.value && un(pageDown, 'PageDown');
    // PageUp after End: focus a checkbox (not editable in the page-key sense), End to the last item, PageUp moves
    await g.page.focus('#book input[type="checkbox"][data-set="chatterSubs"]');
    await g.page.keyboard.press('End');
    await g.page.waitForTimeout(150);
    const atEnd = await readPanel(g.page);
    await g.page.keyboard.press('PageUp');
    await g.page.waitForTimeout(150);
    const atPageUp = await readPanel(g.page);
    const navOk =
      atEnd.index === atEnd.count - 1 && atEnd.visible &&
      atPageUp.index >= 0 && atPageUp.index !== atEnd.index && atPageUp.visible;
    report('J16-O1 title path page keys', SOURCE, !!(sliderOk && navOk), {
      slider: {
        start,
        end: { onSlider: end.at.onSlider, value: end.at.value, max: end.at.max, key: end.key },
        home: { onSlider: home.at.onSlider, value: home.at.value, min: home.at.min, key: home.key },
        mid,
        PageUp: { onSlider: pageUp.at.onSlider, value: pageUp.at.value, key: pageUp.key },
        PageDown: { onSlider: pageDown.at.onSlider, value: pageDown.at.value, key: pageDown.key },
        ok: sliderOk,
      },
      pageUpAfterEnd: { atEnd, atPageUp, ok: navOk },
    });
  } finally {
    await g.close();
  }
});
