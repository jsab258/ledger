status: continue

# L04m slice 2: light, shadows and the bright spell

What I did
- Acted on the new critique's worst point first: no directional light, no shadows, no wet shine. In src/render/effects.js
  the sun now casts a shadow (2k map, soft PCF, a 62 m box around the camera the frame is actually drawn through); every
  solid mesh casts and every surface receives, and the flags are re-applied whenever a group is added, because the map
  town is built a moment after the loop starts.
- Fixed the reason the first attempt cast nothing: the light and its target live in the scene's own frame, which is held
  3,000 m from the map's town (core.js OLD), while the camera the harness draws through has a world position. The shadow
  frustum was anchored 3,000 m from the street. The anchor is now brought into the scene's frame before the light is
  placed; long lamp-post and building shadows now show in both weathers, faint on the grey day and strong in the spell.
- Added stage 1's bright spell as a weather state: in src/clock.js a wet spell giving way to dry by day opens one, with
  the chance and length read from data/light-weather.json bright_spell; src/state.js holds the two new fields. In the
  spell the key light is warm, low and about three times the overcast's, the hemisphere light drops, the fog thins and
  the sky opens. window.LEDGER.setWeather is a test-only hook (allowed fields only) so one stand can be photographed
  grey and in the spell without touching the game's code.
- The sky has broken cloud now: three octaves of the shared noise give dark bellies and pale seams, a lighter horizon
  band, and in the spell a low sun glow and disc through the gaps. The wet ground takes the sun's glare (core.js
  GROUND_APPLY) and its puddle reflection is a little stronger.
- Took eight frames, same four stands and seed 1990: o6-1990-01/02/03 and street-to-shop-1990-03 as before, and
  o6-bright-01/02/03 and street-to-shop-bright-03 in the wet bright spell. The capture script hides the save notice and
  hint layer, in the script only.

What is next (for slice 3, which should aim to finish)
- Make the spell read as the bar for light: the shadows are there but soft and short at 17 degrees; try a lower sun and
  a stronger key-to-fill ratio, and check the wet road's mirror of the fronts and sky in the two street views side by side.
- Ground point 2 of the critique is only half done: the road now takes some sun but has no puddles, gutter water, tar
  seams or drain grates visible at these stands.
- Then the critique's 4 to 10: cloud contrast (the sky mottles but reads flat in o6-1990-02), brick relief, grounded
  clutter, lamp heads and window depth.
- Run C5 O6 and the A1 budget on the final build before handing off done; O6's judge note still needs the verifier's
  record, and O4 was never reached.

Files that matter
- src/render/effects.js (key light and its frame fix, shadow arming, bright spell, sky, sun), src/render/core.js
  (wet-ground glare), src/clock.js and src/state.js (bright spell), src/hook.js (test hook), data/light-weather.json
  (values read), lane/checks/frames.mjs (both sets), lane/frames/ (eight pictures).

Checks run and results
- Build: clean, 8,133 KB, build 053fca8bed56, no page error in the capture.
- Eight frames taken, no page errors.
- C5 on this build: O1 adaptation never brightens the day street PASS; O2 pin and grade from light-weather.json PASS;
  O3 street to shop settles within 4.5 s PASS. O6, O4, O5, O7, O8 and the A1 set were not re-run this slice (the clock
  was spent on the light); slice 1's results stand. A1 O5's determinism lint could not run in this sparse copy: its
  prototype node_modules path is absent, an environment fault, not a code one.

Saltline, by module and function
- Nothing copied. The method is the scene note's section 4 and 5 (distance dimming, per-vertex grime, one strong key
  with a glow behind the subject) and Saltline's render/sky light behaviour as described in the code note, written as
  LEDGER's own code in effects.js and core.js.
