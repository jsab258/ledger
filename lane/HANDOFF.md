status: continue

What I did: started the C6 look follow-up on lane-base/look-b1. Fixed wet() so it decides each lit material's outdoor flag by the mesh's world box centre against map.json's footprint (20 m margin), matching C6-O1's own rule, lists MeshPhysicalMaterial, and gives every outdoor material with no patched row the default wet row (glass 0, 1, 0, 0). Added Frank's coat wetness state: wet({coat}) sets it, it dries at 0.1 a game minute indoors and wets outdoors toward the weather, reported as wet().coat. Raised look.spell_exposure from 1.2 to 1.46 with its src, aiming at C6-O3's 0.8 shade ratio at Mickey's front (was 0.66). Recorded B-186.

What is next: run C6-O1, C6-O3 and C6-O7 on both seeds; tune look.spell_exposure or look.spell_sky_light_share from the measured O3 ratios and re-check C5b-O6 and C5b-O1; see if O1 now passes for people, harbour and old rooms; work the five views beside F01's frames and take them under test/builder/SC6/.

Files that matter: src/main.js (hook.wet, coatStep), src/render/effects.js (wetLook coat), data/look.json (look.spell_exposure), build/DECISIONS.md (B-186), build/HANDOFF.json, lane/REPORT.md.

Checks ran: data validator 0 failures; build.mjs built dist-SC6 (fd2ce7c37955). C6-O1 was started on both seeds but did not finish before wrap-up, so no oracle result is recorded and the changes are unmeasured.
