// Where A2's oracles write their door logs and scratch builds (harness/door_check.py reads the logs at verification).
import { tmpdir } from 'node:os';
import { join } from 'node:path';
export const LOGS = process.env.A2_LOG_DIR || join(tmpdir(), 'ledger-oracles-A2');
