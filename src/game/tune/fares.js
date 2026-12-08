// The numbers and the fares of the system "fares" (DESIGN 5 and his direction on cab fares): few and chosen, two or
// three an evening; every fare a person with something going on; fares feed the crime (cover, eyes, alibi, risk);
// no meter, no ratings, no long empty drives; no two fares in a week alike. Plain data; its spoken lines come from
// data/fares.json, the fares' home.
import FARE_DATA from '../../../data/fares.json' with { type: 'json' };
export const TUNE = {
  eveningFromHour: 17,
  eveningFaresAtMost: 3,
  dayFaresAtMost: 4,
  hurryRealSeconds: 75,
  hurryTipPence: 150,
  waitRealSeconds: 18,
  waitWithinMetres: 12,
  waitPaysPence: 600,
  parcelPaysPence: 800,
  talkerSpeaksAfterRealSeconds: 5,
  talkerSecondLineAfterRealSeconds: 14,
  runnerBoltsMetres: 3,
  kinds: { waited_for: [0.4, -0.4, 1], took_parcel: [0.3, -0.3, 1], runner_let_go: [0.1, 0.2, 0], runner_paid: [0.3, -0.2, 0], drove_quiet: [0.05, 0.1, 0] },
};
// from: a spot of the map; to: a destination; hours: [from, until) of the day; days: day indexes of the week, or all.
// wrinkle: talker | parcel | tail | runner | wait | hurry | face | none. Each is written once and never rolled.
// A fare's lines that its ride in data/fares.json also carries are read from there (A3: the 14 fares moved into
// data, one home; TP-09, BLUEPRINT-09 9.13): said(ride id, the line's place in that ride's lines).
const RIDES = new Map(FARE_DATA.fare_people.flatMap((p) => p.rides.map((r) => [r.id, r])));
function said(ride, at) {
  const t = RIDES.get(ride) && RIDES.get(ride).lines[at];
  if (typeof t !== 'string') throw new Error('data/fares.json holds no line ' + at + ' for the ride ' + ride);
  return t;
}
export const FARES = [
  { id: 'priest', who: 'walsh', from: 'the Infirmary', spot: 'infirmary', to: 'chapel', hours: [15, 23], first: true, wrinkle: 'none',
    toPickUp: "He's at the Infirmary, love. Down to the quay and turn right, along past the Harbour Office clock and the ferry landing; the Infirmary's the last building, with the lamp over its door.",
    way: "Father Walsh for the priest's house. Back along the quay, left up Quay Street, over the crossing and past the caff; the chapel with the green door is on your left, his house by the gate with the slippers on the step.",
    lines: [said('brendan_walsh.1', 1), said('brendan_walsh.1', 2)] },
  { id: 'brenda_dawn', who: 'brenda', from: 'the corner by her shop', spot: 'pave', to: 'fishdock', hours: [5, 8], wrinkle: 'talker',
    way: 'Brenda Laverack for the fish dock. Down to the quay, turn left, along past the yard; the stacked boxes and the ice hut.',
    lines: [said('brenda_laverack.1', 1), said('brenda_laverack.1', 2)], learn: { fact: 'hut_gap', text: "Brenda says Iveson's lad chains the gap by the crane at five every evening. Before five the yard is open at the back." } },
  { id: 'shift', who: null, from: 'the fish dock', spot: 'boxes2', to: 'boarding', hours: [17, 18.5], wrinkle: 'talker',
    way: 'Three off the packing shift at the fish dock, for Regent House. Back along the quay and up Quay Street; the VACANCIES card.',
    lines: [said('malcolm_ruddock.1', 1), said('malcolm_ruddock.1', 2)], learn: { fact: 'contract_lead', text: 'The packing shift say the cold store wants a cab firm that turns up, and the Harbour Office gives the contract.' } },
  { id: 'lodger_ferry', who: null, from: 'Regent House', spot: 'corner', to: 'ferry', hours: [20.5, 22.2], wrinkle: 'hurry',
    way: 'A lodger at Regent House for the last ferry. Straight down Quay Street to the quay and right; the shelter under the last lamp.',
    lines: [said('terence_bould.1', 0), said('terence_bould.1', 1)] },
  { id: 'alison_fire', who: 'alison', from: 'the bus stop on Quay Street', spot: 'busstop', to: 'row', hours: [9, 17], days: [2, 3, 4], wrinkle: 'face',
    way: 'Alison Sedman, the Mail, for the warehouse row. Down to the quay, left, past the yard; the black shell with the boarded doors.',
    lines: [said('alison_sedman.1', 1), said('alison_sedman.1', 2)], ask: 'fire' },
  { id: 'parcel', who: null, from: 'the station', spot: 'station', to: 'quayst', hours: [18, 23], wrinkle: 'parcel',
    way: 'A gentleman at the station for Quay Street. Down Copper Row, over the bridge, and he will say when.',
    lines: [said('neville_kaye.1', 1)] },
  { id: 'runner', who: null, from: 'the market, Copper Row', spot: 'market3', to: 'school', hours: [21, 24], wrinkle: 'runner',
    way: 'One at the market end for Chapel Lane. Over the bridge, down Quay Street, right at the caff.',
    lines: [said('shane_boddy.1', 0)] },
  { id: 'wait', who: null, from: 'the corner by Rita\'s', spot: 'corner2', to: 'harbour', hours: [19, 23], wrinkle: 'wait',
    way: 'A man at the corner by Rita\'s for the Harbour Office. Down Quay Street, right on the quay; the stone office with the clock.',
    lines: [said('rodney_usher.1', 1)] },
  { id: 'tail_hal', who: 'wayne', from: "Rita's side door", spot: 'ritaside', to: 'ferry', hours: [18, 22], wrinkle: 'tail',
    way: "Wayne Harrison at Rita's side door, the back lane. He will tell you where.",
    lines: [said('wayne_harrison.1', 1), said('wayne_harrison.1', 2)], learn: { fact: 'hal_smokehouse', text: 'Followed Hal Metcalfe for Wayne: Hal goes to the smoke house door by the landing after dark.' } },
  { id: 'norman_night', who: 'norman', from: 'Chapel Lane', spot: 'cl', to: 'row', hours: [20, 22], wrinkle: 'talker',
    way: 'Norman Dent, the watchman, from Chapel Lane for the warehouse row. Down to the quay and left.',
    lines: [said('norman_dent.1', 1), said('norman_dent.1', 2)], learn: { fact: 'row_van', text: 'Norman Dent says a van comes to number nine on the warehouse row at two in the morning, Tuesdays and Fridays.' } },
  { id: 'doctor_night', who: null, from: 'the quay end', spot: 'quaycorner', to: 'infirmary', hours: [22, 26], wrinkle: 'talker',
    way: 'The old doctor at the quay end for the Infirmary. Along the quay to the west road; the lit porch.',
    lines: [said('aidan_keogh.1', 1)], learn: { fact: 'doctor', text: 'The retired doctor on the quay stitches without asking, for fifteen pounds. He remembers every face.', place: 'doctor' } },
  { id: 'julie_work', who: 'julie', from: 'Chapel Lane', spot: 'clhome', to: 'market', hours: [8, 12], days: [1, 2, 3], wrinkle: 'talker',
    way: 'Julie Kettlewell from Chapel Lane for the market. Up Quay Street and over the bridge.',
    lines: [said('julie_kettlewell.1', 0), said('julie_kettlewell.1', 1)], learn: { fact: 'julie_drives', text: 'Julie Kettlewell drove a bakery van four years and wants work. She would drive for the firm.' } },
  { id: 'susan_face', who: 'susan', from: 'the Harbour Office', spot: 'harbourdoor', to: 'market', hours: [12, 17], fromRung: 2, wrinkle: 'face',
    way: 'Miss Coverdale at the Harbour Office for Copper Row. Up Quay Street and over the bridge; she will want the bank.',
    lines: [said('susan_coverdale.1', 1), 'It was only a remark, Mr Nowak.'] },
  { id: 'kevin_gate', who: null, from: 'the bus stop on Quay Street', spot: 'bus2', to: 'dockroad', hours: [6, 9], fromRung: 2, wrinkle: 'talker',
    way: 'A docker for the dock gate. Down to the quay, left, right along to Dock Road; the hut and the striped pole.',
    lines: ['Your day driver pays at the gate now, same as the rest. Mrs Jensen\'s man takes it off them in the hut.', said('bill_huxtable.1', 2)], learn: { fact: 'gate_tax', text: "A docker says the Widow's man takes money off every cab driver at the dock gate, Kevin among them." } },
];
export const SCHEDULES = {};
export const PEOPLE = {};
