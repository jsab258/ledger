// Every number of the chase in one place. "design" = blueprint data (police.json, tune.json, vehicles.json); "chosen" = set here and tuned by runs (NOTES.md says from which run).
// Metres, seconds, metres a second unless the name says otherwise.
export const RULES = {
  police: {
    cars: 1, called: 1, // on duty in the quarter: one panda; one more comes when it is called (design: one by day and night; the second is the next beat's car, and has to drive here)
    callAfter: 2, grave: ['hit_person', 'car_taken', 'struck_officer', 'wanted'], free: [.5, .95], askAgain: 55, comesAfter: [[38, 72], [20, 40]], // "he's made off" goes out over the air at once and the next beat's car hears it. Two numbers: for a man who only drove too fast, and for a grave thing. free: how often there is one that can come; if not, they ask again after so many seconds; comesAfter: seconds until it is at the edge of the quarter (chosen: a mile or two through town)
    knowsFrank: false, crew: 2
  },
  pace: { patrol: 10.7, look: 12.5, search: 7, slow: 4.5, chase: 20.5, near: 13 }, // design: patrol 24 mph, search crawl 4.5; the car itself is Frank's car: nothing here makes it faster
  law: { limitMph: 30, lookMph: 31, stopMph: 42, // design has 50 for cars that reach 60; his word of 21 Dec made them slower (45 to 50 on a long straight here), so the line comes down with them
    pavementSecs: 1.5, orderSecs: 1.5, chooseSecs: 8, slowOnSecs: 3.5, fleeAbove: 4.5 },
  sight: { spot: 45, hold: 230, holdLamps: 190, darkBase: 4, darkLight: 44, carTimes: 2.6, power: 1.2, half: 1.08, front: .95, close: 7, mirror: 32, plate: 18, plateLight: .7, plateSecs: .9, face: 8, known: 25, faceSecs: .7, inCar: [.6, .1], every: .1, late: .22, parked: [17, 32], again: [90, 130], fastFrom: 15.5, fastTimes: 1.7 }, // design: tune.json sight.*
  hear: { engine: 26, squeal: 34, crash: 60, horn: 60, night: 2, ownSiren: .3, wrong: .22 }, // design: noise.*: cab at speed 30, horn 60, crash 44; a crash is heard further by men who listen (chosen)
  chase: { unseen: 7, far: 200, footUnseen: 7, footFar: 70, most: 210, total: 330, caughtBelow: 1.2, gap: [7, .72], // design: lost after 7 s unseen or 200 m while unseen; no chase over 240 s
    alongAfter: 5, alongMost: 15, alongStraight: 65, blockAhead: 7, contact: 2.4, post: .05, relay: 2.6 },
  edge: { after: 6, meets: 170, corner: 130 }, // the roads out of the quarter lead to the town, and the second car comes from there: if the radio has him making for one of them, it comes in there and meets him, from `after` seconds after the call on, when it is no more than `meets` metres of road to the end, or `corner` metres if there is still a corner before it
  danger: { most: 100, known: 1.2, base: .24, speed: [13.5, .06], people: 1.6, peopleWithin: 9, pavement: 3, crash: 3.2, touch: 5, hurt: 45, calmPace: 9, letGo: 9 }, // the sergeant's patience. At 35 mph on an empty road it lasts about three minutes. known: when they have his number and he has only driven too fast, it runs out so many times quicker: he has to sleep somewhere
  search: { secs: [30, 120], afoot: [35, 75], guesses: 48, every: .25, wait: 120, near: 80, miss: .75, first: 24, lie: 45, quick: 10.5 }, // design: search 30 to 120 s, then the road is watched. first: so many seconds they turn the streets over at `quick`, after that at a crawl; lie: so long the other car stands where he has to come by (chosen)
  suspect: { secs: 100, start: 8, pace: 5.5, near: 35, runs: 2.6, runSecs: .4, walkSecs: 3, others: 30 }, // his car found empty: how long after they last saw him drive a man on foot near it is worth a look; how far he can have got (start + pace a second); how long they look at one who runs, and at one who walks alone (twice as long with one other man near him, three times with two) (chosen)
  foot: { walk: 1.5, run: 5.2, starts: 1.1, blown: 12, blownPace: 3.2, collar: 1.15, collarSecs: .25, window: 1.35, doorSecs: 2.2 }, // design: constable_run 5.2, blown after 12 s
  stop: { behind: 5.2, aside: .7, look: 9, check: 8, caution: 7, search: 18, wave: 2.5, most: 120 }, // design: stop_script
  after: { hotDays: { speed: 1, reckless: 1, fled: 2, hit_car: 2, hit_person: 3, car_taken: 3, struck_officer: 7, wanted: 7 }, morning: 10, pressDays: 3 }, // design: RT2-16, FIT-G3
  weight: { speed: .08, reckless: .15, fled: .2, hit_thing: .1, hit_car: .3, hit_person: .5, car_taken: .35, struck_officer: .7, wanted: .5, obstruct: .1 }, // on the scale of BLUEPRINT-02 2.5.2
  folk: { hearSiren: 90, pull: 38, pullBy: .85, pullPace: 2.2, freeze: 9, jump: 1.45, lookAfter: 5 },
  theft: null // see theft.js
};
