// C6-O2 At wetness 1 wet asphalt reads 0.07 to 0.08 and wet flags 0.13 to 0.22.
// Source: STAGE-1-PROMPT 5 C6 Finish "at wetness 1 wet asphalt reads 0.07 to 0.08 and wet flags 0.13 to 0.22"; 5.3.2
// prior research ("measured reflectances: wet asphalt albedo 0.07 to 0.08, wet flags 0.13 to 0.22"); 5.12.1 ("Asphalt
// road, paving flags and kerbstone: LEDGER data wins (light-weather.json wet_street_table). At wetness 1 the colour
// falls to 0.72 of dry for asphalt and 0.57 for paving and kerb, so darkening is 0.28 and 0.43"; "Wet colour: ... the
// colour is darkened by (1 - darkening x wet)"); data/light-weather.json weather.wet_street_table, row
// wet_street_rain (wetness 1).
// Expected, each seed, in play by day: LEDGER.wet({weather: 'rain', wetness: 1}) and, after 4 steps, wet().wetness 1
// (within 0.01) and weather rain. For each drawn outdoor material of kind asphalt, paving and kerbstone (found in the
// scene by the uuids wet() lists): the oracle measures its dry albedo itself from the material's own colour (linear)
// times the mean of its colour map (each texel decoded from sRGB to linear, Rec. 709 luminance, read at 64 by 64), and
// takes its wet factor as 1 - wetRow darkening x 1. The wet factor equals wet_street_table's albedo share (asphalt
// 0.72, paving and kerbstone 0.57) within 0.01; asphalt's wet albedo (dry x factor) lies in 0.07 to 0.08 and every
// paving material's in 0.13 to 0.22 (kerbstone: the factor only, the Finish names no figure for it).
// Planted faults (calibration): asphalt darkening 0.45 (the note's row, not LEDGER's); a flag texture at dry albedo 0.5.
import { distOf, SEEDS, guarded, report, openInPlay, standAt, OUTDOOR_STANDS, wetRead, wetSet, OWED, RAIN_ROW } from './c6lib.mjs';
const NAME = 'C6-O2 wet asphalt 0.07 to 0.08, wet flags 0.13 to 0.22';
const SOURCE = 'STAGE-1-PROMPT 5 C6 Finish; 5.3.2 prior research (wet asphalt 0.07 to 0.08, wet flags 0.13 to 0.22); 5.12.1 (darkening 0.28 and 0.43 from wet_street_table); light-weather.json wet_street_rain';
const RANGE = { asphalt: [0.07, 0.08], paving: [0.13, 0.22] };
const SHARE = { asphalt: RAIN_ROW.albedo_share_of_dry.asphalt, paving: RAIN_ROW.albedo_share_of_dry.paving, kerbstone: RAIN_ROW.albedo_share_of_dry.kerbstone };
await guarded(NAME, SOURCE, async () => {
  const dist = distOf(process.argv);
  const misses = [], measured = {};
  for (const seed of SEEDS) {
    const g = await openInPlay(dist, seed, 'o2');
    try {
      await standAt(g, OUTDOOR_STANDS[1]);
      if ((await wetRead(g.page)) === null) { misses.push(`${seed}: ${OWED}`); continue; }
      await wetSet(g.page, { weather: 'rain', wetness: 1 });
      await g.door.tick({ steps: 4 });
      const w = await wetRead(g.page);
      if (!(Math.abs(w.wetness - 1) <= 0.01) || w.weather !== 'rain') misses.push(`${seed}: after wet({weather: 'rain', wetness: 1}) the read says ${w.weather} at ${w.wetness}`);
      const want = (w.materials || []).filter((m) => m.outdoor && ['asphalt', 'paving', 'kerbstone'].includes(m.kind));
      const albedo = await g.page.evaluate((uuids) => {
        const found = {}, scene = window.LEDGER.scene;
        scene.traverse((o) => { if (o.isMesh) for (const m of Array.isArray(o.material) ? o.material : [o.material]) if (m && uuids.includes(m.uuid)) found[m.uuid] = m; });
        const lin = (v) => (v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4));
        const out = {};
        for (const [id, m] of Object.entries(found)) {
          const col = m.color ? 0.2126 * m.color.r + 0.7152 * m.color.g + 0.0722 * m.color.b : 1;
          let tex = 1, how = 'no map';
          const img = m.map && m.map.image;
          if (img && (img.width || img.videoWidth)) {
            const c = new OffscreenCanvas(64, 64), x = c.getContext('2d'); x.drawImage(img, 0, 0, 64, 64);
            const d = x.getImageData(0, 0, 64, 64).data; let s = 0;
            for (let i = 0; i < d.length; i += 4) s += 0.2126 * lin(d[i] / 255) + 0.7152 * lin(d[i + 1] / 255) + 0.0722 * lin(d[i + 2] / 255);
            tex = s / (d.length / 4); how = 'map';
          } else if (m.map) how = 'map not readable';
          out[id] = { dry: col * tex, col, tex, how };
        }
        return out;
      }, want.map((m) => m.uuid));
      const rows = [];
      for (const m of want) {
        const a = albedo[m.uuid];
        if (!a) { misses.push(`${seed}: listed ${m.kind} ${m.name || m.uuid} not drawn`); continue; }
        if (a.how === 'map not readable') misses.push(`${seed}: ${m.kind} ${m.name || m.uuid}: its colour map cannot be read back`);
        const r = m.wetRow, factor = Array.isArray(r) && Number.isFinite(r[0]) ? 1 - r[0] : null, wet = factor === null ? null : a.dry * factor;
        rows.push({ kind: m.kind, name: m.name || m.uuid, dry: +a.dry.toFixed(4), factor, wet: wet === null ? null : +wet.toFixed(4) });
        if (factor === null) { misses.push(`${seed}: ${m.kind} ${m.name || m.uuid} has no wet row`); continue; }
        if (Math.abs(factor - SHARE[m.kind]) > 0.01) misses.push(`${seed}: ${m.kind} ${m.name || m.uuid} wet factor ${factor.toFixed(3)}, wet_street_table ${SHARE[m.kind]}`);
        const rg = RANGE[m.kind];
        if (rg && !(wet >= rg[0] && wet <= rg[1])) misses.push(`${seed}: ${m.kind} ${m.name || m.uuid} wet albedo ${wet.toFixed(4)} (dry ${a.dry.toFixed(4)} x ${factor.toFixed(3)}), outside ${rg[0]} to ${rg[1]}`);
      }
      for (const k of ['asphalt', 'paving']) if (!want.some((m) => m.kind === k)) misses.push(`${seed}: no outdoor ${k} listed`);
      measured[seed] = rows;
    } finally { await g.close(); }
  }
  report(NAME, SOURCE, misses.length === 0, { misses: misses.slice(0, 40), measured, share: SHARE, range: RANGE });
});
