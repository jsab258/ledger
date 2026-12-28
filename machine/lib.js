// What every movement is made from, opened once: the recordings, a body's measures, how joints go together, how real people move.
import { openPrior } from './bend.js';
export const opened = (C, prior, real, dims) => ({ C, dims, prior: openPrior(prior), real });
