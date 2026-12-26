// The three lights. key.pos in metres from the middle of his chest; he looks along +z. The surroundings are our own quayside (build/quay.py).
export const LIGHTS = [
  { name: 'low sun', file: 'low-sun.bin', back: 'low-sun.webp', backGamma: 2.6, backGain: 5.5, sky: 1, exposure: .92, contrast: 1.16, saturation: 1.08, key: { pos: [-22, 6.8, 18], colour: [5.2, 3.43, 1.92], angle: .010 } },
  { name: 'grey shade', file: 'grey-shade.bin', back: 'grey-shade.webp', backGamma: 2.6, backGain: 1.7, sky: 1, exposure: 1.25, contrast: 1.22, saturation: 1.10, key: null },
  { name: 'street lamp', file: 'street-lamp.bin', back: 'street-lamp.webp', backGamma: 2.6, backGain: 9, sky: 1, exposure: 2.1, contrast: 1.16, saturation: .92, key: { pos: [-2.1, 3.27, 2.4], colour: [.92, .55, .25], angle: .035 } },
];
