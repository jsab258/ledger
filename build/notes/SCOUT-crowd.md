# SCOUT-crowd: how a lived-in crowd on a wet street is made (draft code note)

Draft for the advisor to check, 8 December 2026, for step C1. It says how, never what: where it differs from the blueprint on who is on the street, how many or when, the blueprint wins (BUILD-METHOD 4.9), and FIT-G9's band for the hour and place is the floor.

## Where this came from

- Made by job C of ACCT2-NIGHT-1 on Claude Opus 5.5, not in the owner's own Fable chat as 4.8 asks, so it stands in until that scout is run. The prompt for it is production/lane/scouts/crowd/SCOUT-PROMPT.md.
- Not isolated: the session read crowd.json's bands first, so the band numbers echo the data and prove nothing about it.
- Read line by line: the whole page, production/lane/scouts/crowd/crowd.html (36,088 bytes, one file, three.js r128 from a CDN, nothing else loaded). The library itself was not read.
- Checked in a browser on localhost: console clean, the clock jumped through the bands (08:15, 12:59, 19:00, 23:15, 03:00, 16:30) in dry, drizzle and rain. Frame cost was not measured.

## How each part is made

- Street graph. A line of nodes 4 m apart runs down each pavement, with an end node at each street end. Each door, the bus stop and each crossing kerb is a node joined to the nearest line node. Routes are by Dijkstra (under 100 nodes). Each person keeps a lane offset of up to 0.35 m to the left of their way, so two streams pass.
- Routines. A leader picks a plan on arrival and after standing. Half the time (55% when wet) it is a place to stand: the bus stop (room for 5), a shop door (room for 2) or, for a group in the dry, a spot to talk. Otherwise it is a street end or a door. Standing lasts 20 to 90 s, 1.3 times longer when wet. Room is booked when the plan is made, so no place overfills.
- Arriving and leaving unseen. Arrivals come in only at an end or door outside the view frustum and at least 30 m from the camera, one group every 2 s at most. Going in at a door is leaving. Anyone whose street end is still in view walks on past it and is removed only once unseen; followers go with their leader. A counter checks each person when first seen: in every run, nobody appeared in view.
- Keeping the count. Each band gives a minimum and maximum in view, multiplied by the weather (dry 1, drizzle 0.75, rain 0.5). When short, arrivals are sent to a place in view, so they walk into sight. When over, one person every 1.5 s, nearest to finishing first, goes in at the nearest door on their side, and nobody new chooses to stand. Measured: 6 in view fell to 0 in about 15 real seconds after a jump to late night; 0 rose to 7 in about 30 s after a jump to the teatime rush.
- Giving way. People sit in a 2 m grid. Each person moving is pushed off anyone inside 1.17 m, and for anyone ahead inside 2.2 m steps left and slows (to 0.92, or 0.85 past someone standing). Turning is capped at 3 rad a second and speed eases in.
- Feet that do not slide. Step length is 2 x leg length x sin(0.42 rad swing). The leg phase advances by the distance actually moved divided by the step, times pi, so stride follows speed exactly. The hips drop with the swing and bob 3.5 cm.
- Idles. Each person has their own rate (0.9 to 1.1), a weight shift every 8 to 12 s, breathing at 15 to 20 a minute and a glance every 3 to 9 s, wider when standing.
- Groups. Sizes 1, 2 or 3 (weights 0.45, 0.40, 0.15). Followers walk beside the leader; standing, they make a ring of 0.5 m set back from the wall, each facing its centre.
- Variety. Ages from weighted adult bands; under 18 throws an error. Heights 1.66 to 1.90 m (men) and 1.55 to 1.75 m (women), three builds (width 0.85, 1, 1.2), muted coats tinted per person, grey hair from 60, some caps and headscarves, the old slower (0.8 to 1.1 m/s against 1.2 to 1.6) and stooped.
- Weather. Fewer people, umbrellas (15% in drizzle, 40% in rain, arm raised), more standing in shelter, people walking 12% faster, heads down without an umbrella, rain as line segments.

## What works best

The unseen arrivals and the count-keeping together: nobody pops in, and the street fills and empties at a believable pace.

## What it could not do well

- Bodies are boxes and spheres: people at 10 m and more, not close up. Skinned meshes were not tried.
- Umbrellas are fixed at birth, so one can stay up after the rain stops.
- Three abreast fills the pavement; they should fall into single file for someone coming the other way.
- Nobody crosses away from the two crossings or waits for traffic, as there is none.
- Doors only hide arrivals and leavings: nobody is seen opening one.

## Points the scout does not settle

- Frame cost near the 60-person cap, never reached in these bands.
- Whether the counts hold with the player walking fast or turning on the spot: the camera was not moved in the checks.
- How named people with schedule rows share the street with this crowd.
- Whether 120 s a game hour drains a busy street in time for a quiet band.
