# Mandy Calvert, 24: what he asked for (for her session, not yet laid)

- He, 27 Dec 01:12: "Whover is the youngest, most attractive. Make her a bit slutty in terms of outfit but we can change that later." 10:55: "She needs to be sexy af, get some references." 12:05: "Mandys bodies not great, find better references for body, not just style."
- A grown woman of 24 at every distance: face, proportions, bearing. Dressed always.
- Evening: long permed blonde curls with volume, 1990 make-up (dark eyes, blusher, red mouth), large hoops, tight low top, cropped leather jacket open, short tight denim skirt, sheer black tights, black heels. At work a jumper and skirt.
- Bearing: weight on one leg, hip out, hand on the hip, chest up, chin level.

**The reference for her body, measured.** Crossley, Cornelissen, Tovee 2012 (PLoS ONE, pmc.ncbi.nlm.nih.gov/articles/PMC3510069): people in Britain set the body they find most attractive with 94 sliders, on a woman of 1.64 m. Men: bust 90, under it 69, waist 62, hips 85, waist to hips .73. Women: 94, 68, 61, 88, .70. The real women asked: 87, 76, 73, 99, .73. So small ribs and waist, hips no wider than the bust; our first three (hips 94 to 103) were too wide below and too broad in shoulder and arm.

**The body: MakeHuman, no longer Meta's.** CC0 (github.com/makehumancommunity/makehuman, already in THIRD-PARTY.md for the clothes). It has sliders for a woman's figure one by one (bust, under the bust, waist, hips, thigh, upper arm, calf) and carries 163 bones. Meta's body has only a few numbers for the whole figure and none for these. For the men Meta's body stays good.
- Shown 27 Dec 12:20 (mandy-2): 1 slim, 1.70 m, 93/62/90; 2 curvy, 1.70 m, 99/64/97. HIS PICK, 27 Dec 12:33: "Mandy 2 w smaller breasts". Made: 1.70 m, 92/64/97, thigh 54.5 (wear3.py, picture mandy-3, 12:35).
- mh.py reads body, sliders and bones; woman.py fits them to centimetres; wear.py poses, lays clothes and hair; w.html draws. Run: python3 wear.py 2, then PAGE=w.html python3 snap.py OUT.png 2400 1350 'views=0,-0.75,3.14&step=.68&ly=.82'. mh.py wants a clone of makehuman in D.
- Faults of the preview: shoes lumpy, hair rough and too dull, skin without pores, skirt a smooth tube, face still a doll's, hand stiff.
- To settle in her session: one skeleton for all people. Either the women's bodies on MakeHuman's bones and the movements carried over, or her shape laid over Meta's body point by point.
- Face: no likeness of a real person; judged blind against photographs of the time, as with the docker.
- The same comparing by program as in rita-1/NOTES.md (his Ok, 27 December 15:45): against her approved face sheet, one view and one light kept back.
- FACE (27 December, 20:46): number 2 of the six, RealVisXL, fresher. 20:55 shown as 2a, 2b, 2c (picture page, #mandy); his choice open. Made from the painted picture of number 2 by a second, light pass (denoise .42 to .45, "mid twenties", little make-up; 2b and 2c with the cheeks 40 percent of the way to the rounder head). She is 24: a clearly grown woman, never younger than her mid twenties in look. The head is bent to the chosen picture with rita-1/faces/tohead.py.
- FACE CHOSEN (27 December, 22:22): 2b (rose lipstick, slightly fuller cheeks). Pictures: faces/mandy-2b-front.jpg and mandy-2b-side.jpg. Bend her head (rita-1/faces/mandy.npz, index 1) to them with tohead.py before her session.
- Measured portrait (his Ok, 27 December 23:25): as for Rita (rita-1/NOTES.md), if it holds there. For her the danger is the other way round: strokes read from a picture make a face older. Few and faint creases, spots and shine from the portrait, and her age is judged again at the end: clearly a grown woman in her mid twenties.
