// The light and the materials. World: metres, y up, he looks along +z.
export const HEAD = `precision highp float; precision highp int; precision highp sampler2D; precision highp sampler2DArray;
#define PI 3.14159265
`;
export const POINTS = `uniform sampler2D tPos,tNrm,tTan,tNrm0;
ivec2 cc(int i){return ivec2(i&255,i>>8);}
vec3 skinP(int i){ivec2 c=cc(i);vec4 p=texelFetch(tPos,c,0);return p.xyz+texelFetch(tNrm,c,0).xyz*p.w;}
`;
export const NOISE = `uniform vec4 uSeed;
float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715)))+uSeed.x);}
float h11(float p){p=fract(p*.1031);p*=p+33.33;p*=p+p;return fract(p);}
float h21(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
`;
export const SH = `uniform vec3 uLh[9],uLb[9];
vec3 irr(vec3 n,float h){ vec3 r=vec3(0.);float b[9];b[0]=.886227;b[1]=1.023328*n.y;b[2]=1.023328*n.z;b[3]=1.023328*n.x;b[4]=.858086*n.x*n.y;b[5]=.858086*n.y*n.z;b[6]=.247708*(3.*n.z*n.z-1.);b[7]=.858086*n.x*n.z;b[8]=.429043*(n.x*n.x-n.y*n.y);
 for(int i=0;i<9;i++)r+=mix(uLb[i],uLh[i],h)*b[i]; return max(r,vec3(0.)); }
`;
export const ENV = `uniform sampler2D uEnv; uniform vec4 uEnvK; uniform vec4 uKeyC; uniform vec3 uKeyP,uKeyD,uKeyX,uKeyY; uniform mat4 uShM; uniform vec4 uShK; uniform sampler2D tSh,tHz,tHo;
vec2 eqr(vec3 d){float c=cos(uEnvK.x),s=sin(uEnvK.x);d.xz=vec2(c*d.x-s*d.z,s*d.x+c*d.z);return vec2(fract(atan(d.x,-d.z)/(2.*PI)+1.),acos(clamp(d.y,-1.,1.))/PI);}
vec3 envL(vec2 e,float t){return texture(uEnv,vec2((1.+e.x*256.)/258.,(t*130.+1.+e.y*128.)/1040.)).rgb;}
vec3 env(vec3 d,float r){ float R[8];R[0]=0.;R[1]=.12;R[2]=.22;R[3]=.34;R[4]=.48;R[5]=.64;R[6]=.82;R[7]=1.; int k=0; for(int i=0;i<7;i++) if(r>=R[i]) k=i; float f=clamp((r-R[k])/(R[k+1]-R[k]),0.,1.); vec2 e=eqr(d); return mix(envL(e,float(k)),envL(e,float(k+1)),f)*uEnvK.y; }
vec3 toKey(vec3 P){return normalize(uKeyP-P);}
vec3 shc(vec3 P){vec4 c=uShM*vec4(P,1.);return vec3(c.xy/c.w*.5+.5,dot(P-uKeyP,uKeyD));}
float solid(vec3 P,vec3 N,float rnd,float bias){                         // 1 = lit
  if(uKeyC.w<=0.) return 0.; vec3 s=shc(P+N*bias); if(any(lessThan(s.xy,vec2(0.)))||any(greaterThan(s.xy,vec2(1.)))) return 1.;
  vec3 nl=vec3(dot(N,uKeyX),dot(N,uKeyY),dot(N,uKeyD)); vec2 g=nl.z<-.05?-nl.xy/nl.z:vec2(0.); g=clamp(g,vec2(-3.),vec2(3.));
  float a=rnd*6.2832,z=0.,n=0.,rs=max(uShK.y*.16/uShK.z,3.*uShK.x);
  for(int i=0;i<8;i++){float f=(float(i)+.5)/8.,t=a+float(i)*2.39996;vec2 o=sqrt(f)*rs*vec2(cos(t),sin(t));float d=texture(tSh,s.xy+o).r;float w=step(d,s.z+dot(o,g)*uShK.z-.0008);z+=d*w;n+=w;}
  if(n<.5) return 1.; z/=n; float rp=clamp((s.z-z)*uShK.y/uShK.z,1.1*uShK.x,rs),v=0.;
  for(int i=0;i<14;i++){float f=(float(i)+.5)/14.,t=a+1.7+float(i)*2.39996;vec2 o=sqrt(f)*rp*vec2(cos(t),sin(t));v+=step(s.z+dot(o,g)*uShK.z-.0005,texture(tSh,s.xy+o).r);}
  return v/14.; }
float hairDepth(vec3 P,float rnd){                                         // how many hairs lie between P and the light
  if(uShK.w<.5) return 0.; vec3 s=shc(P); if(any(lessThan(s.xy,vec2(0.)))||any(greaterThan(s.xy,vec2(1.)))) return 0.; float a=0.,t=rnd*6.2832,z=(s.z-.0002)*1000.; vec4 c0=texture(tHz,s.xy); float far=c0.r>1e5?0.:max(z-c0.r*1000.,0.); float rr=max(1.6*uShK.x,far*.001*uShK.y*1.4/uShK.z);
  for(int i=0;i<6;i++){ float f=(float(i)+.5)/6.; vec2 q=s.xy+sqrt(f)*rr*vec2(cos(t+float(i)*2.39996),sin(t+float(i)*2.39996)); float z0=texture(tHz,q).r; if(z0>1e5) continue; float d=z-z0*1000.; if(d<=0.) continue; vec4 o=texture(tHo,q); a+=d<1.5?mix(0.,o.x,d/1.5):d<4.?mix(o.x,o.y,(d-1.5)/2.5):d<10.?mix(o.y,o.z,(d-4.)/6.):mix(o.z,o.w,min((d-10.)/14.,1.)); } return a/6.; }
float throughHair(vec3 P){ return exp(-hairDepth(P,ign(gl_FragCoord.yx+3.7))); }
float flesh(vec3 P,vec3 N){ vec3 s=shc(P-N*.0006); return max(s.z-texture(tSh,s.xy).r,0.)*1000.; }   // mm of him between P and the light
vec3 seep(float d){ float e=-d*d; return vec3(.233,.455,.649)*exp(e/.0064)+vec3(.1,.336,.344)*exp(e/.0484)+vec3(.118,.198,0.)*exp(e/.187)+vec3(.113,.007,.007)*exp(e/.567)+vec3(.358,.004,0.)*exp(e/1.99)+vec3(.078,0.,0.)*exp(e/7.41); }
float ggx(float nh,float a){float a2=a*a,d=nh*nh*(a2-1.)+1.;return a2/(PI*d*d);}
float vis(float nv,float nl,float a){float a2=a*a;return .5/(nl*sqrt(nv*nv*(1.-a2)+a2)+nv*sqrt(nl*nl*(1.-a2)+a2)+1e-5);}
vec2 envB(float nv,float r){vec4 c0=vec4(-1.,-.0275,-.572,.022),c1=vec4(1.,.0425,1.04,-.04);vec4 q=r*c0+c1;float a=min(q.x*q.x,exp2(-9.28*nv))*q.x+q.y;return vec2(-1.04,1.04)*a+q.zw;}
`;

// ---- step 1: bend him. pass A: places, pass B: frames
// the trunk goes along with the head: turned round the spine, tipped to one side, shifted
export const TRUNK = `uniform vec4 uTurn; vec3 trunkv(vec3 v){ v=vec3(uTurn.y*v.x+uTurn.x*v.z,v.y,uTurn.y*v.z-uTurn.x*v.x); return vec3(v.x-uTurn.z*v.y,v.y+uTurn.z*v.x,v.z); } vec3 trunk(vec3 p){ const vec3 o=vec3(0.,-.30,-.045); return trunkv(p-o)+o+vec3(uTurn.w,0.,0.); }
`;
export const BEND_A = HEAD + TRUNK + `uniform sampler2D tRest,tRest2; uniform sampler2DArray tMorph; uniform float uW[64]; uniform int uId[64]; uniform int uN; uniform mat4 uHead; uniform vec3 uEyeC[2],uGaze[2]; uniform vec4 uBall; uniform vec2 uShut; out vec4 o;
float ball(float ct){float t=acos(clamp(ct,-1.,1.)),st=sin(t);float c=uBall.y*ct+sqrt(max(uBall.z*uBall.z-uBall.y*uBall.y*st*st,0.));return mix(max(c,uBall.x),uBall.x,smoothstep(uBall.w-.02,uBall.w+.05,t));}
void main(){ ivec2 c=ivec2(gl_FragCoord.xy); vec4 r=texelFetch(tRest,c,0),q=texelFetch(tRest2,c,0); vec3 p=r.xyz;
 for(int i=0;i<uN;i++) p+=uW[i]*texelFetch(tMorph,ivec3(c,uId[i]),0).xyz;
 if(q.y>0.){ int e=p.x>0.?0:1; vec3 d=p-uEyeC[e]; float l=length(d),m=ball(dot(d/l,uGaze[e]))+.00035*min(q.y,1.); if(l<m) p=uEyeC[e]+d/l*m; }   // lids slide over the eyeball
 vec3 h=(uHead*vec4(p,1.)).xyz; o=vec4(mix(trunk(p),h,r.w),q.x*(1.-q.w*(r.x>0.?uShut.x:uShut.y))); }`;
export const BEND_B = HEAD + `uniform sampler2D tPos,tNb,tA,tB; layout(location=0) out vec4 oN; layout(location=1) out vec4 oT;
ivec2 cc(int i){return ivec2(i&255,i>>8);}
void main(){ ivec2 c=ivec2(gl_FragCoord.xy); vec4 nb=texelFetch(tNb,c,0),a=texelFetch(tA,c,0),b=texelFetch(tB,c,0); vec3 p=texelFetch(tPos,c,0).xyz,T=vec3(0.),B=vec3(0.);
 for(int i=0;i<4;i++){ vec3 d=texelFetch(tPos,cc(int(nb[i])),0).xyz-p; T+=a[i]*d; B+=b[i]*d; }
 vec3 n=cross(T,B); float s=length(n); n/=max(s,1e-9); T-=n*dot(T,n); oN=vec4(n,s); oT=vec4(normalize(T),1.); }`;

// ---- skin
export const SKIN_V = HEAD + POINTS + SH + `uniform mat4 uVP; uniform float uSheet; uniform sampler2D tRest; in vec3 position; in vec2 uv; in vec4 a0,a1,a2,a3,a4; out vec3 vP,vN,vT,vE,vC; out vec4 vK; out vec2 vU; out float vM,vR; uniform sampler2D tKind; uniform vec2 uShut; uniform vec3 uEyeC[2];
void main(){ int i=gl_VertexID; ivec2 c=cc(i); vec4 kd=texelFetch(tKind,c,0); vM=kd.z; vP=skinP(i); vN=texelFetch(tNrm,c,0).xyz; vT=texelFetch(tTan,c,0).xyz; vU=uv; float h=texelFetch(tRest,c,0).w;
 float t[9],b[9]; t[0]=a0.x;t[1]=a0.y;t[2]=a0.z;t[3]=a0.w;t[4]=a1.x;t[5]=a1.y;t[6]=a1.z;t[7]=a1.w;t[8]=a2.x; b[0]=a2.y;b[1]=a2.z;b[2]=a2.w;b[3]=a3.x;b[4]=a3.y;b[5]=a3.z;b[6]=a3.w;b[7]=a4.x;b[8]=a4.y;
 vE=vec3(0.);vC=vec3(0.); for(int k=0;k<9;k++){vec3 l=mix(uLb[k],uLh[k],h);vE+=l*t[k];vC+=l*b[k];} vE=max(vE,vec3(0.));vC=max(vC,vec3(0.));
 float sh=texelFetch(tRest,c,0).x>0.?uShut.x:uShut.y,un=kd.z>.5?0.:kd.w*sh; vR=kd.z>.5?kd.w:kd.y>1.5?sh:0.; vE=mix(vE,irr(normalize(vN),h)*.78,un);       // a shut lid comes out of its fold into the light
 vK=vec4(mix(clamp(a0.x/.886227,0.,1.),.78,un),a4.z,h,mix(1.+(texelFetch(tNrm0,c,0).w/max(texelFetch(tNrm,c,0).w,1e-12)-1.)*(1.+2.2*smoothstep(.320,.334,texelFetch(tRest,c,0).y)),.62,un));      // a raised brow folds the forehead deeply
 if(kd.z<.5) vM=un;
 gl_Position=uSheet>.5?vec4(uv*2.-1.,0.,1.):uVP*vec4(vP,1.); }`;
const SKIN_COMMON = HEAD + NOISE + SH + ENV + `in vec3 vP,vN,vT,vE,vC; in vec4 vK; in vec2 vU; uniform sampler2D tNml,tAlb,tMat; uniform vec4 uSk; uniform vec3 uBounce;
vec3 bump(vec3 N,out vec3 T,out vec3 B,float k){ T=normalize(vT-N*dot(vT,N));B=cross(N,T); vec2 g=texture(tNml,vU).xy*2.-1.; g*=abs(g)*uSk.x*k*clamp(1.+2.5*(vK.w-1.),.15,2.5); return normalize(N+T*g.x+B*g.y); }
vec3 around(vec3 N,vec3 n){ vec3 e=irr(N,vK.z),f=irr(n,vK.z); return (vE+vC*uBounce)*clamp(f/max(e,vec3(1e-4)),vec3(.3),vec3(2.2)); }
`;
export const SKIN_SHEET = SKIN_COMMON + `out vec4 o; void main(){ vec3 N=normalize(vN),T,B; vec3 n=bump(N,T,B,.85); vec3 L=toKey(vP); float nl=dot(n,L); float s=nl>-.1?solid(vP,N,ign(gl_FragCoord.xy),.0007)*throughHair(vP):0.;
 vec3 E=around(N,n)+uKeyC.rgb*(max(nl,0.)*s); float d=flesh(vP,N); E+=uKeyC.rgb*seep(d*.75)*clamp(.3-dot(N,L),0.,1.)*.8*throughHair(vP); E+=uKeyC.rgb*vC*uBounce/max(uLh[0]*.886,vec3(1e-4))*.30; o=vec4(E,1.); }`;          // the last term: sunlit skin lights the skin beside it, so the shadow behind an ear is red and never black
export const SKIN_F = SKIN_COMMON + `in float vR,vM; 
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1.,0.)),f.x),mix(h21(i+vec2(0.,1.)),h21(i+vec2(1.,1.)),f.x),f.y);}
// the skin of a shut lid: thin, laid in fine folds along the edge, one long fold above. p in mm, y up from the edge
float crepe(vec2 p){ float w=2.4*vn(p*vec2(.15,.30)+3.)+.7*vn(p*vec2(.55,1.)+17.),f=0.; for(int k=0;k<2;k++){ float d=k<1?1.25:.74,a=abs(fract(p.y/d+w*(k<1?1.:-1.5)+(k<1?.05:-.13)*p.x)-.5)*2.; f+=pow(1.-a,2.6)*smoothstep(.22,.72,vn(p*vec2(.24,.9)+float(k)*41.+31.))*(k<1?1.:.55); }
 float x=p.x>30.?p.x-57.:p.x,l=p.y-8.6+.012*x*x+.8*vn(vec2(p.x*.2,5.)); f+=1.5*exp(-l*l/.16); l=p.y-6.3+.016*x*x+1.3*vn(vec2(p.x*.16,9.)); return f+.8*exp(-l*l/.12)*smoothstep(.35,.6,vn(vec2(p.x*.22,2.))); }
// the skin over the chin muscle draws into small dimples when it works. p in mm
uniform float uChin; float dimple(vec2 p){ float f=0.; for(int k=0;k<2;k++){ float s=k<1?.27:.46; vec2 q=p*s+float(k)*7.3,i=floor(q),u=fract(q); float d=9.; for(int a=-1;a<=1;a++) for(int b=-1;b<=1;b++){ vec2 c=vec2(float(a),float(b)),r=c+.5+.38*sin(6.283*vec2(h21(i+c),h21(i+c+19.)))-u; d=min(d,dot(r,r)); } f+=(k<1?1.:.55)*exp(-d*7.5); } return f; }
uniform float uMouth; uniform mat4 uHead; uniform sampler2D tE1,tE2,tE3,tE4; uniform vec3 uEye; uniform vec4 uDbg; layout(location=0) out vec4 o;
void main(){ vec3 N=normalize(vN),T,B; vec3 V=normalize(uEye-vP); float fold=clamp(1.+2.5*(vK.w-1.),.15,2.5),lipk=smoothstep(.14,.36,texture(tMat,vU,3.5).b); vec3 n=bump(N,T,B,mix(1.,.62/fold,lipk)); float rnd=ign(gl_FragCoord.xy);          // drawn together, the lips bunch softly; their furrows do not turn into black cracks

 float cr=0.; if(vM>.02){ vec3 q=(vP-uHead[3].xyz)*mat3(uHead)*1000.; float lx=abs(q.x)-33.3; vec2 lp=vec2(lx+(q.x>0.?0.:57.),q.y-300.9-.0065*(lx+3.)*(lx+3.)); cr=crepe(lp)*smoothstep(.6,3.6,lp.y)*vM; { vec3 b_=vec3(q.x-sign(q.x)*33.3,q.y-305.5,q.z-98.); n=normalize(mix(n,mat3(uHead)*normalize(b_*vec3(1.5,1.7,1.)),.50*vM*smoothstep(-.5,3.,lp.y)*smoothstep(13.,8.,lp.y))); } vec3 ax=dFdx(vP),ay=dFdy(vP),r1=cross(ay,n),r2=cross(n,ax); float dt=dot(ax,r1),h_=-cr*.00009; n=normalize(abs(dt)*n-sign(dt)*(dFdx(h_)*r1+dFdy(h_)*r2)); }
 float dm=0.; if(uChin>.03&&vK.z>.5){ vec3 q=(vP-uHead[3].xyz)*mat3(uHead)*1000.; float m=smoothstep(1.,.35,length(vec2(q.x/19.,(q.y-203.)/14.)))*step(60.,q.z); if(m>.01){ dm=dimple(q.xy-vec2(0.,3.4*uChin))*m*min(uChin,1.2); vec3 ax=dFdx(vP),ay=dFdy(vP),r1=cross(ay,n),r2=cross(n,ax); float dt=dot(ax,r1),h_=-dm*.00042; n=normalize(abs(dt)*n-sign(dt)*(dFdx(h_)*r1+dFdy(h_)*r2)); } }
 vec4 al=texture(tAlb,vU); vec3 alb=al.rgb*al.rgb*(al.rgb*.305306+.682171)+al.rgb*.012523; vec4 mt=texture(tMat,vU); float rough=mt.r,cav=pow(mt.g,mix(clamp(1.+2.5*(vK.w-1.),.4,2.2),.45,lipk)),wet=mt.b;
 vec3 L=toKey(vP); float nl=dot(n,L),s=dot(N,L)>-.15?solid(vP,N,rnd,.0006)*throughHair(vP):0.;
 vec3 E0=around(N,n)+uKeyC.rgb*(max(nl,0.)*s);
 vec3 E1=texture(tE1,vU).rgb,E2=texture(tE2,vU).rgb,E3=texture(tE3,vU).rgb,E4=texture(tE4,vU).rgb;
 vec3 E=E0*vec3(.30,.72,.93)+E1*vec3(.13,.23,.055)+E2*vec3(.12,.03,.01)+E3*vec3(.36,.015,.005)+E4*vec3(.09,.005,0.);
 E=mix(E0,E,uSk.y); cav=clamp(1.-(1.-cav)*mix(clamp(1.+1.9*(vK.w-1.),.45,2.),.55,lipk),0.,1.); vec3 c=alb*E/PI*mix(1.,cav,.35)*(1.-vec3(.15,.21,.21)*min(cr,1.1))*(1.-vec3(.11,.17,.18)*min(dm,1.3)); if(vU.x>.86&&vU.y>.90) c+=vec3(.215,.068,.058)*uLh[0]*sqrt(max(uMouth,0.))*exp(-max(.1262-dot(vP-uHead[3].xyz,uHead[2].xyz),0.)*24.-max(abs(dot(vP-uHead[3].xyz,uHead[0].xyz))-.0145,0.)*170.);
 // shine: two layers of oil, broken by the grain
 vec3 dx=dFdx(n),dy=dFdy(n); float va=min(.25*(dot(dx,dx)+dot(dy,dy))*3.4,.24); float ao=vK.x*cav; float nv=max(dot(n,V),.02);
 float r1=sqrt(clamp(rough*rough*rough*rough+va,0.,1.)),r2=sqrt(clamp(rough*rough*rough*rough*.16+va,0.,1.)); vec3 H=normalize(L+V); float gl=1.-.72*smoothstep(.02,.11,1.-dot(n,N)); float nh=max(dot(n,H),0.),vh=max(dot(V,H),0.),nL=max(nl,0.);
 float F=.032+.968*pow(1.-vh,5.); float sp=mix(ggx(nh,r1)*vis(nv,nL,r1),ggx(nh,r2)*vis(nv,nL,r2),.12+.48*wet)*F*nL*s; c+=uKeyC.rgb*sp*mt.a*1.7*cav*gl;
 vec3 R=reflect(-V,n); float so=clamp(pow(nv+ao,exp2(-16.*rough-1.))-1.+ao,0.,1.); so*=clamp(1.+1.3*dot(R,N),0.,1.); float rr=sqrt(sqrt(clamp(rough*rough*rough*rough+va,0.,1.))); vec2 eb=envB(nv,rr); { vec2 e2=envB(nv,rr*.62); c+=(env(R,rr)*(.034*eb.x+eb.y*.95)*.72+env(R,rr*.62)*(.034*e2.x+e2.y*.95)*(.42+.35*wet))*so*mt.a*2.35; }
 c*=1.-.74*smoothstep(.2,.95,vR);      // where the two lids meet it is dark
 if(uDbg.x>.5){ c=uDbg.x<1.5?vec3(.18)*E0/PI*2.5:uDbg.x<2.5?alb:uDbg.x<3.5?n*.5+.5:vec3(rough); }
 o=vec4(c,1.); }`;
// ---- teeth, gums, tongue
export const MOUTH_F = SKIN_COMMON + `in float vR; uniform vec3 uEye; uniform mat4 uHead; uniform float uOpen; uniform sampler2D tKind; in float vM; layout(location=0) out vec4 o;
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1.,0.)),f.x),mix(h21(i+vec2(0.,1.)),h21(i+vec2(1.,1.)),f.x),f.y);} float lumps(vec2 p){return .55*vn(p*230.)+.20*vn(p*620.+7.)+.07*vn(p*1500.+3.);}
void main(){ vec3 N=normalize(vN),V=normalize(uEye-vP),L=toKey(vP); if(dot(N,V)<0.) N=-N; float w=vM; vec3 z=uHead[2].xyz,pl=vP-uHead[3].xyz;
 if(w>1.5&&w<3.5){ vec3 x=uHead[0].xyz; vec2 u=vec2(dot(pl,x),dot(pl,z)+.6*dot(pl,uHead[1].xyz))+3.; float e=.0003,n0=lumps(u); N=normalize(N-(x*(lumps(u+vec2(e,0.))-n0)+(z+.6*uHead[1].xyz)*(lumps(u+vec2(0.,e))-n0))*((w>2.5?.00042:.0007)/e)); }                 // tongue and palate are wet and lumpy, not turned on a lathe
 float tx=dot(pl,uHead[0].xyz),ty=dot(pl,uHead[1].xyz); if(w<1.5){ float id=floor(tx/.0054+40.); N=normalize(N+uHead[0].xyz*((h21(vec2(id,3.))-.5)*.34+(vn(vec2(tx*900.,ty*420.))-.5)*.30)+uHead[1].xyz*((h21(vec2(id,9.))-.5)*.26+(vn(vec2(tx*700.+9.,ty*800.))-.5)*.36)); }          // every tooth stands a little differently and none is quite smooth
 float dp=max(.1262-dot(pl,z),0.),far=exp(-dp*30.),side=exp(-dp*46.-max(abs(dot(pl,uHead[0].xyz))-.0155,0.)*105.),nz=clamp(dot(N,z),0.,1.);
 float s=solid(vP,N,ign(gl_FragCoord.xy),.0006)*throughHair(vP); if(w>1.5&&w<4.5) s*=.42; float nl=max(dot(N,L),0.); vec3 alb,E=vE*2.2+vC*vec3(.6,.30,.24); float a=.22,sp=.05; bool tooth=w<1.5||w>4.5; vec3 kb=uKeyC.rgb*.055*exp(-dp*34.);        // what the sunlit lip throws back into the mouth
  float op=tooth?min(1.,.45+.60*sqrt(max(uOpen,0.))):w>2.5&&w<3.5?min(1.,.17+.10*exp(-dp*60.)+.88*uOpen)*(.16+.84*exp(-pow(max(abs(dot(pl,uHead[0].xyz))-.0045,0.)*92.,1.5))):uOpen,yh=dot(pl,uHead[1].xyz); if(tooth) side=exp(-dp*40.-max(abs(dot(pl,uHead[0].xyz))-.0135,0.)*78.);
 // the light that comes in between the lips: less the deeper, and redder every time it strikes
 if(w>3.5&&w<4.5){ alb=vec3(.50,.215,.175); E=vE*3.4+vC*vec3(.6,.30,.24)+uLh[0]*vec3(.60,.545,.50)*min(.78+2.*vK.x,1.3); op=1.; sp=.09*vK.x; }
 else if(tooth){ alb=w>4.5?vec3(.33,.20,.125):vec3(.74,.655,.545)*mix(vec3(.22,.160,.115),vec3(1.),vR)*mix(vec3(.62,.40,.34),vec3(1.),smoothstep(.05,.45,side)); E=E*op+kb*(.4+.6*nz)+uLh[0]*mix(vec3(.88,.67,.52),vec3(.93,.78,.66),op)*(.10+.90*side)*mix(.50,1.,nz)*(.92+.43*op); E*=mix(1.,mix(.60,.26,smoothstep(.2309,.2374,yh)),smoothstep(.2287,.2303,yh)); a=.085; sp=w>4.5?0.:.15*(.25+.75*side)*op; op=1.; }
 else { bool gum=w<2.5; float mid=dot(pl,uHead[0].xyz),up=clamp(N.y*1.3-.2,0.,1.),bud=lumps(vec2(mid,dp)*1.4+9.),rear=smoothstep(.022,.052,dp); alb=gum?vec3(.42,.150,.130):mix(vec3(.545,.178,.160),vec3(.575,.280,.250),up*(.30+.70*rear))*(1.-.13*exp(-mid*mid/1.6e-5)*up)*(.80+.42*bud);   // the back of the tongue is coated and paler; a shallow valley runs along the middle
  float body=clamp(N.y*.62+nz*.58,0.,1.),lit=max(up,smoothstep(.0085,.0045,dp)),low=smoothstep(-.105,-.092,yh); E=E*(gum?.70:.34)+(gum?kb:uKeyC.rgb*vec3(1.,.56,.46)*.040*exp(-dp*34.))+uLh[0]*(gum?vec3(.86,.58,.52)*(.12+1.45*exp(-dp*52.))*mix(.50,1.,body):vec3(.90,.50,.44)*(1.-.50*exp(-pow((dp-.0095)/.0065,2.)))*(.055+1.55*exp(-dp*64.))*mix(.20+.36*exp(-dp*62.),1.,clamp(nz*.85+N.y*.15,0.,1.))); a=gum?.13:.19; sp=(gum?.085:(.075+.080*exp(-dp*60.))*(.30+1.25*bud)*mix(.30,1.,lit))*far; if(!gum) E*=mix(.70,1.12,lit); }          // the tip and the blade behind the teeth catch the light from the lips even from below: on t, d, n and l they fill the gap with pink
 E=E*op+uKeyC.rgb*nl*s; vec3 c=alb*E/PI; vec3 H=normalize(L+V); float nv=max(dot(N,V),.05); c+=uKeyC.rgb*ggx(max(dot(N,H),0.),a)*vis(nv,max(nl,1e-3),a)*(tooth?.060:.055)*nl*s+env(reflect(-V,N),a)*sp*(tooth?1.:min(1.,op*1.15)); o=vec4(c,1.);  if(tooth) o.rgb=mix(vec3(.215,.066,.055)*.8*uLh[0]*sqrt(max(uOpen,0.))*exp(-dp*21.),o.rgb,smoothstep(.07,.30,side)); }`;
// ---- depth from the light
export const SHADE_V = HEAD + POINTS + `uniform mat4 uVP; uniform vec3 uKeyP,uKeyD; in vec3 position; out float vZ; void main(){ vec3 P=skinP(gl_VertexID); vZ=dot(P-uKeyP,uKeyD); gl_Position=uVP*vec4(P,1.); }`;
export const PLAIN_SHADE_V = HEAD + `uniform mat4 uVP,modelMatrix; uniform vec3 uKeyP,uKeyD; in vec3 position; out float vZ; void main(){ vec3 P=(modelMatrix*vec4(position,1.)).xyz; vZ=dot(P-uKeyP,uKeyD); gl_Position=uVP*vec4(P,1.); }`;
export const SHADE_F = HEAD + `in float vZ; out vec4 o; void main(){ o=vec4(vZ,0.,0.,1.); }`;
// ---- blur of light in the sheet
export const BLUR_F = HEAD + `uniform sampler2D tIn; uniform vec2 uD; in vec2 q; out vec4 o; void main(){ vec4 s=vec4(0.); float w=0.; for(int i=-4;i<=4;i++){ float x=float(i)/4.*2.4; float g=exp(-x*x*.5); vec4 t=texture(tIn,q+uD*x); s+=t*g; w+=t.a*g; } o=w>1e-4?s/w:vec4(0.); if(w<=1e-4) o=vec4(0.); }`;
// ---- background and finish
export const BACK_F = HEAD + NOISE + `uniform sampler2D tBack; uniform mat4 uIVP; uniform vec4 uEnvK; uniform vec3 uEye; uniform vec4 uBackK; in vec2 q; out vec4 o;
vec3 look(vec3 d,float l){ float c=cos(uEnvK.x),s=sin(uEnvK.x);d.xz=vec2(c*d.x-s*d.z,s*d.x+c*d.z); float u=atan(d.x,-d.z)/(2.*PI); vec2 e=vec2(fract(u+1.),1.-acos(clamp(d.y,-1.,1.))/PI); return pow(textureLod(tBack,e,l).rgb,vec3(uBackK.x))*uBackK.y; }
void main(){ vec4 a=uIVP*vec4(q*2.-1.,.99,1.); vec3 d=normalize(a.xyz/a.w-uEye),X=normalize(cross(d,vec3(0.,1.,0.))),Y=cross(X,d); float R=uBackK.z,l=max(log2(R*326./3.2),0.),t=ign(gl_FragCoord.xy)*6.2832; vec3 c=vec3(0.); for(int i=0;i<16;i++){ float f=(float(i)+fract(t*7.3))/16.,g=t+float(i)*2.39996; c+=look(normalize(d+(X*cos(g)+Y*sin(g))*sqrt(f)*R),l); } o=vec4(c/16.,1.); }`;
export const SETTLE_F = HEAD + `uniform sampler2D tIn,tHist; uniform highp sampler2D tDep; uniform mat4 uInv,uPrev,uRe; uniform vec4 uMix,uQuick; in vec2 q; out vec4 o;
float top(vec3 c){return max(c.r,max(c.g,c.b));} vec3 fwd(vec3 c){return c/(1.+top(c));} vec3 bck(vec3 c){return c/max(1.-top(c),2e-3);} vec3 cur(ivec2 p){vec4 t=texelFetch(tIn,p,0); if(any(isnan(t))||any(isinf(t))) return vec3(0.); return fwd(max(t.rgb,vec3(0.))/max(t.a,1e-4));}
vec3 was(vec2 u){ vec2 s=vec2(textureSize(tHist,0)),p=u*s,c=floor(p-.5)+.5,f=p-c; vec2 w0=f*(-.5+f*(1.-.5*f)),w1=1.+f*f*(-2.5+1.5*f),w2=f*(.5+f*(2.-1.5*f)),w3=f*f*(-.5+.5*f),w4=w1+w2; vec2 a=(c-1.)/s,b=(c+w2/w4)/s,d=(c+2.)/s; vec4 r=vec4(texture(tHist,vec2(b.x,a.y)).rgb,1.)*w4.x*w0.y+vec4(texture(tHist,vec2(a.x,b.y)).rgb,1.)*w0.x*w4.y+vec4(texture(tHist,b).rgb,1.)*w4.x*w4.y+vec4(texture(tHist,vec2(d.x,b.y)).rgb,1.)*w3.x*w4.y+vec4(texture(tHist,vec2(b.x,d.y)).rgb,1.)*w4.x*w3.y; vec3 e=r.rgb/r.a; return any(isnan(e))||any(isinf(e))?vec3(0.):max(e,vec3(0.)); }
void main(){ ivec2 p=ivec2(gl_FragCoord.xy),m=textureSize(tIn,0)-1; vec3 c=cur(p),a=vec3(0.),b=vec3(0.); float z=1.; for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){ivec2 k=clamp(p+ivec2(x,y),ivec2(0),m);vec3 t=cur(k);a+=t;b+=t*t;z=min(z,texelFetch(tDep,k,0).r);} a/=9.;b=sqrt(max(b/9.-a*a,vec3(0.)));
 vec4 P=uInv*vec4(q*2.-1.,z*2.-1.,1.);P/=P.w; float hd=smoothstep(.09,.19,P.y)*step(length(P.xyz-vec3(0.,.25,0.)),.36); P.xyz=mix(P.xyz,(uRe*vec4(P.xyz,1.)).xyz,hd); vec4 h=uPrev*vec4(P.xyz,1.); vec2 u=h.xy/h.w*.5+.5;
 vec3 l=clamp(fwd(was(u)),a-b*uMix.y,a+b*uMix.y); float k=any(lessThan(u,vec2(0.)))||any(greaterThan(u,vec2(1.)))?1.:uMix.x; k=max(k,uQuick.w*smoothstep(1.,.72,length((gl_FragCoord.xy-uQuick.xy)/vec2(uQuick.z,uQuick.z*.86)))); o=vec4(bck(mix(l,c,k)),1.); }`;   // a moving mouth keeps nothing of the last pictures: it would come late
export const ADD_F = HEAD + `uniform sampler2D tIn; in vec2 q; out vec4 o; void main(){ ivec2 p=ivec2(gl_FragCoord.xy); vec3 c=texelFetch(tIn,p,0).rgb; if(any(isnan(c))||any(isinf(c))){ c=texelFetch(tIn,ivec2(max(p.x-1,0),p.y),0).rgb; if(any(isnan(c))||any(isinf(c))) c=vec3(0.); } o=vec4(clamp(c,vec3(0.),vec3(60.)),1.); }`;
export const FINISH_F = HEAD + NOISE + `uniform sampler2D tIn; uniform vec4 uFin; uniform vec2 uRes; in vec2 q; out vec4 o;
vec3 agx(vec3 v){ const mat3 A=mat3(.842479062253094,.0423282422610123,.0423756549057051,.0784335999999992,.878468636469772,.0784336,.0792237451477643,.0791661274605434,.879142973793104); v=A*v; v=clamp((log2(max(v,1e-10))+12.47393)/(4.026069+12.47393),0.,1.); vec3 x=v,x2=x*x,x4=x2*x2; v=15.5*x4*x2-40.14*x4*x+31.96*x4-6.868*x2*x+.4298*x2+.1191*x-.00232; return v; }
vec3 agxo(vec3 v){ const mat3 A=mat3(1.19687900512017,-.0528968517574562,-.0529716355144438,-.0980208811401368,1.15190312990417,-.0980434501171241,-.0990297440797205,-.0989611768448433,1.15107367264116); return A*v; }
void main(){ vec4 t=texelFetch(tIn,ivec2(gl_FragCoord.xy),0); vec3 c=t.rgb/max(t.a,1e-4)*uFin.x; vec2 d=q-.5; c*=1.-uFin.w*dot(d,d); c=agx(max(c,vec3(0.))); float l=dot(c,vec3(.2126,.7152,.0722)); c=pow(max(c,vec3(0.)),vec3(uFin.y)); c=mix(vec3(dot(c,vec3(.2126,.7152,.0722))),c,uFin.z); c=clamp(agxo(c),0.,1.); float g=(h21(gl_FragCoord.xy+uSeed.yz*917.)+h21(gl_FragCoord.xy*1.31+uSeed.zy*533.)-1.)*.011; o=vec4(c+g,1.); }`;
