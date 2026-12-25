# BLUEPRINT 04, the place: notes (33 rows)

## What it is about
One port, "dense, known by heart": the Hook's layout (4.1), docks (4.2), interiors (4.3), props (4.4), traffic and parked cars (4.5), vehicles (4.6), day and night (4.7), weather (4.8), 1990 detail (4.9), pubs without drink and the closed school (4.10), animals (4.11).

## Rules everything hangs on
- The map is data: data/map.json, metres from the ferry landing, footprint x -80 to 540, y 0 to 400.
- Visuals judged against the Hook sheet and KCD2 frames; photographs win on shape and material, measured values and the Hook sheet on colour; "yes only for 2026-grade work".
- Density "goes up and back, not out".
- All brands, vehicles and weapons fictional; no alcohol, gambling or children; nothing loads; no free fast travel; boats and buses scenery.
- One wetness value drives look, sight, sound, crowds and grip; one light value shared with watchers.

## Counts and sizes
Quay Street 48 m (57.1 in map file), 10.25 m front to front, six-bay parade, two lamps about 34 m apart, 593 pieces. Area about 620 by 400 m. Roads: quay 540 m, north 338, Chapel Lane 240, cold-store 380, dock 350, Basin 353, basin north 260, warehouse row 350; lanes 63, 345, two 50; six vault places. Chase loop 1,528 m, ring about 1,000 m, third loop about 910 m. 16 landmarks. At least 24 rooms (14 in eight named places, 10 break-in rooms); INVENTORY says 27 or more, prototype has 17. Three phone boxes. Dock dawn crowd 10 to 18; gulls 5 to 20. Two cabs then five; 8 colours; four parked cars, at most six in view; 40,000 triangles, 4 LODs. Arrival shot 20 s. Traffic gaps 50/75/150/450 s, at most 3 in pool. Six brand names owed. Crossings 548 m road, 475 m foot; 3 to 5 min walking, 60 to 100 s driving.

## Parts most leaned on
4.1 layout and FIT-G1 (chases, travel times), 4.2.4 water's edge, 4.3.1 to 4.3.2 (office and flat), 4.8 wetness, 4.7 light. Rules cited most here: G13, G14, G20, G12, G21, G16.

## How parts work together
- Places hold routines: shop hours, shifts, the dock pen at six, Tuesday chapel hall, Friday rent.
- 4.2.3 is by far the largest part: Customs and the Harbour Board are a few named people who learn only by sightings, reports and records; Customs sets a watch when daybook entries from two independent sources reach weight two, never by a count of runs. Each Customs role has fallbacks two deep, and records pass to successors.
- Leaving the map: a fare or skip passes time; nothing in the Hook reaches Frank until he returns, while the town runs on.
- Traffic is seeded (same week plays the same); AI drivers always brake; emergency vehicles have their own rule.
- Doors: every enterable room has a usable object; other doors say locked (01 adds room, counter or shut).

## AAA and bars
No part says "AAA" in this chapter; the bar is the Hook sheet, KCD2 frames, "2026-grade". KCD2's median street width 9.9 m; travel times to be replaced by KCD2 Kuttenberg, RDR2 Saint Denis, a GTA V district, GTA VI streets. Mafia is never a reference (his ruling). Prop density has no bar until counted on dated 1988 to 1992 photographs.

## Contradictions noticed
- Quay Street 48 m against 57.1 m (C-396, open); G1 road lengths against map.json lengths ("a gap").
- Two lamps (advisor 371) against four drawn in the map data.
- Bruises and cut lip "last three game days, a limp one" (4.3.8) against 1.3.11's "bruise a day or two" and a bat's limp.
- 4.2.4 "what goes in is gone" against 1.6.7 and CS-16 (recoverable by divers).
- 4.5.2 "at most six cars in view" against the research line "at most two moving cars in view" (a parked budget and a moving lead).
- Chases of 1 to 3 minutes against 76 to 96 s a lap: "how many laps or routes that takes ... is a gap".
- Dock tax rule conflict C-333 (settled toward the design's figure).

## Browser and Unreal
Most of 4.1 to 4.6 carry "Unreal-only; judged in Unreal against the Hook sheet and KCD2 frames" and status "outside". Printed things read close get a final 2026 look as 2D before Unreal, the paper map first. "Anything seen costs twice, in the browser and again in Unreal" (flat follow-up). Traffic rules, map data, GV5 lane widths and door logic are data and rules. Unmeasured or never tried: 0.5 ms for six cars; prop density; reference crossing times; no usable 1985 to 1995 cab office photograph; many Customs and dock facts unverified.
