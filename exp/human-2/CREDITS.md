# What this is made from

Only material a sold game may use. No photograph is in the page or in this branch.

| What | From | Terms |
| --- | --- | --- |
| The body (shape, bones, how the flesh follows the joints, hands) | Momentum Human Rig, Meta: https://github.com/facebookresearch/MHR | Apache 2.0 |
| The movements (walk and turn, stand and wait, reach, sit) | Carnegie Mellon motion capture, as BVH: https://github.com/una-dinosauria/cmu-mocap | free for research and commercial projects |
| three.js 0.188 (draws the page) | https://github.com/mrdoob/three.js | MIT |
| Head, skin, hair, eyes, the jumper about his neck | our own, branch exp/human-1, state f9d27385 (its head shape: Google GNM head, Apache 2.0) | see that branch |
| The quay, its houses, boats, crate and three lights | our own, built by code (`build/quay.py`, `build/place.py`) and rendered with Blender | ours |
| Film-like brightness curve | the AgX look by Troy Sobotka in the short fitted form by Benjamin Wrensch: https://iolite-engine.com/blog_posts/minimal_agx_implementation | MIT |
| Small known formulas (shine on rough surfaces, squeezed distances, noise from numbers) | published papers and notes, written again here | free |
| Jacket, trousers, jumper cuffs, boots, crate, cloth machine, all surfaces | our own, made here by code | ours |

Tools used to build it, not part of the page: Blender as a Python module (GPL; its pictures are ours), numpy, scipy, numba, OpenCV, Pillow, Embree, esbuild.

Photographs of real jackets and trousers (Flickr, by way of the Open Images list, all CC BY 2.0) were only measured and used as controls in the blind tests. None is in the page or in this branch.

The movement data used in this project was obtained from mocap.cs.cmu.edu. The database was created with funding from NSF EIA-0196217.
