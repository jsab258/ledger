// J16-O2: on the in-play modal path (player.js), a talk's text box keeps its native caret keys and Settings'
// slider keeps its native Home, End, PageUp and PageDown; PageUp after End moves the panel focus.
// Source: R14 review of J14 F5; AX-06; A5's talk with the own-words box.
// Expected: typing in the own-words box, Home puts the caret at the start, End at the end, PageUp and PageDown
// leave the text, caret and focus alone; the value is unchanged throughout. In the pause menu's Settings the
// slider's End/Home/PageUp/PageDown act natively with focus on the slider, and End then PageUp moves the panel
// focus. Before J16: Home, End, PageUp and PageDown were prevented on the text box (the caret stayed put) and on
// the slider (the value stayed put and focus jumped to the last or first item).
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { distOf, openGame, report, guarded, HERE, installKeyProbe, lastKey } from './lib.mjs';
const SOURCE = 'R14 review F5; AX-06 page keys in panels; talk text box and slider native keys';
const readText = (page) =>
  page.evaluate(() => {
    const a = document.activeElement;
    const tin = document.getElementById('tin');
    return {
      activeId: a ? a.id : null,
      onTin: a === tin,
      value: tin.value,
      selStart: tin.selectionStart,
      selEnd: tin.selectionEnd,
    };
  });
const readSlider = (page) =>
  page.evaluate(() => {
    const a = document.activeElement;
    return {
      activeTag: a ? a.tagName : null,
      activeSet: a && a.dataset ? a.dataset.set || null : null,
      onSlider: !!a && a.tagName === 'INPUT' && a.type === 'range',
      value: a && a.type === 'range' ? +a.value : null,
      min: a && a.type === 'range' ? +a.min : null,
      max: a && a.type === 'range' ? +a.max : null,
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
await guarded('J16-O2 in-play page keys', SOURCE, async () => {
  const dist = distOf(process.argv);
  const g = await openGame(dist, { seed: 1990, launch: true, width: 1280, height: 720, tag: 'j16-o2' });
  try {
    const drv = await import(pathToFileURL(join(HERE, '..', '..', '..', 'test', 'drivers', 'S01', 'to-sheila.mjs')).href);
    await drv.default(g.door, { seed: 1990 });
    await g.door.press({ device: 'keyboard', control: 'KeyE', action: 'tap' });
    await g.door.tick({ steps: 6 });
    await g.page.waitForTimeout(300);
    await g.page.click('#tin');
    await g.page.keyboard.type('Meridian 1990');
    const typed = await readText(g.page);
    const press = async (key) => {
      await g.page.keyboard.press(key);
      await g.page.waitForTimeout(120);
      return readText(g.page);
    };
    const afterHome = await press('Home');
    const afterEnd = await press('End');
    await g.page.evaluate(() => document.getElementById('tin').setSelectionRange(4, 4));
    const at4 = await readText(g.page);
    await installKeyProbe(g.page);
    const afterPageUp = await press('PageUp');
    const puKey = await lastKey(g.page);
    const afterPageDown = await press('PageDown');
    const pdKey = await lastKey(g.page);
    const textVal = 'Meridian 1990';
    const textOk =
      typed.value === textVal &&
      afterHome.onTin && afterHome.value === textVal && afterHome.selStart === 0 && afterHome.selEnd === 0 &&
      afterEnd.onTin && afterEnd.value === textVal && afterEnd.selStart === textVal.length && afterEnd.selEnd === textVal.length &&
      at4.selStart === 4 &&
      // J16b: the box keeps the keys themselves, so the game must not prevent them (the R15 review's point: an
      // unprevented key and a prevented one looked the same through the caret alone)
      afterPageUp.onTin && afterPageUp.value === textVal && puKey && puKey.code === 'PageUp' && !puKey.prevented &&
      afterPageDown.onTin && afterPageDown.value === textVal && pdKey && pdKey.code === 'PageDown' && !pdKey.prevented;
    // leave the talk, open the pause menu and its Settings (the in-play panel path)
    await g.page.keyboard.press('Escape');
    await g.page.waitForTimeout(300);
    await g.page.keyboard.press('Escape');
    await g.page.waitForTimeout(300);
    await g.page.click('#book [data-act="settings"]');
    await g.page.waitForTimeout(300);
    const sel = '#book input[type="range"][data-set="bright"]';
    await g.page.focus(sel);
    const start = await readSlider(g.page);
    const spress = async (key) => {
      await g.page.keyboard.press(key);
      await g.page.waitForTimeout(120);
      return { at: await readSlider(g.page), key: await lastKey(g.page) };
    };
    const un = (r, code) => !!(r.key && r.key.code === code && !r.key.prevented);
    const end = await spress('End');
    const home = await spress('Home');
    await g.page.evaluate((s) => {
      const el = document.querySelector(s);
      el.value = String((+el.min + +el.max) / 2);
      el.dispatchEvent(new Event('input', { bubbles: true }));
    }, sel);
    const mid = await readSlider(g.page);
    const pageUpS = await spress('PageUp');
    const pageDownS = await spress('PageDown');
    // J16b fix round 1 (NOTE 7): the slider keeps the keys themselves, so the game must not prevent them
    const sliderOk =
      start.onSlider &&
      end.at.onSlider && Math.abs(end.at.value - end.at.max) < 1e-6 && un(end, 'End') &&
      home.at.onSlider && Math.abs(home.at.value - home.at.min) < 1e-6 && un(home, 'Home') &&
      pageUpS.at.onSlider && pageUpS.at.value > mid.value && un(pageUpS, 'PageUp') &&
      pageDownS.at.onSlider && pageDownS.at.value < pageUpS.at.value && un(pageDownS, 'PageDown');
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
    report('J16-O2 in-play page keys', SOURCE, !!(textOk && sliderOk && navOk), {
      textBox: {
        typed, afterHome, afterEnd, at4,
        PageUp: { onTin: afterPageUp.onTin, selStart: afterPageUp.selStart, selEnd: afterPageUp.selEnd, key: puKey },
        PageDown: { onTin: afterPageDown.onTin, selStart: afterPageDown.selStart, selEnd: afterPageDown.selEnd, key: pdKey },
        ok: textOk,
      },
      slider: {
        start,
        end: { onSlider: end.at.onSlider, value: end.at.value, max: end.at.max, key: end.key },
        home: { onSlider: home.at.onSlider, value: home.at.value, min: home.at.min, key: home.key },
        mid,
        PageUp: { onSlider: pageUpS.at.onSlider, value: pageUpS.at.value, key: pageUpS.key },
        PageDown: { onSlider: pageDownS.at.onSlider, value: pageDownS.at.value, key: pageDownS.key },
        ok: sliderOk,
      },
      pageUpAfterEnd: { atEnd, atPageUp, ok: navOk },
    });
  } finally {
    await g.close();
  }
});
