Built on, read 30 Nov: PASS-LINE-2026-11-30.md (this folder), KIMODO-CPP-NOTES-2026-11-30.md, NVIDIA-ONLY-CLAIMS-NOTES-2026-11-30.md; frontier-ai-uses/notes/HD-motion.md (Kimodo, licences). Confirms: Kimodo's own weights run on AMD over Vulkan with no CUDA (the Gemini follow-up's lead, now measured). Adds: RDNA2 works too, at 10 GB, with a q4_k text encoder.

# kimodo.cpp on the RX 6700: stage A result (n30-3, 30 Nov 2026, 15:12 Swiss)

**Kimodo's text-to-motion runs on the current AMD card, built from source, with no CUDA.** Lines P1 to P4 of the pass line pass. P5 (onto the standard body outside Unreal) and P6 (Kiln's motion module's checks) are the next piece.

| # | Line | Result |
|---|---|---|
| P1 | Builds from source with Vulkan, no CUDA | **Pass.** kimodo.cpp at 75ed52d (29 Oct 2026), its pinned ggml 8c63e70, with Khronos Vulkan-Headers and Vulkan-Loader and Google's shaderc (glslc) built from source under F:/LedgerTools/tool-dev/vendor/motion-amd; MSVC 14.44 and CMake from the Build Tools already on the PC; nothing installed system-wide. Build script build-kimodo-vulkan.ps1 there, log build.log, about 10 minutes. |
| P2 | Runs on the card within 10 GB | **Pass.** ggml reports "0 = AMD Radeon RX 6700 (AMD proprietary driver), fp16: 1, matrix cores: none". Dedicated video memory peaked at 2.5 to 2.6 GB across all adapters, desktop included (about 1.6 GB idle), with the q4_k text encoder (4.4 GB file, streamed in layer chunks). |
| P3 | Three clips, each under 3 minutes | **Pass.** 14 s each, model loading included (150 frames, 100 DDIM steps, seed 1). |
| P4 | Each reads as asked, by eye | **Pass on 3 of 3, after one rewording.** The walk (3.9 m, stop, look, walk on) and the crouch-and-unclip read as asked. The kneel-and-search clip first laid the man down himself: the model read "a body lying on the ground" as his action. Reworded to describe only his own body ("kneels down on one knee, reaches forward with both hands and searches through pockets on the floor in front of him"), it read as asked. Contact sheets: production/previews/n30-3-kimodo-amd/. |
| P5 | Onto Tom's standard body outside Unreal | Not yet run. The output is a GLB on SOMA's 30-joint skeleton; no ready retargeter found except NVIDIA-only or robot tools (KIMODO-CPP-NOTES, question 6), so a Blender bone-map retarget is the next piece. |
| P6 | Kiln's motion module's checks | Not yet run (needs P5's MetaHuman-skeleton FBX). |

## What it means for the card question (for the money item, after P5 and P6)

- The decisive step in advisor 404 passed for the generator: if it runs on RDNA2 at 10 GB, an RDNA4 card with 16 GB very likely runs it too (RDNA4 is a newer generation of the same Vulkan path; unverified until tried).
- A lesson for prompts, on any card: describe only the actor's own body; naming another body in the scene can be read as the actor's action.
- Card faults seen: none. Route faults seen: the Windows run needs ggml's DLL folder on the path (0xC0000135 otherwise, the project's issue #7); no SOMA-to-MetaHuman retarget tool off NVIDIA.

## Evidence

F:/LedgerTools/tool-dev/runs/kimodo-amd-2026-11-30/ (prompts, run logs, video-memory logs, GLBs, joints.json, sheets, run.ps1, joints.py, sheet.py); weights F:/LedgerTools/models/kimodo-cpp (motion F32 1.13 GB verified by the project's manifest; text q4_k size and sha256 checked against the manifest).
