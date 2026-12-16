// GLSL sources for the forward PBR pipeline, shadow pass and post processing.

export const MAX_LIGHTS = 24;

export const sceneVS = `#version 300 es
layout(location=0) in vec3 aPos;
layout(location=1) in vec3 aNormal;
layout(location=2) in vec4 aTangent;
layout(location=3) in vec2 aUV;
layout(location=4) in float aAO;
uniform mat4 uModel;
uniform mat4 uViewProj;
uniform mat4 uNormalMat; // model rotation/scale for normals (inverse transpose)
out vec3 vWorldPos;
out vec3 vNormal;
out vec4 vTangent;
out vec2 vUV;
out float vAO;
void main() {
  vec4 wp = uModel * vec4(aPos, 1.0);
  vWorldPos = wp.xyz;
  mat3 nm = mat3(uNormalMat);
  vNormal = normalize(nm * aNormal);
  vec3 t = normalize(nm * aTangent.xyz);
  vTangent = vec4(t, aTangent.w);
  vUV = aUV;
  vAO = aAO;
  gl_Position = uViewProj * wp;
}`;

export const sceneFS = `#version 300 es
precision highp float;
precision highp sampler2DShadow;

const int MAX_LIGHTS = ${MAX_LIGHTS};

in vec3 vWorldPos;
in vec3 vNormal;
in vec4 vTangent;
in vec2 vUV;
in float vAO;

out vec4 outColor;

uniform vec3 uCamPos;
uniform vec3 uTint;
uniform float uNormalStrength;
uniform float uEmissive;
uniform vec3 uEmissiveColor;
uniform float uRoughMul;
uniform float uMetalMul;
uniform float uOpacity;
uniform float uAOAffectsAlpha;
uniform float uUVScale;
uniform vec2 uUVOffset;
uniform float uTime;

uniform sampler2D uAlbedoMap;
uniform sampler2D uNormalMap;
uniform sampler2D uOrmMap;

uniform int uNumLights;
uniform vec3 uLightPos[MAX_LIGHTS];
uniform vec3 uLightColor[MAX_LIGHTS];
uniform float uLightRange[MAX_LIGHTS];
uniform vec3 uLightDir[MAX_LIGHTS];
uniform vec4 uLightCone[MAX_LIGHTS]; // x: type (0 point, 1 spot), y: cosOuter, z: cosInner, w: shadow flag
uniform mat4 uShadowVP;
uniform sampler2DShadow uShadowMap;
uniform float uShadowStrength;
uniform int uShadowLightIdx;
uniform float uSkipMainLight;

uniform vec3 uAmbSky;
uniform vec3 uAmbGround;
uniform vec3 uFogColor;
uniform float uFogDensity;

const float PI = 3.14159265359;

vec3 srgbToLinear(vec3 c) { return pow(c, vec3(2.2)); }

float D_GGX(float NdotH, float a) {
  float a2 = a * a;
  float d = NdotH * NdotH * (a2 - 1.0) + 1.0;
  return a2 / (PI * d * d + 1e-7);
}
float V_SmithGGX(float NdotV, float NdotL, float a) {
  float k = a * 0.5;
  float gv = NdotV / (NdotV * (1.0 - k) + k);
  float gl = NdotL / (NdotL * (1.0 - k) + k);
  return gv * gl / max(4.0 * NdotV * NdotL, 1e-4);
}
vec3 F_Schlick(float cosT, vec3 F0) {
  return F0 + (1.0 - F0) * pow(clamp(1.0 - cosT, 0.0, 1.0), 5.0);
}

float sampleShadow(vec3 worldPos, float NdotL, vec3 lightDir) {
  vec4 sc = uShadowVP * vec4(worldPos, 1.0);
  vec3 proj = sc.xyz / sc.w * 0.5 + 0.5;
  if (proj.x < 0.0 || proj.x > 1.0 || proj.y < 0.0 || proj.y > 1.0 || proj.z > 1.0) return 1.0;
  float bias = 0.0012 + 0.0028 * (1.0 - clamp(NdotL, 0.0, 1.0));
  vec2 texel = 1.0 / vec2(textureSize(uShadowMap, 0));
  float sum = 0.0;
  for (int y = -1; y <= 1; y++) {
    for (int x = -1; x <= 1; x++) {
      sum += texture(uShadowMap, vec3(proj.xy + vec2(x, y) * texel * 1.35, proj.z - bias));
    }
  }
  return sum / 9.0;
}

void main() {
  vec2 uv = vUV * uUVScale + uUVOffset;
  vec3 albedo = srgbToLinear(texture(uAlbedoMap, uv).rgb) * uTint;
  vec3 orm = texture(uOrmMap, uv).rgb;
  float ao = orm.r * vAO;
  float roughness = clamp(orm.g * uRoughMul, 0.04, 1.0);
  float metal = clamp(orm.b * uMetalMul, 0.0, 1.0);

  vec3 N = normalize(vNormal);
  vec3 T = normalize(vTangent.xyz - N * dot(N, vTangent.xyz));
  vec3 B = cross(N, T) * vTangent.w;
  vec3 nTex = texture(uNormalMap, uv).xyz * 2.0 - 1.0;
  nTex.xy *= uNormalStrength;
  vec3 Nm = normalize(T * nTex.x + B * nTex.y + N * nTex.z);
  if (!gl_FrontFacing) Nm = -Nm;

  vec3 V = normalize(uCamPos - vWorldPos);
  float NdotV = max(dot(Nm, V), 1e-4);
  vec3 F0 = mix(vec3(0.04), albedo, metal);
  vec3 diffuseColor = albedo * (1.0 - metal);

  vec3 Lo = vec3(0.0);
  for (int i = 0; i < MAX_LIGHTS; i++) {
    if (i >= uNumLights) break;
    if (i == uShadowLightIdx && uSkipMainLight > 0.5) continue;
    vec3 Lvec = uLightPos[i] - vWorldPos;
    float dist = length(Lvec);
    float range = uLightRange[i];
    if (dist > range) continue;
    vec3 L = Lvec / max(dist, 1e-4);
    float type = uLightCone[i].x;
    float atten = 1.0 / (dist * dist + 0.35);
    atten *= pow(clamp(1.0 - pow(dist / range, 4.0), 0.0, 1.0), 2.0);
    if (type > 0.5) {
      float cd = dot(-L, uLightDir[i]);
      atten *= smoothstep(uLightCone[i].y, uLightCone[i].z, cd);
    }
    if (atten < 1e-5) continue;
    float shadow = 1.0;
    if (uLightCone[i].w > 0.5) {
      shadow = mix(1.0, sampleShadow(vWorldPos, max(dot(Nm, L), 0.0), L), uShadowStrength);
    }
    float NdotL = max(dot(Nm, L), 0.0);
    if (NdotL <= 0.0) continue;
    vec3 H = normalize(V + L);
    float NdotH = max(dot(Nm, H), 0.0);
    float VdotH = max(dot(V, H), 0.0);
    float a = roughness * roughness;
    float D = D_GGX(NdotH, a);
    float Vis = V_SmithGGX(NdotV, NdotL, a);
    vec3 F = F_Schlick(VdotH, F0);
    vec3 spec = D * Vis * F;
    vec3 diff = diffuseColor / PI;
    Lo += (diff + spec) * uLightColor[i] * atten * NdotL * shadow;
  }

  // ambient: hemisphere diffuse plus a cheap environment specular
  float hemi = Nm.y * 0.5 + 0.5;
  vec3 amb = mix(uAmbGround, uAmbSky, hemi) * ao;
  vec3 ambientDiff = diffuseColor * amb;
  vec3 R = reflect(-V, Nm);
  float rHem = R.y * 0.5 + 0.5;
  vec3 env = mix(uAmbGround, uAmbSky, rHem) * 2.0;
  vec3 Fenv = F0 + (max(vec3(1.0 - roughness), F0) - F0) * pow(clamp(1.0 - NdotV, 0.0, 1.0), 5.0);
  vec3 ambientSpec = env * Fenv * (1.0 - roughness * 0.85) * ao;
  vec3 color = ambientDiff + ambientSpec + Lo;

  // emissive
  vec3 em = uEmissive * uEmissiveColor * texture(uAlbedoMap, uv).rgb;
  color += em;

  // exponential distance fog
  float d = length(uCamPos - vWorldPos);
  float fog = 1.0 - exp(-d * uFogDensity);
  color = mix(color, uFogColor, fog);

  float alpha = uOpacity * mix(1.0, vAO, uAOAffectsAlpha);
  outColor = vec4(color, alpha);
}`;

export const depthVS = `#version 300 es
layout(location=0) in vec3 aPos;
uniform mat4 uModel;
uniform mat4 uViewProj;
void main() {
  gl_Position = uViewProj * uModel * vec4(aPos, 1.0);
}`;

export const depthFS = `#version 300 es
precision highp float;
void main() {}`;

// ---------------------------------------------------------------- post chain

export const fullscreenVS = `#version 300 es
layout(location=0) in vec2 aPos;
out vec2 vUV;
void main() {
  vUV = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`;

// Bright pass + downsample: 4 taps of the half-res source, keep bright parts.
export const brightFS = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 outColor;
uniform sampler2D uTex;
uniform vec2 uTexel;
uniform float uThreshold;
uniform float uKnee;
void main() {
  vec3 c = vec3(0.0);
  c += texture(uTex, vUV + uTexel * vec2(-1.0, -1.0)).rgb;
  c += texture(uTex, vUV + uTexel * vec2( 1.0, -1.0)).rgb;
  c += texture(uTex, vUV + uTexel * vec2(-1.0,  1.0)).rgb;
  c += texture(uTex, vUV + uTexel * vec2( 1.0,  1.0)).rgb;
  c *= 0.25;
  c = min(c, vec3(40.0));
  float br = max(c.r, max(c.g, c.b));
  float soft = clamp(br - uThreshold + uKnee, 0.0, 2.0 * uKnee);
  soft = soft * soft / (4.0 * uKnee + 1e-4);
  float contrib = max(soft, br - uThreshold) / max(br, 1e-4);
  outColor = vec4(c * contrib, 1.0);
}`;

export const blurFS = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 outColor;
uniform sampler2D uTex;
uniform vec2 uDir; // texel step * direction
void main() {
  vec3 c = texture(uTex, vUV).rgb * 0.227027;
  c += texture(uTex, vUV + uDir * 1.384615).rgb * 0.316216;
  c += texture(uTex, vUV - uDir * 1.384615).rgb * 0.316216;
  c += texture(uTex, vUV + uDir * 3.230769).rgb * 0.070270;
  c += texture(uTex, vUV - uDir * 3.230769).rgb * 0.070270;
  outColor = vec4(c, 1.0);
}`;

export const compositeFS = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 outColor;
uniform sampler2D uScene;
uniform sampler2D uBloom;
uniform sampler2D uAO;
uniform float uAOStrength;
uniform float uExposure;
uniform float uBloomStrength;
uniform float uTime;
uniform float uVignette;
uniform float uGrain;
uniform float uChroma;
uniform float uDamage; // red damage edge flash 0..1
uniform float uDesaturate;

vec3 aces(vec3 x) {
  const float a = 2.51, b = 0.03, c = 2.43, d = 0.59, e = 0.14;
  return clamp((x * (a * x + b)) / (x * (c * x + d) + e), 0.0, 1.0);
}
float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}
void main() {
  vec2 uv = vUV;
  vec2 centered = uv - 0.5;
  float r2 = dot(centered, centered);
  // chromatic aberration grows toward the edges
  vec2 ca = centered * r2 * uChroma;
  vec3 col;
  col.r = texture(uScene, uv - ca).r;
  col.g = texture(uScene, uv).g;
  col.b = texture(uScene, uv + ca).b;
  // ambient occlusion from the SSAO pass darkens the lit scene (not emissive highlights)
  float ao = texture(uAO, uv).r;
  col *= mix(1.0, ao, uAOStrength);
  vec3 bloom = texture(uBloom, uv).rgb;
  col += bloom * uBloomStrength;
  // exposure and filmic tone map
  col *= uExposure;
  col = aces(col);
  // slight filmic grade: lift shadows toward blue, warm highlights
  col = pow(col, vec3(0.4545));
  float luma = dot(col, vec3(0.299, 0.587, 0.114));
  col = mix(vec3(luma), col, 1.0 - uDesaturate);
  // vignette
  float vig = smoothstep(0.95, 0.25, r2 * 2.2);
  col *= mix(1.0, vig, uVignette);
  // damage vignette
  col = mix(col, vec3(0.55, 0.02, 0.02), uDamage * smoothstep(0.1, 0.75, r2 * 2.5));
  // film grain
  float g = hash(uv * vec2(1920.0, 1080.0) + fract(uTime) * 91.7) - 0.5;
  col += g * uGrain;
  outColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}`;


// Screen-space ambient occlusion from the scene depth buffer (half resolution, 12 taps,
// golden-angle spiral rotated per pixel, view-space hemisphere).
export const ssaoFS = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 outColor;
uniform sampler2D uDepth;
uniform mat4 uProj;
uniform mat4 uInvProj;
uniform vec2 uTexel;
uniform float uRadius;
uniform float uBias;
uniform float uIntensity;

vec3 viewPos(vec2 uv) {
  float d = texture(uDepth, uv).x;
  vec4 ndc = vec4(uv * 2.0 - 1.0, d * 2.0 - 1.0, 1.0);
  vec4 v = uInvProj * ndc;
  return v.xyz / v.w;
}

void main() {
  float d0 = texture(uDepth, vUV).x;
  if (d0 > 0.9999) { outColor = vec4(1.0); return; }
  vec3 p = viewPos(vUV);
  vec3 pR = viewPos(vUV + vec2(uTexel.x, 0.0));
  vec3 pU = viewPos(vUV + vec2(0.0, uTexel.y));
  vec3 n = normalize(cross(pR - p, pU - p));
  float ang = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) * 6.28318;
  float occ = 0.0;
  const int N = 12;
  for (int i = 0; i < N; i++) {
    float fi = float(i);
    float a = fi * 2.39996 + ang;
    float r = sqrt((fi + 0.5) / float(N)) * uRadius;
    vec3 dirLocal = vec3(cos(a), sin(a), 0.0);
    // tilt the sample toward the normal hemisphere (z toward camera is positive)
    float z = 0.35 + 0.65 * fract(fi * 0.6180339 + 0.17);
    vec3 offs = normalize(dirLocal + vec3(0.0, 0.0, z)) * r;
    vec3 sp = p + offs;
    vec4 clip = uProj * vec4(sp, 1.0);
    vec2 suv = clip.xy / clip.w * 0.5 + 0.5;
    if (suv.x < 0.0 || suv.x > 1.0 || suv.y < 0.0 || suv.y > 1.0) continue;
    float sd = texture(uDepth, suv).x;
    if (sd > 0.9999) continue;
    vec3 samplePos = viewPos(suv);
    // view-space z is negative in front of the camera: geometry at this pixel that is
    // farther from the camera than the sample point (samplePos.z < sp.z) occludes it
    float dz = sp.z - samplePos.z;
    float rangeCheck = smoothstep(0.0, 1.0, uRadius / (abs(samplePos.z - p.z) + 1e-4));
    occ += (dz >= uBias ? 1.0 : 0.0) * rangeCheck;
  }
  float ao = 1.0 - (occ / float(N)) * uIntensity;
  float distFade = 1.0 - smoothstep(18.0, 45.0, -p.z);
  ao = mix(1.0, clamp(ao, 0.0, 1.0), distFade);
  outColor = vec4(ao, ao, ao, 1.0);
}`;

// Additive light shaft material (volumetric cone): soft edges facing the camera.
export const shaftVS = `#version 300 es
layout(location=0) in vec3 aPos;
layout(location=1) in vec2 aUV; // x: around, y: along (0 at source, 1 at end)
layout(location=2) in vec3 aNormal;
uniform mat4 uModel;
uniform mat4 uViewProj;
out vec2 vUV;
out vec3 vWorldPos;
out vec3 vNormal;
void main() {
  vec4 wp = uModel * vec4(aPos, 1.0);
  vWorldPos = wp.xyz;
  vNormal = normalize(mat3(uModel) * aNormal);
  vUV = aUV;
  gl_Position = uViewProj * wp;
}`;

export const shaftFS = `#version 300 es
precision highp float;
in vec2 vUV;
in vec3 vWorldPos;
in vec3 vNormal;
out vec4 outColor;
uniform vec3 uCamPos;
uniform vec3 uColor;
uniform float uTime;
float hash(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}
void main() {
  vec3 V = normalize(uCamPos - vWorldPos);
  // cones built around the vertical: fade when the view ray is near tangent to the shaft
  float facing = pow(abs(dot(normalize(vNormal), V)), 2.4);
  float along = smoothstep(0.0, 0.18, vUV.y) * smoothstep(1.0, 0.45, vUV.y);
  float around = 0.7 + 0.3 * sin(vUV.x * 6.28318 * 3.0);
  float n = noise(vec2(vUV.x * 10.0, vUV.y * 3.0 - uTime * 0.15)) * 0.45 + 0.55;
  float a = facing * along * around * n;
  outColor = vec4(uColor * a, 1.0);
}`;
