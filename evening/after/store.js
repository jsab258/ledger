// The evenings that are kept, in this browser. Every way in and out is guarded: where a browser keeps nothing (a private
// window, a full store, a page in a frame) the evenings are kept as long as the page is open, and can be taken out as a file.
const KEY = 'ledger-evenings-kept-1';
let here = null; // what this page holds, whether or not the browser keeps it
let kept_ = true; // whether the last writing went through

const shelf = () => { try { return globalThis.localStorage || null; } catch (e) { return null; } };
export const sound = (e) => !!e && typeof e === 'object' && !!e.state && Array.isArray(e.state.events) && !!e.state.holds && Array.isArray(e.state.ledger) && Array.isArray(e.log);
export function kept() {
  if (here) return here.slice();
  here = [];
  try {
    const s = shelf(), t = s && s.getItem(KEY), l = t ? JSON.parse(t) : [];
    if (Array.isArray(l)) here = l.filter(sound);
  } catch (e) { kept_ = false; }
  return here.slice();
}
function write() {
  try {
    const s = shelf();
    if (!s) return (kept_ = false);
    s.setItem(KEY, JSON.stringify(here));
    return (kept_ = true);
  } catch (e) {
    return (kept_ = false);
  }
}
// Keeps an evening, or writes it again when it has been given a name. Nothing older is ever pushed out.
export function keep(evening) {
  kept();
  if (!sound(evening)) return false;
  if (!evening.id) evening.id = 'ev' + evening.seed + '-' + (evening.when || 0) + '-' + here.length;
  const i = here.findIndex((e) => e.id === evening.id);
  if (i >= 0) here[i] = evening;
  else here.push(evening);
  return write();
}
export function drop(id) {
  kept();
  here = here.filter((e) => e.id !== id);
  return write();
}
export const isKept = () => kept_;
// Out to a file, and in again. What is in already is not taken twice.
export const asText = (list) => JSON.stringify({ what: 'evenings on Quay Street', form: 1, evenings: list });
export function fromText(text) {
  let l = [];
  try {
    const j = JSON.parse(text);
    l = (Array.isArray(j) ? j : j.evenings || []).filter(sound);
  } catch (e) { return { came: 0, kept: kept_ }; }
  kept();
  let came = 0;
  for (const e of l) if (!here.some((x) => x.id === e.id && e.id)) {
    came += 1;
    keep(e);
  }
  return { came, kept: kept_ };
}
export function toFile(doc, list) {
  try {
    const url = URL.createObjectURL(new Blob([asText(list)], { type: 'application/json' })), a = doc.createElement('a');
    a.href = url;
    a.download = 'evenings-on-quay-street.json';
    a.style.display = 'none';
    doc.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
    return true;
  } catch (e) { return false; }
}
export const fromFile = (doc) => new Promise((done) => {
  const i = doc.createElement('input');
  i.type = 'file';
  i.accept = '.json,application/json';
  i.onchange = async () => { try { done(fromText(await i.files[0].text())); } catch (e) { done({ came: 0, kept: kept_ }); } };
  i.oncancel = () => done({ came: 0, kept: kept_ });
  i.click();
});
