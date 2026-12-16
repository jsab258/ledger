# SC6 slice 1 tasks

1. Fix C6-O1 wet() outdoor rule: decide outdoor from the mesh's world box centre against map.json footprint (20 m margin), not a default of true for unpatched materials. Check: O1 lists 131 far-town materials outdoors wrongly.
2. Fix C6-O1 wet rows: give the lit materials drawn in the town that have no row (people, harbour, old rooms' floor/ceiling/screen) a four-number wet row in wet(); check with O1 output.
3. Build and run C6-O1 on both seeds (once); record result.
4. Fix C6-O3 shade at Mickey's front: raise look.spell_sky_light_share (data, with src) and measure; check against O3 and C5b-O6.
5. Implement C6-O7 coat wetness: wetLook.coat, wet({coat}) switch, drying 0.1 a game minute indoors (Mickey's), wet().coat read; run O7.
6. Check the five views' frames beside F01's if time remains; write lane/REPORT.md and build/HANDOFF.json.
