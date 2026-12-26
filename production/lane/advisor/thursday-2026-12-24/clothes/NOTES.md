# NOTES (clothes, job 32) - for resuming
START Sat 26 Dec 2026 10:31. PRICE 10 points (..\COST.md; 1 point = 75 $ list price). No game window before 13:10. Fresh look at the whole after six hours: 16:30.
- `play\` = copy of ..\evening\builds\1226-1000_book3 (what ..\evening\PLAY.bat starts), without its chrome-profile.
- Not opened: ..\kiln beyond game2\assets\kiln and work\rounds\1 (I saw only the names in its top folder).
## What I found (10:31-10:55)
- Today's jacket = sewn + simulated on an 8 mm net, folds only 2-3 mm deep, creases drawn on top (cloth.js), replay of one simulated step (frank_walk.bin), few fold shapes (frank_steps.bin), coarse live net in a worker. Its yoke runs over the shoulder on to the sleeve: wrong cut.
- Real ones (..\old\clothes\ref\photos A1_donkey_01..03, A4_donkey_pvc): yoke ends AT the armhole seam, set-in sleeve, straight trunk, hem at mid seat, very few soft broad folds, collar lies on the yoke, PVC yoke shiny with small puckers.
- Fold numbers read from GTA VI (evening\docs\FOOTAGE_JACKETS.md): back's top third smooth; below 3 soft folds 7-8 cm apart, 3-4 cm wide, about 1 cm deep, 25 cm long; long diagonals from one side of the waist to the other armpit; elbow 3-4 slanting folds on the inner side.
- Frank's body: ..\old\clothes\work\body_frank.npz (49k points, 83 joints, metres, y up, looks to +z, his left = +x). Poses out of the game, 60 a second: ..\old\clothes\work\poses (walk 157, run 97, stand 31 pictures).
## The three ways (each one hour, same back and sleeve)
1. BEFOREHAND: thick wool computed finely (7 mm) along his own movements, stored, chosen by what the body does.
2. PHOTOGRAPHS: relief read out of photographs of worn jackets, laid on a plain jacket, mixed by the step.
3. LIVE: the same wool, coarser, computed in the game beside the page, answers every movement.
## 11:25 The three ways, looked at (docs\THREE_WAYS.jpg: same walk, same lamp)
- Solver rebuilt after three failed tweaks: contact with triangles threw the cloth about; now the body is nine distance fields (tools\field.py: trunk bending with the spine, upper arms, forearms, hands, thighs), nothing can be thrown. Threads got the real give of wool (2500 N/m, 12 times softer when pushed together): that ended the trembling. Neck and shoulders are held softly (holds()), he walks on a treadmill with wind.
- Way 1 beforehand (9 mm, 50 steps, 6 threads, 40 ms a picture): crisp broad folds from armpit to hip that change with every step. Works only for movements worked out in advance.
- Way 2 photographs (Commons, CC BY 2.0 and public domain; depth-anything-v2-small on the processor): dark wool gives hardly any relief; laid on the plain jacket it looks like dents in sheet metal, has nothing to do with the pull of the arm. OUT.
- Way 3 live (14 mm, 14 steps, ONE core 17 ms a picture natively): the same wool, calmer; answers every movement.
- CHOSEN: way 3 live in a worker beside the page, way 1 as its teacher (parameters, worn-in folds, possibly fine folds on top).
- The front is buttoned with the three middle buttons (collar open over the red jumper) as in the photographs; open it flew out sideways like Kiln's "cape". The casting sheets do not say it must be open.
- (A search for "donkey" in the casting papers also returned some lines of DECISIONS.md about Kiln's history; nothing used from them.)
