// Where A1's oracles write their door logs (harness/door_check.py reads them at verification, 4.5 point 5).
import { tmpdir } from 'node:os';
import { join } from 'node:path';
export const LOGS = process.env.A1_LOG_DIR || join(tmpdir(), 'ledger-oracles-A1');
