# SALTLINE code note: how the look is made, and what LEDGER can take

Both artifacts were read line by line from the code itself:

- Original one-shot ("Saltline", Claude Fable 5.2, no human feedback): https://claude.ai/artifact/2UXyB49DrVHFfhTMdNDFTA (6,451 lines as served)
- Advanced version (the one-shot plus about two hours of changes by its author, Felix): https://claude.ai/artifact/BGY1SztrAYcJQHSsnHHGmp (7,224 lines as served)

What I did not read line by line: the bundled three.js library itself (stock code), and, in the advanced file, the embedded older build, which is stored as base64 and cannot be read as text. Everything else, the game code from boot to main loop, was read. Where the code does not settle a point, this note says so.

A warning on the numbers in section 4: the frame costs are my estimates, worked out from tap counts, pass resolutions and how this kind of GPU behaves. Neither artifact reports per-pass GPU timings. Both have a bench mode (add `?bench` to the URL) that prints total frame time (average, median, 99th percentile), so the totals can be measured on your PC.

---

## 1. Overview

### Renderer and libraries

- three.js r180, WebGL2 only, bundled into the page as one esbuild-style script. No other code libraries.
- Google Fonts: Big Shoulders Display, Barlow Condensed, IBM Plex Mono. These are used in the interface and also drawn into generated textures (container stencils, signs, gun markings).
- No image, model or sound files are loaded at all. Every texture, mesh, material, sound and music stem is generated in the browser at load. The title screen says so: "Nothing is downloaded."

### Page structure

- One HTML file: CSS, a `canvas#view` for the game, a `div#ui` for the DOM HUD and menus, a boot loader with progress messages ("Mixing paint, rust and rain", "Raising the cranes", "Flooding the apron" and so on), then the script.
- The original's CSS carries the comment "owned by the Game agent", so the one-shot was built by several agents working on separate modules.
- Modules (named in a showcase table in the code): render, mats, level, backdrop, ground, fx, weapon, enemies, props. Each has a stub fallback, so if one module fails to build the game still boots (for example the weapon falls back to a stub called KR-7).

### Scene build order (boot)

1. Renderer, sky, post chain.
2. Material library: GPU-baked textures for every material.
3. Physics (axis-aligned boxes plus a 0.5 m navigation grid with A*), props factory, input.
4. Level ("Berth 4" container terminal: gate, yard, shed with office, quay).
5. Backdrop (crane "SALTLINE 04", the ship KITTIWAKE, skyline, gulls).
6. Ground (wet apron, sea, rain, planar reflection).
7. FX, audio, player, combat, weapon, enemies, HUD, game flow.
8. "Waiting for first light": `render.onLevelReady()` compiles all shaders up front so the first frames do not stutter.

World constants: ground at y 0, sea at y -1.6, quay edge at x 30, world bounds x -40 to 40, z -30 to 30. Player eye 1.68 m, field of view 74 degrees, separate weapon camera at 54 degrees.

---

## 2. How the look is made

### 2.1 Lighting

Sun. One directional light, low and warm, coming from just above the horizon:

- direction (.916, .225, .331) normalised, which is about 13 degrees above the horizon
- colour (1, .72, .42), intensity 9

Sky colours (also used for haze and ambient):

- zenith (.055, .085, .13), horizon (.95, .55, .28), horizon away from the sun (.16, .22, .30), fog (.42, .47, .52)

Sky shader (`SALTLINE_SKY`, a cube drawn at infinite depth):

- Mie aureole around the sun built from four powers: `pow(s,8)*.14 + pow(s,64)*.55 + pow(s,600)*2.2 + pow(s,6000)*14`.
- A procedural cloud deck: projected UVs, wind drift, domain-warped fbm, ridged detail, coverage `smoothstep(.31,.50,body)`, a gap in the deck toward the sun, cool slate colours from (.155, .195, .255) down to (.030, .042, .064), a warm lit underside near the sun and a burning rim where coverage is half.
- Cloud self-shadowing: density is sampled a second time offset toward the sun, and the difference times 4.5 lights or darkens the cloud.
- Sheet lightning: a `uFlash` term toward a random direction, driven by thunder events.
- Sun disc `smoothstep(.999905,.999955,mu)*110`, left out of the environment capture.

Environment (image-based) light:

- The same sky shader is captured once into a PMREM (three's prefiltered environment map) and used as `scene.environment`, with `environmentIntensity` 2. So the ambient and reflections of every material come from the exact sky you see.
- The capture clamps brightness to 6 so the sun does not leave fireflies in the blurred map.
- One interior probe: a 128 px HalfFloat cube camera at the centre of the shed, PMREM-filtered, assigned only to materials flagged as interior.

Fill and ambient:

- No separate hemisphere or ambient light that I found. Fill comes from the environment map at intensity 2, plus the volumetric ambient term (2.6).
- The weapon has its own key light: a directional light (.78, .86, 1) at .9, attached to the camera.
- The weapon's environment intensity is multiplied by `viewFill`. In the original this is fixed: `env intensity *(N.viewFill||1.35)`. The advanced version drives it (section 3).

Local lights: a pool of 6 PointLights (distance 12, decay 2) reused for muzzle flashes, impacts and explosions, plus 4 fixed PointLights in the shed (colour 0xFFC28A, intensity 34, distance 13). Fire emitters and the nearest drone's searchlight borrow lights from the pool.

Baked lighting: none in the lightmap sense. Instead, vertex colours carry ambient occlusion and grime on every prop and container (2.7), and the shed office gets fake bounce light written into vertex colours from the ceiling lamp position.

### 2.2 Shadows

- One directional shadow map, no cascades. Size by preset: 1024 (test), 2048 (low, medium), 4096 (high, ultra), capped at the GPU maximum.
- The shadow camera is an orthographic box fitted to the level: receivers from (-41, -.2, -33) to (37, 32, 31), casters from (-41, -3, -64) to (72, 36, 34), light placed 200 m back along the sun direction, 1 m margin.
- Bias -1.2e-4, normal bias .02.
- three's shadow sampling chunk is replaced with PCSS (percentage-closer soft shadows), marked `// SALTLINE_SHADOW`: receiver-plane depth bias, a Vogel disc rotated per pixel by interleaved gradient noise, 8 blocker-search taps, 16 filter taps (10 on low), and edge fade at the map border. Penumbra width grows with blocker distance:

```glsl
float penM = clamp( distM * 0.022 * shadowRadius, 0.012 * shadowRadius, 0.60 * shadowRadius );
```

- `shadowMap.autoUpdate = false`; the map is redrawn every second frame, except on ultra and in screenshot mode where it is redrawn every frame.
- If the PCSS chunk fails to compile, it falls back to PCFSoft with radius 2.

### 2.3 Post-processing, every pass in order

All post runs on a fullscreen triangle into HalfFloat (16-bit float) render targets, marked `// SALTLINE_POST`. The scene itself renders into an HDR HalfFloat target with a depth texture and MSAA samples set by the preset. The renderer's own tone mapping is off; the post chain does it.

| # | Pass | Resolution | Settings from the code |
|---|------|-----------|------------------------|
| 0 | Lens dirt texture | 512 x 288, once at boot | 70 soft discs, fbm smudge, vertical streaks, stronger at the edges |
| 1 | Depth copy and downsample | half | linear depth, 2 x 2 texelFetch, R32F where supported |
| 2 | SSAO | half | normals rebuilt from depth; 12 taps in a 3-turn spiral (8 on test and low, 16 on ultra); radius .9 m growing with distance `R*(0.6+0.4*clamp(z/12))`; falloff (R2 - v.v) cubed; bias .015 + .004z; fades out between 70 and 140 m |
| 3 | AO blur | half | 7-tap depth-aware bilateral, horizontal then vertical, tolerance .04 |
| 4 | Volumetric light and fog | half | raymarch with `VOL_STEPS` steps (preset 10 to 40, minimum 6), see 2.4 |
| 5 | Volume blur | half | same bilateral, tolerance .30 |
| 6 | Composite | full (internal) | joint bilateral upsample of AO and volume (4 taps, weight 1/(.015+abs(dz)/z)); AO applied to ambient only and faded out on lit pixels `smoothstep(.16,.85,luma*exposure)`, strength .95 x (1 - .8 x lit), with a faint cool tint (0, .03, .07); volume applied as colour x transmittance + inscatter |
| 7 | Motion blur | full | camera-only reprojection from previous view-projection, 9 taps, max .018 of screen, sky skipped, shutter `min(.5, (1/190)/dt)`; high and ultra only |
| 8 | Bloom down | 6 levels from half res | 13-tap downsample, Karis average on the first level (weight 1/(1+luma*.08)), clamp 400 |
| 9 | Bloom up | 5 levels | 9-tap tent upsample, mix .62 |
| 10 | Anamorphic streak | from bloom level 2 | 15-tap Gaussian, two horizontal passes (1.5 texel then 5 texel), threshold 2.2 / exposure |
| 11 | Eye adaptation | 1 x 1 | 7 x 5 grid, centre-weighted `1-.75*smoothstep(.1,.55,len)`, log average, clamp .002 to 40; sun visibility from 12 depth taps at the sun's screen position; time constant 1.5 s |
| 12 | Grade (one pass) | full | see 2.10 |
| 13 | Final | output | FXAA (console-style, thresholds .0312 and .10), 4-tap unsharp mask .3 backed off on edges, animated film grain .02 (less in highlights and in black), plus or minus 1/255 dither; this is also where the lower internal resolution is stretched to the screen |

The complete tuning table from the code (identical in both versions):

```js
volSunScale:.85, volAmbient:.2, volSigma:.0034, volMaxDist:170, volFarHaze:.42, volInteriorDust:6,
aoRadius:.9, aoIntensity:1.6, aoStrength:.95, bloom:.065, bloomMix:.62, dirt:.1, streak:.03,
streakThreshold:2.2, flare:.16, key:.12, minExposure:.6, maxExposure:2, adaptTau:1.5, agxMix:.25,
ca:.0013, vignette:.3, grain:.02, sharpen:.3, lookPower:1.18, lookSat:1.22
```

URL switches exist to turn passes off for comparison: `post=0`, `ao=0`, `vol=0`, `bloom=0`, `mb=1`, `dynres=0`.

### 2.4 Fog and atmosphere

There is no simple distance fog doing the work (I did not see three's built-in scene fog in use). Atmosphere comes from four separate things:

1. Volumetric light and fog (pass 4). Per pixel, a raymarch from the eye out to 170 m. Step positions are packed toward the eye (`t = maxD*f*(.35+.65f)`) and jittered by interleaved gradient noise, then blurred. Each step looks up the sun's shadow map, so shadowed air is dark and lit air glows: this is what makes the light shafts between containers and through the shed skylights.
   - Fog density falls with height: `float shape(float h){ return 0.30 + 0.70 * exp(-max(h, 0.0) / 5.5); }`
   - Extinction .0034 per metre.
   - Two-lobe phase function, a strong forward lobe and a softer one, so looking toward the sun is much brighter: `float ph = min(hg(mu, 0.78) * 0.55 + hg(mu, 0.25) * 0.45, 1.15);`
   - Near air is weighted up: `float nearW = mix(2.3, 0.55, smoothstep(4.0, 85.0, tPrev + ds * j));`
   - Ambient in-scatter = fog colour x .2 x (.40 + .60 x shadow), boosted by thunder flashes (x (1 + thunder x 1.5)).
   - Inside the shed's box, dust density is multiplied by 6.
   - Beyond 170 m, an analytic far haze (strength .42) blends toward horizon colour x .5 + ambient x .6.
2. Sea haze inside the sea shader: `smoothstep(220, 860, distance) * .8` toward a haze colour that turns warmer toward the sun's azimuth.
3. Distance tint baked into the skyline's vertex colours: `1 - .6 * smoothstep(38, 160, dist)`.
4. Aerial perspective and below-horizon haze inside the sky shader.

### 2.5 Wet ground and water

This is the part that most defines the look. It is split into the apron (the ground), the material wetness on everything else (2.6 has textures, this section has the ground), and the sea.

The ground mask. An 80 x 80 m texture (1024 px, or 512 on low texture settings):

- R: a puddle height field built from hand-placed puddle ellipses, fbm noise and tyre ruts along the traffic lanes
- G: dampness
- B: oil
- A: wear and traffic polish

It is sampled with bicubic B-spline filtering so the shorelines stay smooth up close. A separate road-markings canvas (70 x 60 m) carries lanes, dashes, arrows, "SLOW 10", "KEEP CLEAR" hatching, "BERTH 4", bay numbers and tyre marks.

The water gradient. Water depth = .5 minus the mask height plus shoreline noise. From that, the shader builds a ladder of states, each with its own albedo and roughness:

| State | Roughness | Albedo |
|-------|-----------|--------|
| dry asphalt | .74 | base |
| damp halo (about 1 m round puddles) | .42 | x .7 |
| soaked band (10 to 30 cm) | .2 | x .5 |
| water film | .13 | darker |
| puddle (5 cm ramp to full mirror) | .055 | specular colour forced to .075 |

Verbatim:

```glsl
float puddle = smoothstep(0.0, 0.035, depth) * uWetG;
rough = mix(clamp(rough, 0.1, 1.0), 0.055, puddle);
```

Other ground detail in the same shader: 6 m slab expansion joints with tar seal, cracks, asphalt switching to concrete by x position, aggregate, oil, worn and chipped paint markings with world-space chip noise.

Rain ripples on puddles: three layers of procedural ring ripples (cell sizes .83, 1.31 rotated, .57 m), how many rings are active scales with rain `float on = step(h.z, 0.16 + 0.5 * uRain);`, only within 34 m of the camera `1.0 - smoothstep(10.0, 34.0, gDist)`. Wind wavelets come from a scrolling detail normal.

Reflection method: a true planar reflection.

- A mirrored copy of the camera below y = 0, rendering the world into a HalfFloat target with mipmaps.
- Oblique near-plane clipping (plane offset .01) so nothing under the ground leaks into the reflection.
- Size = internal resolution x `quality.planar`: 0 on low (off), .5 on test, medium and high, 1 on ultra. Rounded to multiples of 16 and 8.
- While it renders, the apron, sea, rain and splashes are hidden.
- Turned off when the camera is below 3 cm.
- In the ground shader, roughness picks the mip level, so rough wet asphalt gets a blurred sheen and puddles get a sharp mirror. Grazing angles sharpen it:

```glsl
float lodP = clamp(r * 9.5 - 0.45, 0.0, 6.5) + 0.9;
float lodD = clamp(3.0 + r * 6.5 - 3.4 * graz, 2.0, 7.5);
pr = min(pr, vec3(48.0));
```

   The surface normal tilts the lookup, the image is stretched vertically, and 3 taps are taken. Direct specular is clamped to 40 to stop sparkle.

How rain wetness is driven. A global `wet` uniform is created at 1 and shared by every material and the ground (`uWetG`). The rain system's level starts at .6 and eases toward its target at .8 per second; it drives the streak count, splashes and ripples. In the code I read I found no gameplay code that changes either value during play, so in practice the world is always wet and raining. Whether anything else was meant to drive them is not clear from the code. Inside the shed, material wetness is multiplied by .12.

The sea:

- Mesh: a custom grid whose cell size starts at .75 m at the quay and grows by x 1.075 per row up to 120 m cells, out to 880 m. So it is dense where you look and cheap far away.
- Four swell waves displace vertices (wavelengths 9.5, 5.7, 3.3, 2 m; heights .06, .04, .026, .016 m), only within 50 to 220 m of the quay. Seven more waves change only the normals. Wave speed follows real deep-water physics (`sqrt(9.81*k)`).
- Three scrolling detail-normal taps, a foam and scum band along the quay wall and round the ship's hull from a signed distance function, near-black albedo `vec3(0.0045, 0.013, 0.017)`.
- Wind "cat's-paw" patches: rougher, darker, duller areas between calm slicks.
- Roughness `mix(.1, .32)` over 12 to 380 m, times gust factor, .65 under foam.
- Sun glitter scaled by how close the view is to the sun's azimuth (cubed), clamped to 40.

### 2.6 Procedural textures

All tiling textures are baked on the GPU at load by one GLSL3 shader writing to three targets at once (MRT):

- target 0: albedo (stored square-root encoded) and alpha
- target 1: ambient occlusion, roughness (clamped .03 to 1), metalness
- target 2: height in 16 bits split over two channels

A Sobel pass then turns height into a normal map. Texture size = min(preset texture size, 1024) x the recipe's size factor; the hero asphalt goes to 2048 only when the preset's texture size is 2048 (ultra). UVs are in metres, so `tile` below is metres per repeat. Temporary bake targets are freed after 4 s.

Shared noise toolkit: PCG hash, tileable gradient noise, fbm, Voronoi (F1, F2, cell ids), scratches, a rust mask, chips, and one shared paint damage model (chips in clusters, scratches, wear, an oxide stain halo round each chip, and rust runs that step downward in four steps of .034).

Shared paint layer (used by all painted metal): chalking, a dirt film plus vertical wash streaks at three scales, rain-washed clean streaks, rust stain and runs, red-grey primer showing under chips, bare rusted steel, fresh bright steel; roughness = base + chalk x .26 + dirt x .3.

The textures asked about:

- Corrugated: 10 corrugations per tile with a cosine profile, a sheet lap line near the bottom with a rusty drip zone below it, fasteners with washers on every 5th crest, dirt in the troughs. Base grey (.43, .47, .52), tinted per material. Roughness .5, rising to .8 with dirt and .92 with rust; metalness .72. Tile .762 x 2.286 m, normal strength 19.

```glsl
float w = uv.x * 10.0; float cz = 0.5 + 0.5 * cos(w * TAU);
```

  The containers do not use this texture for their walls: their corrugation is real geometry with the real ISO trapezoid profile (pitch .278 m, depth .036, flat .072, slope .068).
- Rust: layered flaking (fbm terraces), pits, specks, blooms, mill-scale islands.
- Wear: comes through the paint damage model above, plus the per-vertex grime (2.7).
- Labels: drawn on 2D canvases with real fonts, then distressed with destination-out flecks, scratches, specks and blots. Fictional shipping lines (NORDKAP LINE, TERN OCEANIC, AUREL PACIFIC, HOLMGARD), hazard signs, BERTH 4, caution stripes, grime streaks, rust runs, oil and leak stains, cracks, graffiti, container CSC safety plates in monospace, digit atlas, and stencil container codes such as SLTU 482915 7 with type codes 22G1, 42G1, 45G1. All labels are packed into one atlas so the meshes can be merged. Textures are redrawn once the web fonts finish loading.
- Asphalt: two layers of Voronoi aggregate stones (110 and 230 cells), crack sealant bands, oil patches:

```glsl
vec3 col = L(0.13, 0.13, 0.135) * (0.8 + 0.4 * mid);
float r = mix(0.93, 0.74, stone * (0.4 + 0.6 * wearK)); r = mix(r, 0.36, band);
```

  Tile 2 m, normal strength 1.6.
- Also baked: concrete (pores, cracks, panel joints, efflorescence, stains), brick (24 rows x 8 per tile, running bond, mortar noise, per-brick colour, soot), epoxy floor (worn lanes, tyre tracks), hazard stripes, ship hull (welded plates, weld bead ripple, dishing, rust weeps, salt bloom), galvanised steel (spangle), bare and brushed metal, diamond tread plate, chain-link (analytic wire, alpha), gunmetal, polymer, carbon, fabric, armour, wood, plastic, tarp, cardboard (flutes, damp tide marks), rope, tyre, glass (dust, drips, rain trails), water.

Material shader injection. Every library material is a three.js MeshStandardMaterial patched with `onBeforeCompile`. It adds:

- Optional triplanar mapping (blend `pow(abs(n),6)`).
- Macro variation from 3D noise in world space so tiling never shows: a 4-number "macro" setting per material (albedo variation, roughness variation, noise frequency per metre, grime amount). Default (.14, .1, .8, .2).
- Rain wetness, with a 4-number "wet" setting per material: (darkening, roughness multiplier when wet, wetness on vertical faces, rain bead amount). Default (.42, .38, .5, 0); paint (.05, .62, .65, .7); metal (0, .7, .55, .5); asphalt (.45, .3, .5, 0); glass and water (0, 1, 0, 0).
  - Up-facing surfaces wet fully: `slUp = smoothstep(.15,.85,N.y)`; surfaces facing down stay dry (`slExpo`).
  - Vertical faces get streaks from stretched noise: `slWetK = slW * mix(uSlWetP.z * (0.55 + 0.9 * slStreak), 0.75 + 0.5 * slMac, slUp);`
  - A splash band on walls in the bottom half metre: `float slLow = smoothstep(0.5, 0.0, vSlPos.y) * (1.0 - slUp) * slExpo;`
  - Rain beads from 3D noise at 170 and 410 cells per metre, roughness .05, faded out by screen-space derivatives so they never shimmer at distance.
  - Wet albedo: saturation up by 1 + .25 x wet x darkening x 2, then darkened by (1 - darkening x wet).
  - Wet normals flattened: `mapN.xy *= normalScale * (1.0 - 0.45 * slWetK * slUp);`
  - Specular anti-aliasing so bumpy wet surfaces do not sparkle: `roughnessFactor = sqrt(roughnessFactor * roughnessFactor + clamp(1.0 - slNl, 0.0, 1.0) * 0.6);`
- Chain-link alpha that lowers its threshold with mip level and dissolves into a dither veil at distance.

### 2.7 Geometry detail that reads as texture

Not asked about directly, but it carries much of the look:

- Per-vertex grime on every prop: noise, upward faces brighter, the bottom .2 m darkened with a slight brown tint (contact occlusion).
- Containers: per-vertex darkening near the bottom, a rust tint gradient near the base, random circular dents (.025 to .065 m deep), rust runs from the top, real door hardware.
- Rounded boxes (bevel radius .02 m) everywhere, so edges catch light.

### 2.8 Rain and weather

- Streaks: round(9000 x rain setting) instanced quads (preset rain .4 to 1, minimum .15), plus 260 drips falling from the shed eave. They live in a 26 x 15 x 26 m box that wraps round the camera with `mod()`, so the same drops are reused forever.
- Velocity (-2.6, -9.4, 1.1) times .82 to 1.18 per drop; length .03 x speed.
- Width never drops below a pixel: `w = max(w0, dist * uPix * .75)` and alpha is scaled by w0/w. Far drops fade instead of flickering, so fewer drops still look dense.
- Faded in from .7 to 2.6 m and out at the box edge.
- Lit by ambient (fog x .15) plus sun colour x 1.9 x a Henyey-Greenstein phase with g = .72, so rain is bright when you look toward the sun (backlit rain).
- Killed in the vertex shader inside buildings unless under a skylight opening (up to 8), and below ground or sea.
- Additive blending, no depth write.
- Splashes: round(900 x rain), on a 4 m grid snapped round the camera within 30 m, denser near the player, mostly where the ground mask says puddle (others mostly culled), small crown sprites, faded out by 11 to 15 m.
- Thunder: first at 22 to 47 s, then every 30 to 60 s, intensity .3 to 1. Each one flashes the sky shader and the volumetric ambient for about .9 s and triggers a synthesised thunder sound.
- Footsteps and landings in puddles spawn splashes and play water steps.

### 2.9 Sky and clouds

Covered in 2.1. Two notes: the clouds drift (wind vector (-.012, .004) x time), and the sky is the environment light, so if the sky changes, the PMREM must be recaptured. The code captures it once at boot.

### 2.10 Tone mapping, exposure and grade

All in the single grade pass:

1. Chromatic aberration, radial, .0013 x r squared (more when hurt).
2. Blur of the screen edges while aiming down sights.
3. Bloom mixed in energy-conserving at .065, plus bloom x lens dirt x .1.
4. Anamorphic streak tinted (.45, .62, 1) x .03.
5. Sun flare x .16: glare, diffraction spikes, 4 ghosts along the sun-to-centre axis and a halo ring, scaled by the sun visibility from pass 11.
6. Exposure = manual x eye adaptation: `pow(key/avg, .85)` with key .12, clamped .6 to 2.
7. Tone map, a fixed blend of two curves:

```glsl
col = mix(slAces(col), slAgx(col), uAgxMix);
```

   ACES (Hill fit, input x 1.3) and AgX with a punchy look (power 1.18, saturation 1.22), blended at .25.
8. Grade in display space: split toning, cool shadows and warm highlights split by `smoothstep(.03,.55,l)`:

```glsl
vec3 sh = vec3(0.80, 1.01, 1.13), hi = vec3(1.07, 1.0, 0.90);
```

   then an S-curve at .22, lifted teal blacks `col*.988 + (.006, .0085, .011)`, saturation driven by gameplay (drops to .12 on death), vignette .3 (more at low health and while aiming), red edge when hit, fade.
9. Convert to sRGB; luma written to alpha for the FXAA pass.

### 2.11 Quality presets

Values from the code (identical in both versions):

| Setting | test | low | medium | high | ultra |
|---------|------|-----|--------|------|-------|
| Render scale | 1 | .7 | .85 | 1 | 1 |
| MSAA on HDR target | 0 | 0 | 2 | 4 | 4 |
| Shadow map | 1024 | 2048 | 2048 | 4096 | 4096 |
| Texture size | 256 | 512 | 1024 | 1024 | 2048 |
| Volume steps | 10 | 12 | 16 | 24 | 40 |
| SSAO | on | off | on | on | on |
| Planar reflection scale | .5 | 0 (off) | .5 | .5 | 1 |
| Bloom | on | on | on | on | on |
| Motion blur | off | off | off | on | on |
| Rain density | .4 | .5 | .8 | 1 | 1 |

What else each preset switches, through those values:

- SSAO taps: 8 on test and low, 12 on medium and high, 16 on ultra.
- PCSS filter taps: 10 on low, 16 otherwise.
- Shadow refresh: every frame on ultra, every second frame otherwise.
- Pixel budget for the internal render target: low 1.0, medium 1.5, high 2.3, ultra 3.7 megapixels. If the screen has more pixels, the target is scaled down by sqrt(budget / pixels).
- Ground mask 1024 px when texture size is at least 1024, else 512; ground detail 512 or 256; road markings 2048 or 1024.
- Hero asphalt 2048 only on ultra.
- Rain streaks 3,600 (test) to 9,000 (high and ultra); splashes 360 to 900.

Automatic choice: phones get low; software renderers, Mali, Adreno, PowerVR and non-Arc Intel get medium; everything else gets high. Ultra is never chosen automatically. So your RX 6700 starts on high. The settings menu offers low, medium, high and ultra (not test), saved in local storage.

### 2.12 Frame-rate tricks

- Dynamic resolution: after a 3.5 s settle, the average frame time over at least 45 frames or 900 ms is measured. Over 21.5 ms, scale drops by .1 (by .2 over 30 ms, straight to .6 over 45 ms); under 17.4 ms it rises by .1 with a back-off that doubles up to 60 s. At the floor of .6, two readings over 26 ms drop the preset one step (ultra to high to medium to low). Code: `F>21.5&&X>.6`.
- Pixel budgets per preset: `{low:1e6,medium:15e5,high:23e5,ultra:37e5}`, device pixel ratio capped at 2.
- Half-resolution AO and volumetrics with noise jitter, bilateral blur and depth-aware upsample, instead of many full-res samples.
- Shadow map redrawn every second frame.
- Static batching: every static mesh is merged per material (and per shadow flags), and all labels share one atlas so labelled meshes merge too.
- Instancing for rain, splashes, particles, debris and shells. The whole FX system is 5 draw calls: lit particles (1,400, sorted), additive particles (3,200), decals (160), debris (256), shells (60).
- Unwanted rain drops are thrown off-screen in the vertex shader rather than culled on the CPU.
- Pixel-width floor on thin particles (rain, tracers, sparks) to avoid aliasing with fewer drops.
- Planar reflection at half scale with mip levels standing in for blur.
- Distant skyline as one merged mesh with vertex colours; sea mesh coarsening with distance.
- Textures baked once on the GPU (no downloads), shaders compiled up front with `compileAsync`.
- Audio synthesis spread over frames in 6 ms slices after the essential sounds are made at boot.
- A 6-light point light pool reused for every flash.

---

## 3. What the advanced version changed from the original

The headline: the world's look is the same in both. The renderer, the post chain and its tuning table, the presets, the sky, the shadows, the texture baker and every baked material, the decals and labels, the props and containers, the level, the backdrop, the wet ground with planar reflection, the sea, the rain, the particle FX, the enemies and the audio engine are identical code in both files. The author's note in the advanced version says Claude Fable 5.2 built the game without human feedback and that he "spent an additional two hours to improve this game", on weapon models, sounds and gameplay. That matches the code: his changes are almost all in the first-person weapon, hands and gameplay.

Point by point, what differs:

1. Embedded old build and note. The advanced file carries an older full build as base64 (`legacy-v8`) and a menu note from Felix linking to the one-shot.
2. Hands and gloves rebuilt. Original: gloves lofted from rings around bones with fixed finger poses, and the trigger finger morphing between two shapes. Advanced: gloves built from signed-distance primitives and meshed at about 3.4 to 8 mm cells, fingers posed by IK to fit grip colliders, two-bone arm IK, a dedicated glove shader (fabric weave, leather palm, rubber knuckle guards, stitching, cuff), a navy sleeve with an orange reflective band, and rain beads on the sleeve (`uArmWet`).
3. Gun surface detail. Original: wear from noise only. Advanced: edge wear and cavity dirt from a per-vertex attribute computed from mesh curvature plus 2 mm voxel occlusion, gun occlusion applied to indirect light, and rain that also runs off the sides as trickles. Drop cells 5 and 2.4 mm (original 4.6 and 2.3), wet roughness x .52 (original x .5), drop roughness .2 (original .10).
4. More weapons and views. A PAC-4 pistol added beside the PAC-9 rifle; three weapon view positions ("Close", "Three-quarter", "Compact"); gun markings atlas 2048 x 1024 (original 1024 x 512).
5. Weapon fill light made dynamic. `viewFill` rises from 1.1 to 1.7 when looking toward the sun's azimuth (to stop the gun going black against a bright sky) and sits at 1.1 indoors. The original keeps a fixed 1.35.
6. Weapon motion. Bob synced to the footstep gait, a wall push-back raycast so the gun does not clip into walls, and idle breathing noise, on top of the original's springs, sway and bob.
7. Explosive barrels, instanced, updated in the main loop. The original has explosions only from drone deaths.
8. New settings: difficulty, a mode switch (mission or holdout), weapon view.
9. Music rewritten. Advanced: D minor at 96 bpm in seven layers (drone, strings, pulse, ticks, drums, brass, lift) with intensity tiers and stingers. Original: 100 bpm, 8-bar loops, five stems (drone, a sequenced line, percussion, brass, motif) with roots around D. The audio engine (buses, compressor, synthesised reverbs, interior crossfade) is the same.

Unchanged and worth stating because it is surprising: wetness on the weapon was already in the one-shot (eased toward 1 outside and .3 inside the shed), as were the reflex sight shader with its coated glass, the procedural muzzle flash, the drone searchlight cone with its borrowed point light, and the four-legged robot's leg IK.

For LEDGER this means: everything worth copying for a third-person street comes from the one-shot. The two hours went into first-person parts you will not use.

---

## 4. Fit for LEDGER

Assumptions for this section:

- LEDGER in three.js, third person, a wet street in a British port town, October 1990.
- RX 6700 (10 GB), output 3440 x 1440 (4.95 megapixels), target 60 fps (16.7 ms), never below 30 (33 ms).
- Drawn at lower resolution and upscaled. The code's own high budget (2.3 MP) gives about 2345 x 982 at your aspect ratio (68 percent per axis); ultra (3.7 MP) about 2975 x 1245 (86 percent). Costs below assume the 2.3 MP internal resolution unless stated.
- Costs are my estimates, not measurements (see the top of this note). Treat them as a starting point for a bench run, and expect plus or minus 50 percent.

Things that change for third person, before the table:

- The player character is always on screen, lit and shadowed. The every-second-frame shadow refresh will show as the character's shadow lagging. Refresh every frame, or give the character its own small shadow.
- A long street does not fit one shadow box fitted to the whole level. Use a box that follows the player (snapped to texels so it does not shimmer) or two cascades.
- The weapon camera, depthRange trick and weapon fill light are first-person only. The fill idea survives as a rim or fill boost on the player character when backlit.
- A street has walls on both sides, so more of the screen is facades than sky. That makes facade materials and their wetness (2.6) matter more than the sky, and makes reflections of lit shop fronts the money shot in puddles.
- The code's volumetrics only scatter the sun. If LEDGER's street has dusk or night scenes lit by street lamps (period-correct for 1990 Britain: orange low-pressure sodium or pinker high-pressure sodium), lamp light will not scatter in fog unless you add it. That is a real gap to plan for.
- The sun and sky values are a warm, low sun under broken cloud. An overcast October afternoon would need a cooler, flatter sky and a weaker, higher sun; the same code handles it with different numbers.

### Technique by technique

UE5 column: "concept" means the idea and the numbers carry over but the code does not; UE5 has its own built-in system for it.

| Technique | Fit | How to adapt for LEDGER | Est. cost on RX 6700 at 2.3 MP | UE5 later |
|-----------|-----|-------------------------|-------------------------------|-----------|
| Low warm sun + sky shader + PMREM environment at intensity 2 | Adapt | Retune colours for the chosen time of day; recapture the PMREM if the sky changes; facades need local reflection probes (one per block) since one sky probe cannot know the street | Sky .3 to .8 ms (less sky visible in a street); capture at load only | Concept (Sky Atmosphere, Volumetric Clouds, Lumen) |
| Interior cube probe | Yes | One per enterable interior (shops, the minicab office) | Load time only | Concept (reflection captures, Lumen) |
| PCSS soft shadows | Yes | Keep; it gives contact-hard, distance-soft shadows that sell scale | 1 to 2 ms in the scene pass | No (Virtual Shadow Maps do this) |
| Single shadow map fitted to the level, refreshed every 2nd frame | Adapt | Player-following box or 2 cascades; refresh every frame for the character | 4096 map: 1 to 2.5 ms per refresh depending on casters | No (VSM) |
| HDR HalfFloat pipeline, tone mapping off in the renderer | Yes | Required for everything below | Small | Built in |
| MSAA 4x on the HDR target (high preset) | No at your resolution | Use 0 or 2 and rely on FXAA plus upscaling; 4x on a HalfFloat target is costly and the post chain already smooths | 4x adds roughly 1.5 to 3 ms | No (TSR) |
| SSAO, half res, ambient only, faded on lit pixels | Yes | Keep the "ambient only" rule, it stops the dirty-grey look; radius .9 m suits street furniture | .4 to .8 ms including blur | No (Lumen, GTAO) |
| Volumetric fog with sun shadow raymarch, half res | Adapt | Retune density for drizzle and mist; add a cheap per-lamp in-scatter (cone or sphere billboards, or a lamp loop in the march) for night | 24 steps 1 to 2 ms; 40 steps 2 to 3.5 ms | Concept (Exponential Height Fog with Volumetric Fog, lights scatter too) |
| Analytic far haze, baked distance tint | Yes | Free depth cueing down the street | about 0 | Concept |
| Motion blur, camera only | Adapt | Fine for camera turns; does not blur moving cars or people (no per-object velocity) | .2 to .4 ms | No (built in) |
| Bloom 6 levels + lens dirt | Yes | Street lamps, shop signs and headlights on wet ground need it; keep the energy-conserving mix | .3 to .6 ms | Concept (UE bloom and dirt mask) |
| Anamorphic streak | Adapt | Lovely on headlights and lamps, but a strong film look; keep subtle or leave out for period realism | .1 to .2 ms | Concept |
| Sun flare with ghosts | Adapt | Only matters with a visible sun; a camera-lens effect | under .1 ms | Concept |
| Eye adaptation (log average, key .12) | Yes | Essential for walking from street into a dim shop | under .1 ms | Concept |
| ACES/AgX blend + split tone + teal blacks + grain | Yes | The single biggest mood lever per millisecond; retune split tone and teal lift for a damp grey British palette | .3 to .6 ms (whole grade pass at output size) | Concept (the numbers can be copied into UE's colour grading or a LUT) |
| FXAA + sharpen + linear upscale in the final pass | Adapt | Swap the linear stretch for an FSR 1-style spatial upscaler (edge-adaptive upscale plus sharpen) in the same pass; a temporal upscaler would need motion vectors | .3 to .6 ms at 4.95 MP output | No (TSR or FSR in UE) |
| Dynamic resolution + pixel budgets | Yes | Set the floor and budgets for 3440 x 1440; your 30 fps floor means the 21.5 ms down-trigger could be relaxed | about 0 | No (TSR dynamic res) |
| Puddle mask ground with roughness ladder and albedo darkening | Yes | Author the mask per street (camber, gutters, kerbs, broken paving, tram-line or rail grooves near the docks); pavements need a second mask at kerb height | .3 to .6 ms extra shading | Concept (material layers driven by a painted mask or runtime virtual texture) |
| Rain ripples, 3 layers within 34 m | Yes | Keep the distance cut-off | .1 to .2 ms | Concept |
| Planar reflection, mip by roughness | Adapt | One plane at road level; pavement puddles 10 to 15 cm higher will show a small error (accept, or a second plane at kerb height for near puddles only); exclude small props from the reflection pass | .5 scale: 2 to 4 ms (re-renders the street); 1.0 scale: 5 to 8 ms | No (Lumen reflections, SSR) |
| Wet material injection (wet and macro settings per material, streaks, splash band, beads, specular AA) | Yes | Brick, render, paving flags, painted shop fronts, car paint, glass all fit the existing 4-number settings; add a dry-under-awnings mask | .2 to .5 ms extra shading across the scene | Concept (a wetness material function with the same four parameters) |
| Sea with distance-graded mesh and glitter | Adapt | Only where the street meets the harbour; drop the swell for a sheltered dock basin | .3 to .8 ms when visible | Concept (UE Water plugin) |
| GPU texture baker (asphalt, brick, concrete, rust, paint, corrugated) | Yes | Add recipes: UK paving flags (600 x 600 or 600 x 900 mm), granite kerbs, stretcher-bond Victorian brick, pebbledash render, slate roofs, painted timber shop fronts | Load time only, 0 per frame | Partly: bake once in the browser and save to PNG, then import; the recipes become material functions |
| Canvas labels with distress pass | Yes | Shop signs, street name plates, bus stop flags, fly-posters, period number plates; keep every brand fictional (as the code does with the shipping lines), and respect LEDGER's content rules (pubs may exist as buildings, nothing about drink) | Load time only | Partly: export as textures; decals in UE |
| Per-vertex grime, contact darkening, rounded edges | Yes | Apply to every building piece and prop | 0 (baked into vertices) | Concept (vertex paint, mesh decals) |
| Static merging per material, label atlas | Yes | Essential for a dense street | Saves CPU time per frame | No (Nanite, HISM) |
| Rain streaks with pixel-width floor, HG backlight, wrap box | Yes | Under street lamps the backlight term should come from lamps too, not only the sun | .3 to .8 ms (overdraw bound) | Concept (Niagara rain with the same rules) |
| Splashes on the puddle mask | Yes | Also on car roofs and bonnets | .1 to .3 ms | Concept |
| Lit smoke particles with soft edges (5 draw calls) | Yes | Exhaust, chimney smoke, steam from vents, breath in October air | .2 to 1.5 ms depending on how much is on screen | Concept (Niagara) |
| Bullet decals, debris, brass shells | Adapt | LEDGER's guns are rare; keep decals for fights and damage | small | Concept |
| Viewmodel camera, depthRange, viewFill | No | First person only; reuse viewFill as a backlit rim boost on the player character | n/a | No |
| Rain beads and wet roughness on the gun (dDrops) | Adapt | Move onto the character's coat, leather jacket, hair and car paint | .1 to .3 ms on the character | Concept |
| SDF glove meshing and finger IK | No | Hands are too small on screen in third person | n/a | No (MetaHuman, Control Rig) |
| Synthesised audio (rain loop, interior crossfade, reverbs, foghorn, gulls, halyards) | Yes | The interior crossfade (rain outside versus rain on a roof, reverb send) is exactly what a street with shops needs; add traffic, distant trains, shop bells | CPU only, small | Concept (MetaSounds can rebuild the patches) |

### A rough total, to test against

High-like settings at 2.3 MP internal, third person, with planar reflection at .5, no MSAA, volume 24 steps: scene pass with PCSS and wet materials 5 to 8 ms, shadow map 1 to 2 ms, planar reflection 2 to 4 ms, AO and volume 1.5 to 3 ms, bloom, grade and final 1 to 1.5 ms, rain and particles .5 to 2 ms. That is about 11 to 20 ms: 60 fps is plausible on lighter scenes, and dynamic resolution would carry the heavy ones down toward the .6 floor (about 1400 x 590 internal). The planar reflection is the line item to watch: it roughly re-renders the street a second time.

---

## 5. Top five: most look for least effort

Ranked for a wet 1990 street in three.js, third person.

1. The wet material injection (2.6). One `onBeforeCompile` patch and a 4-number "wet" setting per material make every brick, sign and car look rained on: darker and more saturated albedo, lower roughness, streaks on walls, a splash band at the bottom, beads on paint. About .2 to .5 ms, and it lifts every surface at once. Copy the settings table as the starting point.
2. The tone map and grade (2.10). The ACES and AgX blend, split toning, lifted teal blacks, eye adaptation, vignette and grain in one pass. About .5 ms. Retune the split tone and teal lift for a grey British October and this one pass sets the mood more than any other change.
3. The puddle ground (2.5): mask, roughness ladder (.74, .42, .2, .13, .055), darkening, ripples. Start with environment-map reflections (nearly free), then add the planar reflection at .5 scale when there are lit shop fronts and lamps to reflect. The ground shader is cheap; the reflection is the 2 to 4 ms part.
4. The rain (2.8): wrap-around instanced streaks with the pixel-width floor and the backlight phase, plus splashes placed by the puddle mask. Well under 1 ms and very little code; the pixel-width trick is what stops it looking like static.
5. Per-vertex grime, contact darkening and world-space macro variation (2.6, 2.7). Zero frame cost. It removes the clean, tiled, computer-made look that gives away a procedural scene.

Next in line: the half-res volumetric fog with shadow raymarch. It gives a lot of depth for 1 to 2 ms, but needs a lamp-light extension before it serves a night street.

---

## Points the code does not settle

- Whether anything drives the global wetness or rain level during play (2.5). I found nothing that does.
- Per-pass GPU timings: not reported anywhere. Bench mode reports total frame times and the renderer's stats object only.
- The three.js library portion and the advanced file's embedded base64 old build were not reviewed line by line (see the top).
- The original's music roots read as D minor from the note numbers (root 38 is D), but the code names no key; the advanced version's key and tempo are as noted in my reading.
