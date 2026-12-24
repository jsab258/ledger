// The numbers of the system "town": plain data, imports nothing. Units in the names, as rules.js.
export const TUNE = {
  // the act hook's killing family: the crime level of a killing (kinds.js: 0 none, 1 minor, 2 violence, 3 killing; A2, B-050)
  killingFromCrimeLevel: 3,
  rungRecognised: 4, // the compiled town's last rung
  certaintyAtLeast: 0.05, // the town refuses a certainty of nought
  toldHeatShareOfSeverity: 0.8, // a story the town passed to somebody is this hot in the prototype's show of it
  toldHeatAdded: 0.1,
  readsTheTownEveryGameMinutes: 6, // the town's own round
  // the two of the page whose file has another name than the page calls them by (the rest: the cast's id, or the name)
  personFileOf: { ellis: 'carol_ellis', pc: 'pc_ibbotson' },
  whereaboutsKeptRounds: 4000, // the longest record of where people stood, in rounds: over two weeks, as the town's own longest catch-up
  ellisComesWithinGameHoursOfTheTownSayingSo: 30,
  quayStreetMickeysAboveZMetres: 24,
  quayStreetBusStopAboveZMetres: 14,
  quayStreetNewsagentAboveZMetres: -15,
  quayStreetRitasAboveZMetres: -50,
};
// Where he stands, as the real town's cast file names areas: the prototype's rooms and street zones (step 4's table).
export const AREA_OF_ROOM = {
  mickeys: 'mickeys', caff: 'cafe', fish: 'fish_market', laund: 'laundry', rita: 'ritas', coin: 'hals', news: 'newsagent',
  boarding: 'boarding_house', chapel: 'chapel', harbour: 'harbour_office', ada: 'adas', grocer: 'bus_stop', tangs: 'kiosk',
  iron: 'newsagent', tearoom: 'kiosk', chandler: 'ritas',
};
export const AREA_OF_ZONE = {
  "Mickey's yard": 'mickeys', 'the back lane': 'mickeys', 'the west alley': 'hals', 'the ferry landing': 'ferry',
  'the fish dock': 'fish_dock', 'the warehouse row': 'warehouses', "Iveson's yard": 'repair_yard', 'the quay': 'quay',
  'Chapel Lane': 'flats', 'the bridge': 'market', 'Copper Row': 'market', 'the market end': 'laundry',
  'Quay Street, the quay end': 'mickeys',
};
// Where a body stands, as a place of the cast file: only the rooms that are the same room in both. In any other room he
// is with nobody the page has no body for.
export const NOWHERE = 'off';
export const PLACE_OF_ROOM = {
  mickeys: 'mickeys_office', caff: 'cafe', fish: 'fish_counter', laund: 'laundry_counter', rita: 'ritas_counter', coin: 'hals_shop',
  news: 'pension_counter', boarding: 'boarding_house', chapel: 'chapel', harbour: 'harbour_office', ada: NOWHERE,
};
// Out of doors: the pavement of each area.
export const PLACE_OF_AREA = {
  mickeys: 'mickeys_rank', fish_market: 'fish_front', ritas: 'ritas_step', kiosk: 'kiosk', laundry: 'laundry_front', quay: 'quay', adas: 'adas_step',
  cafe: 'cafe_front', bus_stop: 'bus_stop', fish_dock: 'fish_dock', repair_yard: 'repair_yard', ferry: 'ferry_stop', warehouses: 'warehouse_row',
  chapel: 'chapel', market: 'market', flats: 'flats',
};
export const SCHEDULES = {}; // { personId: rows } in the shape of RULES.schedules
export const PEOPLE = {}; // { personId: numbers } in the shape of RULES.people
