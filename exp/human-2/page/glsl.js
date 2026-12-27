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
// thick cloth folds with round ridges and narrow valleys; the sheet is too coarse for that and shows both as soft waves. So each point looks a little further away from the bottom of its valley: the valley closes up. z: how hollow it lies there
export const CRISP = HEAD + `uniform sampler2D tS,tIn; uniform float uN; uniform vec4 uQ; in vec2 q; out vec4 o; vec2 S(vec2 p){ return texture(tS,p).xy; }
float C(vec2 p,float e){ return (S(p+vec2(e,0.)).x-S(p-vec2(e,0.)).x+S(p+vec2(0.,e)).y-S(p-vec2(0.,e)).y)*.5; }
void main(){ float e=1./uN,k=1.5*e,in_=texture(tIn,q).r; vec2 p=q; if(in_>.01){ float c=C(q,e); vec2 g=vec2(C(q+vec2(k,0.),e)-C(q-vec2(k,0.),e),C(q+vec2(0.,k),e)-C(q-vec2(0.,k),e))/3.; vec2 d=g*uQ.x*mix(-uQ.y,1.,smoothstep(.015,-.015,c))*in_; p+=d*min(1.,uQ.z/max(length(d),1e-6))*e; } o=vec4(S(p),in_>.01?C(p,e)*in_:0.,1.); }`;
export const slopes = kn => HEAD + `uniform sampler2DArray tSl; uniform float uC[${Math.max(kn, 1)}]; uniform float uS0; out vec4 o; void main(){ ivec2 c=ivec2(gl_FragCoord.xy); vec2 s=(texelFetch(tSl,ivec3(c,0),0).xy-.50196)*uS0*2.; ${kn ? `for(int i=0;i<${kn};i++) s+=(texelFetch(tSl,ivec3(c,i+1),0).xy-.50196)*2.*uC[i];` : ''} o=vec4(s,0.,1.); }`;
// ---- drawing
export const VERT = HEAD + `uniform sampler2D tPos,tNrm,tTan,tCw,tSa,tSb,tSd; uniform mat4 uVP; uniform vec3 uL[9]; uniform float uCast; in float aCorner; in vec3 aShift,aNormal; in vec2 uv; in float aSky,aMat,aBack; uniform vec3 uEye,uKeyP,uKeyD; uniform vec4 uKeyC; out vec3 vP,vN,vT,vE; out vec2 vU; flat out float vM,vF; out float vO,vS;
void main(){ vF=aBack<-.5?1.:0.; int c=int(aCorner+.5),s=int(texelFetch(tCw,cc(c),0).x+.5); vec3 P=texelFetch(tPos,cc(s),0).xyz,N=texelFetch(tNrm,cc(s),0).xyz,T=texelFetch(tTan,cc(c),0).xyz,B=cross(N,T);
 vS=aNormal.z<-.01?-1.:1.; vP=P+(T*aShift.x+B*aShift.y+N*aShift.z)*(1.-uCast); vN=T*aNormal.x+B*aNormal.y+N*aNormal.z; vT=T; vU=uv; vM=aMat; int k=int(aSky+.5); vec4 a=texelFetch(tSa,cc(k),0),b=texelFetch(tSb,cc(k),0),d=texelFetch(tSd,cc(k),0);
 vE=max(a.x*uL[0]+a.y*uL[1]+a.z*uL[2]+a.w*uL[3]+b.x*uL[4]+b.y*uL[5]+b.z*uL[6]+b.w*uL[7]+d.x*uL[8],vec3(0.)); vO=clamp(a.x/.886227,0.,1.); vec4 g=uVP*vec4(vP,1.); if(aBack>0.){ vec3 e=uCast<.5?normalize(vP-uEye):uKeyC.w>1.5?normalize(vP-uKeyP):uKeyD; vec4 h=uVP*vec4(vP+e*aBack,1.); g.z=h.z/h.w*g.w; } gl_Position=g; }`;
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
// ---- the stuffs. vM: 0 wool, 1 leather-cloth, 2 button, 3 drill, 4 knitting, 5 boot, 6 skin ; +8 the inside
export const STUFF = `in vec3 vP,vN,vT,vE; in vec2 vU; flat in float vM,vF; in float vO,vS; uniform sampler2D tSlope,tSheetC,tSheetS,tA,tB; uniform vec4 uK,uW; uniform float uHol; layout(location=0) out vec4 o;
float h12(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h12(i),h12(i+vec2(1.,0.)),f.x),mix(h12(i+vec2(0.,1.)),h12(i+vec2(1.,1.)),f.x),f.y);}
// a tile twice over, shifted, never turned (thread and nap keep their direction), so that it does not repeat to the eye and stays as rough where the two meet: xy slope, z tone, w height
vec4 tile(sampler2D t,vec2 m,float size,float bias){ vec2 a=m/size,b=a*.93+vec2(.37,.61); vec4 p=texture(t,a,bias),q=texture(t,b,bias); p.xy=p.xy*2.-1.; q.xy=q.xy*2.-1.; float k=smoothstep(.35,.65,vn(m*22.)+.35*(p.w-q.w)),g=inversesqrt(k*k+(1.-k)*(1.-k)); vec4 z=vec4(0.,0.,.33,.5); return z+(mix(p,q,k)-z)*g; }
// light through and off loose fibres lying on the cloth
float wrapd(float x,float w){return max((x+w)/(1.+w),0.)/(1.+w);}
void main(){ bool inner=vM>7.5&&vM<15.5,over=vF>.5&&!inner&&!gl_FrontFacing; vec3 N=normalize(over?-vN:vN),V=normalize(uEye-vP),E0=over?irr(N)*.78:vE;   // where a sleeve is squeezed flat between arm and trunk its far side can show: it is cloth like the near one
 float M=vM>15.5?vM-16.:inner?vM-8.:vM,flip=vM>15.5?-1.:1.; vec3 T=normalize(vT-N*dot(vT,N)),B=cross(N,T)*vS; vec2 m=vU*uK.x; float nv0=dot(N,V);
 vec3 dp=dFdx(vP); float px=length(dp-V*dot(dp,V)); if(M<.5&&nv0<.34&&nv0>-.05&&!over){ vec2 g=m*2900.; float w0=vn(g*.13)*3.,h=max(vn(vec2(g.x+w0,g.y*.28)),vn(vec2(g.x*.28,g.y+w0))); h=mix(h,.62,smoothstep(.0007,.0020,px)); if(nv0<.24*h*h*h) discard; }                 // against the light the outline of wool is made of fibres, not of a line
 vec4 sc=texture(tSheetC,vU),ss=texture(tSheetS,vU); bool button=M>1.5&&M<2.5,yoke=M<1.5&&vM<15.5&&sc.a>.5; vec4 fo=(button||inner)?vec4(0.):texture(tSlope,vU)*flip*(1.+uK.w+(M<1.5?.75:.2)*smoothstep(.0010,.0034,px)); vec2 fold=fo.xy; float deep=clamp(1.+uHol*fo.z,.42,1.12); vec2 seam=button?vec2(0.):(ss.xy*2.-1.)*uK.z; vec4 t=yoke?tile(tB,m,uW.y,-.4):tile(tA,m,uW.x,M>2.5&&M<3.5?.45:-.4); if(button){ t=vec4(0.,0.,.33,.5); ss=vec4(.5,.5,1.,.5); }
 float fine=clamp(1.-length(fwidth(m))/.0035,0.,1.); vec2 nap=t.xy*(yoke?uW.w:uW.z); vec2 s=fold-seam-nap; vec3 n=normalize(N*sqrt(max(1.-dot(fold,fold),.05))+T*s.x+B*s.y); vec3 nf=normalize(N*sqrt(max(1.-dot(fold,fold),.05))+T*(fold.x-seam.x)+B*(fold.y-seam.y));
 float cav=ss.z; vec3 alb=sc.rgb*sc.rgb*.25*(button?0.:1.); alb*=mix(1.,t.z/.33,.85); vec3 L=toKey(vP); float ng=dot(N,L); float sh=ng>-.25?solid(vP,N,ign(gl_FragCoord.xy),.0012):0.; vec3 key=keyAt(vP)*mix(1.,min(deep,1.),.45); vec3 E=E0*clamp(irr(n)/irr(N),vec3(.25),vec3(2.6))*deep; float nl=dot(n,L),nv=max(dot(n,V),.04); vec3 c=vec3(0.);
 if(yoke||button){ float r,occ=vO*mix(1.,cav,.7); vec3 F0=vec3(.020); if(button){ vec2 q=vU-vec2(0.); float rr=length(q); vec2 h=abs(vec2(q.x*.7071+q.y*.7071,-q.x*.7071+q.y*.7071)); float hole=1.-smoothstep(.095,.125,length(h-vec2(.19,.19)*1.05)); float thr=(1.-smoothstep(.045,.080,abs(h.x-.20)))*(1.-smoothstep(.19,.23,h.y)); hole*=1.-thr; alb=mix(vec3(.0085,.0085,.0105)*(1.+.8*vn(q*3.+vP.y*40.)),vec3(.0035),hole); alb=mix(alb,vec3(.017,.018,.024),thr); r=mix(.46+.24*vn(q*5.+3.+vP.y*9.)+.10*smoothstep(.8,1.,rr),.9,thr); occ*=(1.-.85*hole)*mix(.45,.55,smoothstep(.55,.8,rr)); F0=vec3(.032); }
  else { r=clamp(.49+.38*(ss.w-.47),.24,.85); float rough=mix(.16,.0,fine)+.10*(1.-t.w); r=sqrt(r*r+rough*rough); }
  vec3 H=normalize(L+V); float a=r*r; float nlc=max(nl,0.); c=alb/PI*(E+key*nlc*sh); float vh=max(dot(V,H),0.); vec3 F=F0+(1.-F0)*pow(1.-vh,5.); c+=key*sh*nlc*min(F*ggx(max(dot(n,H),0.),a)*vis(nv,max(nlc,.02),a),vec3(yoke?(uKeyC.w>1.5?.025:.055):.12))*mix(1.,cav,.7); vec2 eb=envB(nv,r); vec3 R=reflect(-V,n); float so=clamp(pow(nv+occ,exp2(-16.*r-1.))-1.+occ,0.,1.); so*=smoothstep(-.35,.25,dot(R,N)); c+=env(R,r)*(button?F0*eb.x+eb.y:uKeyC.w<.5?F0*.75*eb.x+eb.y*.66:F0*.44*eb.x+eb.y*.30)*so*(button?1.:mix(.42,1.,smoothstep(-.12,.70,R.y))); }                // low down it mirrors houses and people, high up the sky
 else { // wool and other matted or woven cloth: rough underneath, a thin mist of loose fibre on top
  float worn=ss.w,fz=uK.y*(1.-.75*worn)*(M<.5||M>3.5?1.:.35); float dep=t.w; float micro=mix(1.,smoothstep(-.35,.55,dep-.62+1.5*max(dot(N,L),0.)),fine*.5);
  float sg=.55,s2=sg*sg,A=1.-.5*s2/(s2+.33),Bq=.45*s2/(s2+.09); float nlc=max(nl,0.); vec3 lp=normalize(L-n*nl+1e-4),vp=normalize(V-n*dot(n,V)+1e-4); float cg=max(dot(lp,vp),0.); float al=max(acos(clamp(nlc,0.,1.)),acos(nv)),be=min(acos(clamp(nlc,0.,1.)),acos(nv)); float on=A+Bq*cg*sin(al)*tan(min(be,1.4));
  float tau=fz*(.35+1.1*dep),Tv=1.-exp(-tau/max(nv,.06)); vec3 fib=mix(alb*1.8+vec3(.0035,.0050,.0095),vec3(dot(alb,vec3(.33))*2.+.006),.18); float hol=mix(1.,.35+.65*dep,fine*.8)*mix(.45,1.,cav);
  c=alb/PI*(E*hol+key*nlc*on*sh*micro*mix(.6,1.,cav))*(1.-Tv*.8); float cth=dot(-L,V)*-1.; float ph=(.75+.55*max(-cth,0.)*max(-cth,0.)+.25*cth*cth)/(4.*PI); float tl=exp(-tau*.5/max(ng+.10,.05)); c+=fib*Tv*(E*.32/PI*hol+key*sh*smoothstep(-.12,.10,ng)*tl*ph*2.3); }
 if(inner) c*=.42*vO+.12; o=vec4(c,1.); }`;
// ---- trial: plain navy wool, nothing painted, so that only the folds speak
export const TRIAL_F = HEAD + LIGHT + `in vec3 vP,vN,vT,vE; in vec2 vU; flat in float vM; in float vO,vS; uniform sampler2D tSlope; uniform vec4 uK; layout(location=0) out vec4 o;
void main(){ vec3 N=normalize(vN),V=normalize(uEye-vP); if(dot(N,V)<0.&&vM>7.5) N=N; vec3 T=normalize(vT-N*dot(vT,N)),B=cross(N,T)*vS; vec2 s=vM<1.5?texture(tSlope,vU).xy*uK.x:vec2(0.); vec3 n=normalize(N*sqrt(max(1.-dot(s,s),.05))+T*s.x+B*s.y);
 vec3 L=toKey(vP); float nl=dot(n,L),sh=dot(N,L)>-.2?solid(vP,N,ign(gl_FragCoord.xy),.001):0.; vec3 E=vE*clamp(irr(n)/irr(N),vec3(.3),vec3(2.5)); vec3 key=keyAt(vP); bool yoke=vM>.5&&vM<1.5; vec3 alb=yoke?vec3(.022):vec3(.024,.029,.045);
 float nv=max(dot(n,V),.05); float tau=yoke?0.:.22,Tv=1.-exp(-tau/nv); vec3 fib=vec3(.055,.062,.085); vec3 c=alb/PI*(E+key*max(nl,0.)*sh)*(1.-Tv); c+=fib*Tv*(E*.35/PI+key*sh*smoothstep(-.2,.15,nl)*exp(-tau/max(nl,.12))/(4.*PI)*1.6);
 if(yoke){ vec3 H=normalize(L+V); float a=.22; c+=key*sh*max(nl,0.)*ggx(max(dot(n,H),0.),a)*vis(nv,max(nl,.01),a)*(.04+.96*pow(1.-max(dot(V,H),0.),5.)); }
 if(vM>7.5) c*=.55; o=vec4(c,1.); }`;
export const CLOTH_F = HEAD + LIGHT + STUFF;
export const FINAL_F = HEAD + `in vec2 q; uniform sampler2D tIm; uniform vec4 uTone; uniform vec3 uWhite; uniform vec4 uSeed; out vec4 o; vec3 h23(vec2 p){vec3 a=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));a+=dot(a,a.yxz+33.33);return fract((a.xxy+a.yzz)*a.zyx);}
// grain of film: soft-edged grains a little larger than a dot, stronger against dark cloth than against the sky
vec3 gr(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); vec3 a=mix(mix(h23(i),h23(i+vec2(1.,0.)),f.x),mix(h23(i+vec2(0.,1.)),h23(i+vec2(1.,1.)),f.x),f.y); vec2 w=1.-2.*f*(1.-f); return (a-.5)*3.4/sqrt(w.x*w.y); }
float h21(vec2 p){vec3 q3=fract(vec3(p.xyx)*.1031);q3+=dot(q3,q3.yzx+33.33);return fract((q3.x+q3.y)*q3.z);}
// film-like curve after AgX (Troy Sobotka), the fitted form by Benjamin Wrensch (MIT)
vec3 agx(vec3 v){ const mat3 A=mat3(.842479062253094,.0423282422610123,.0423756549057051,.0784335999999992,.878468636469772,.0784336,.0792237451477643,.0791661274605434,.879142973793104); v=A*v; v=clamp((log2(max(v,1e-10))+12.47393)/(4.026069+12.47393),0.,1.); vec3 x=v,x2=x*x,x4=x2*x2; return 15.5*x4*x2-40.14*x4*x+31.96*x4-6.868*x2*x+.4298*x2+.1191*x-.00232; }
vec3 agxo(vec3 v){ const mat3 A=mat3(1.19687900512017,-.0528968517574562,-.0529716355144438,-.0980208811401368,1.15190312990417,-.0980434501171241,-.0990297440797205,-.0989611768448433,1.15107367264116); return A*v; }
void main(){ vec2 ca=(q-.5)*.0013; vec4 t=vec4(texture(tIm,q+ca).r,texture(tIm,q).g,texture(tIm,q-ca).b,texture(tIm,q).a); vec3 c=max(t.rgb/max(t.a,1e-6),0.)*uTone.x*uWhite; vec2 d=q-.5; c*=1.-.42*dot(d,d); { vec2 z=vec2(textureSize(tIm,0)); float cell=max(1.05,z.y/540.); vec3 a=gr(mat2(.891,.454,-.454,.891)*gl_FragCoord.xy/cell+uSeed.zw*913.),b=gr(mat2(.743,-.669,.669,.743)*gl_FragCoord.xy/cell*.83+uSeed.wz*577.+31.); vec3 m=.72*vec3(a.x+b.y)*.7071+.62*b; c=max(c+m*sqrt(c*uTone.w*.030+1.2e-7),vec3(0.)); } c=agx(c); c=pow(max(c,vec3(0.)),vec3(uTone.y)); c=mix(vec3(dot(c,vec3(.2126,.7152,.0722))),c,uTone.z); c=clamp(agxo(c),0.,1.); c+=(h21(gl_FragCoord.xy+uSeed.zw*91.)-.5)/255.; o=vec4(c,1.); }`;
