// Builds: 1.3.7 CS-05 CS-31 (the body rule: one function decides every injury of every person, Frank among them, from
// what struck, how hard, where, and the state of the man struck; and what each hurt part of the body does), CS-04 (his
// condition against his capacity: fresh, hurt, beaten). RT2-11 light: a blow at a man who is down lands by it too.
//
// A person's harm stands in one place. person.hurt (0 to 1 and a little over) is his condition over his capacity, as the
// rest of the game reads it (how he stands, whether he runs, sleep that mends it); person.body holds where the harm lies.
// Only this file adds to either by a blow. Whatever mends person.hurt (sleep, a night in hospital, time) mends the parts
// in the same share, read here the next time the body is asked about; a broken limb and a wound wait for their days.
//
// What it answers has no "dead" in it: in stage 1 the rule ends at hurt or in hospital (7.1), and Frank alone never dies
// at any stage. A critical injury answers hospital: true and the man lies out.
// Pure: no page, no clock, no stream of chance. The numbers come in from data/fight.json (group body), and the one chance
// (a blade's depth) is fixed to the save: the same seed, man and wound give the same depth (test/builder/b4_body_rule.mjs).
export const LEVELS = ['none', 'bruise', 'hurt', 'serious', 'critical'];
const PARTS = ['head', 'neck', 'torso', 'armL', 'armR', 'legL', 'legR'];
const EDGES = new Set(['flick knife', 'knife', 'broken chair leg']); // the things that cut or stab (CS-05)
const BARE = 'fists';
const GAME_MINUTES_PER_DAY = 24 * 60;
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
export const isEdge = (weapon) => EDGES.has(weapon);

// A chance fixed to the save (CS-05): a number from 0 to 1 drawn from the seed and the act, never from a stream.
export function fixedChance(...key) {
  let h = 2166136261;
  for (const ch of key.join('|')) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  h = Math.imul(h ^ (h >>> 15), 2246822507);
  h = Math.imul(h ^ (h >>> 13), 3266489909);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

// CS-31, "a facial mark the town names him by": what a man not known by name is called by, after his looks
export const knownBy = (P) => (P.body && P.body.mark ? ' with ' + P.body.mark : '');

// num(key): a number of data/fight.json by its key
export function bodyRule(num) {
  const N = (k) => num('fight.' + k);
  const HURT = N('body_hurt_from'),
    SERIOUS = N('body_serious_from'),
    UNDER = N('body_held_under'),
    BREAKS = N('body_limb_breaks_from'),
    CRITICAL = { head: N('body_critical_head_from'), neck: N('body_critical_head_from'), torso: N('body_critical_torso_from') },
    FORCE = { jab: N('force_jab'), heavy: N('force_heavy'), kick: N('force_kick'), boot: N('force_boot'), surface: N('force_surface'), throw: N('force_throw') },
    TIMES = {
      knuckleduster: N('weapon_knuckleduster_times'),
      chair: N('weapon_chair_times'),
      cosh: N('weapon_cosh_times'),
      brick: N('weapon_brick_times'),
      bat: N('weapon_bat_times'),
      'wheel brace': N('weapon_wheel_brace_times'),
      'cargo hook': N('weapon_cargo_hook_times'),
      'dustbin lid': N('weapon_dustbin_lid_times'),
    },
    CAPACITY = { frank: N('capacity_frank'), boxer: N('capacity_boxer'), brawler: N('capacity_brawler'), big_man: N('capacity_big_man'), knife_man: N('capacity_knife_man'), wiry: N('capacity_wiry') },
    WEIGHT = { head: N('condition_head_times'), neck: N('condition_head_times'), torso: N('condition_torso_times'), limb: N('condition_limb_times') },
    WOUND_LEVEL = { minor: 'hurt', serious: 'serious', critical: 'critical' },
    WOUND_HARM = { minor: N('wound_minor_harm'), serious: N('wound_serious_harm'), critical: N('wound_critical_harm') };

  const isLimb = (part) => part.startsWith('arm') || part.startsWith('leg');
  // the part a zone names: an arm or a leg by the side struck
  const partOf = (zone, side) => (zone === 'arm' || zone === 'leg' ? zone + (side === 'L' ? 'L' : 'R') : zone);
  const rank = (level) => LEVELS.indexOf(level);

  // his body's record, made when first asked for; what has mended since is mended in every part alike
  function of(man) {
    let b = man.body;
    if (!b) b = man.body = { harm: {}, wounds: [], out: {}, mark: null, worst: 'none', at: man.hurt || 0 };
    const now = man.hurt || 0;
    if (now < b.at) {
      const left = b.at > 0 ? now / b.at : 0;
      for (const k of Object.keys(b.harm)) {
        b.harm[k] *= left;
        if (!b.harm[k]) delete b.harm[k];
      }
      if (now === 0) b.worst = 'none';
    }
    b.at = now;
    return b;
  }
  const harmOf = (man, part) => (man.body ? of(man).harm[part] || 0 : 0);
  function levelOf(part, d) {
    if (!(d > 0)) return 'none';
    if (isLimb(part)) return Math.round(d / UNDER) * UNDER >= BREAKS - UNDER / 2 ? 'serious' : d >= HURT ? 'hurt' : 'bruise';
    return d >= CRITICAL[part] ? 'critical' : d >= SERIOUS ? 'serious' : d >= HURT ? 'hurt' : 'bruise';
  }
  // the most harm a part may hold and still be at this level or under it
  const mostAt = (part, level) => {
    const next = rank(level) + 1;
    if (isLimb(part)) return level === 'bruise' ? HURT - UNDER : level === 'hurt' ? BREAKS - UNDER : Infinity;
    return next === rank('hurt') ? HURT - UNDER : next === rank('serious') ? SERIOUS - UNDER : next === rank('critical') ? CRITICAL[part] - UNDER : Infinity;
  };
  const level = (man, part) => levelOf(part, harmOf(man, part));

  // how unsteady he is: 1 fresh, more with the harm his head has taken and with an empty wind (CS-05)
  function unsteady(man, wind = 1) {
    return (1 + harmOf(man, 'head') / N('steady_head_harm')) * (wind < N('steady_wind_below') ? N('steady_wind_times') : 1);
  }
  const state = (man) => ((man.hurt || 0) >= 1 ? 'beaten' : (man.hurt || 0) >= N('state_hurt_from') ? 'hurt' : 'fresh');

  // an arm or leg put out of use: by a break, or a wound that needs treating (CS-31), until its day comes
  const outOfUse = (man, part, now) => !!(man.body && man.body.out[part] > now);
  function putOut(b, part, now) {
    if (b.out[part] > now) return false;
    b.out[part] = now + N('limb_mends_game_days') * GAME_MINUTES_PER_DAY;
    return true;
  }
  const outFor = (armed, headHarm) => {
    const from = N(armed ? 'out_weapon_from_s' : 'out_fists_from_s'),
      to = N(armed ? 'out_weapon_to_s' : 'out_fists_to_s');
    return from + (to - from) * Math.min(1, headHarm / CRITICAL.head);
  };
  const downFor = (man) => N('down_from_s') + (N('down_to_s') - N('down_from_s')) * Math.min(1, man.hurt || 0);

  // The one rule. blow: { act: 'jab' 'heavy' 'kick' 'boot' 'surface' 'throw', weapon, zone: 'head' 'neck' 'torso' 'arm'
  // 'leg', side: 'L' 'R' (his own side the blow meets), wind (the striker's, 0 to 1), hisWind (the struck man's),
  // unseen, counter, pulled, armHurt, letsThrough (0 to 1, the share a guard lets through: a guarded blow lands on the
  // forearm), onGround, takedown (from behind on an unaware man: always floors), kind (his fighter kind), now (the game
  // minute), seed, who, cuts by a blade go through cut() below }
  // Answers { part, side, force, level, was, down, downS, out, outS, broke, dropped, mark, hospital, beaten }.
  function strike(man, blow) {
    if (isEdge(blow.weapon) && (blow.act === 'jab' || blow.act === 'heavy')) return cut(man, blow);
    const b = of(man),
      guarded = blow.letsThrough != null,
      byWeapon = blow.weapon && blow.weapon !== BARE && (blow.act === 'jab' || blow.act === 'heavy'),
      zone = guarded ? 'arm' : blow.act === 'kick' && !blow.onGround ? 'leg' : blow.zone || 'head',
      part = partOf(zone, blow.side),
      now = blow.now || 0;
    const force =
      FORCE[blow.act] *
      (byWeapon ? TIMES[blow.weapon] || N('weapon_other_times') : 1) *
      (N('force_share_when_emptied') + (1 - N('force_share_when_emptied')) * clamp(blow.wind ?? 1, 0, 1)) *
      (blow.unseen ? N('unseen_times') : 1) *
      (blow.counter ? N('counter_times') : 1) *
      (blow.pulled && !blow.counter ? N('pulled_times') : 1) *
      (blow.armHurt ? N('arm_hurt_times') : 1) *
      (guarded ? blow.letsThrough : 1);
    // steadiness is read before the blow's own harm (1.3.7 revision 1)
    const shaken = force * unsteady(man, blow.hisWind),
      before = b.harm[part] || 0,
      was = levelOf(part, before);
    let d = before + force * (part === 'head' ? N('body_head_counts_times') : 1);
    // his fists line (30 Oct): fists, a kick standing and a shove into a surface never take a man past serious; and
    // fists never break a limb (CS-31). The boot on a man down and a weapon are not fists.
    if (!byWeapon && blow.act !== 'boot') {
      d = Math.min(d, Math.max(before, mostAt(part, isLimb(part) && blow.act !== 'kick' ? 'hurt' : 'serious')));
    }
    // one blow on a man who is down raises his harm one level at most, so each step shows before the next
    if (blow.onGround) d = Math.min(d, Math.max(before, mostAt(part, LEVELS[Math.min(rank(was) + 1, LEVELS.length - 1)])));
    b.harm[part] = d;
    man.hurt = (man.hurt || 0) + (force * WEIGHT[isLimb(part) ? 'limb' : part]) / capacity(blow.kind);
    b.at = man.hurt;
    const lvl = levelOf(part, d),
      r = { part, side: blow.side || 'R', force, level: lvl, was, down: false, downS: 0, out: false, outS: 0, broke: false, mark: null, hospital: false, beaten: man.hurt >= 1 };
    if (rank(lvl) > rank(b.worst)) b.worst = lvl;
    // what each part does (CS-31)
    if (isLimb(part) && lvl === 'serious') r.broke = putOut(b, part, now);
    if (part === 'head' && rank(lvl) >= rank('serious') && !b.mark) b.mark = r.mark = 'a broken nose';
    const head = part === 'head' || part === 'neck';
    r.down =
      !guarded &&
      !blow.onGround &&
      (!!blow.takedown ||
        blow.act === 'throw' ||
        (head && shaken >= N('down_head_force')) ||
        (part === 'torso' && (shaken >= N('down_torso_force') || (lvl === 'serious' && was !== 'serious'))) ||
        (part.startsWith('leg') && r.broke));
    if (r.down) r.downS = downFor(man);
    // out: a head knock-down with 8 on the head, or at once from a weapon he did not see; a fist from behind floors a man
    // and never puts him out (CS-13 revision 1)
    if (r.down && head && !(blow.takedown && !byWeapon) && (d >= N('out_head_harm') || (blow.unseen && byWeapon))) r.out = true;
    if (lvl === 'critical') r.out = r.hospital = true;
    if (r.out) r.outS = outFor(byWeapon, b.harm.head || 0);
    return r;
  }

  // A blade does not add up: each landed cut or stab draws its depth by where it lands, fixed to the save (CS-05). A jab
  // with a blade slashes, high unless aimed; a heavy one thrusts, to the body unless aimed; a guard takes it on the arm.
  function cut(man, blow) {
    const b = of(man),
      act = blow.act === 'heavy' || blow.act === 'thrust' ? 'thrust' : 'slash',
      zone = blow.letsThrough != null ? 'arm' : blow.zone || (act === 'thrust' ? 'torso' : 'head'),
      part = partOf(zone, blow.side),
      now = blow.now || 0,
      was = level(man, part);
    b.cuts = (b.cuts || 0) + 1;
    const u = fixedChance(blow.seed || 0, blow.who || '', act, part, b.cuts),
      minor = N(`edge_${act}_${zone}_minor`),
      depth = u < minor ? 'minor' : u < minor + N(`edge_${act}_${zone}_serious`) ? 'serious' : 'critical',
      lvl = WOUND_LEVEL[depth];
    b.wounds.push({ part, depth, act });
    man.hurt = (man.hurt || 0) + WOUND_HARM[depth] / capacity(blow.kind);
    b.at = man.hurt;
    if (rank(lvl) > rank(b.worst)) b.worst = lvl;
    const r = { part, side: blow.side || 'R', force: 0, wound: depth, level: lvl, was, down: false, downS: 0, out: false, outS: 0, broke: false, mark: null, hospital: lvl === 'critical', beaten: man.hurt >= 1 };
    if (isLimb(part) && depth !== 'minor') r.broke = putOut(b, part, now);
    // a slash across the face leaves a mark, and so does a deep stab there (CS-31)
    if (part === 'head' && (act === 'slash' || depth !== 'minor') && !b.mark) b.mark = r.mark = 'a cut down his face';
    if (!blow.onGround && ((depth === 'serious' && (part === 'torso' || part === 'neck')) || (r.broke && part.startsWith('leg')) || depth === 'critical')) {
      r.down = true;
      r.downS = N('wound_drops_s');
    }
    if (depth === 'critical') {
      r.out = true;
      r.outS = N('out_weapon_to_s');
    }
    return r;
  }
  const capacity = (kind) => CAPACITY[kind] || CAPACITY.brawler;

  // What his body shows and stops him doing (CS-31), read by the drawing and by the acts
  function shows(man, now = 0, wind = 1) {
    if (!man.body) return null;
    const b = of(man);
    return {
      armL: outOfUse(man, 'armL', now),
      armR: outOfUse(man, 'armR', now),
      legL: outOfUse(man, 'legL', now),
      legR: outOfUse(man, 'legR', now),
      head: levelOf('head', b.harm.head),
      torso: b.wounds.some((w) => w.part === 'torso' && w.depth !== 'minor') ? 'serious' : levelOf('torso', b.harm.torso),
      sway: unsteady(man, wind) - 1, // he wobbles and his hands drop as he gets less steady (CS-05)
      mark: b.mark,
    };
  }
  const armOut = (man, side, now) => outOfUse(man, 'arm' + side, now);
  // CS-31, "no heavy blow or carrying with it until treated": the hand he can hold or carry a thing in: his right, his
  // left while that arm is out of use, and neither with both gone
  const handFor = (man, now) => (!armOut(man, 'R', now) ? 'R' : !armOut(man, 'L', now) ? 'L' : null);
  const legOut = (man, now) => outOfUse(man, 'legL', now) || outOfUse(man, 'legR', now);
  // the cue on a man who is down: at serious head harm he stops covering his head and goes still (CS-05)
  const goneStill = (man) => rank(level(man, 'head')) >= rank('serious');

  return { strike, of, level, state, unsteady, shows, armOut, handFor, legOut, goneStill, capacity, downFor, PARTS };
}
