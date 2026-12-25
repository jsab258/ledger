# Notes: BLUEPRINT-08, Technical (read whole, 305 lines)

## What it is about
Performance, saves and crashes, settings, accessibility, launch, live talk, local models, content guards, language, collision, browser budgets/step/save, live voices.

## Rules everything hangs on
- 60 fps at 3440 by 1440 on RX 6700, never under 30; median 16.7, worst 25, ceiling 33.3 ms. 8.1.x are Unreal budgets, 8.11 the browser's, "which the one-shot and the loops build first".
- Deterministic: fixed 1/60 s step (max 5 a frame, cab 120), same outcome at 30, 60, 144 fps; same save and acts give same world within a version; across versions a changed rule acts forward only, agreed terms kept.
- Reply within 2 s, later becomes written line; game plays whole offline and with the voice helper absent; key never shipped.
- Content guard by meaning (R21); written line of same act replaces a failed one.
- Nothing leaves the PC without a yes; AI notice before first typed line.
- Accessibility and assists change presentation only (G24).

## Counts
Six content-rule sites; 300-line red team (50 read) plus 50 lines per ceiling; 50 planted false denials; 30 newcomer questions per person; 5 cast voices, 9 uncast; 8 manual slots, 3 autosaves plus one per act; 5 audio sliders; 4 subtitle options; 50 forced crashes; 100 saves killed; 100 alt-tabs, 50 resizes; 40 colour frames; browser budgets: draws 1,000, triangles 1.5 million, logic median 1 ms and p99.9 4 ms, town step 2 ms, title 5 s, control 20 s, load week 7 in 5 s, memory 1 GB, save under 200,000 characters. Prototype today: 38 people (28 named), save 24,000 to 32,000 characters.

## Most leaned on
8.11.3 (saves), 8.12.2 (talk flow), 8.8 (guards), 8.11.1 (budgets), G24/G12 rules, FOUNDATION B.4/B.5/B.8.

## How parts work together
- Line flow: page sends line over one WebSocket on 127.0.0.1; helper runs talk program (content gate, claim check) and Pocket; subtitle only with audio; clock stops during talk.
- The Core alone chooses what the wording model is given (first values: cached part at least 4,096 tokens, rest at most 1,500; last 8 exchanges, up to 12 holdings); a model sentence never writes memory.
- Delay budget to 2.0 s: page to helper 0.02, first sentence 1.00, claim check 0.30, Pocket 0.20, sound card 0.10, margin 0.38.
- Layers and save: saves hold data versions, ids, only changes from build data; stand-in table for removed things.
- Stage: 8.12.2 not built in stage 1 cloud build (typed lines take written path, no model call); built with local helper after stage 3.

## AAA bar
XAG 101 to 121 and GAG for accessibility; RDR2 PC options; ICO; GTA VI as settings lead.

## Contradictions
- 8.6.1 and 5.6.3 allow live within 2 s while 8.12.2 says stage 1 has no model call.
- 8.12.2 "the clock stops during talk" against RT2-20's 15 game seconds an exchange and moving talk.
- 8.11.3 autosave every 75 s against 7.8's autosave after every deed.
- 8.11.1 "one-shot" wording against 9.14's three stages.
- 8.12.2 names no thinking sound; 8.12.2 standard mentions 2.02 s Unreal miss.

## Browser and Unreal
8.1.x "Unreal-only" (outside); 8.11 browser only; 9.13.1 pure rule pieces port to Unreal; helper is the same program in both ("nothing browser-only"). Browser-to-talk-service route is a gap. A published page may not reach a local program: first test.
