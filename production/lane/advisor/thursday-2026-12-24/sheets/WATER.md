# WATER: Trollvei 84 (MIT) against ours

**Simpler than it looks:** one flat mirror. The puddle shines because the road beside it is rough: road shows sky, puddle shows the dark things.

## What they do
- **Mirror** (docs/probes.md): second camera below the road, half screen size, blurred mostly upright. With the cube round the car .7 ms (M4 Pro, 1080p).
- **Shape** (road.wgsl): water height over ground; zero is the edge, single stones stick out. Soaked rim: colour x .46.
- **Surface**: two drifting waves, slope to .024. Rain rings to 12 m: a drop per 23 to 35 cm cell every .4 to .6 s, waves 12.5 mm (rings.wgsl).
- **Wheel** (sheet.wgsl, common.wgsl): every 1/120 s a line of water leaves; lines join into a skin that thins, holes, threads, drops, gone in .85 s. Sideways .46 x car speed, 9 to 66 degrees up. Worst splash 3.6 ms (fx.md).
- **Left behind** (outside.md): tyre track flows shut in 1.6 s, foam .55 s.
- **Pull** (car.ts): 62 x depth (m) x speed squared, newtons a wheel.
- **Sound** (audio/road.ts): slap fading in 70 ms, then slow wash.
- **Glass** (rain.md): simulated drops, wiper.

## What we have
Same mirror (world/mirror.js), true water height, soaked rim also x .46, lamp streaks, splash sound. Ripples a quarter of theirs. A wheel throws 10 to 54 round puffs (fx.js). Missing, by what the eye meets first: sheet, broken mirror behind the wheel, livelier surface, pull, rings, drops on glass.

## Take over
1. **Sheet of water**, one skin per wheel, worked out from its birth alone. Check: 25 mph through a deep puddle, seen from behind: joined water over 40 cm high; two of two fresh helpers prefer it; under .5 ms. 8 h.
2. **Broken mirror**: a small picture of the ground round car and Frank; wheels and shoes press the water away. Check: reflected window torn at .3 s, whole at 2 s. 6 h.
3. **Wind on the water**: slope to about .02, in slow gusts. Check: a reflected lit window sways by its frame's width and is still recognised. 1 h.
4. **Pull** by their formula (about 280 N at 30 mph, 2.5 cm). Check: all 31 handling rows as before; calm.mjs no worse. 1 h.
5. **Rings only under dripping gutters**: our evening is dry after rain. Check: none elsewhere; no sparkle beyond 12 m. 2 h.

Draw each new thing once while loading: our standstills came from first drawings.

## Do not take
Cube round the car, 65,536 drops, simulated glass (seat view, later), their shader (WebGPU).

Guesses: hours, our costs. Read from code, not run.
