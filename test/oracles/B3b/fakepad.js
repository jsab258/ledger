// B3b O9: a pad as the browser's own gamepad list reports it (the standard layout: 16 buttons, four axes), with the id a
// real pad gives, so the game's one input layer reads it exactly as it reads his DualSense in Chrome or Edge.
// window.__fakePad.connect(id) plugs it in; .buttons[i].pressed / .value and .axes[] are set by the oracle.
(() => {
  const pad = {
    id: '', index: 0, connected: false, mapping: 'standard', timestamp: 0,
    buttons: Array.from({ length: 16 }, () => ({ pressed: false, touched: false, value: 0 })),
    axes: [0, 0, 0, 0],
    connect(id) { this.id = id; this.connected = true; },
  };
  window.__fakePad = pad;
  const orig = navigator.getGamepads ? navigator.getGamepads.bind(navigator) : () => [];
  Object.defineProperty(navigator, 'getGamepads', { configurable: true, value: () => (pad.connected ? [pad, null, null, null] : orig()) });
})();
