// The jumper: a knit seen from close by, a ribbed collar, and loose wool standing off it.
import * as THREE from './three.module.min.js';
import { readBox, dataTex, image } from './lib.js';
import { HEAD, NOISE, SH, ENV, TRUNK } from './glsl.js';
import { ribbonMesh, HAIR_V, HAIR_F, SOFT } from './hair.js';
const u = v => ({ value: v });
export const BREATH = TRUNK + `uniform float uBreath; vec3 breathe(vec3 p){ float w=smoothstep(.17,.02,p.y),u=smoothstep(.168,.088,p.y); return trunk(p+uBreath*vec3(p.x*.014*w,.0016*w+.0088*u,.0045*w*smoothstep(-.06,.10,p.z))); }`;
const V = HEAD + SH + BREATH + `uniform mat4 uVP; uniform vec3 uKeyP,uKeyD; in vec3 position,normal; in vec4 tang; in vec2 uv; in vec3 part; in vec4 a0,a1,a2,a3,a4; out vec3 vP,vN,vT,vE,vC; out vec4 vK; out vec2 vU,vS; out float vZ;
void main(){ vS=part.yz; vP=breathe(position); vN=trunkv(normal); vT=trunkv(tang.xyz); vU=uv; vK=vec4(clamp(a0.x/.886227,0.,1.),part.x,0.,tang.w); float t[9],b[9]; t[0]=a0.x;t[1]=a0.y;t[2]=a0.z;t[3]=a0.w;t[4]=a1.x;t[5]=a1.y;t[6]=a1.z;t[7]=a1.w;t[8]=a2.x; b[0]=a2.y;b[1]=a2.z;b[2]=a2.w;b[3]=a3.x;b[4]=a3.y;b[5]=a3.z;b[6]=a3.w;b[7]=a4.x;b[8]=a4.y; vE=vec3(0.);vC=vec3(0.); for(int k=0;k<9;k++){vE+=uLb[k]*t[k];vC+=uLb[k]*b[k];} vE=max(vE,vec3(0.));vC=max(vC,vec3(0.)); vZ=dot(vP-uKeyP,uKeyD); gl_Position=uVP*vec4(vP,1.); }`;
const F = HEAD + NOISE + SH + ENV + `in vec3 vP,vN,vT,vE,vC; in vec4 vK; in vec2 vU,vS; uniform vec3 uEye,uWool; uniform vec4 uDbg,uKn; uniform sampler2D tKnit; layout(location=0) out vec4 o;
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1.,0.)),f.x),mix(h21(i+vec2(0.,1.)),h21(i+1.),f.x),f.y);}
void main(){ float sd=min(vS.x,vS.y)*1000.; if(sd<0.) discard; vec3 N=normalize(vN),V=normalize(uEye-vP); if(dot(N,V)<0.) N=-N; vec3 T=normalize(vT-N*dot(vT,N)),B=cross(N,T)*(vK.w>.5?1.:-1.); vec2 uv=vU; float rib=step(3.5,vK.y); uv+=vec2(vn(vU*.13),vn(vU*.13+37.))*.8+vec2(vn(vU*.6+5.),vn(vU*.6+71.))*.16; float r1=vn(vU*.05+9.),r2=vn(vU*.37+3.); float hs=0.,rh=1.;
 if(rib>.5){ float c=vU.x/1.15,k=cos(3.14159*2.*c); hs=-sin(6.28318*c)*.95; rh=.5+.5*k; uv=vec2(c*1.+.5+.28*sin(6.28318*c)/6.28318,vU.y*1.02); }
 vec4 kn=texture(tKnit,uv*uKn.xy); vec2 g=kn.xy*2.-1.; g*=abs(g)*uKn.z*(.84+.32*vn(vU*.45+13.)); float ao=kn.z;
 // stitches smaller than two or three pixels cannot be drawn one by one: they blur into plain wool, as they do for the eye
 // where the cloth is stretched the gaps between the stitches may not turn into black dots
 vec2 fw=fwidth(vU); float far=smoothstep(.56,.14,max(fw.x,fw.y*.62)); g*=far*.80; ao=mix(.80,ao,far*.42); kn.w=mix(.5,kn.w,far); if(rib>.5){ float fr=smoothstep(.75,.35,fw.x); hs*=fr; rh=mix(.62,rh,fr); } if(rib>.5){ g*=mix(.35,.85,rh); g.x+=hs; ao=mix(.30,1.,smoothstep(0.,.75,rh))*mix(.8,ao,.8); }
 if(rib<.5&&sd<7.){ ao*=mix(.62,1.,smoothstep(0.,2.4,sd))*(1.+.10*smoothstep(1.5,3.5,sd)*smoothstep(7.,3.5,sd)); g*=mix(.55,1.,smoothstep(0.,3.,sd)); }
 vec3 n=normalize(N-T*g.x-B*g.y); vec3 L=toKey(vP); float nl=dot(n,L),nv=max(dot(n,V),.03),NV=max(dot(N,V),.03); vec3 wool=uWool*mix(.66,1.36,kn.w)*mix(.86,1.14,r2)*mix(.86,1.14,r1); wool=mix(wool,wool*vec3(1.22,1.16,1.05),.55*smoothstep(.45,.85,vn(vU*.021+3.)));
 float s=uKeyC.w>0.&&dot(N,L)>-.3?solid(vP,N,ign(gl_FragCoord.xy),.0012)*throughHair(vP):0.; float occ=mix(1.,ao,.85);
 vec3 E=(vE+vC*.12)*clamp(irr(n,0.)/max(irr(N,0.),vec3(1e-4)),vec3(.35),vec3(2.))*occ; float dl=max((nl+.18)/1.18,0.); E+=uKeyC.rgb*dl*s*mix(occ,1.,.35*max(nl,0.)); vec3 c=wool*E/PI;
 // light caught in the loose fibres at the edge
 float rim=pow(1.-NV,3.2); c+=(vE*.9+uKeyC.rgb*s*(.25+.75*max(dot(N,L),0.)))*rim*(uWool*1.5+.003)*.42; vec3 H=normalize(L+V); c+=uKeyC.rgb*s*max(nl,0.)*ggx(max(dot(n,H),0.),.42)*vis(nv,max(nl,1e-3),.42)*.02*occ;
 if(uDbg.x>.5) c=uDbg.x<1.5?vec3(.18)*E/PI*2.5:uDbg.x<2.5?wool:uDbg.x<3.5?n*.5+.5:vec3(ao); o=vec4(c,1.); }`;
export async function dress(m, base, tick) {
  const b = await readBox(base + 'jumper.bin', tick), M = b.meta, n = b.raw.pos.length / 3, g = new THREE.BufferGeometry(), at = (k, a, c) => g.setAttribute(k, new THREE.BufferAttribute(a, c)); m.U.uBreath = u(0);
  const nr = b.get('nrm'), tn = b.get('tan'), t4 = new Float32Array(n * 4), pt = new Float32Array(n * 3), p = b.get('prt'), ct = b.get('cut'); for (let i = 0; i < n; i++) { for (let c = 0; c < 3; c++) t4[i * 4 + c] = tn[i * 3 + c]; t4[i * 4 + 3] = b.raw.hand[i]; pt[i * 3] = b.raw.part[i]; pt[i * 3 + 1] = ct[i * 2]; pt[i * 3 + 2] = ct[i * 2 + 1]; }
  at('position', b.raw.pos, 3); at('normal', nr, 3); at('tang', t4, 4); at('uv', b.raw.uv, 2); at('part', pt, 3); for (let j = 0; j < 5; j++) { const a = new Float32Array(n * 4); for (let i = 0; i < n; i++) for (let c = 0; c < 4; c++) if (j * 4 + c < 18) a[i * 4 + c] = p[i * 18 + j * 4 + c]; at('a' + j, a, 4); } g.setIndex(new THREE.BufferAttribute(b.raw.idx, 1));
  const k = new THREE.Texture(await image(base + 'knit.webp', tick)); k.flipY = false; k.wrapS = k.wrapT = THREE.RepeatWrapping; k.generateMipmaps = true; k.minFilter = THREE.LinearMipmapLinearFilter; k.magFilter = THREE.LinearFilter; k.anisotropy = 8; k.needsUpdate = true;
  m.wool = u(new THREE.Vector3(.026, .032, .047)); const X = { tKnit: u(k), uKn: u(new THREE.Vector4(1 / M.tile[0], 1 / M.tile[1], M.slope, 0)), uWool: m.wool }; m.jumper = m.add(g, m.mat(V, F, X)); m.cast(g, V);
  // loose wool: the hair's own code, standing still
  const np = M.n * M.K, HW = 1024, H = Math.ceil(np / HW), pos = new Float32Array(HW * H * 4), Hs = Math.ceil(M.n / HW), col = new Uint8Array(HW * Hs * 4), Hk = Math.ceil(M.n / 256), sk = new Float32Array(768 * Hk * 4), kk = [0, 1, 2].map(i => (M.hi[i] - M.lo[i]) / 65535);
  for (let i = 0; i < np; i++) for (let c = 0; c < 3; c++) pos[i * 4 + c] = M.lo[c] + b.raw.fz[i * 3 + c] * kk[c]; for (let i = 0; i < M.n; i++) { for (let c = 0; c < 3; c++) col[i * 4 + c] = b.raw.fc[i * 3 + c]; col[i * 4 + 3] = b.raw.fr[i]; const a = b.raw.fa[i]; for (let j = 0; j < 3; j++) for (let c = 0; c < 4; c++) sk[((i >> 8) * 768 + (i & 255) * 3 + j) * 4 + c] = p[a * 18 + c] * 2.4; }
  const T = { tHp: u(dataTex(pos, HW, H, THREE.RGBAFormat, THREE.FloatType)), tHc: u(dataTex(col, HW, Hs, THREE.RGBAFormat, THREE.UnsignedByteType)), tHk: u(dataTex(sk, 768, Hk, THREE.RGBAFormat, THREE.FloatType)), uHk: u(new THREE.Vector4(.34, 1, .6, 1)), uG: u(new THREE.Vector4(0, 0, M.K, 1)) };
  const h = m.add(ribbonMesh(M.K, M.n), m.mat('#define BODY\n' + BREATH + HAIR_V, '#define BODY\n#define SOFT\n' + HAIR_F, T, SOFT)); h.name = 'wool'; h.renderOrder = 3; m.meta.triangles += M.triangles;
}
