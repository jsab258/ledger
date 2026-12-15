// Builds: LOOK-F01-CARS (C5b: the cars of the street as a gated part; 4.6.1 for the standard, the cab itself is B2's).
// His ruling of 2 Oct: no cars is better than box cars. A car stands in the map town only as its own marked object
// (its root's userData.ledgerCar = its id, its meshes merged within the car and never with the town's), of one of the
// four classes, right-hand drive, with no maker's mark and an invented prefix plate of 1984 to 1990, and with a pass
// record at its model hash; a car that fails its own check comes off the street (drawn false, withdrawn its reason)
// and the game goes on without it. The list is the game's word on every car it made for the town; look({ cars: true })
// hands it to the oracles (test/oracles/C5b/README.md). Presentation only: nothing here is game state.
// No car is made yet: the street stands empty until a car passes.
const CARS = [];
// One car into the list: { id, kind, model, plate, rhd, badges, root } with root its object tree, or withdrawn with
// the reason. Returns the record.
export function listCar(c) {
  const rec = { id: String(c.id), kind: c.kind, model: c.model, plate: c.plate, rhd: c.rhd === true, badges: c.badges | 0, root: c.root || null, withdrawn: c.withdrawn || null };
  if (rec.root) rec.root.userData.ledgerCar = rec.id;
  CARS.push(rec);
  return rec;
}
// A car off the street, with its reason: its tree leaves the scene and the list says so.
export function withdrawCar(id, why) {
  const c = CARS.find((x) => x.id === String(id));
  if (!c) return null;
  c.withdrawn = String(why || 'failed its own check');
  if (c.root && c.root.parent) c.root.parent.remove(c.root);
  return c;
}
const shown = (o) => {
  for (let q = o; q; q = q.parent) if (!q.visible) return false;
  return true;
};
export function carList() {
  return CARS.map((c) => ({ id: c.id, kind: c.kind, model: c.model, plate: c.plate, rhd: c.rhd, badges: c.badges, drawn: !c.withdrawn && !!c.root && !!c.root.parent && shown(c.root), withdrawn: c.withdrawn }));
}
