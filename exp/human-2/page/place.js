// The quay: the picture round about, thrown on to the ground where the eye looks down, sharper ground close by, and his shadow on it.
import * as THREE from './three.module.min.js'; import { readBox, dataTex } from './lib.js'; import { picture } from './pics.js'; import * as G from './glsl.js';
export const PLACE_F = G.HEAD + G.LIGHT + `in vec2 q; uniform mat4 uInv; uniform sampler2D tFar,tGround,tKeyG,tDetail; uniform vec4 uG,uFocus; uniform vec4 uBalls[14]; layout(location=0) out vec4 o;
vec3 dec(vec3 c,float gain){return pow(c,vec3(uG.w))*gain;}
vec3 farL(vec3 d,float blur){ vec2 e=eqr(d); vec2 s=vec2(textureSize(tFar,0)); float lod=log2(max(blur*s.x/6.2832,1.)); return dec(textureLod(tFar,e,lod).rgb,uG.x); }
void main(){ vec4 a=uInv*vec4(q*2.-1.,-1.,1.),b=uInv*vec4(q*2.-1.,1.,1.); vec3 O=uEye,D=normalize(b.xyz/b.w-a.xyz/a.w); vec3 c; float px=uFocus.y;
 if(D.y<-.0008){ float t=-O.y/D.y; vec3 P=O+D*t; vec3 w=normalize(P-vec3(0.,1.5,0.)); float coc=uFocus.z*abs(1./uFocus.x-1./t)*.5; float r=max(coc,px); float rr=r*t/length(P-vec3(0.,1.5,0.)); vec3 f=farL(w,rr); vec2 u=(P.xz+8.)/16.; float in_=smoothstep(0.,.06,min(min(u.x,u.y),min(1.-u.x,1.-u.y)));
  if(in_>0.){ float foot=max(r*t/16.*float(textureSize(tGround,0).x),1.); float asp=clamp(1./max(-D.y,.06),1.,6.); float lod=log2(foot)+.35*log2(asp); vec3 sk=dec(textureLod(tGround,u,lod).rgb,uG.y); vec3 ky=uKeyC.w>.5?dec(textureLod(tKeyG,u,lod).rgb,uG.z):vec3(0.); float dl=log2(max(r*t/1.28*1024.,1.)); float dt=textureLod(tDetail,P.xz/1.28,dl+.3).r*2.; vec3 g=sk;
   float occ=1.; for(int i=0;i<14;i++){ vec4 B=uBalls[i]; if(B.w<=0.) continue; vec3 v=B.xyz-P; float d2=dot(v,v),l=sqrt(d2); float h=v.y/l; float k=B.w*B.w/d2; occ*=1.-clamp(max(h,0.)*k,0.,.93); }
   float sh=uKeyC.w>.5?solid(P,vec3(0.,1.,0.),ign(gl_FragCoord.xy),.004):1.; g=sk*mix(1.,occ,.94)+ky*sh; f=mix(f,g*mix(1.,dt,.8*in_),in_); }
  c=f; }
 else c=farL(D,max(uFocus.z/uFocus.x*.5,px)); o=vec4(c,1.); }`;
export class Place {
  constructor(r, st) { this.r = r; this.st = st; const u = v => ({ value: v }); this.U = { ...st.U, uInv: u(new THREE.Matrix4()), tFar: u(null), tGround: u(null), tKeyG: u(null), tDetail: u(null), uG: u(new THREE.Vector4()), uFocus: u(new THREE.Vector4(2.4, 1e-3, .01, 0)), uBalls: u(Array.from({ length: 14 }, () => new THREE.Vector4())) }; this.sets = {};
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3)); this.m = new THREE.RawShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: G.HEAD + `in vec3 position; out vec2 q; void main(){ q=position.xy*.5+.5; gl_Position=vec4(position.xy,1.,1.); }`, fragmentShader: PLACE_F, uniforms: this.U, depthTest: false, depthWrite: false, blending: THREE.NoBlending }); this.s = new THREE.Scene(); const me = new THREE.Mesh(g, this.m); me.frustumCulled = false; this.s.add(me); this.s.matrixWorldAutoUpdate = false; this.c = new THREE.Camera(); st.back = cam => this.draw(cam); }
  async set(name, look) {
    const L = this.sets[name] ||= await (async () => { const b = await readBox(name + '.bin'), m = b.meta; const pre = decode(b.raw.pre); const one = async (n) => { const t = await picture(this.r, n); t.minFilter = THREE.LinearMipmapLinearFilter; return t; }; const far = await one(name + '-far.webp'); far.wrapS = THREE.RepeatWrapping; return { m, sh: b.get('sh'), pre, far, ground: await one(name + '-ground.webp'), keyg: m.key ? await one(name + '-key.webp') : null, detail: await picture(this.r, 'detail.webp', true) }; })();
    const U = this.U; U.tFar.value = L.far; U.tGround.value = L.ground; U.tKeyG.value = L.keyg || L.ground; U.tDetail.value = L.detail; U.uG.value.set(L.m.far, L.m.sky, L.m.keyg, L.m.gamma); this.st.U.uEnv.value = L.pre; this.st.light({ sh: L.sh, key: L.m.key && { ...L.m.key }, exposure: 1, contrast: 1, saturation: 1, ...look }); return L;
  }
  draw(cam) { const U = this.U, st = this.st; U.uInv.value.copy(st.U.uVP.value).invert(); st.r.render(this.s, this.c); }
}
// shared-exponent bytes -> half floats
function decode(a) { const n = a.length / 4, w = 258, h = n / w, o = new Uint16Array(n * 4), H = THREE.DataUtils.toHalfFloat; for (let i = 0; i < n; i++) { const e = a[i * 4 + 3], f = e ? 2 ** (e - 136) : 0; for (let c = 0; c < 3; c++) o[i * 4 + c] = H((a[i * 4 + c] + .5 * (f > 0)) * f); o[i * 4 + 3] = 15360; } return dataTex(o, w, h, THREE.RGBAFormat, THREE.HalfFloatType, THREE.LinearFilter); }
