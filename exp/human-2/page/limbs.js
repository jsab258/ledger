// Hands, jumper cuffs and boots: carried by the bones alone.
import * as THREE from './three.module.min.js'; import * as G from './glsl.js'; import { picture } from './pics.js';
const u = v => ({ value: v });
const V = nb => G.HEAD + `uniform mat4 uVP; uniform vec4 uB[${nb * 3}]; in vec3 position,normal,tangent; in vec2 uv; in vec2 ex; in vec4 wi,ww; in float kind,ao; out vec3 vP,vN,vT,vR; out vec2 vU,vX; out float vM,vO;
void main(){ vec4 p=vec4(position,1.); vec3 q=vec3(0.),n=vec3(0.),t=vec3(0.); float s=0.; for(int k=0;k<4;k++){ int b=int(wi[k]+.5)*3; float w=ww[k]; mat3 m=transpose(mat3(uB[b].xyz,uB[b+1].xyz,uB[b+2].xyz)); q+=w*vec3(dot(uB[b],p),dot(uB[b+1],p),dot(uB[b+2],p)); n+=w*(m*normal); t+=w*(m*tangent); s+=w; } vP=q/s; vN=n; vT=t; vU=uv; vX=ex; vM=kind; vO=ao; vR=position; gl_Position=uVP*vec4(vP,1.); }`;
const F = G.HEAD + G.LIGHT + `in vec3 vP,vN,vT,vR; in vec2 vU,vX; in float vM,vO; uniform sampler2D tBa,tBn,tBr,tK; layout(location=0) out vec4 o;
float h13(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float vn3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h13(i),h13(i+vec3(1.,0.,0.)),f.x),mix(h13(i+vec3(0.,1.,0.)),h13(i+vec3(1.,1.,0.)),f.x),f.y),mix(mix(h13(i+vec3(0.,0.,1.)),h13(i+vec3(1.,0.,1.)),f.x),mix(h13(i+vec3(0.,1.,1.)),h13(i+vec3(1.,1.,1.)),f.x),f.y),f.z);}
float fbm(vec3 p){return .5*vn3(p)+.25*vn3(p*2.03+7.)+.125*vn3(p*4.1+3.)+.0625*vn3(p*8.2+1.);}
void main(){ vec3 N=normalize(vN),V=normalize(uEye-vP),L=toKey(vP); vec3 n=N,alb,key=keyAt(vP); float r=.5,f0=.04,occ=vO; float sh=dot(N,L)>-.25?solid(vP,N,ign(gl_FragCoord.xy),.0012):0.; vec3 c;
 if(vM<4.5){ vec2 m=vec2(vU.x,vU.y)/.09; vec4 k=texture(tK,m); float rib=cos(vU.x/.0062*6.2832); vec3 T=normalize(cross(N,vec3(0.,1.,.01))),B=cross(N,T); n=normalize(N-T*((k.x*2.-1.)*.6-sin(vU.x/.0062*6.2832)*.55)-B*(k.y*2.-1.)*.6); alb=vec3(.020,.023,.030)*(k.z*2.2+.25)*(.62+.38*rib); occ*=.7+.3*rib; r=.9; f0=.02; }
 else if(vM<5.5){ vec3 T=normalize(vT-N*dot(vT,N)),B=cross(N,T); vec3 t=texture(tBn,vU).xyz*2.-1.; n=normalize(T*t.x+B*t.y+N*max(t.z,.2)); alb=pow(texture(tBa,vU).rgb,vec3(2.2)); r=clamp(texture(tBr,vU).r,.18,1.); }
 else { vec3 p=vR; float a=fbm(p*46.),b=vn3(p*150.),d=fbm(p*vec3(190.,190.,190.)+11.),kn=vX.x*1.; float back=vU.x; alb=vec3(.40,.215,.142); }
 `;
const SKIN = `
 if(vM>5.5){ vec3 p=vR; float knuckle=vU.x,nail=smoothstep(.35,.6,vU.y),back=vX.x; float a=fbm(p*46.),b=vn3(p*170.),d=fbm(p*230.+11.); vec3 pale=vec3(.43,.245,.165),red=vec3(.40,.145,.095); alb=mix(pale,red,clamp(.18+.55*knuckle+.5*(a-.45)+.25*(1.-back),0.,1.)); float vein=smoothstep(.05,.0,abs(fbm(p*vec3(38.,20.,38.)+5.)-.46))*back; alb=mix(alb,vec3(.26,.20,.17),vein*.30); alb*=mix(.84,1.10,b); float spot=smoothstep(.70,.76,fbm(p*95.+31.))*back; alb=mix(alb,vec3(.20,.10,.055),spot*.45); alb=mix(alb,vec3(.47,.27,.20)*(.85+.3*smoothstep(.6,.9,vU.y)),nail*.8); alb=mix(alb,vec3(.07,.05,.04),smoothstep(.12,.32,vU.y)*(1.-smoothstep(.32,.55,vU.y))*.45); alb*=.80;
  float e=.0011; vec3 g=vec3(fbm((p+vec3(e,0.,0.))*230.+11.),fbm((p+vec3(0.,e,0.))*230.+11.),fbm((p+vec3(0.,0.,e))*230.+11.))-d; vec3 w=vec3(vn3((p+vec3(e,0.,0.))*vec3(120.,420.,120.)),vn3((p+vec3(0.,e,0.))*vec3(120.,420.,120.)),vn3((p+vec3(0.,0.,e))*vec3(120.,420.,120.)))-vn3(p*vec3(120.,420.,120.)); vec3 G=(g*1.1+w*.55*(knuckle+.25))*(1.-nail); n=normalize(N-(G-N*dot(G,N))*1.15); r=mix(.47+.1*b,.30,nail); f0=.028;
  float nl=dot(n,L); vec3 dif=vec3(max((nl+.22)/1.22,0.),max((nl+.10)/1.10,0.),max((nl+.06)/1.06,0.)); vec3 E=irr(n)*pow(vec3(occ),vec3(.80,1.,1.05)); c=alb/PI*(E+key*dif*sh); }
 else { float nl=max(dot(n,L),0.); c=alb/PI*(irr(n)*occ+key*nl*sh); }
 float nl=max(dot(n,L),0.),nv=max(dot(n,V),.04); vec3 H=normalize(L+V); float A=r*r; c+=key*sh*nl*(f0+(1.-f0)*pow(1.-max(dot(V,H),0.),5.))*ggx(max(dot(n,H),0.),A)*vis(nv,max(nl,.02),A); vec2 eb=envB(nv,r); c+=env(reflect(-V,n),r)*(f0*eb.x+eb.y)*clamp(pow(nv+occ,exp2(-16.*r-1.))-1.+occ,0.,1.); o=vec4(c,1.); }`;
export class Limbs {
  static async make(r, st, box) {
    const s = new Limbs(), m = box.meta, g = s.geo = new THREE.BufferGeometry(), at = (n, a, k, norm = false) => g.setAttribute(n, new THREE.BufferAttribute(a, k, norm)); at('position', box.get('pos'), 3); at('normal', box.raw.nor, 3, true); at('tangent', box.raw.tan, 3, true); at('uv', box.get('uv'), 2); at('ex', box.raw.ex, 2, true); at('kind', Float32Array.from(box.raw.kind), 1); at('ao', box.raw.ao, 1, true); at('wi', box.raw.wi, 4); at('ww', box.raw.ww, 4, true); g.setIndex(new THREE.BufferAttribute(box.raw.tri, 1)); s.triangles = m.clothes; const nb = m.bones.length;
    s.B = new Float32Array(nb * 12); s.u = { uB: u(s.B) }; const U = { ...st.U, ...s.u, tBa: u(await picture(r, 'boot-albedo.webp')), tBn: u(await picture(r, 'boot-normal.webp')), tBr: u(await picture(r, 'boot-rough.webp')), tK: u(await picture(r, 'knit.png', true)) };
    s.m = new THREE.RawShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: V(nb), fragmentShader: F + SKIN, uniforms: U, side: THREE.DoubleSide, blending: THREE.NoBlending }); const me = new THREE.Mesh(g, s.m); me.frustumCulled = false; st.scene.add(me); const c = new THREE.Mesh(g, new THREE.RawShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: V(nb), fragmentShader: G.CAST_F, uniforms: { ...U, uVP: st.U.uShM }, side: THREE.DoubleSide, blending: THREE.NoBlending })); c.frustumCulled = false; st.cast.add(c); return s;
  }
  follow(B) { this.B.set(B); }
}
