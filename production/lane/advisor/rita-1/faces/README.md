# From a head we can build to a face he can judge (27 December 2026)

1. heads.py, cand.py: women drawn from GNM, brought to real women's measures, six as unlike each other as possible (rita.npz, mandy.npz: points and 253 numbers).
2. draw6.py: the head with painted skin, eyes, single hairs and grain, 768 x 1344, front (yaw 0) and three quarters (-.62). GRAIN AND LARGE FACES decide: without grain the picture model answers with a drawing; with a face of 130 pixels in a wide picture it puts its own standard face over every head.
3. enc.py: picture to SDXL latent with TAESDXL on the processor, because the encoder of ComfyUI hangs on his card (RX 6700, "HIP error: unspecified launch failure"). Decode only with VAEDecodeTiled, and only 1024 x 1024, 1344 x 768, 768 x 1344: 896 x 1152 hung.
4. RealVisXL V5.0 in his ComfyUI: LoadLatent, KSampler dpmpp_2m_sde karras, 40 steps, cfg 4.5, seed 11, denoise .54 (Rita) and .55 (Mandy), 55 s a picture. Words: age is touchy (56 paints 65, 52 paints 45; "57, well kept, alert" came out about 60).
5. align.py, fin.py: 106 points of the face on both pictures (insightface 2d106det from its GitHub release), painted picture bent back to the head: 3 to 6 mm off before, about 1 mm after. Rita on the page is made so.
6. tohead.py: the other way round, the head bent to a painted picture in the model's own 253 numbers: Mandy, 0.8 to 1.3 mm before, 0.5 to 1.0 after, skin moved 2 to 4 mm. Her page shows the painted faces as they are.
The approved picture is the target for bones and look; the head goes to the builder as points.

Z-Image Turbo on the same bases (job faces4, strength .45, 16 steps, 270 s a picture against 55): bones 2 to 3 mm off instead of 3 to 6, a perm that is truer to 1990, skin rough and older (partly from the grain added for RealVisXL, so not a fair verdict on its skin). Nine of 24 made; ..\faces4\tools\finish.ps1 draws the rest in about 70 minutes.
