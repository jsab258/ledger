// pictures for the stuffs: tiles repeat, sheets do not
import * as THREE from './three.module.min.js';
const cache = {};
export async function picture(r, url, repeat = false, aniso = 8) {
  if (cache[url]) return cache[url]; const b = await (await fetch(url)).blob(); const im = await createImageBitmap(b, { colorSpaceConversion: 'none', premultiplyAlpha: 'none', imageOrientation: 'none' }); const t = new THREE.Texture(im); t.format = THREE.RGBAFormat; t.type = THREE.UnsignedByteType; t.colorSpace = THREE.NoColorSpace; t.flipY = false; t.wrapS = t.wrapT = repeat ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.generateMipmaps = true; t.anisotropy = Math.min(aniso, r.capabilities.getMaxAnisotropy()); t.needsUpdate = true; return cache[url] = t;
}
