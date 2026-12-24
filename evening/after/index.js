// The way in: showEnd(root, evening, others) and showTable(root, evenings). JOIN.md says how the game calls them.
import { css } from './style.js';
import { FONTS } from './fonts.js';
import { el } from './leaf.js';
import { endLeaves, writes } from './end.js';

function room(root) {
  const doc = root.ownerDocument;
  if (!doc.getElementById('after-style')) {
    const s = doc.createElement('style');
    s.id = 'after-style';
    s.textContent = css(FONTS);
    doc.head.append(s);
  }
  root.replaceChildren();
  const box = el('div', 'after'), r = el('div', 'after-room'), book = el('div', 'after-book'), slip = el('div', 'after-slip');
  r.append(book);
  box.append(r, slip);
  root.append(box);
  return { box, room: r, book, slip };
}
const ready = (doc) => (doc.fonts ? Promise.all([doc.fonts.load("33px 'after hand'"), doc.fonts.load("24px 'after type'")]).catch(() => null) : Promise.resolve());

export async function showEnd(root, evening) {
  const R = room(root);
  await ready(root.ownerDocument);
  const unit = R.book.getBoundingClientRect().width / 1860;
  const E = endLeaves(R.book, evening, unit);
  for (const x of E.leaves) {
    x.l.hidden = true;
    x.l.style.visibility = '';
  }
  E.leaves[0].l.hidden = false;
  E.writer = writes(E.leaves[0].l);
  return Object.assign(E, R);
}
