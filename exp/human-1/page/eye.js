// The eye: the white, the clear dome over the iris, the wet edge.
import { HEAD, NOISE, SH, ENV } from './glsl.js';
export const EYE_V = HEAD + SH + `uniform mat4 uVP,uHead; uniform vec3 uC,uGz; uniform vec4 uBall; uniform vec3 uKeyP,uKeyD; in vec3 position; in vec4 a0,a1,a2; out vec3 vP,vD,vE; out vec4 vK; out float vZ;
float ball(float ct){float t=acos(clamp(ct,-1.,1.)),st=sin(t);float c=uBall.y*ct+sqrt(max(uBall.z*uBall.z-uBall.y*uBall.y*st*st,0.));return mix(max(c,uBall.x),uBall.x,smoothstep(uBall.w-.02,uBall.w+.05,t));}
void main(){ vec3 d=normalize(position); vD=d; vec3 p=uC+d*ball(dot(d,uGz)); vP=(uHead*vec4(p,1.)).xyz; float t[9]; t[0]=a0.x;t[1]=a0.y;t[2]=a0.z;t[3]=a0.w;t[4]=a1.x;t[5]=a1.y;t[6]=a1.z;t[7]=a1.w;t[8]=a2.x; vE=vec3(0.); for(int k=0;k<9;k++) vE+=uLh[k]*t[k]; vE=max(vE,vec3(0.)); vK=vec4(clamp(a0.x/.886227,0.,1.),a2.y,a2.z,a2.w); vZ=dot(vP-uKeyP,uKeyD); gl_Position=uVP*vec4(vP,1.); }`;
export const EYE_F = HEAD + NOISE + SH + ENV + `in vec3 vP,vD,vE; in vec4 vK; uniform mat4 uHead; uniform vec3 uC,uGz,uEye; uniform vec2 uShut; uniform vec4 uBall,uIris; uniform sampler2D tIris,tWhite; layout(location=0) out vec4 o;
vec3 lin(vec3 c){return c*c*(c*.305306+.682171)+c*.012523;}
void main(){ mat3 Hd=mat3(uHead); vec3 V=normalize(uEye-vP)*Hd; vec3 d=normalize(vD); float ct=dot(d,uGz),t=acos(clamp(ct,-1.,1.));       // everything in the head's own axes
 vec3 X=normalize(cross(vec3(0.,1.,0.),uGz)),Y=cross(uGz,X); vec3 p=vP; vec3 pl=(vec4(vP,1.)*uHead).xyz; pl=transpose(Hd)*(vP-uHead[3].xyz)-uC;      // from the ball's centre
 vec3 nc=normalize(pl-uGz*uBall.y); float k=smoothstep(uBall.w+.045,uBall.w-.05,t); vec3 n=normalize(mix(d,nc,k));
 vec3 L=normalize(toKey(vP)*Hd); float rnd=ign(gl_FragCoord.xy); float s=solid(vP,Hd*n,rnd,.0005)*throughHair(vP); float nl=max(dot(n,L),0.);
 vec3 e0=mix(vE,uLh[0]*vec3(.34,.27,.25),smoothstep(.40,.03,vK.x)),e1=mix(vE,uLh[0]*vec3(.15,.145,.14),smoothstep(.30,.02,vK.x));       // wet lids hand some light on to the ball: no black line where they touch
 // the white: not white, veined, darker into the corners
 float an=atan(dot(d,Y),dot(d,X)); vec2 wu=vec2(.5+an/(2.*PI),t/1.5); vec3 w=lin(texture(tWhite,vec2(dot(d,X),dot(d,Y))*.5+.5).rgb); { float g=dot(w,vec3(.3,.6,.1)); w=clamp(mix(vec3(g),w,.80)*pow(g/.423,.9)*vec3(1.05,1.03,1.03),vec3(.02),vec3(.80)); } float na=-sign(uC.x)*d.x; float car=smoothstep(.46,.68,na); w=mix(w,vec3(.50,.255,.22),car*.80); w*=mix(vec3(1.),vec3(.93,.74,.70),smoothstep(.62,.22,vK.x)*.8); vec3 E=e0+uKeyC.rgb*(mix(nl,.5*nl+.5*max(dot(n,L)*.5+.5,0.)*.6,.5)*s); vec3 c=w*E/PI*.90;
 // the iris, seen through the dome
 float rl=length(pl-uGz*dot(pl,uGz)); vec3 T=refract(-V,n,1./1.336); float z0=dot(pl,uGz),zi=uIris.w; float tt=(zi-z0)/min(dot(T,uGz),-.05); vec3 h=pl+T*tt; vec2 xy=vec2(dot(h,X),dot(h,Y))/uIris.x; float r=length(xy);
 float pu=uIris.y; float rr=r<pu?r/pu*.30:.30+.70*(r-pu)/(1.-pu); vec2 iu=xy/max(r,1e-4)*min(rr,1.)*.5+.5; vec4 it=texture(tIris,iu); vec3 ic=lin(it.rgb);
 vec3 Li=-refract(-L,uGz,1./1.336); float in0=max(dot(uGz,Li),0.); vec2 Lx=vec2(dot(L,X),dot(L,Y)); float ca=1.+1.1*dot(xy,-Lx)*smoothstep(.15,.9,length(Lx)); vec3 Ei=e1*(.90-.44*clamp(xy.y,-1.,1.))+uKeyC.rgb*(in0*max(ca,.15)*s*1.15); vec3 bow=vec3(1.); ic*=Ei/PI*vec3(.47,.495,.51)*(1.-.22*smoothstep(-.2,.9,xy.y)); ic*=mix(1.,.30,smoothstep(.80,1.,r)); ic*=smoothstep(pu-.03,pu+.035,r);
 float lim=smoothstep(uBall.w+.035,uBall.w-.055,t)*smoothstep(1.13,.98,r); c=mix(c,ic,lim);
 c*=mix(vec3(1.),vec3(.62,.50,.46),smoothstep(uBall.w-.02,uBall.w+.06,t)*0.);
 // wet: a sharp reflection of the world and of the lamp
 float nv=max(dot(n,V),.02); float a=mix(.13,.045,k); vec3 H=normalize(L+V); float nh=max(dot(n,H),0.),vh=max(dot(V,H),0.); float fw=length(fwidth(n)); float ar=max(max(a*a,uShK.y*.5),min(fw*.55,.25)); float F=.025+.975*pow(1.-vh,5.); vec3 sp=uKeyC.rgb*(ggx(nh,ar)*vis(nv,max(nl,1e-3),ar)*F*nl*s);
 vec3 R=reflect(-V,n); float open=smoothstep(-.02,.42,vK.x)*mix(1.,smoothstep(.95,.30,R.y),.80); float Fe=.025+.975*pow(1.-nv,5.); sp+=env(Hd*R,mix(.16,.02,k))*Fe*open*1.7; vec3 W=normalize(vec3(-.40,.50,.77)); W=normalize(vec3(W.x*uHead[0].x+W.z*uHead[0].z,W.y,W.x*uHead[2].x+W.z*uHead[2].z)); vec3 hw=normalize(W+V); float gw=max(dot(n,hw),0.); sp+=uLh[0]*(ggx(gw,.030)*.00050+ggx(gw,.060)*.00130)*smoothstep(.10,.45,vK.x);   // the bright gap in the clouds that every living eye shows
 o=vec4((c+sp)*mix(1.,.72,smoothstep(.40,.95,uC.x>0.?uShut.x:uShut.y)),1.); }`;   // behind lids that are nearly shut it is dark
