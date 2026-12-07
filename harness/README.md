# harness/

Everything that judges the stage 1 game (BUILD-METHOD 4.12). Built by the harness author in phase 0,
frozen: the read-only guard rejects any builder change here; only a verifier amends it, with an audit line.

- ready-start.json: the ready-made start's files by size and SHA-256 (tools/lane/build/ready_start.py check).
- door-contract.schema.json: the only door calls and the shape of every answer; no world positions,
  holdings, card states, scores or Core records.
- door-record.mjs: drivers, oracles and bots call the door only through this; it logs every output.
- door_check.py: checks door logs and screen logs against the contract (--selftest plants eight faults).
- fixtures/, tests/: the clean logs and the checks' own tests.
