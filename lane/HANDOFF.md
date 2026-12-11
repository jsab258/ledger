status: continue

Job J05, slice 3 (Flash lane). Fixed the Claude reviewer's worst faults in its order, the office first (1, 2 and 4). Fault 1: Mickey's front room now has its own warm ceiling light, painted contact shadows under every piece of furniture, skirting, a wall clock, a calendar, a fire notice, a no-smoking card, coat hooks with two coats, a bin, a telephone handset, cigarettes on the ashtray, papers on the dockets spike, pages in the fare book and a desk lamp with a warm bulb; its walls, ceiling and floor stand a stop below the street's daylight. Fault 2: the counter's board texture tiles at world scale, with a kick-board, a dark top edge and panelled rails. Fault 4: the plate glass and inner pane are plain Lambert tints, so from the street the window shows a dim warm room and no specular hot spot floats over the road; the room camera sits lower (0.46 rad instead of 0.62). Smaller: rain finer and dimmer; brick duller, with soot washes and damp runs; the ferry deck darker, with wet patches, rope coils, crates, fish boxes and a bin. No shadow maps: they were slow and the oracles paid for them, so the depth is painted.

What is next
- Fault 3: the player's coat and hair (a smooth dark blob, balloon shoulders) and the camera of the walk into the office; the inside frame still has Tom filling its lower half.
- Faults 5 to 10 stand in part: the landing's steelwork rust and wet sheen, the road's markings and patching, fog layering, shopfront paint wear and the teal Laverack's, the yard's litter and capping, street-lamp glow.
- Grime and the material macro rows (5.12.5) are still not built: the largest remaining picture gap from the J04 recipe (its rank 3).

Files that matter
- src/render/maptown.js: furnish() (contact shadows, world-scale boards, counter trim), dressOffice() (Mickey's room dressing), interior() (the office's dim materials and always-on ceiling lamp), landing() (props, wet patches, deck), the glass materials and M.contact.
- src/render/effects.js: the room spot, bloom threshold 1.15, the rain shader.
- src/render/core.js: brickTex (duller brick, soot washes, damp runs).
- data/tune.json: code.top.player.pitch_0p62 is 0.46 now (the room camera).
- lane/frames/: the sixteen frames, converted from the final build's artifacts.
- Build note: this worktree's sparse set did not include production/fonts; run `git sparse-checkout add production/fonts` once before building, or O5 fails on a missing face.

Checks run and their results
- Build: node build.mjs --out /tmp/dist2, build edbff3623775 (a fresh build from the committed source has the same id).
- Full C5 suite on that build, both seeds (node test/oracles/C5/run.mjs):
  - O1 adaptation never brightens the day street: PASS both seeds (19 pairs each; worst lift 0.00119 and 0.0015 against 0.008).
  - O2 pin and grade from data: PASS both seeds (pin 4.0 at both reads; the six grade fields exact; AgX 0.25; renderer tone mapping none).
  - O3 street to shop settles: PASS both seeds (flip at once; residual 4.78% of the step at 4.5 s against 6%; office picture means 0.26663 and 0.26902 at 1990, 0.26682 and 0.26842 at 20261207, differences 0.00239 and 0.0016 against 0.01).
  - O4 no black frame: PASS both seeds (153 pictures each; worst near-black 0.1155 and 0.1144 against 0.9).
  - O5 period lettering: PASS both seeds (five faces used, all loaded, five font files from the game's folder; five photographs owed as owed art).
  - O6 grey-day rubric: the machine screens pass both seeds (near-black 0 to 0.032, luma spread 34.8 to 51.4 on six keyframes a seed); the judged half is owed to the verifier (C5_VERDICTS).
  - O7 nothing unruled: PASS (186 files).
  - O8 cues colour-blind: the machine half passes (40 frames, 20 a seed, with cues); the judged half is owed to the verifier (C5_AX11_VERDICTS).
- The sixteen lane frames are converted from build/artifacts/keyframes/C5/C5-<seed>/01-start.png to 06-end.png (O6) and build/artifacts/ax11/C5/<seed>-02-normal.png and <seed>-03-normal.png (O8) with Pillow, 1600 by 900, 160 to 242 KB each.
