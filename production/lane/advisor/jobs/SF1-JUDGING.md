# SF1: how Flash's one-prompt shooter is judged (advisor, 16 Dec 2026)

His A of 16 Dec 11:08: Flash gets Felix Rieseberg's exact prompt for Saltline (Fable 5.2, one shot, no human feedback, about 8 hours, about US$550 at API prices), about eight hours, from scratch, and is judged blind against Saltline's one-shot version (https://claude.ai/artifact/2UXyB49DrVHFfhTMdNDFTA; its page in his private repo jsab258/ledger-reading). His expectation, recorded: "I don't expect flash to match fable even closely, fable max is by far the best model available". The test measures how far behind, not whether.

This file is never read by the SF1 worker (its brief names neither Saltline nor this test).

## The run

- Brief: production/lane/flash-lane/jobs/SF1-fps-one-prompt.md. The prompt word for word, then only the mechanics: one self-contained page, from scratch, npm libraries allowed, up to 3 MB, aimed at an RX 6700 class PC at 1920 x 1080 in Chrome, notes between slices, screenshots, clean room.
- Up to 11 lane slices of about 45 minutes. No Claude check, no critique, no reviewer, no answers.
- Its copy is an empty base (origin/lane-base/empty): nothing of LEDGER in it, no CLAUDE.md.
- Parity with Saltline's run: sub-agents allowed (the Agent tool, on Flash), npm allowed (Saltline bundles three.js r180), the same model all through, maximum effort and thinking on as every lane worker.
- One session, like Fable's (his question 11:22, "can't we run them the same way"): every slice resumes Flash's own whole conversation, kept in lane/session/ between slices and compacted by the CLI as it grows, as a long Claude Code session's is.
- What still differs, stated before the result so nobody finds it later: a pause of about 15 minutes each hour between slices (no work is lost, only clock time); the lane's machine draws WebGL in software on two cores (Saltline's own code picks a lower setting for software renderers, a hint that Fable's run may have drawn in software too; unknown); Flash's run costs about US$5 of DeepSeek against Saltline's about US$550 of Fable at API prices.
- The clean-room audit: after every slice the lane lists every tool call of the worker and its sub-agents that names Saltline, another branch or a path outside its copy (lane.py clean_room_audit, from the CLI's own transcripts). A run with an unexplained look outside does not count.

## The judging, after the run ends (done or 11 slices)

1. Fingerprint check: the built page is searched for Saltline's distinctive strings (SALTLINE_, KR-7, PAC-9, the shader markers named in SALTLINE-CODE-NOTE-2026-12-01.md). Any hit voids the run.
2. Frames: both pages run in the same headless Chromium on the same machine, at 1920 x 1080, at each game's own default setting and at its highest, six views each: the start view, three views the judge picks by walking the level (most detailed, widest, nearest a surface), one in motion, one with the weapon raised. Saltline at high and at ultra; Flash's at its default and highest.
3. Blind judges: three fresh Sonnet 5.5 judges, each given the frames as A and B in a different order (and one with the order swapped back), with the prompt as the only brief and no names, models or costs. Each scores both on look against the prompt ("looks visually like it can keep up with AAA", "impressive photorealistic graphics"), detail, lighting, materials, coherence and any visible fault, and says which is better and by how much.
4. Playability check: one Sonnet 5.5 session plays each for ten minutes with the browser tools (moving, shooting, the level's end) and lists what works and what breaks.
5. Report to him: the frames side by side, the judges' scores and words, the playability notes, the costs and time of each run, the audit's result, and the known differences above. No verdict of mine before the judges'.
