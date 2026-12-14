// ---------------------------------------------------------------------------------------------------------
// The picture: sky, light, soft shadows, the two mirrors (road and harbour), rain, and the post chain
// (contact shadow, air, bloom, exposure, tone map, grade), drawn a few times with the lens nudged a part of a
// pixel each time and averaged, so the still is clean.
// ---------------------------------------------------------------------------------------------------------
const FS_VERT = /* glsl */`varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`;
const GLSL_SKY = /* glsl */`
precision highp float;
varying vec3 vDir; uniform vec3 uSunDir, uSunCol; uniform float uBright, uEnv; uniform sampler2D tNoise;
float n2(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return texture2D(tNoise, (i + f + 0.5) / 256.0).r; }
float fbm3(vec2 p){ return n2(p) * 0.57 + n2(p * 2.07 + 13.0) * 0.29 + n2(p * 4.3 + 31.0) * 0.14; }
float fbm5(vec2 p){ return n2(p) * 0.5 + n2(p * 2.03 + 17.0) * 0.25 + n2(p * 4.1 + 5.0) * 0.125 + n2(p * 8.3 + 9.0) * 0.0625 + n2(p * 16.7 + 3.0) * 0.0625; }
void main(){
  vec3 d = normalize(vDir); float h = max(d.y, 0.0), mu = dot(d, uSunDir), s = max(mu, 0.0);
  float ts = clamp(dot(normalize(d.xz + vec2(1e-5)), normalize(uSunDir.xz)) * 0.5 + 0.5, 0.0, 1.0);   // 1 on the sun's side of the sky
  // the cloud layer, laid on a flat ceiling so it crowds toward the horizon
  vec2 q = d.xz / (h + 0.2) * vec2(0.62, 0.8) + vec2(3.1, 7.7);
  float warp = fbm3(q * 0.45 + 4.0); vec2 qq = q + (warp - 0.5) * 1.3;
  float dens = fbm5(qq), big = n2(q * 0.2 + 9.0), body = dens * 0.72 + big * 0.36;
  float ridg = 1.0 - abs(2.0 * fbm3(qq * 2.3 + 5.0) - 1.0); body += (ridg - 0.6) * 0.05 * smoothstep(0.08, 0.4, h);
  vec2 sd = normalize(uSunDir.xz); float relief = clamp((dens - fbm5(qq + sd * 0.2)) * 4.0 + 0.5, 0.0, 1.0);
  // ---- the grey day: a whole deck, bright overhead and where the sun sits behind it, dark in its bellies ----
  float cie = (1.0 + 2.0 * h) / 3.0;
  float belly = smoothstep(0.4, 0.66, body);
  vec3 grey = vec3(0.84, 0.88, 0.94) * (0.6 + 0.78 * cie) * (1.0 - 0.5 * belly) * (0.74 + 0.52 * relief);
  grey *= 1.0 + 0.22 * smoothstep(0.34, 0.2, body);                                   // thin places in the deck let more light through
  grey += vec3(1.0, 0.97, 0.9) * (pow(s, 5.0) * 0.22 + pow(s, 28.0) * 0.3) * (1.0 - 0.5 * belly);
  float veil = smoothstep(0.55, 0.8, fbm3(vec2(d.x * 3.0 + d.z * 1.7 + h * 2.2, h * 9.0) + 21.0)) * exp(-h * 9.0);   // rain hanging in sheets, low down
  grey = mix(grey, vec3(0.5, 0.54, 0.6), veil * 0.5);
  grey = mix(grey, vec3(0.60, 0.64, 0.69) * 1.0, exp(-h * 9.0) * 0.8);
  // ---- the bright spell: the rain going off on the far side as a dark bank, broken cloud above, clear low toward the sun ----
  vec3 clearC = mix(vec3(0.62, 0.78, 1.0), vec3(0.2, 0.38, 0.78), smoothstep(0.0, 0.55, h)) * 0.95;
  clearC = mix(clearC, vec3(1.25, 1.1, 0.88), pow(ts, 3.0) * exp(-h * 5.0) * 0.8);
  clearC += uSunCol * 0.11 * (pow(s, 8.0) * 0.5 + pow(s, 64.0) * 1.6 + pow(s, 600.0) * 6.0);
  float bias = mix(0.13, -0.07, pow(ts, 1.4));
  float cov = smoothstep(0.42, 0.6, body + bias);
  float bank = smoothstep(0.42, 0.06, h + (dens - 0.5) * 0.16) * pow(1.0 - ts, 1.3);    // the departing rain, a wall of it
  cov = max(cov, bank * 0.97);
  float thick = smoothstep(0.45, 0.8, body + bias + bank * 0.4);
  vec3 shade = mix(vec3(0.42, 0.45, 0.52), vec3(0.14, 0.16, 0.2), thick);            // slate undersides
  vec3 litC = vec3(1.9, 1.74, 1.5) * (0.25 + 0.75 * relief) * mix(1.0, 0.5, thick);    // tops and edges the low sun reaches
  float front = mix(0.75, 0.2, ts);                                                    // cloud away from the sun is lit on the face we see
  vec3 cloudC = mix(shade, litC, clamp(front * (0.35 + 0.9 * relief) * (1.0 - 0.75 * bank), 0.0, 1.0));
  cloudC += uSunCol * 0.2 * cov * (1.0 - cov) * 4.0 * pow(ts, 3.0) * (0.3 + pow(s, 6.0) * 2.0); // burning edges near the sun
  cloudC = mix(cloudC, shade * 0.85, bank * 0.8);
  vec3 hc = mix(vec3(0.42, 0.47, 0.55), vec3(1.1, 0.98, 0.8), pow(ts, 2.0));
  cloudC = mix(cloudC, hc * 0.6 + cloudC * 0.4, exp(-h * 12.0) * (1.0 - bank * 0.6));
  vec3 bright = mix(clearC, cloudC, cov);
  float disc = smoothstep(0.99990, 0.99996, mu); bright += uSunCol * disc * 60.0 * (1.0 - cov * 0.9) * (1.0 - uEnv);
  vec3 col = mix(grey, bright, uBright);
  if (d.y < 0.0) { vec3 low = mix(vec3(0.13, 0.14, 0.15), vec3(0.16, 0.15, 0.13), uBright); col = mix(col, low, smoothstep(0.0, 0.25, -d.y)); }
  col = mix(col, min(col, vec3(5.0)), uEnv);
  gl_FragColor = vec4(max(col, vec3(0.0)), 1.0);
}`;
const GLSL_POSTLIB = /* glsl */`
precision highp float; varying vec2 vUv;
float IGN(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
float luma(vec3 c){ return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
`;
const GLSL_VPOS = /* glsl */`uniform sampler2D tDepth; uniform mat4 uProjInv;
vec3 vpos(vec2 uv){ float d = texture2D(tDepth, uv).x; vec4 v = uProjInv * vec4(uv * 2.0 - 1.0, d * 2.0 - 1.0, 1.0); return v.xyz / v.w; }`;
// contact shadow from depth: twelve taps on a three-turn spiral
const GLSL_AO = GLSL_POSTLIB + GLSL_VPOS + /* glsl */`
uniform mat4 uProj; uniform vec2 uRes; uniform float uFrame;
void main(){
  vec3 p = vpos(vUv); float z = -p.z; if (z > 140.0) { gl_FragColor = vec4(1.0, z, 0.0, 1.0); return; }
  vec2 px = 1.0 / uRes;
  vec3 dx = vpos(vUv + vec2(px.x, 0.0)) - p, dx2 = p - vpos(vUv - vec2(px.x, 0.0)), dy = vpos(vUv + vec2(0.0, px.y)) - p, dy2 = p - vpos(vUv - vec2(0.0, px.y));
  if (abs(dx2.z) < abs(dx.z)) dx = dx2; if (abs(dy2.z) < abs(dy.z)) dy = dy2;
  vec3 n = normalize(cross(dx, dy));
  float R = 0.9 * (0.6 + 0.4 * clamp(z / 12.0, 0.0, 1.0)), ruv = R * uProj[1][1] * 0.5 / z, phi = IGN(gl_FragCoord.xy + uFrame * 7.31) * 6.2831853, occ = 0.0;
  for (int i = 0; i < 12; i++) {
    float t = (float(i) + 0.5) / 12.0, a = t * 18.85 + phi; vec2 o = vec2(cos(a), sin(a)) * sqrt(t) * ruv * vec2(uRes.y / uRes.x, 1.0);
    vec3 v = vpos(vUv + o) - p; float vv = dot(v, v), vn = dot(v, n) - (0.015 + 0.004 * z), f = max(R * R - vv, 0.0);
    occ += f * f * f * max(vn, 0.0) / (vv + 0.01);
  }
  float ao = max(0.0, 1.0 - occ * 5.0 * 1.6 / (pow(R, 6.0) * 12.0));
  ao = mix(ao, 1.0, smoothstep(70.0, 140.0, z));
  gl_FragColor = vec4(ao, z, 0.0, 1.0);
}`;
const GLSL_BLUR = GLSL_POSTLIB + /* glsl */`
uniform sampler2D tSrc; uniform vec2 uDir; uniform float uTol;
void main(){
  vec4 c = texture2D(tSrc, vUv); float z = c.g, ws = 1.0; vec4 s = c;
  for (int i = 1; i <= 3; i++) for (int k = -1; k <= 1; k += 2) { vec4 t = texture2D(tSrc, vUv + uDir * float(i * k) * 1.4); float w = exp(-float(i * i) * 0.22) / (1.0 + abs(t.g - z) / (uTol * z + 0.02)); s += t * w; ws += w; }
  gl_FragColor = vec4((s / ws).r, z, (s / ws).ba);
}`;
// air: a march from the eye that asks the shadow map at each step, so shadowed air is dark and lit air glows
const GLSL_VOL = GLSL_POSTLIB + GLSL_VPOS + /* glsl */`
#include <packing>
uniform sampler2D tShadow; uniform mat4 uViewInv, uShadowM; uniform vec3 uSunDir, uSunCol, uFogCol, uCamPos; uniform vec4 uVol; uniform float uFrame;
float hg(float mu, float g){ float g2 = g * g; return (1.0 - g2) / (12.566 * pow(1.0 + g2 - 2.0 * g * mu, 1.5)); }
void main(){
  vec3 vp = vpos(vUv); vec3 wp = (uViewInv * vec4(vp, 1.0)).xyz; vec3 rd = wp - uCamPos; float dist = length(rd); rd /= dist;
  float maxD = min(dist, uVol.y), mu = dot(rd, uSunDir), ph = min(hg(mu, 0.78) * 0.55 + hg(mu, 0.25) * 0.45, 1.15);
  float jit = IGN(gl_FragCoord.xy + uFrame * 3.71), T = 1.0, tPrev = 0.0; vec3 ins = vec3(0.0);
  for (int i = 0; i < 20; i++) {
    float f = (float(i) + jit) / 20.0, t = maxD * f * (0.35 + 0.65 * f), ds = t - tPrev; tPrev = t;
    vec3 p = uCamPos + rd * t; float dens = uVol.x * (0.30 + 0.70 * exp(-max(p.y, 0.0) / 5.5));
    vec4 sc = uShadowM * vec4(p, 1.0); sc.xyz /= sc.w; float lit = 1.0;
    if (sc.x > 0.0 && sc.x < 1.0 && sc.y > 0.0 && sc.y < 1.0 && sc.z < 1.0) lit = step(sc.z - 0.0015, unpackRGBAToDepth(texture2D(tShadow, sc.xy)));
    float nearW = mix(2.3, 0.55, smoothstep(4.0, 85.0, t));
    vec3 Li = uSunCol * ph * lit * uVol.w * nearW + uFogCol * (0.4 + 0.6 * lit);
    float a = dens * ds; ins += T * Li * a; T *= exp(-a);
  }
  if (dist > uVol.y) { float far = 1.0 - exp(-(min(dist, 1400.0) - uVol.y) * uVol.x * 0.45); ins += T * uFogCol * far; T *= 1.0 - far; }
  // never fog: the air may hide no more than its ceiling
  float op = 1.0 - T, capd = min(op, uVol.z); if (op > 1e-5) ins *= capd / op; T = 1.0 - capd;
  gl_FragColor = vec4(ins, T);
}`;
const GLSL_VBLUR = GLSL_POSTLIB + /* glsl */`
uniform sampler2D tSrc, tAO; uniform vec2 uDir;
void main(){
  vec4 c = texture2D(tSrc, vUv); float z = texture2D(tAO, vUv).g, ws = 1.0; vec4 s = c;
  for (int i = 1; i <= 3; i++) for (int k = -1; k <= 1; k += 2) { vec2 u = vUv + uDir * float(i * k) * 1.5; float w = exp(-float(i * i) * 0.2) / (1.0 + abs(texture2D(tAO, u).g - z) / (0.3 * z + 0.02)); s += texture2D(tSrc, u) * w; ws += w; }
  gl_FragColor = s / ws;
}`;
const GLSL_COMP = GLSL_POSTLIB + /* glsl */`
uniform sampler2D tScene, tAO, tVol; uniform float uExposure;
void main(){
  vec3 col = texture2D(tScene, vUv).rgb; float ao = texture2D(tAO, vUv).r; vec4 vol = texture2D(tVol, vUv);
  float lit = smoothstep(0.16, 0.85, luma(col) * uExposure), k = 0.95 * (1.0 - 0.8 * lit);
  col *= mix(vec3(1.0), vec3(ao) + (1.0 - ao) * vec3(0.0, 0.03, 0.07), k);
  col = col * vol.a + vol.rgb;
  gl_FragColor = vec4(col, 1.0);
}`;
const GLSL_DOWN = GLSL_POSTLIB + /* glsl */`
uniform sampler2D tSrc; uniform vec2 uPx; uniform float uFirst;
vec3 tap(vec2 o){ vec3 c = min(texture2D(tSrc, vUv + o * uPx).rgb, vec3(400.0)); return c; }
void main(){
  vec3 a = tap(vec2(-1.0, -1.0)), b = tap(vec2(1.0, -1.0)), c = tap(vec2(-1.0, 1.0)), d = tap(vec2(1.0, 1.0)), e = tap(vec2(0.0));
  vec3 f = tap(vec2(-2.0, 0.0)), g = tap(vec2(2.0, 0.0)), h = tap(vec2(0.0, -2.0)), i = tap(vec2(0.0, 2.0));
  if (uFirst > 0.5) { float wa = 1.0 / (1.0 + luma(a) * 0.08), wb = 1.0 / (1.0 + luma(b) * 0.08), wc = 1.0 / (1.0 + luma(c) * 0.08), wd = 1.0 / (1.0 + luma(d) * 0.08), we = 1.0 / (1.0 + luma(e) * 0.08);
    gl_FragColor = vec4((a * wa + b * wb + c * wc + d * wd + e * we * 2.0) / (wa + wb + wc + wd + we * 2.0), 1.0); return; }
  gl_FragColor = vec4((a + b + c + d) * 0.125 + e * 0.25 + (f + g + h + i) * 0.0625, 1.0);
}`;
const GLSL_UP = GLSL_POSTLIB + /* glsl */`
uniform sampler2D tSrc, tBase; uniform vec2 uPx; uniform float uMix;
void main(){
  vec3 s = vec3(0.0);
  s += texture2D(tSrc, vUv + vec2(-1.0, -1.0) * uPx).rgb + texture2D(tSrc, vUv + vec2(1.0, -1.0) * uPx).rgb + texture2D(tSrc, vUv + vec2(-1.0, 1.0) * uPx).rgb + texture2D(tSrc, vUv + vec2(1.0, 1.0) * uPx).rgb;
  s += 2.0 * (texture2D(tSrc, vUv + vec2(-1.0, 0.0) * uPx).rgb + texture2D(tSrc, vUv + vec2(1.0, 0.0) * uPx).rgb + texture2D(tSrc, vUv + vec2(0.0, -1.0) * uPx).rgb + texture2D(tSrc, vUv + vec2(0.0, 1.0) * uPx).rgb);
  s += 4.0 * texture2D(tSrc, vUv).rgb; s /= 16.0;
  gl_FragColor = vec4(mix(texture2D(tBase, vUv).rgb, s, uMix), 1.0);
}`;
// exposure, the tone map (ACES and AgX blended) and the grade for a grey British October, from the game's data
const GLSL_GRADE = GLSL_POSTLIB + /* glsl */`
uniform sampler2D tScene, tBloom; uniform float uExposure, uBloom, uSat, uContrast, uVig, uCA, uW; uniform vec3 uLift, uGamma, uGain, uWB;
vec3 fit(vec3 v){ vec3 a = v * (v + 0.0245786) - 0.000090537, b = v * (0.983729 * v + 0.4329510) + 0.238081; return a / b; }
vec3 aces(vec3 c){ const mat3 mi = mat3(0.59719, 0.07600, 0.02840, 0.35458, 0.90834, 0.13383, 0.04823, 0.01566, 0.83777); const mat3 mo = mat3(1.60475, -0.10208, -0.00327, -0.53108, 1.10813, -0.07276, -0.07367, -0.00605, 1.07602); return clamp(mo * fit(mi * c), 0.0, 1.0); }
vec3 agxc(vec3 x){ vec3 x2 = x * x, x4 = x2 * x2; return 15.5 * x4 * x2 - 40.14 * x4 * x + 31.96 * x4 - 6.868 * x2 * x + 0.4298 * x2 + 0.1191 * x - 0.00232; }
vec3 agx(vec3 c){ const mat3 mi = mat3(0.842479062253094, 0.0423282422610123, 0.0423756549057051, 0.0784335999999992, 0.878468636469772, 0.0784336, 0.0792237451477643, 0.0791661274605434, 0.879142973793104);
  const mat3 mo = mat3(1.19687900512017, -0.0528968517574562, -0.0529716355144438, -0.0980208811401368, 1.15190312990417, -0.0980434501171241, -0.0990297440797205, -0.0989611768448433, 1.15107367264116);
  c = mi * c; c = clamp((log2(max(c, vec3(1e-10))) + 12.47393) / 16.5, 0.0, 1.0); c = agxc(c); c = mo * c; return pow(max(c, vec3(0.0)), vec3(2.2)); }
vec3 src(vec2 uv){ return mix(texture2D(tScene, uv).rgb, texture2D(tBloom, uv).rgb, uBloom); }
void main(){
  vec2 c = vUv - 0.5; float r2 = dot(c, c);
  vec3 col = vec3(src(vUv - c * r2 * uCA * 0.16).r, src(vUv).g, src(vUv + c * r2 * uCA * 0.16).b);
  col *= uExposure * uWB;
  col = mix(aces(col * 1.3), agx(col), 0.25);
  // the grade, in display space: lift, gamma, gain; contrast about middle grey; the tone curve's rolled shoulder; saturation
  col = pow(max(col, vec3(0.0)), vec3(1.0 / 2.2));
  col = pow(max(col * uGain + uLift * (1.0 - col), vec3(0.0)), 1.0 / uGamma);
  col = (col - 0.45) * uContrast + 0.45;
  col = mix(col, col * col * (3.0 - 2.0 * col), 0.18); col = min(col, vec3(0.97) + (col - 0.97) * 0.3);
  float l = luma(col); col = mix(vec3(l), col, uSat);
  col *= 1.0 - uVig * smoothstep(0.12, 0.75, r2 * 1.6);
  gl_FragColor = vec4(max(col, vec3(0.0)) * uW, uW);
}`;
const GLSL_FINAL = GLSL_POSTLIB + /* glsl */`
uniform sampler2D tSrc; uniform vec2 uPx; uniform float uSharp, uGrain;
void main(){
  vec3 c = texture2D(tSrc, vUv).rgb, n = texture2D(tSrc, vUv + vec2(0.0, uPx.y)).rgb, s = texture2D(tSrc, vUv - vec2(0.0, uPx.y)).rgb, e = texture2D(tSrc, vUv + vec2(uPx.x, 0.0)).rgb, w = texture2D(tSrc, vUv - vec2(uPx.x, 0.0)).rgb;
  float lc = luma(c), mn = min(lc, min(min(luma(n), luma(s)), min(luma(e), luma(w)))), mx = max(lc, max(max(luma(n), luma(s)), max(luma(e), luma(w))));
  vec3 col = c + (c - (n + s + e + w) * 0.25) * uSharp * (1.0 - smoothstep(0.15, 0.45, mx - mn));
  float g = IGN(gl_FragCoord.xy * 1.7 + 11.0) - 0.5, l = luma(col); col += g * uGrain * (1.0 - 0.6 * smoothstep(0.5, 1.0, l)) * smoothstep(0.0, 0.08, l);
  col += (IGN(gl_FragCoord.xy + 3.0) - 0.5) / 255.0;
  gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}`;
const GLSL_RAIN_V = /* glsl */`
attribute vec4 aS; uniform vec3 uCam, uVel, uBox; uniform float uTime, uPix, uShare;
varying float vA; varying vec2 vQ; varying float vMu;
void main(){
  vec3 vel = uVel * (0.82 + 0.36 * aS.w); vec3 p = aS.xyz * uBox + vel * uTime;
  p = mod(p - uCam + uBox * 0.5, uBox) - uBox * 0.5 + uCam;
  vec3 dir = normalize(vel); float len = 0.034 * length(vel) * (0.7 + 0.6 * fract(aS.w * 7.13));
  vec3 toCam = uCam - p; float dist = length(toCam); toCam /= dist; vec3 side = normalize(cross(dir, toCam));
  float w0 = 0.0032, w = max(w0, dist * uPix * 0.75);
  vec3 wp = p + dir * (position.y * len) + side * (position.x * w);
  vec3 e = abs(p - uCam) / (uBox * 0.5);
  vA = (w0 / w) * smoothstep(0.7, 2.6, dist) * (1.0 - smoothstep(0.82, 1.0, max(e.x, max(e.y, e.z)))) * step(fract(aS.w * 3.77), uShare) * step(0.02, p.y);
  vQ = position.xy; vMu = dot(-toCam, vec3(0.0));
  gl_Position = projectionMatrix * viewMatrix * vec4(wp, 1.0);
}`;
const GLSL_RAIN_F = /* glsl */`
precision highp float; varying float vA; varying vec2 vQ; uniform vec3 uCol;
void main(){ float e = 1.0 - abs(vQ.x) * 2.0, t = smoothstep(0.0, 0.25, vQ.y) * smoothstep(1.0, 0.6, vQ.y); gl_FragColor = vec4(uCol * vA * e * t, 1.0); }`;
// the harbour: dark, near-neutral and reflection-led, with centimetre chop, wind patches and scum at the wall
const GLSL_WATER_A = /* glsl */`
  vec2 wx = vec2(vQW.x, -vQW.z); float wDist = length(cameraPosition - vQW);
  float wGust = smoothstep(0.3, 0.75, qfbm(wx * 0.021 + 5.0));
  float f1 = 1.0 - smoothstep(60.0, 220.0, wDist), f2 = 1.0 - smoothstep(18.0, 70.0, wDist), f3 = 1.0 - smoothstep(6.0, 26.0, wDist);
  vec2 e = vec2(0.05, 0.0);
  #define WH(p) (qn((p) * vec2(0.35, 0.6) + 3.0) * 0.55 * f1 + qn2((p) * vec2(1.1, 1.7) + 11.0) * 0.2 * f2 + qn((p) * 4.3 + 5.0) * 0.06 * f3 + qn2((p) * 13.0) * 0.022 * f3 * uRain * 1.6)
  float wh0 = WH(wx); vec2 wG = vec2(WH(wx + e.xy) - wh0, WH(wx + e.yx) - wh0) / e.x * (0.11 + 0.14 * wGust + 0.1 * uRain);
  float wShore = smoothstep(2.2, 0.0, (-7.625 - wx.y) + (qn(wx * 1.3) - 0.5) * 1.5) * smoothstep(0.3, 0.7, qfbm(wx * vec2(0.4, 1.4)));
  diffuseColor.rgb = mix(vec3(0.0045, 0.013, 0.017), vec3(0.035, 0.04, 0.034), wShore * 0.8);
  gRough = mix(0.08, 0.3, smoothstep(12.0, 380.0, wDist)) * (0.75 + 0.5 * wGust) + 0.1 * uRain + wShore * 0.25; gPud = 1.0; gSoak = 1.0; gFilm = 0.0; gN = wG; float gDist = wDist;
`;
function ShaderPass(THREE, frag, uniforms, extra = {}) { return new THREE.ShaderMaterial(Object.assign({ vertexShader: FS_VERT, fragmentShader: frag, uniforms, depthTest: false, depthWrite: false }, extra)); }

async function main() {
  const t0 = performance.now(), log = (s) => console.log('[quay street] ' + s + ' @' + Math.round(performance.now() - t0) + ' ms');
  window.__ready = false;
  // ---- what the address asks for ----
  const readHash = () => { const o = {}; for (const kv of location.hash.replace(/^#/, '').split('&')) { const [k, v] = kv.split('='); if (k) o[k] = decodeURIComponent(v || ''); } return o; };
  let Q = readHash();
  const STANDS = Object.fromEntries(DATA.stands.map((s) => [s.id, s]));
  // a fourth view of our own choosing, at walking height from the street to the shop front (not from the game's files)
  STANDS.street_to_shop = { id: 'street_to_shop', eye: [119.4, 6.9, 1.8], look: [125.1, 10.6, 2.1] };
  const fixed = !!(Q.stand || Q.eye);
  const W = fixed ? 1600 : Math.max(640, window.innerWidth), H = fixed ? 900 : Math.max(360, window.innerHeight);
  const canvas = document.getElementById('view');
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: false, preserveDrawingBuffer: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(1); renderer.setSize(W, H, false); canvas.style.width = W + 'px'; canvas.style.height = H + 'px';
  renderer.toneMapping = THREE.NoToneMapping; renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap; renderer.shadowMap.autoUpdate = false;
  renderer.info.autoReset = false;
  const softOK = patchShadowChunk(THREE);
  const maxTex = renderer.capabilities.maxTextureSize, soft = /llvmpipe|swiftshader|software/i.test((() => { try { const g = renderer.getContext(), e = g.getExtension('WEBGL_debug_renderer_info'); return e ? g.getParameter(e.UNMASKED_RENDERER_WEBGL) : ''; } catch (e) { return ''; } })());
  // ---- textures, labels, materials, the street ----
  bakeTextures(THREE); log('textures baked');
  const sheet = new Sheet(THREE, Math.min(4096, maxTex));
  buildMaterials(THREE, sheet);
  const scene = new THREE.Scene(), world = new THREE.Group(); scene.add(world);
  const info = buildStreet(THREE, world, sheet, Q); sheet.done(); log('street built: ' + JSON.stringify(info) + ', smoking pots ' + SMOKES.length);

  // ---- the two looks ----
  const LW = DATA.light, grade = LW.grade_day;
  const dirOf = (azDeg, elDeg) => { const a = azDeg * RAD, e = elDeg * RAD; return new THREE.Vector3(Math.sin(a) * Math.cos(e), Math.sin(e), -Math.cos(a) * Math.cos(e)); }; // compass bearing to the world
  const LOOKS = {
    // the grey day: rain on a full deck; the data's fixed soft key (bearing 200, 25 up, a wide source, faint wide shadows)
    grey: { bright: 0, sun: dirOf(200, 25), sunCol: [1.0, 0.98, 0.95], sunI: 0.6, pen: [0.5, 0.25, 3.2], env: 1.0, wet: LW.profiles.rain.wetness_target, puddle: LW.profiles.rain.puddle_target, rain: LW.profiles.rain.rain_level, dry: 0,
      exposure: 1.2, sat: grade.saturation * LW.profiles.rain.saturation_mult, contrast: grade.contrast * LW.grade_weather.rain.contrast_mult, liftB: LW.grade_weather.rain.lift_blue_add,
      fog: LW.fog_day, sigma: LW.fog_density_day * LW.profiles.rain.fog_density_mult * 0.3, cap: LW.fog_max_opacity_day + LW.profiles.rain.fog_max_opacity_add, volSun: 0.0, bloom: DATA.look.bloom_day_mix },
    // the bright spell after rain: the real sun for 15 October 1990 at a quarter past ten in the morning, summer time
    // (bearing 140, 20 up, worked out from the data's place and date), held for the spell; wet ground drying
    bright: { bright: 1, sun: dirOf(140, 20), sunCol: [1.0, 0.89, 0.74], sunI: 13, pen: [0.035, 0.03, 0.7], env: 0.8, wet: 0.9, puddle: 0.95, rain: 0, dry: 0.6, cloud: [0.011, 12.58, 179.82, 0.92],
      exposure: 1.0, sat: grade.saturation * 1.1, contrast: grade.contrast, liftB: 0,
      fog: [0.62, 0.66, 0.74], sigma: LW.fog_density_day * 0.3, cap: LW.fog_max_opacity_day + 0.04, volSun: 0.55, bloom: DATA.look.bloom_day_mix * 1.5 },
  };
  // ---- sky and the light it gives ----
  const skyU = { uSunDir: { value: new THREE.Vector3() }, uSunCol: { value: new THREE.Vector3() }, uBright: { value: 0 }, uEnv: { value: 0 }, tNoise: { value: TEX.noise } };
  const skyMat = new THREE.ShaderMaterial({ uniforms: skyU, side: THREE.BackSide, depthWrite: false, fragmentShader: GLSL_SKY,
    vertexShader: 'varying vec3 vDir; void main(){ vDir = position; vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.0); gl_Position = p.xyww; }' });
  const sky = new THREE.Mesh(new THREE.SphereGeometry(50, 48, 24), skyMat); sky.frustumCulled = false; sky.renderOrder = -10; scene.add(sky);
  const envScene = new THREE.Scene(); const envSky = new THREE.Mesh(sky.geometry, skyMat); envScene.add(envSky);
  const pmrem = new THREE.PMREMGenerator(renderer); let envRT = null;
  const sun = new THREE.DirectionalLight(0xffffff, 1); sun.castShadow = true; scene.add(sun); scene.add(sun.target);
  const SM = Math.min(4096, maxTex); sun.shadow.mapSize.set(SM, SM); sun.shadow.bias = -0.00012; sun.shadow.normalBias = 0.03; sun.shadow.radius = 1;
  U.uCloud.value = new THREE.Vector4(0.01, 0, 0, 0); U.uShBox.value = new THREE.Vector3(1, 1, 1); U.uShPen.value = new THREE.Vector3(0.03, 0.03, 0.6);

  // ---- targets ----
  const HF = THREE.HalfFloatType, lin = { minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, type: HF, depthBuffer: false };
  const MS = soft ? 0 : 4;   // a software renderer skips the multisampling and leans on the averaged frames alone
  const sceneRT = new THREE.WebGLRenderTarget(W, H, { type: HF, samples: MS, depthTexture: new THREE.DepthTexture(W, H), minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter });
  sceneRT.depthTexture.type = THREE.UnsignedIntType; sceneRT.depthTexture.minFilter = sceneRT.depthTexture.magFilter = THREE.NearestFilter;
  const hw = W >> 1, hh = H >> 1;
  const aoRT = new THREE.WebGLRenderTarget(hw, hh, lin), aoRT2 = new THREE.WebGLRenderTarget(hw, hh, lin), volRT = new THREE.WebGLRenderTarget(hw, hh, lin), volRT2 = new THREE.WebGLRenderTarget(hw, hh, lin);
  const compRT = new THREE.WebGLRenderTarget(W, H, lin), gradeRT = new THREE.WebGLRenderTarget(W, H, lin), accRT = new THREE.WebGLRenderTarget(W, H, lin);
  const bloomD = [], bloomU = []; for (let i = 0, w = hw, h = hh; i < 6; i++, w = Math.max(2, w >> 1), h = Math.max(2, h >> 1)) { bloomD.push(new THREE.WebGLRenderTarget(w, h, lin)); bloomU.push(new THREE.WebGLRenderTarget(w, h, lin)); }
  const mirrorRT = (w, h) => { const t = new THREE.WebGLRenderTarget(w, h, { type: HF, samples: MS, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter, generateMipmaps: true }); return t; };
  const reflRT = mirrorRT(W, H), reflWRT = mirrorRT(W, H);
  U.uRefl.value = reflRT.texture; U.uReflW.value = reflWRT.texture; U.uReflVP.value = new THREE.Matrix4(); U.uReflWVP.value = new THREE.Matrix4(); U.uReflOn.value = 1;

  // ---- the harbour ----
  const WATER_Y = -DATA.quay_edges[0].drop_to_water_m;
  {
    const wm = makeMat(THREE, 'water', { rough: 0.1, wet: WET.none, macro: [0, 0, 1, 0], ground: { water: true, y: WATER_Y, a: [0.1, 0.1, 1, 0], b: [1, 0, 0, 0] }, env: 1.0 });
    const base = wm.onBeforeCompile; wm.onBeforeCompile = (s) => { base(s); s.fragmentShader = s.fragmentShader.replace(GLSL_GROUND_A, GLSL_WATER_A); };
    wm.customProgramCacheKey = () => 'water'; wm.userData = { cast: false, layer: 'water' };
    // a grid fine at the quay and coarser with every row out to sea
    const B = new Builder(); B.dirt = 0; const xs = [], ys = [-7.3]; let c = 1.5; while (ys[ys.length - 1] > -1500) { ys.push(ys[ys.length - 1] - c); c *= 1.12; }
    for (let x = -700; x <= 1300; x += 40) xs.push(x);
    for (let j = 0; j < ys.length - 1; j++) for (let i = 0; i < xs.length - 1; i++) B.quad('water', [xs[i], ys[j + 1], WATER_Y], [xs[i + 1], ys[j + 1], WATER_Y], [xs[i + 1], ys[j], WATER_Y], [xs[i], ys[j], WATER_Y], WHITE, 'g');
    B.meshes(THREE, MATS, world, false);
  }
  // ---- rain ----
  const RAIN_N = 9000, rainG = new THREE.InstancedBufferGeometry(); rainG.setAttribute('position', new THREE.Float32BufferAttribute([-0.5, 0, 0, 0.5, 0, 0, 0.5, 1, 0, -0.5, 1, 0], 3)); rainG.setIndex([0, 1, 2, 0, 2, 3]);
  { const a = new Float32Array(RAIN_N * 4), r = rng(4711); for (let i = 0; i < a.length; i++) a[i] = r(); rainG.setAttribute('aS', new THREE.InstancedBufferAttribute(a, 4)); rainG.instanceCount = RAIN_N; }
  const rainU = { uCam: { value: new THREE.Vector3() }, uVel: { value: new THREE.Vector3(2.2, -9.4, -1.6) }, uBox: { value: new THREE.Vector3(26, 15, 26) }, uTime: { value: 3.7 }, uPix: { value: 0.001 }, uShare: { value: 1 }, uCol: { value: new THREE.Vector3(0.1, 0.105, 0.11) } };
  const rain = new THREE.Mesh(rainG, new THREE.ShaderMaterial({ uniforms: rainU, vertexShader: GLSL_RAIN_V, fragmentShader: GLSL_RAIN_F, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false })); rain.frustumCulled = false; rain.renderOrder = 20; scene.add(rain);

  // ---- coal smoke from a few pots: soft puffs that lean with the wind and thin as they rise ----
  const smokeU = { uCol: { value: new THREE.Vector3(0.4, 0.42, 0.45) }, tNoise: { value: TEX.noise } };
  if (SMOKES.length) {
    const PN = 18, n = SMOKES.length * PN, g = new THREE.InstancedBufferGeometry(), aP = new Float32Array(n * 4), aA = new Float32Array(n * 2), q = rng(77); let k = 0;
    g.setAttribute('position', new THREE.Float32BufferAttribute([-0.5, -0.5, 0, 0.5, -0.5, 0, 0.5, 0.5, 0, -0.5, 0.5, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]);
    for (const [x, y, z] of SMOKES) for (let i = 0; i < PN; i++) { const t = (i + q() * 0.7) / PN, w = t * 5.2, j = (q() - 0.5) * 0.9 * t; aP.set([x + 0.81 * w - 0.59 * j, z + t * 1.7 + t * t * 1.5 + (q() - 0.5) * 0.3 * t, -(y + 0.59 * w + 0.81 * j), 0.4 + t * 2.7], k * 4); aA.set([0.7 * Math.pow(1 - t, 0.9) * (0.6 + 0.4 * q()), q() * 40], k * 2); k++; }
    g.setAttribute('aP', new THREE.InstancedBufferAttribute(aP, 4)); g.setAttribute('aA', new THREE.InstancedBufferAttribute(aA, 2)); g.instanceCount = n;
    const sm = new THREE.Mesh(g, new THREE.ShaderMaterial({ uniforms: smokeU, transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
      vertexShader: 'attribute vec4 aP; attribute vec2 aA; varying vec2 vQ; varying vec2 vA; void main(){ vec4 mv = viewMatrix * vec4(aP.xyz, 1.0); mv.xy += position.xy * aP.w; vQ = position.xy; vA = aA; gl_Position = projectionMatrix * mv; }',
      fragmentShader: 'precision highp float; uniform vec3 uCol; uniform sampler2D tNoise; varying vec2 vQ; varying vec2 vA; void main(){ float d = length(vQ) * 2.0; vec2 p = vQ * 2.6 + vA.y; vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); float n = texture2D(tNoise, (i + f + 0.5) / 256.0).r; float a = smoothstep(1.0, 0.15, d + (n - 0.5) * 0.7) * vA.x; gl_FragColor = vec4(uCol * (0.8 + 0.4 * n) * a, a); }' }));
    sm.frustumCulled = false; sm.renderOrder = 15; scene.add(sm);
  }
  // ---- post passes ----
  const postScene = new THREE.Scene(), postCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const tri = new THREE.Mesh(new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3)).setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, 2, 0, 0, 2], 2))); tri.frustumCulled = false; postScene.add(tri);
  const pass = (m, rt) => { tri.material = m; renderer.setRenderTarget(rt); renderer.render(postScene, postCam); };
  const uF = { value: 0 }, v2 = (x, y) => ({ value: new THREE.Vector2(x, y) }), m4 = () => ({ value: new THREE.Matrix4() }), v3 = () => ({ value: new THREE.Vector3() });
  const P = {
    ao: ShaderPass(THREE, GLSL_AO, { tDepth: { value: sceneRT.depthTexture }, uProjInv: m4(), uProj: m4(), uRes: v2(hw, hh), uFrame: uF }),
    blur: ShaderPass(THREE, GLSL_BLUR, { tSrc: { value: null }, uDir: v2(0, 0), uTol: { value: 0.04 } }),
    vol: ShaderPass(THREE, GLSL_VOL, { tDepth: { value: sceneRT.depthTexture }, uProjInv: m4(), tShadow: { value: null }, uViewInv: m4(), uShadowM: m4(), uSunDir: v3(), uSunCol: v3(), uFogCol: v3(), uCamPos: v3(), uVol: { value: new THREE.Vector4() }, uFrame: uF }),
    vblur: ShaderPass(THREE, GLSL_VBLUR, { tSrc: { value: null }, tAO: { value: aoRT.texture }, uDir: v2(0, 0) }),
    comp: ShaderPass(THREE, GLSL_COMP, { tScene: { value: sceneRT.texture }, tAO: { value: aoRT.texture }, tVol: { value: volRT.texture }, uExposure: { value: 1 } }),
    down: ShaderPass(THREE, GLSL_DOWN, { tSrc: { value: null }, uPx: v2(0, 0), uFirst: { value: 0 } }),
    up: ShaderPass(THREE, GLSL_UP, { tSrc: { value: null }, tBase: { value: null }, uPx: v2(0, 0), uMix: { value: DATA.look.bloom_level_blend } }),
    grade: ShaderPass(THREE, GLSL_GRADE, { tScene: { value: compRT.texture }, tBloom: { value: null }, uExposure: { value: 1 }, uBloom: { value: 0.065 }, uSat: { value: 0.8 }, uContrast: { value: 1.06 }, uVig: { value: grade.vignette }, uCA: { value: DATA.look.chromatic_aberration * 6 }, uW: { value: 1 },
      uLift: { value: new THREE.Vector3(...grade.lift_rgb) }, uGamma: { value: new THREE.Vector3(...grade.gamma_rgb) }, uGain: { value: new THREE.Vector3(...grade.gain_rgb) }, uWB: { value: new THREE.Vector3(0.985, 1.0, 1.03) } },
      { blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, blendEquation: THREE.AddEquation, transparent: true }),
    final: ShaderPass(THREE, GLSL_FINAL, { tSrc: { value: accRT.texture }, uPx: v2(1 / W, 1 / H), uSharp: { value: DATA.look.sharpen }, uGrain: { value: 0.02 } }),
  };
  const camera = new THREE.PerspectiveCamera(50, W / H, 0.1, 3000);
  const mirror = new THREE.PerspectiveCamera(50, W / H, 0.1, 3000);
  const clip = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), tmp = new THREE.Vector3(), tmp2 = new THREE.Vector3();
  const HAL = (i, b) => { let f = 1, r = 0; while (i > 0) { f /= b; r += f * (i % b); i = Math.floor(i / b); } return r; };
  let look = null, lookName = '';
  function setLook(name) {
    look = LOOKS[name] || LOOKS.grey; lookName = LOOKS[name] ? name : 'grey';
    skyU.uSunDir.value.copy(look.sun); skyU.uSunCol.value.set(...look.sunCol); skyU.uBright.value = look.bright;
    U.uBright.value = look.bright; U.uSunDir.value = look.sun; U.uSpecK.value = look.bright ? 1 : 0.0;
    U.uCloud.value.set(...(look.cloud || [0.01, 0, 0, 0]));
    if (Q.cloud !== undefined) U.uCloud.value.w = Number(Q.cloud);   // a switch for testing: cloud=0 lifts the cloud shadows
    U.uWet.value = look.wet; U.uPuddle.value = look.puddle; U.uRain.value = look.rain; U.uDry.value = look.dry; U.uShPen.value.set(...look.pen);
    sun.color.setRGB(...look.sunCol); sun.intensity = look.sunI;
    skyU.uEnv.value = 1; if (envRT) envRT.dispose(); envRT = pmrem.fromScene(envScene, 0, 0.1, 200); skyU.uEnv.value = 0;
    scene.environment = envRT.texture; scene.environmentIntensity = look.env;
    smokeU.uCol.value.set(...(look.bright ? [0.7, 0.68, 0.66] : [0.3, 0.31, 0.33]));
    rain.visible = look.rain > 0.01; rainU.uShare.value = Math.min(1, look.rain / 0.6);
    for (const k of ['comp', 'grade']) P[k].uniforms.uExposure.value = look.exposure;
    P.grade.uniforms.uBloom.value = look.bloom; P.grade.uniforms.uSat.value = look.sat; P.grade.uniforms.uContrast.value = look.contrast; P.grade.uniforms.uLift.value.set(grade.lift_rgb[0], grade.lift_rgb[1], grade.lift_rgb[2] + look.liftB);
    P.vol.uniforms.uSunDir.value.copy(look.sun); P.vol.uniforms.uSunCol.value.set(...look.sunCol).multiplyScalar(look.sunI * 0.3); P.vol.uniforms.uFogCol.value.set(...look.fog).multiplyScalar(look.bright ? 0.5 : 0.62);
    P.vol.uniforms.uVol.value.set(look.sigma, 170, look.cap, look.volSun);
    if (typeof setLookInStreet === 'function') setLookInStreet(lookName);
  }
  function placeShadow(ahead, half) {
    const f = camera.getWorldDirection(tmp); f.y = 0; f.normalize(); const c = tmp2.copy(camera.position).addScaledVector(f, ahead); c.y = 0;
    sun.target.position.copy(c); sun.position.copy(c).addScaledVector(look.sun, 260); sun.target.updateMatrixWorld(); sun.updateMatrixWorld();
    const s = sun.shadow.camera; s.left = -half; s.right = half; s.top = half; s.bottom = -half; s.near = 1; s.far = 520; s.updateProjectionMatrix();
    U.uShBox.value.set(half * 2, half * 2, s.far - s.near); sun.shadow.needsUpdate = true; renderer.shadowMap.needsUpdate = true;
  }
  function renderMirror(rt, y, vp, hide) {
    // the same street seen from the eye's mirror image under the plane, cut off at the plane
    mirror.fov = camera.fov; mirror.aspect = camera.aspect; mirror.near = camera.near; mirror.far = camera.far; mirror.updateProjectionMatrix();
    mirror.position.set(camera.position.x, 2 * y - camera.position.y, camera.position.z);
    const d = camera.getWorldDirection(tmp); mirror.up.set(0, 1, 0); mirror.lookAt(mirror.position.x + d.x, mirror.position.y - d.y, mirror.position.z + d.z); mirror.updateMatrixWorld();
    vp.multiplyMatrices(mirror.projectionMatrix, mirror.matrixWorldInverse);
    clip.constant = -(y + 0.012); renderer.clippingPlanes = [clip];
    const hidden = []; world.traverse((o) => { if (o.isMesh && o.userData.layer && hide.includes(o.userData.layer) && o.visible) { o.visible = false; hidden.push(o); } });
    const rv = rain.visible; rain.visible = false; const on = U.uReflOn.value; U.uReflOn.value = 0;
    renderer.setRenderTarget(rt); renderer.clear(); renderer.render(scene, mirror);
    renderer.clippingPlanes = []; for (const o of hidden) o.visible = true; rain.visible = rv; U.uReflOn.value = on;
  }
  let frames = 4;
  function draw(nFrames) {
    camera.updateMatrixWorld();
    renderMirror(reflRT, 0, U.uReflVP.value, ['ground', 'water']);
    renderMirror(reflWRT, WATER_Y, U.uReflWVP.value, ['water']);
    rainU.uCam.value.copy(camera.position); rainU.uPix.value = 2 * Math.tan(camera.fov * RAD / 2) / H;
    renderer.setRenderTarget(accRT); renderer.setClearColor(0x000000, 0); renderer.clear();
    for (let k = 0; k < nFrames; k++) {
      const jx = nFrames > 1 ? HAL(k + 1, 2) - 0.5 : 0, jy = nFrames > 1 ? HAL(k + 1, 3) - 0.5 : 0;
      camera.setViewOffset(W, H, jx, jy, W, H); camera.updateProjectionMatrix();
      uF.value = k; U.uFrame.value = k;
      renderer.setRenderTarget(sceneRT); renderer.clear(); renderer.render(scene, camera);
      for (const m of [P.ao, P.vol]) { m.uniforms.uProjInv.value.copy(camera.projectionMatrixInverse); }
      P.ao.uniforms.uProj.value.copy(camera.projectionMatrix);
      pass(P.ao, aoRT2); P.blur.uniforms.tSrc.value = aoRT2.texture; P.blur.uniforms.uDir.value.set(1 / hw, 0); pass(P.blur, aoRT); P.blur.uniforms.tSrc.value = aoRT.texture; P.blur.uniforms.uDir.value.set(0, 1 / hh); pass(P.blur, aoRT2);
      P.blur.uniforms.tSrc.value = aoRT2.texture; P.blur.uniforms.uDir.value.set(1 / hw, 0); pass(P.blur, aoRT);
      const vu = P.vol.uniforms; vu.tShadow.value = sun.shadow.map ? sun.shadow.map.texture : null; vu.uViewInv.value.copy(camera.matrixWorld); vu.uShadowM.value.copy(sun.shadow.matrix); vu.uCamPos.value.copy(camera.position);
      pass(P.vol, volRT2); P.vblur.uniforms.tSrc.value = volRT2.texture; P.vblur.uniforms.uDir.value.set(1 / hw, 0); pass(P.vblur, volRT); P.vblur.uniforms.tSrc.value = volRT.texture; P.vblur.uniforms.uDir.value.set(0, 1 / hh); pass(P.vblur, volRT2);
      P.comp.uniforms.tVol.value = volRT2.texture; pass(P.comp, compRT);
      let src = compRT;
      for (let i = 0; i < bloomD.length; i++) { const u = P.down.uniforms; u.tSrc.value = src.texture; u.uPx.value.set(1 / src.width, 1 / src.height); u.uFirst.value = i === 0 ? 1 : 0; pass(P.down, bloomD[i]); src = bloomD[i]; }
      let up = bloomD[bloomD.length - 1];
      for (let i = bloomD.length - 2; i >= 0; i--) { const u = P.up.uniforms; u.tSrc.value = up.texture; u.tBase.value = bloomD[i].texture; u.uPx.value.set(1 / up.width, 1 / up.height); pass(P.up, bloomU[i]); up = bloomU[i]; }
      P.grade.uniforms.tBloom.value = up.texture; P.grade.uniforms.uW.value = 1 / nFrames;
      renderer.autoClear = false; pass(P.grade, accRT); renderer.autoClear = true;
    }
    camera.clearViewOffset(); camera.updateProjectionMatrix();
    pass(P.final, null);
    // wait for the card to finish, so ready means drawn
    const gl = renderer.getContext(), px = new Uint8Array(4); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px);
  }
  function show() {
    Q = readHash(); window.__ready = false;
    if ((Q.stand || Q.eye) && !fixed) { location.reload(); return; }   // a stand asked of a page opened for looking round: start again at 1600 by 900
    setLook(Q.look === 'bright' ? 'bright' : 'grey');
    const st = STANDS[Q.stand] || (Q.eye ? { eye: Q.eye.split(',').map(Number), look: (Q.at || Q.lookat || '0,0,0').split(',').map(Number) } : STANDS.quay_street_from_quay);
    // the harness's rule for a stand (reads.js view): map x east, y north, z up to the world's x, up, minus north; 50 degrees
    camera.fov = Number(Q.fov) || 50; camera.near = 0.1; camera.far = 3000; camera.up.set(0, 1, 0);
    camera.position.set(st.eye[0], st.eye[2], -st.eye[1]); camera.lookAt(st.look[0], st.look[2], -st.look[1]); camera.updateProjectionMatrix(); camera.updateMatrixWorld(true);
    const sh = { landing: [20, 40], mickeys_front: [24, 44], street_to_shop: [16, 34], mickeys_yard: [10, 30] }[st.id] || [58, 84];
    placeShadow(sh[0], sh[1]);
    frames = clamp(Number(Q.n) || (soft ? 6 : 8), 1, 32);
    draw(frames); log('drawn ' + (st.id || 'free') + ' ' + lookName + ' with ' + frames + ' frames; calls ' + renderer.info.render.calls + ', triangles ' + renderer.info.render.triangles);
    renderer.info.reset();
    window.__info = { stand: st.id || null, look: lookName, frames, softShadows: softOK, street: info };
    window.__ready = true;
  }
  show();
  window.addEventListener('hashchange', show);
  // ---- without a stand in the address: look round with the mouse (drag to turn, W A S D to walk, R and F up and down) ----
  if (!fixed) {
    const note = document.getElementById('note'); note.textContent = 'Quay Street. Drag to look, W A S D to move, R and F for height, L for the other weather. Add #stand=landing&look=grey for a fixed view.';
    let yaw = Math.atan2(40, 10), pitch = -0.07, drag = false, lx = 0, ly = 0, pend = false; const keys = new Set();
    const aim = () => { const c = Math.cos(pitch); camera.lookAt(camera.position.x + Math.sin(yaw) * c, camera.position.y + Math.sin(pitch), camera.position.z - Math.cos(yaw) * c); };
    const redraw = (n) => { aim(); placeShadow(50, 80); draw(n); };
    canvas.addEventListener('mousedown', (e) => { drag = true; lx = e.clientX; ly = e.clientY; });
    window.addEventListener('mouseup', () => { drag = false; redraw(4); });
    window.addEventListener('mousemove', (e) => { if (!drag) return; yaw += (e.clientX - lx) * 0.004; pitch = clamp(pitch - (e.clientY - ly) * 0.004, -1.3, 1.3); lx = e.clientX; ly = e.clientY; if (!pend) { pend = true; requestAnimationFrame(() => { pend = false; redraw(1); }); } });
    window.addEventListener('keydown', (e) => {
      const k = e.key.toLowerCase(), f = [Math.sin(yaw), -Math.cos(yaw)], s = 1.5;
      if (k === 'w') { camera.position.x += f[0] * s; camera.position.z += f[1] * s; } else if (k === 's') { camera.position.x -= f[0] * s; camera.position.z -= f[1] * s; }
      else if (k === 'a') { camera.position.x += f[1] * s; camera.position.z -= f[0] * s; } else if (k === 'd') { camera.position.x -= f[1] * s; camera.position.z += f[0] * s; }
      else if (k === 'r') camera.position.y += 0.5; else if (k === 'f') camera.position.y = Math.max(0.5, camera.position.y - 0.5);
      else if (k === 'l') setLook(lookName === 'grey' ? 'bright' : 'grey'); else return;
      redraw(2);
    });
  }
}
main().catch((e) => { console.error(e); document.getElementById('note').textContent = 'The page failed to draw: ' + e.message; window.__error = String(e && e.stack || e); });
