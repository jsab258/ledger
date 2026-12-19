// LEDGER. How the town watches, the Design notes and the opening letter.
import { G, day, hour } from './state.js';
import { money, hhmm, esc, cap } from './util.js';
import { loudness } from './gossip.js';

import { DATE } from './ui.js';
import { low, real, her, how } from './ledger_screen.js';

// ---------- paper panels ----------
export const pauseHTML =
  () => `<h1>Mickey's Cars</h1><p>Paused.</p><div class="row" style="flex-direction:column;align-items:flex-start">
  <button class="btn" data-act="back" data-focus="1">Resume</button><button class="btn alt" data-act="ledger">The Ledger</button><button class="btn alt" data-act="saves" data-arg="save">Save game</button><button class="btn alt" data-act="saves" data-arg="load">Load game</button><button class="btn alt" data-act="settings">Settings</button><button class="btn alt" data-act="reading">How things stand</button>
  <button class="btn alt" data-act="reportline">Report the last line heard</button><button class="btn alt" data-act="credits">Credits</button><button class="btn alt" data-act="totitle">Save and quit to the title</button></div><p id="saved"></p>`;

export const creditsHTML =
  () => `<h1>Credits</h1><p>LEDGER is Jafar Sabadia's game. This browser prototype was built in one sitting by Claude as a design testbed for the core loop.</p>
  <h2>People and motion</h2><ul><li>Bodies, faces, eyes and hair: Universal Base Characters by Quaternius, CC0 1.0 (public domain).</li><li>Animation: Universal Animation Library by Quaternius, CC0 1.0.</li><li>The 1990 clothes, hats and glasses are cut from those bodies in the page and skinned to the same skeleton.</li></ul>
  <h2>Surfaces</h2><ul><li>Cobblestone setts, rock tile floor, weathered planks, plaster and dressed stone: Poly Haven, CC0 1.0, 1024 pixel colour and normal maps.</li><li>Brick, slate, signs, windows, vehicles, the sky, the water and every sound are made in the page.</li></ul>
  <h2>Libraries and type</h2><ul><li>three.js r187, MIT licence, the three.js authors.</li><li>Typefaces served by Google Fonts under the SIL Open Font Licence: Oswald, Playfair Display, Courier Prime, Special Elite, Alfa Slab One, Fredoka, Yellowtail, Patrick Hand, UnifrakturCook.</li></ul>
  <h2>Voices</h2><p>When you talk freely, replies are written live by Claude through this page, on your own Claude account. The game decides what people know and what your words do.</p><div class="row"><button class="btn" data-act="back">Back</button></div>`;

export const introLetter = `Mickey's Cars, Quay Street, Meridian.\n\nMr Nowak,\n\nYour uncle Michael Suddaby died on the 24th of September. The funeral was the Friday. I am sorry you were not found in time.\n\nHe has left you the office and what goes with it. Come when you can.\n\nS. Dunn (Mrs), bookkeeper`;
