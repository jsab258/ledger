// Hair: every strand is a thin ribbon turned to the camera, lit like a glass fibre with a little pigment in it.
import * as THREE from './three.module.min.js';
import { readBox, dataTex, target, Pass } from './lib.js';
import { HEAD, NOISE, SH, ENV } from './glsl.js';
const HW = 1024, u = v => ({ value: v });
// the strands go along with the two skin points they hang on
const FOLLOW = HEAD + `uniform vec2 uLash; uniform vec3 uSw[3]; uniform mat4 uHead; uniform sampler2D tHr,tHs,tPos,tNrm,tTan,rPos,rNrm,rTan; out vec4 o; ivec2 cc(int i){return ivec2(i&255,i>>8);}
mat3 fr(vec3 N,vec3 T){ T=normalize(T-N*dot(N,T)); return mat3(T,cross(N,T),N); }
vec3 go(vec3 p,int a){ ivec2 c=cc(a); vec4 P=texelFetch(tPos,c,0),R=texelFetch(rPos,c,0); mat3 M=fr(texelFetch(tNrm,c,0).xyz,texelFetch(tTan,c,0).xyz),Q=fr(texelFetch(rNrm,c,0).xyz,texelFetch(rTan,c,0).xyz); return P.xyz+M[2]*P.w+M*(transpose(Q)*(p-R.xyz-Q[2]*R.w)); }
void main(){ ivec2 x=ivec2(gl_FragCoord.xy); vec4 r=texelFetch(tHr,x,0); int w=int(r.w+.5),s=w>>4; vec4 h=texelFetch(tHs,ivec2(s&1023,s>>10),0); if(h.w>.5){ int q=x.y*1024+x.x-(w&15); vec3 b=texelFetch(tHr,ivec2(q&1023,q>>10),0).xyz,d=r.xyz-b; float l=h.w>1.5?uLash.y:uLash.x,cl=cos(l),sl=sin(l); r.xyz=b+vec3(d.x,cl*d.y-sl*d.z,sl*d.y+cl*d.z)+vec3(0.,.0011+.0011*smoothstep(.45,-.8,(abs(b.x)-.032)/.012),.0010)*smoothstep(.30,.58,l); }   // upper lashes turn down with their lid
 float t=float(w&15)/max(h.z-1.,1.); vec3 a; if(h.w>.5){ ivec2 c=cc(int(h.x+.5)); a=texelFetch(tPos,c,0).xyz+mat3(uHead)*(r.xyz-texelFetch(rPos,c,0).xyz); } else a=go(r.xyz,int(h.x+.5)); if(abs(h.y-h.x)>.5) a=mix(a,go(r.xyz,int(h.y+.5)),t*t*(3.-2.*t)); if(h.z>12.5&&r.z>.055&&r.y>.195&&r.y<.262){ vec3 b=(uHead*vec4(r.xyz,1.)).xyz; float x=clamp(r.x/.026,-1.,1.); a=b+(a-b)*(1.+.45*t)+mat3(uHead)*(x<0.?mix(uSw[1],uSw[0],-x):mix(uSw[1],uSw[2],x))*t*t; } o=vec4(a,t); }`;    // the moustache swings a little further than the lip it stands on
const RIBBON = `uniform sampler2D tHp,tHc,tHk; uniform ivec4 uG; uniform mat4 uVP; 
#ifdef BODY
vec4 pt(int i){return vec4(breathe(texelFetch(tHp,ivec2(i&1023,i>>10),0).xyz),1.);}
#else
vec4 pt(int i){return texelFetch(tHp,ivec2(i&1023,i>>10),0);}
#endif

float ribbon(vec3 eye,float px,out vec3 p,out vec3 T,out vec3 S,out float t,out vec4 c,out float sd,out int s){ s=uG.x+gl_InstanceID*uG.w; int k=gl_VertexID>>1,b=uG.y+gl_InstanceID*uG.w*uG.z; sd=float(gl_VertexID&1)*2.-1.; p=pt(b+k).xyz; vec3 a=k>0?pt(b+k-1).xyz:p,d=k<uG.z-1?pt(b+k+1).xyz:p; T=normalize(d-a+vec3(1e-9)); t=float(k)/float(uG.z-1); c=texelFetch(tHc,ivec2(s&1023,s>>10),0);
 float r=c.a*1.275e-4*float(uG.w)*mix(1.,.30,smoothstep(.45,1.,t)); vec3 V=eye-p; float l=length(V); S=normalize(cross(T,V/l)); float w=max(r,px*l*.5); gl_Position=uVP*vec4(p+S*sd*w,1.); return r/w; }`;
export const HAIR_V = HEAD + SH + RIBBON + `uniform vec3 uEye; uniform float uPix; out vec3 vP,vT,vS; out vec4 vX,vA; flat out vec3 vC; flat out float vR;
void main(){ vec4 c; float t,sd; int s; float a=ribbon(uEye,uPix,vP,vT,vS,t,c,sd,s); vC=c.rgb*c.rgb; vX=vec4(sd,a,t,c.a); vR=float(s&4095); int j=t<.5?0:1; float f=t<.5?t*2.:t*2.-1.; ivec2 q=ivec2((s&255)*3,s>>8); vA=mix(texelFetch(tHk,q+ivec2(j,0),0),texelFetch(tHk,q+ivec2(j+1,0),0),f); }`;
export const HAIR_F = HEAD + NOISE + SH + ENV + `in vec3 vP,vT,vS; in vec4 vX,vA; flat in vec3 vC; flat in float vR; uniform vec3 uEye; uniform vec4 uHk,uDbg; layout(location=0) out vec4 o;
float ga(float b,float x){return exp(-.5*x*x/(b*b))/(2.506628*b);} float fr(float c){return .0465+.9535*pow(1.-c,5.);}
const float ST[8]=float[8](.6180340,.7548777,.5698403,.8191725,.6710436,.5497005,.8566749,.7338919);
void main(){ float n=fract(h11(vR)+ign(gl_FragCoord.xy)-uSeed.x+fract(uSeed.w*ST[int(vR)&7])); 
#ifdef SOFT
 float cov=clamp(vX.y,0.,1.); if(cov<.004) discard;                       // few and far between: laid over what is behind them
#elif defined(FINE)
 float cov=1.; int k_=int(clamp(vX.y,0.,1.)*4.+n); if(k_<1) discard; int m_=((1<<k_)-1)<<int(4.*fract(h11(vR+7.)*13.7+n*3.17+ign(gl_FragCoord.yx+5.))); gl_SampleMask[0]=(m_|(m_>>4))&15;        // each hair covers some of the four grains of a picture point, always others: layers add up and nothing fizzes when he moves
#else
 float cov=1.; if(clamp(vX.y,0.,1.)<=n) discard;                      // each hair throws its own dice, so that layers add up
#endif
 vec3 T=normalize(vT),V=normalize(uEye-vP),L=toKey(vP),S=normalize(vS); float x=clamp(vX.x,-1.,1.); vec3 F=normalize(cross(S,T)); if(dot(F,V)<0.) F=-F; vec3 N=normalize(S*x*.92+F*sqrt(max(1.-x*x*.85,0.)));
 vec3 C=vC*mix(.86,1.04,vX.z); float rg=uHk.x; vec3 c=vec3(0.);
 // sky: what reaches this strand through its neighbours
 
#ifdef BODY
#define LH uLb
#define HB 0.
#else
#define LH uLh
#define HB 1.
#endif
 vec3 sk=max(LH[0]*vA.x+LH[1]*vA.y+LH[2]*vA.z+LH[3]*vA.w,vec3(0.))/(4.*PI); vec3 fn=V-T*dot(V,T); fn=normalize(fn+F*1e-3); vec3 e0=irr(fn,HB)/PI; float av=dot(LH[0],vec3(.333))*.2821; vec3 amb=mix(sk,sk*clamp(e0/max(av,1e-4),vec3(.4),vec3(1.8)),.5); float vis=clamp(vA.x/3.545,0.,1.); vec3 deep=max(C,vec3(.02))/(1.-.82*C*(1.-vis));                       // light goes from hair to hair: pale hair glows, dark hair does not
 c+=deep*amb*uHk.y; vec3 Rr=reflect(-V,N); c+=env(Rr,.42)*(.0465+.12*pow(1.-abs(dot(V,N)),4.))*vis*1.35*uHk.z;
 // the lamp or the sun
 if(uKeyC.w>0.){ float rnd=ign(gl_FragCoord.xy+vR); float s=solid(vP,L,rnd,.0012); if(s>0.){ float a=hairDepth(vP,rnd); vec3 sh=s*mix(vec3(exp(-1.25*a)),pow(C+.02,vec3(.7))*exp(-.60*a),.45);
  float sl=clamp(dot(T,L),-1.,1.),sv=clamp(dot(T,V),-1.,1.),vl=dot(V,L); float cd=cos(.5*abs(asin(sv)-asin(sl))); vec3 Lp=L-sl*T,Vp=V-sv*T; float cp=dot(Lp,Vp)*inversesqrt(dot(Lp,Lp)*dot(Vp,Vp)+1e-4),ch=sqrt(clamp(.5+.5*cp,0.,1.)); float b=rg*rg; vec3 q=vec3(0.);
  float ca=.9976,sa=-.0698; float shf=2.*sa*(ca*ch*sqrt(1.-sv*sv)+sa*sv); q+=ga(b*1.414*max(ch,.05),sl+sv-shf)*.25*ch*fr(sqrt(clamp(.5+.5*vl,0.,1.)))*uHk.z;                 // off the surface
  float ia=1./(1.19/cd+.36*cd),h=ch*(1.+ia*(.6-.8*cp)),f=fr(cd*sqrt(clamp(1.-h*h,0.,1.))); q+=ga(b*.5+.02,sl+sv-.035)*exp(-3.65*cp-3.98)*(1.-f)*(1.-f)*pow(C,vec3(.5*sqrt(max(1.-(h*ia)*(h*ia),0.))/cd));       // through it
  f=fr(cd*.5); q+=ga(b*2.,sl+sv-.14)*exp(17.*cp-16.78)*(1.-f)*(1.-f)*f*pow(C,vec3(.8/cd))*1.5;                                                       // in, round and out again
  float kd=1.-abs(sl),nl=clamp((dot(fn,L)+1.)*.25,0.,1.); q+=C*mix(nl,kd,.38)/PI*uHk.w; c+=uKeyC.rgb*q*sh; } }
 if(uDbg.x>.5) c=uDbg.x<2.5?vC:vec3(vis); if(any(isnan(c))||any(isinf(c))) c=vC*LH[0]*.15; o=vec4(c*cov,cov); }`;
export const SOFT = { transparent: true, premultipliedAlpha: true, blending: THREE.NormalBlending, depthWrite: false };
const DARK_V = HEAD + RIBBON + `uniform vec3 uKeyP,uKeyD; uniform vec4 uShK; out float vZ; out float vA; void main(){ vec3 p,T,S; vec4 c; float t,sd; int s; float l=length(uKeyP); vA=ribbon(uKeyP,uShK.x*uShK.z/l,p,T,S,t,c,sd,s); vZ=dot(p-uKeyP,uKeyD); }`;
const FRONT_F = HEAD + `in float vZ,vA; out vec4 o; void main(){ o=vec4(vZ,0.,0.,1.); }`;
const THICK_F = HEAD + `uniform sampler2D tHz; in float vZ,vA; out vec4 o; void main(){ float d=(vZ-texelFetch(tHz,ivec2(gl_FragCoord.xy),0).r)*1000.; o=vec4(step(d,1.5),step(d,4.),step(d,10.),1.)*vA; }`;
export function ribbonMesh(K, n) { const ge = new THREE.InstancedBufferGeometry(), ix = []; for (let j = 0; j < K - 1; j++) { const a = j * 2; ix.push(a, a + 1, a + 2, a + 2, a + 1, a + 3); } ge.setIndex(ix); ge.instanceCount = n; return ge; }
export async function growHair(m, base, tick) {
  const b = await readBox(base + 'hair.bin', tick), M = b.meta, r = m.r, ns = M.strands, np = M.points, H = Math.ceil(np / HW), Hs = Math.ceil(ns / HW), U = m.U;
  const rest = new Float32Array(HW * H * 4), str = new Float32Array(HW * Hs * 4), col = new Uint8Array(HW * Hs * 4), k = [0, 1, 2].map(i => (M.hi[i] - M.lo[i]) / 65535), pt = b.raw.pt;
  for (const g of M.groups) for (let i = 0; i < g.n; i++) { const s = g.first + i; str[s * 4] = b.raw.a0[s]; str[s * 4 + 1] = b.raw.a1[s]; str[s * 4 + 2] = g.K; str[s * 4 + 3] = g.name === 'lash 0 up' ? 1 : g.name === 'lash 1 up' ? 2 : 0; for (let c = 0; c < 3; c++) col[s * 4 + c] = b.raw.col[s * 3 + c]; col[s * 4 + 3] = b.raw.rad[s]; for (let j = 0; j < g.K; j++) { const q = g.point + i * g.K + j; for (let c = 0; c < 3; c++) rest[q * 4 + c] = M.lo[c] + pt[q * 3 + c] * k[c]; rest[q * 4 + 3] = s * 16 + j; } }
  const sky = b.get('sky'), Hk = Math.ceil(ns / 256), sk = new Uint16Array(768 * Hk * 4); for (let i = 0; i < ns * 12; i++) { const s = i / 12 | 0, j = i % 12; sk[((s >> 8) * 768 + (s & 255) * 3 + (j >> 2)) * 4 + (j & 3)] = THREE.DataUtils.toHalfFloat(sky[i]); }
  const T = { tHp: u(null), tHc: u(dataTex(col, HW, Hs, THREE.RGBAFormat, THREE.UnsignedByteType)), tHk: u(dataTex(sk, 768, Hk, THREE.RGBAFormat, THREE.HalfFloatType)) }; m.hairP = target(HW, H, { type: THREE.FloatType }); T.tHp.value = m.hairP.texture; m.uHk = u(new THREE.Vector4(.30, 1, 1, 1)); U.uPix = u(1e-3);
  // his skin at rest, kept to compare with
  const W = m.tA.width, A = target(W, m.tA.height, { type: THREE.FloatType }), B = target(W, m.tA.height, { type: THREE.FloatType, count: 2 }); m.uN.value = 0; m.pA.run(r, A); m.pB.m.uniforms.tPos.value = A.texture; m.pB.run(r, B); m.pB.m.uniforms.tPos.value = m.tA.texture;
  m.follow = new Pass(FOLLOW, { ...U, uLash: (m.uLash = u(new THREE.Vector2())), uSw: (m.uSw = u([0, 1, 2].map(() => new THREE.Vector3()))), tHr: u(dataTex(rest, HW, H, THREE.RGBAFormat, THREE.FloatType)), tHs: u(dataTex(str, HW, Hs, THREE.RGBAFormat, THREE.FloatType)), rPos: u(A.texture), rNrm: u(B.textures[0]), rTan: u(B.textures[1]) });
  m.hairs = []; m.hdark = [new THREE.Scene(), new THREE.Scene()];
  for (const g of M.groups) { const every = m.o.thin?.[g.name] ?? 1, ge = ribbonMesh(g.K, Math.floor(g.n / every)), G = { ...T, uG: u(new THREE.Vector4(g.first, g.point, g.K, every)), uHk: m.uHk };          // small pictures: fewer hairs, each as thick as those it stands for
    const few = /^(pate|down|stubble|ear|lash)/.test(g.name), h = m.add(ge, m.mat(HAIR_V, (few ? '#define SOFT\n' : m.fine ? '#extension GL_OES_sample_variables : require\n#define FINE\n' : '') + HAIR_F, G, few ? SOFT : {})); h.name = g.name; h.renderOrder = 2; m.hairs.push(h);
    if (g.shadow) [FRONT_F, THICK_F].forEach((f, i) => { const d = new THREE.Mesh(ge, m.mat(DARK_V, f, { ...G, uVP: U.uShM }, i ? { depthTest: false, depthWrite: false, blending: THREE.CustomBlending, blendEquation: THREE.AddEquation, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor } : {})); d.frustumCulled = false; m.hdark[i].add(d); }); }
  m.hairLight = i => { if (i) return; const gl = r.getContext(), S = m.o.shadow; m.follow.run(r, m.hairP); if (!m.L.key) return; m.hz ??= target(S, S, { type: THREE.FloatType, format: THREE.RedFormat, depthBuffer: true }); m.ho ??= target(S, S); r.setRenderTarget(m.hz); r.setClearColor(0, 1); gl.clearColor(1e6, 1e6, 1e6, 1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); r.render(m.hdark[0], m.addp.c); U.tHz.value = m.hz.texture; r.setRenderTarget(m.ho); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); r.render(m.hdark[1], m.addp.c); U.tHo.value = m.ho.texture; };
  m.hairReady = true; m.hairTriangles = M.groups.reduce((a, g) => a + g.n * (g.K - 1) * 2, 0); return b.raw.skin ? b.get('skin') : null;
}
