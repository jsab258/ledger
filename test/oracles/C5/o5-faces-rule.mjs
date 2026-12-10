// C5-O5's rule on a world_faces row (amended 10 Dec 2026, hb-20261210-0644-verify, the builder's flag B-109).
// Source: 5.12.9 item 12 ("Lettering in the world uses period faces from dated photographs, from fonts on the
// licence allowlist (5.12.5)"); production/research/asset-plan/4-SIGNAGE-AND-WEAR.md A2, the table "1990 letter it
// stands in for" (each OFL face beside the 1990 letter it stands in for, its licence read in Google's fonts
// repository), and its line "Use photographs dated 1986 to 1992 for any sign"; licence allowlist items 7 and 14.
// A row passes when its face stands in for a 1990 letter the research names and the face is among that letter's
// fonts there (stands_in_for names the letter; family is in its row), and its licence is allowlisted. The dated
// photograph the letter is matched to is either named (photo, photo_date 1986 to 1992) or owed (photo_owed, a
// sentence): an owed photograph is owed art, listed in the oracle's record, not a fail; a named one with a date
// outside the window, or a row with neither, fails.
export const LETTERS = [
  { letter: 'classical roman, gilt or signwritten', key: /classical roman/i, fonts: ['Marcellus SC', 'Libre Caslon Display', 'Playfair Display', 'Libre Bodoni', 'Old Standard', 'Old Standard TT'] },
  { letter: "Egyptian and slab (signwriters' block letters)", key: /slab|egyptian/i, fonts: ['Alfa Slab One', 'Zilla Slab', 'Coustard'] },
  { letter: 'Cooper Black, Souvenir, Windsor (1970s and 80s refits)', key: /cooper|souvenir|windsor/i, fonts: ['Fraunces', 'Bagel Fat One'] },
  { letter: 'Helvetica and Arial (Perspex box signs, vinyl)', key: /helvetica|arial|perspex/i, fonts: ['Arimo', 'Inter', 'Archivo', 'Hanken Grotesk', 'Work Sans'] },
  { letter: 'Futura and Avant Garde', key: /futura|avant garde/i, fonts: ['Jost', 'Questrial'] },
  { letter: 'Eurostile', key: /eurostile/i, fonts: ['Michroma'] },
  { letter: 'condensed gothic capitals (news bills, gig bills)', key: /condensed gothic/i, fonts: ['League Gothic', 'Oswald', 'Anton', 'Bebas Neue'] },
  { letter: 'blackletter masthead', key: /blackletter/i, fonts: ['UnifrakturMaguntia'] },
  { letter: 'scripts', key: /script/i, fonts: ['Yesteryear', 'Lobster', 'Pacifico', 'Damion', 'Mr Dafoe'] },
  { letter: 'typewriter', key: /typewriter/i, fonts: ['Courier Prime', 'Special Elite'] },
  { letter: 'stencil', key: /stencil/i, fonts: ['Stardos Stencil', 'Black Ops One'] },
  { letter: 'hand-marked tickets and bills', key: /hand[- ]marked/i, fonts: ['Caveat Brush', 'Kalam', 'Gochi Hand'] },
  { letter: 'spray and graffiti (seed only)', key: /spray|graffiti/i, fonts: ['Sedgwick Ave Display', 'Rubik Spray Paint'] },
];
// Special Elite (Apache 2.0, allowlist item 14, the browser prototype only) stands in for the typewriter letter.
export function faceRow(f) {
  const misses = [], owed = [];
  const fam = String(f.family || '');
  if (!fam) misses.push(`world_faces ${JSON.stringify(f).slice(0, 80)}: family owed`);
  const said = String(f.stands_in_for || f.letter || '');
  const rows = LETTERS.filter((r) => r.key.test(said));
  if (!said) misses.push(`world_faces ${fam}: stands_in_for owed (the 1990 letter it stands in for, 4-SIGNAGE-AND-WEAR.md A2)`);
  else if (!rows.length) misses.push(`world_faces ${fam}: stands_in_for "${said.slice(0, 60)}" names no 1990 letter of 4-SIGNAGE-AND-WEAR.md A2`);
  else if (!rows.some((r) => r.fonts.some((x) => x.toLowerCase() === fam.toLowerCase()))) misses.push(`world_faces ${fam}: not among the fonts the research gives for "${rows[0].letter}"`);
  if (f.photo) {
    const y = parseInt(String(f.photo_date || '').slice(0, 4), 10);
    if (!(y >= 1986 && y <= 1992)) misses.push(`world_faces ${fam}: photo_date ${f.photo_date} not 1986 to 1992`);
  } else if (typeof f.photo_owed === 'string' && f.photo_owed.trim()) owed.push(`${fam}: dated photograph owed (${f.photo_owed.trim().slice(0, 100)})`);
  else misses.push(`world_faces ${fam}: neither a dated photograph (photo, photo_date) nor photo_owed`);
  if (!(f.licence === 'OFL 1.1' || (f.licence === 'Apache 2.0' && /special elite/i.test(fam)))) misses.push(`world_faces ${fam}: licence ${f.licence} not on the allowlist`);
  return { misses, owed };
}
