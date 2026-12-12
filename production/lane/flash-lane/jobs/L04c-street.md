# L04c: the street's furniture and clutter (part 3 of 3)

Read jobs/L04-COMMON.md in this folder first, whole.

Your part: what stands on Quay Street and the quay, with Saltline's density of props (its poles, barriers, cones, crates and door hardware), each piece real geometry with bevels and per-vertex grime as C5 already gives the map town (src/render/grime.js), generated with a seed and placed from data along the street, most of all where the C5 stands look:
1. Period lamp columns (concrete or steel, with their lanterns), keeping the lamp positions the map already gives (data/map.json lamp_columns) and their light.
2. Bollards, guard rails at the quay edge, iron railings, mooring bollards and ropes on the quay, a few lobster pots, pallets, fish boxes and nets on the quay side.
3. A red telephone box, a pillar box, a bus stop, a litter bin, a council grit bin, drain grates and manhole covers in the road, road markings worn.
4. Parked cars of the late 1980s by their shapes (fictional, no badges), a builder's skip, a few milk crates by a shop door, a bicycle on a railing.
5. Small clutter that makes a frame feel lived in: newspaper, leaves in the gutter, a cardboard box, a wheelie board by a shop. No children's things.

Files you own: src/render/street.js (new), its data rows, and the call from the map town's build (src/render/maptown.js, that call only). If src/render/cars.js already draws cars, reuse it for parked ones. Leave surface textures and building fronts to the other two parts.

Done: when the latest critique says the street and quay in o6-1990-01 and o6-1990-02 are as full of believable things as Saltline's frame, or after your second slice.
