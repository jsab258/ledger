// What the end page needs besides the rules' own state: what was put out while he played, in order, each thing with its
// minute. The game calls begun() once and noted() after every step. Nothing here changes the state or asks the rules for
// anything. A line somebody said is kept with what its speaker had to hold to say it (c and i, copied from the words), so
// that the page can tell what Frank has been told without having the words by it.
export const FORM = 1;
const KEPT = { say: ['who', 'to', 'line', 'beat', 'text', 'aloud'], person: ['who', 'what', 'at', 'to', 'lit', 'from'], thing: ['thing', 'is', 'how', 'hit'], sound: ['what', 'at'], talk: ['who', 'mode', 'open'], skip: ['until', 'why'], view: ['from'], drive: ['who', 'to'], unheard: ['to'], end: ['paid', 'short'] };

const index = new WeakMap(); // the words by their lasting names, made once for each set of words
function lineOf(D, id) {
  if (!D || !D.words || !D.words.lines) return null;
  let all = index.get(D.words.lines);
  if (!all) {
    all = {};
    for (const who in D.words.lines) for (const l of D.words.lines[who]) all[l.id] = l;
    index.set(D.words.lines, all);
  }
  return all[id] || null;
}

// A new evening. first: the state begin() gave; D: the rules' data, or nothing.
export function begun(first, out, D, about) {
  const regard = {};
  for (const who in first.people) regard[who] = first.people[who].regard;
  const N = (D && D.numbers) || {}, sure = N.sure || {}, money = N.money || {};
  // the three numbers of the rules the page reads by: how sure a name must be to hold, how sure the firm's, and the rent
  const by = { name: sure.nameHoldsFrom || 0.5, firm: sure.firmHoldsFrom || 0.3, rent: money.rent || 1800 };
  const evening = Object.assign({ form: FORM, name: '', when: null }, about || {}, { seed: first.seed, first: { min: first.min, pence: first.frank.pence, regard, by }, log: [], state: first });
  return noted(evening, null, out, first, D);
}
// After every step: the evening as it was, the input, what the rules put out, and the state they gave back.
export function noted(evening, input, out, state, D) {
  let min = evening.state ? evening.state.min : state.min;
  if (input && (input.choose || input.say !== undefined || input.hands)) evening.log.push(Object.assign({ do: 'he', min: Math.floor(min), at: evening.state.frank.at }, input.choose ? { choose: input.choose } : input.say !== undefined ? { say: String(input.say) } : { hands: input.hands, on: input.on || null, how: input.how || null }));
  for (const o of out || []) {
    if (o.do === 'clock') {
      if (typeof o.min === 'number') min = o.min;
      continue;
    }
    const keys = KEPT[o.do];
    if (!keys) continue;
    const e = { do: o.do, min: Math.floor(min), at: state.frank.at };
    for (const k of keys) if (o[k] !== undefined && o[k] !== null) e[k === 'at' ? 'where' : k] = o[k];
    if (o.do === 'say' && o.line) {
      const l = lineOf(D, o.line);
      if (l) {
        if (l.c) e.c = l.c;
        if (l.if) e.i = l.if;
        const marks = (l.t.match(/\{[A-Za-z]+\}/g) || []).map((m) => m.slice(1, -1));
        if (marks.length) e.marks = marks;
      }
    }
    evening.log.push(e);
  }
  evening.state = state;
  return evening;
}
