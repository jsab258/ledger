// A name for an evening, written on the slip under the book: typed, or with the pad a letter at a time.
import { el } from './leaf.js';
const LETTERS = ' ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
const MOST = 16;
export function asks(slip, question, was, device, done) {
  let name = was || '', at = 1, pad = device === 'pad';
  const draw = () => {
    const q = el('span', '', question), n = el('span', 'after-writes', name + (pad ? '' : '_'));
    slip.replaceChildren(q, n);
    if (pad) {
      const row = el('span', 'after-letters');
      LETTERS.forEach((l, i) => row.append(el('b', i === at ? 'on' : '', l === ' ' ? 'space' : name ? l.toLowerCase() : l)));
      slip.append(row, el('span', '', 'A write   B rub out   Menu done'));
    } else slip.append(el('span', '', 'Enter  done'));
  };
  const give = () => done(name.trim().replace(/\s+/g, ' ') || 'No name');
  draw();
  return {
    hears(what, e) {
      if (e.device === 'pad' && !pad) { pad = true; draw(); }
      if (what === 'key') {
        pad = false;
        if (e.key === 'Enter') give();
        else if (e.key === 'Escape') { name = ''; draw(); }
        else if (e.key === 'Backspace') { name = name.slice(0, -1); draw(); }
        else if (e.key.length === 1 && name.length < MOST) { name += e.key; draw(); }
        else return false;
        return true;
      }
      if (what === 'left') at = (at + LETTERS.length - 1) % LETTERS.length;
      else if (what === 'right') at = (at + 1) % LETTERS.length;
      else if (what === 'go' && name.length < MOST) name += name ? LETTERS[at].toLowerCase() : LETTERS[at].trim();
      else if (what === 'back') name = name.slice(0, -1);
      else if (what === 'new' || what === 'menu') return give(), true;
      draw();
      return true;
    }
  };
}

