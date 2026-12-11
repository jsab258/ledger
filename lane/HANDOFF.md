status: continue

What I did: built a throwaway Saltline look on this copy. A low warm sun (11 degrees, data row `look.salt_sun_elevation_deg`) with a new sky shader (slate to warm horizon, broken cloud deck, aureole and disc, PMREM environment); a half-size raymarched air pass in `src/render/air.js`; the wet patch on every lit material and on the map town's grounds; the planar mirror now follows the drawn camera, so fixed harness views reflect their own street; backlit rain; lens dirt, anamorphic streak and sun flare; and a bolder day grade in `data/light-weather.json` with a day split tone.

What is next: the O8 street-to-shop frames are still being captured at the time of this hand-off (`street-to-shop-<seed>-02.jpg` and `-03.jpg`). If they are absent, run `node test/oracles/C5/o8-cues-colour-blind.mjs dist` and take frames 02 and 03 of each seed from `build/artifacts/ax11/C5`, scaled to 1600 px. O6's twelve frames are already in `lane/frames/`.

Files that matter: `src/render/effects.js` (sky, sun, rain, glow, grade wiring), `src/render/air.js`, `src/render/core.js` and `src/render/grime.js` (wet patch and ground mirror), `src/render/maptown.js` (ground flag), `src/render/bloom.js` (lens dirt), `src/render/look.js` (data rows and day split), `data/look.json`, `data/light-weather.json`, `lane/NOTES.md`.

Checks: build passes (`node build.mjs --out dist`); O6 machine screens pass on both seeds (near black 0.022 to 0.162 against 0.9, luma spread 32 to 70); no shader errors after the fixes; O8 machine screens pending; O7 fails by design (cloud deck, lens dirt, streak, flare are on 5.12.9's list).
