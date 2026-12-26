// The light and the materials, written for this man. World: metres, y up.
export const HEAD = `precision highp float; precision highp int; precision highp sampler2D; precision highp sampler2DArray;
#define PI 3.14159265
ivec2 cc(int i){return ivec2(i&255,i>>8);}
`;
// ---- the cloth is put together: places, normals, thread direction, sky, slopes of the fine folds
export const places = (kp, bones) => HEAD + `uniform sampler2D tRest,tWi,tWw; uniform sampler2DArray tShape; uniform float uC[${Math.max(kp, 1)}]; uniform vec4 uB[${bones * 3}]; out vec4 o;
void main(){ ivec2 c=ivec2(gl_FragCoord.xy); vec4 p=vec4(texelFetch(tRest,c,0).xyz,1.); ${kp ? `for(int i=0;i<${kp};i++) p.xyz+=uC[i]*texelFetch(tShape,ivec3(c,i),0).xyz;` : ''}
 vec4 wi=texelFetch(tWi,c,0),ww=texelFetch(tWw,c,0); vec3 q=vec3(0.); for(int k=0;k<4;k++){ int b=int(wi[k]*255.+.5)*3; q+=ww[k]*vec3(dot(uB[b],p),dot(uB[b+1],p),dot(uB[b+2],p)); } o=vec4(q/(ww.x+ww.y+ww.z+ww.w),1.); }`;
export const normals = HEAD + `uniform sampler2D tPos,tN4,tNk; out vec4 o; vec3 P(float i){return texelFetch(tPos,cc(int(i+.5)),0).xyz;}
void main(){ ivec2 c=ivec2(gl_FragCoord.xy); vec4 q=texelFetch(tN4,c,0); int k=int(texelFetch(tNk,c,0).x+.5); vec3 a=P(q.x),b=P(q.y),d=P(q.z); vec3 n=k==0?cross(d-a,P(q.w)-b):k==1?cross(b-a,d-a):cross(a-texelFetch(tPos,c,0).xyz,b-texelFetch(tPos,c,0).xyz); o=vec4(n/max(length(n),1e-12),0.); }`;
export const threads = HEAD + `uniform sampler2D tPos,tNrm,tT4,tA4,tCw; out vec4 o; vec3 P(float i){return texelFetch(tPos,cc(int(i+.5)),0).xyz;}
void main(){ ivec2 c=ivec2(gl_FragCoord.xy); int w=int(texelFetch(tCw,c,0).x+.5); vec3 p=texelFetch(tPos,cc(w),0).xyz,n=texelFetch(tNrm,cc(w),0).xyz; vec4 q=texelFetch(tT4,c,0),a=texelFetch(tA4,c,0); vec3 t=a.x*(P(q.x)-p)+a.y*(P(q.y)-p)+a.z*(P(q.z)-p)+a.w*(P(q.w)-p); t-=n*dot(n,t); o=vec4(t/max(length(t),1e-12),0.); }`;
export const skies = ks => HEAD + `uniform sampler2DArray tS0,tS; uniform float uC[${Math.max(ks, 1)}]; layout(location=0) out vec4 a; layout(location=1) out vec4 b; layout(location=2) out vec4 d;
void main(){ ivec2 c=ivec2(gl_FragCoord.xy); a=texelFetch(tS0,ivec3(c,0),0); b=texelFetch(tS0,ivec3(c,1),0); d=texelFetch(tS0,ivec3(c,2),0); ${ks ? `for(int i=0;i<${ks};i++){ a+=uC[i]*texelFetch(tS,ivec3(c,i*3),0); b+=uC[i]*texelFetch(tS,ivec3(c,i*3+1),0); d+=uC[i]*texelFetch(tS,ivec3(c,i*3+2),0); }` : ''} }`;
export const slopes = kn => HEAD + `uniform sampler2DArray tSl; uniform float uC[${Math.max(kn, 1)}]; uniform float uS0; out vec4 o; void main(){ ivec2 c=ivec2(gl_FragCoord.xy); vec2 s=(texelFetch(tSl,ivec3(c,0),0).xy-.50196)*uS0*2.; ${kn ? `for(int i=0;i<${kn};i++) s+=(texelFetch(tSl,ivec3(c,i+1),0).xy-.50196)*2.*uC[i];` : ''} o=vec4(s,0.,1.); }`;
// ---- drawing
export const VERT = HEAD + `uniform sampler2D tPos,tNrm,tTan,tCw,tSa,tSb,tSd; uniform mat4 uVP; uniform vec3 uL[9]; uniform float uCast; in float aCorner; in vec3 aShift,aNormal; in vec2 uv; in float aSky,aMat; out vec3 vP,vN,vT,vE; out vec2 vU; out float vM,vO,vS;
void main(){ int c=int(aCorner+.5),s=int(texelFetch(tCw,cc(c),0).x+.5); vec3 P=texelFetch(tPos,cc(s),0).xyz,N=texelFetch(tNrm,cc(s),0).xyz,T=texelFetch(tTan,cc(c),0).xyz,B=cross(N,T);
 vS=aNormal.z<-.01?-1.:1.; vP=P+(T*aShift.x+B*aShift.y+N*aShift.z)*(1.-uCast); vN=T*aNormal.x+B*aNormal.y+N*aNormal.z; vT=T; vU=uv; vM=aMat; int k=int(aSky+.5); vec4 a=texelFetch(tSa,cc(k),0),b=texelFetch(tSb,cc(k),0),d=texelFetch(tSd,cc(k),0);
 vE=max(a.x*uL[0]+a.y*uL[1]+a.z*uL[2]+a.w*uL[3]+b.x*uL[4]+b.y*uL[5]+b.z*uL[6]+b.w*uL[7]+d.x*uL[8],vec3(0.)); vO=clamp(a.x/.886227,0.,1.); gl_Position=uVP*vec4(vP,1.); }`;
export const CAST_F = HEAD + `uniform vec3 uKeyP,uKeyD; in vec3 vP; out vec4 o; void main(){ o=vec4(dot(vP-uKeyP,uKeyD),0.,0.,1.); }`;
export const LIGHT = `uniform vec3 uLw[9]; uniform vec4 uKeyC; uniform vec3 uKeyP,uKeyD,uKeyX,uKeyY; uniform mat4 uShM; uniform vec4 uShK; uniform sampler2D tSh; uniform sampler2D uEnv; uniform vec4 uEnvK; uniform vec4 uSeed; uniform vec3 uEye;
float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715)))+uSeed.x);}
vec3 irr(vec3 n){ float b[9];b[0]=.886227;b[1]=1.023328*n.y;b[2]=1.023328*n.z;b[3]=1.023328*n.x;b[4]=.858086*n.x*n.y;b[5]=.858086*n.y*n.z;b[6]=.247708*(3.*n.z*n.z-1.);b[7]=.858086*n.x*n.z;b[8]=.429043*(n.x*n.x-n.y*n.y); vec3 r=vec3(0.); for(int i=0;i<9;i++) r+=uLw[i]*b[i]; return max(r,vec3(1e-4)); }
vec2 eqr(vec3 d){return vec2(fract(atan(d.x,-d.z)/(2.*PI)+1.),acos(clamp(d.y,-1.,1.))/PI);}
vec3 envL(vec2 e,float t){return texture(uEnv,vec2((1.+e.x*256.)/258.,(t*130.+1.+e.y*128.)/1040.)).rgb;}
vec3 env(vec3 d,float r){ float R[8];R[0]=0.;R[1]=.12;R[2]=.22;R[3]=.34;R[4]=.48;R[5]=.64;R[6]=.82;R[7]=1.; int k=0; for(int i=0;i<7;i++) if(r>=R[i]) k=i; float f=clamp((r-R[k])/(R[k+1]-R[k]),0.,1.); vec2 e=eqr(d); return mix(envL(e,float(k)),envL(e,float(k+1)),f)*uEnvK.y; }
vec3 toKey(vec3 P){return uKeyC.w>1.5?normalize(uKeyP-P):-uKeyD;}
vec3 keyAt(vec3 P){ float d=length(uKeyP-P); return uKeyC.rgb*(uKeyC.w>1.5?uShK.w/(d*d):1.); }
// 1 = lit. uShK: size of one texel, width of the lamp as seen (radians), width of the map in metres at the middle, square of the distance at which the lamp's strength was measured
float solid(vec3 P,vec3 N,float rnd,float lift){ if(uKeyC.w<.5) return 0.; vec4 c=uShM*vec4(P+N*lift,1.); vec3 s=vec3(c.xy/c.w*.5+.5,dot(P+N*lift-uKeyP,uKeyD)); if(any(lessThan(s.xy,vec2(0.)))||any(greaterThan(s.xy,vec2(1.)))) return 1.;
 vec3 nl=vec3(dot(N,uKeyX),dot(N,uKeyY),dot(N,uKeyD)); vec2 g=nl.z<-.08?-nl.xy/nl.z:vec2(0.); g=clamp(g,vec2(-2.5),vec2(2.5)); float w=uShK.z*(uKeyC.w>1.5?s.z/sqrt(uShK.w):1.); float a=rnd*6.2832,z=0.,n=0.,rs=max(uShK.y*.5/w,3.*uShK.x);
 for(int i=0;i<10;i++){ float f=(float(i)+.5)/10.,t=a+float(i)*2.39996; vec2 o=sqrt(f)*rs*vec2(cos(t),sin(t)); float d=texture(tSh,s.xy+o).r; float q=step(d,s.z+dot(o,g)*w-.001); z+=d*q; n+=q; }
 if(n<.5) return 1.; z/=n; float rp=clamp((s.z-z)*uShK.y*.5/w,.9*uShK.x,rs),v=0.; for(int i=0;i<18;i++){ float f=(float(i)+.5)/18.,t=a+1.7+float(i)*2.39996; vec2 o=sqrt(f)*rp*vec2(cos(t),sin(t)); v+=smoothstep(-.0012,.0004,texture(tSh,s.xy+o).r-(s.z+dot(o,g)*w)); } return v/18.; }
float ggx(float nh,float a){float a2=a*a,d=nh*nh*(a2-1.)+1.;return a2/(PI*d*d);}
float vis(float nv,float nl,float a){float a2=a*a;return .5/(nl*sqrt(nv*nv*(1.-a2)+a2)+nv*sqrt(nl*nl*(1.-a2)+a2)+1e-5);}
vec2 envB(float nv,float r){vec4 c0=vec4(-1.,-.0275,-.572,.022),c1=vec4(1.,.0425,1.04,-.04);vec4 q=r*c0+c1;float a=min(q.x*q.x,exp2(-9.28*nv))*q.x+q.y;return vec2(-1.04,1.04)*a+q.zw;}
`;
// ---- trial: plain navy wool, nothing painted, so that only the folds speak
export const TRIAL_F = HEAD + LIGHT + `in vec3 vP,vN,vT,vE; in vec2 vU; in float vM,vO,vS; uniform sampler2D tSlope; uniform vec4 uK; layout(location=0) out vec4 o;
void main(){ vec3 N=normalize(vN),V=normalize(uEye-vP); if(dot(N,V)<0.&&vM>7.5) N=N; vec3 T=normalize(vT-N*dot(vT,N)),B=cross(N,T)*vS; vec2 s=vM<1.5?texture(tSlope,vU).xy*uK.x:vec2(0.); vec3 n=normalize(N*sqrt(max(1.-dot(s,s),.05))+T*s.x+B*s.y);
 vec3 L=toKey(vP); float nl=dot(n,L),sh=dot(N,L)>-.2?solid(vP,N,ign(gl_FragCoord.xy),.001):0.; vec3 E=vE*clamp(irr(n)/irr(N),vec3(.3),vec3(2.5)); vec3 key=keyAt(vP); bool yoke=vM>.5&&vM<1.5; vec3 alb=yoke?vec3(.022):vec3(.024,.029,.045);
 float nv=max(dot(n,V),.05); float tau=yoke?0.:.22,Tv=1.-exp(-tau/nv); vec3 fib=vec3(.055,.062,.085); vec3 c=alb/PI*(E+key*max(nl,0.)*sh)*(1.-Tv); c+=fib*Tv*(E*.35/PI+key*sh*smoothstep(-.2,.15,nl)*exp(-tau/max(nl,.12))/(4.*PI)*1.6);
 if(yoke){ vec3 H=normalize(L+V); float a=.22; c+=key*sh*max(nl,0.)*ggx(max(dot(n,H),0.),a)*vis(nv,max(nl,.01),a)*(.04+.96*pow(1.-max(dot(V,H),0.),5.)); }
 if(vM>7.5) c*=.55; o=vec4(c,1.); }`;
export const FINAL_F = HEAD + `in vec2 q; uniform sampler2D tIm; uniform vec4 uTone; uniform vec4 uSeed; out vec4 o; float h21(vec2 p){vec3 q3=fract(vec3(p.xyx)*.1031);q3+=dot(q3,q3.yzx+33.33);return fract((q3.x+q3.y)*q3.z);}
void main(){ vec4 t=texture(tIm,q); vec3 c=t.rgb/max(t.a,1e-6)*uTone.x; c=max(c,0.); vec3 l=log2(c/.18+1e-5); l=l*uTone.y; c=.18*exp2(l); c=c*(1.+c*.12)/(1.+c*.72); c=mix(vec3(dot(c,vec3(.2126,.7152,.0722))),c,uTone.z); c=clamp(c,0.,1.); vec3 s=mix(c*12.92,1.055*pow(c,vec3(1./2.4))-.055,step(vec3(.0031308),c)); float g=h21(gl_FragCoord.xy+uSeed.zw*91.)-.5+h21(gl_FragCoord.yx*1.7+uSeed.wz*57.)-.5; s+=g*uTone.w; o=vec4(s,1.); }`;
