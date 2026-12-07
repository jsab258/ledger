# harness/

Everything that judges the stage 1 game (BUILD-METHOD 4.12). Built by the harness author in phase 0,
frozen: the read-only guard rejects any builder change here; only a verifier amends it, with an audit line.

- ready-start.json: the ready-made start's files by size and SHA-256 (tools/lane/build/ready_start.py check).
- door-contract.schema.json: the only door calls and the shape of every answer; no world positions,
  holdings, card states, scores or Core records.
- door-record.mjs: drivers, oracles and bots call the door only through this; it logs every output.
- reads/reads.js: the harness's own screen() and mix(), injected before the game loads (installReads in
  door-record.mjs): words from the page as drawn (only visible elements marked data-door), people from the
  skinned meshes the renderer was really handed (head bone projected through the real camera; facesCamera
  from the head bone's own axis), the black-frame share from a 64 by 36 read-back, and sounds measured on
  the Web Audio graph at the last node carrying each sound alone (heard only above -60 dB, heardMs unbroken).
  The game's part: __ledgerReads.attach(renderer) once, and source.ledgerSound = 'name' on each sound.
  The recorder never asks the game's door for screen or mix. Test: node harness/tests/reads_test.mjs OUT.
- door_check.py: checks door logs and screen logs against the contract (--selftest plants eight faults).
- fixtures/, tests/: the clean logs and the checks' own tests.
