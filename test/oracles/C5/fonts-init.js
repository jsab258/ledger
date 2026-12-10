// C5-O5's page hook (an init script; read-only to the builder). It records the font asked for each time text is
// drawn on a 2D canvas that is not in the page (a texture canvas: signs, plates, notices), so the oracle can name the
// faces the world's lettering uses. Interface text is the page's own (AX-01) and is not counted.
(function () {
  const used = (window.__c5Faces = new Map());
  const note = (ctx, text) => {
    try {
      const c = ctx.canvas;
      if (c && typeof c.isConnected === 'boolean' && c.isConnected) return;
      const f = String(ctx.font || '');
      const m = f.match(/(?:\d+(?:\.\d+)?px)\s+(.+)$/);
      const fam = m ? m[1].split(',')[0].trim().replace(/^["']|["']$/g, '') : f;
      const r = used.get(fam) || { family: fam, font: f, texts: [] };
      if (r.texts.length < 4) r.texts.push(String(text).slice(0, 30));
      used.set(fam, r);
    } catch (e) {}
  };
  for (const P of [window.CanvasRenderingContext2D, window.OffscreenCanvasRenderingContext2D]) {
    if (!P) continue;
    for (const k of ['fillText', 'strokeText']) {
      const o = P.prototype[k];
      P.prototype[k] = function (t, ...a) { note(this, t); return o.call(this, t, ...a); };
    }
  }
})();
