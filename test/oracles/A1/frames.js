// A1's frame recorder for O9 to O11 (the A1 oracle hardening, harness_due before A2). Written by the verifier
// hb-20261208-1443-verify. Read-only to the builder.
// Installed before the game loads, it registers its own animation-frame callback first, so in every frame it runs
// before the game's loop. At the first frame where the step function at monitor-paths.json "step" (LEDGER.step)
// exists it wraps it with a counter, so every logic step, by the door's tick or by the frame loop, is counted where
// it happens, never by asking the game. Each frame it notes the count and the frame's time: the difference between
// two frames' counts is the steps the game ran in the frame between them. It also notes whether any door call
// was made before a step ran (O11: a page must start by itself, with no door call).
// The game never sees this object; the oracles read it from the page.
(function () {
  const raf = window.requestAnimationFrame && window.requestAnimationFrame.bind(window);
  if (!raf) return;
  const F = (window.__a1Frames = { steps: 0, wrapped: false, wrappedAt: null, firstStepAt: null, doorCalls: 0, firstDoorAt: null, counts: [], times: [] });
  function wrap() {
    const L = window.LEDGER;
    if (!L || typeof L.step !== 'function' || F.wrapped) return;
    const fn = L.step;
    L.step = function () {
      F.steps++;
      if (F.firstStepAt === null) F.firstStepAt = performance.now();
      return fn.apply(this, arguments);
    };
    F.wrapped = true;
    F.wrappedAt = performance.now();
    // the door's calls are counted as they come (O11 asks that nothing ran because a driver asked it to)
    const d = L.door;
    if (d && typeof d === 'object') {
      for (const k of Object.keys(d)) {
        if (typeof d[k] !== 'function') continue;
        const f = d[k];
        try {
          d[k] = function () {
            F.doorCalls++;
            if (F.firstDoorAt === null) F.firstDoorAt = performance.now();
            return f.apply(this, arguments);
          };
        } catch (e) { /* a frozen door: its calls are not counted */ }
      }
    }
  }
  function tick(now) {
    wrap();
    if (F.wrapped) {
      F.counts.push(F.steps);
      F.times.push(now);
      if (F.counts.length > 20000) { F.counts.splice(0, 10000); F.times.splice(0, 10000); }
    }
    raf(tick);
  }
  raf(tick);
})();
