import { Vehicle } from './src/qr/vehicle.js';
import { defaultParams } from './src/qr/params.js';
const flat={y:()=>0,base:()=>0,slopeZ:()=>0,type:()=>0,puddle:()=>0,wet:()=>0};
const MPH=2.2369, S=1/120, P=defaultParams();
const mk=()=>{const v=new Vehicle(P,flat); v.hardReset(0,0,0); v.auto=true; v.assists=1; for(let i=0;i<120;i++)v.step(S); return v;};
function goTo(v,mph){let n=0; while(v.speed*MPH<mph&&n<12000){v.ctl.throttle=1;v.ctl.brake=0;v.ctl.steer=0;v.step(S);n++;} return n*S;}
// pull
{const v=mk(); let t=0,o=''; const marks=[10,20,30,40,50,60]; let i=0; while(t<30&&i<marks.length){v.ctl.throttle=1;v.step(S);t+=S; if(v.speed*MPH>=marks[i]){o+=` 0-${marks[i]} ${t.toFixed(1)}s@${v.pos[2].toFixed(0)}m`;i++;}} console.log('pull',o);
 const w=mk(); let u=0; while(w.pos[2]<100&&u<30){w.ctl.throttle=1;w.step(S);u+=S;} console.log('after 100 m', (w.speed*MPH).toFixed(1),'mph',u.toFixed(1),'s');}
// coast
for(const s0 of [15,20,30]){const v=mk(); goTo(v,s0); const z0=v.pos[2]; let t=0; const log={}; while(v.speed>0.3&&t<120){v.ctl.throttle=0;v.ctl.steer=0;v.step(S);t+=S; if(Math.abs(t%5)<S)log[t.toFixed(0)]=(v.speed*MPH).toFixed(1);} console.log('coast from',s0,'mph: to stop/idle',t.toFixed(1),'s',(v.pos[2]-z0).toFixed(0),'m',JSON.stringify(Object.fromEntries(Object.entries(log).slice(0,9))));}
// steer: full stick at low speeds
for(const an of [true,false]) for(const s0 of [6,10,15,20,30]){const v=mk(); goTo(v,s0); let t=0,pk=0,la=0,t63=0,yr=[]; const h0=v.heading; let k=0; while(t<1.0){const inp=an?1:(k=Math.min(1,k+S/0.25)); v.ctl.throttle=0.12; v.ctl.steer=v.handSteer(inp,an,S); v.step(S); t+=S; yr.push(v.yawRate); pk=Math.max(pk,Math.abs(v.yawRate)); la=Math.max(la,Math.abs(v.accLat)/9.81);} const fin=Math.abs(yr[yr.length-1]); t63=(yr.findIndex(y=>Math.abs(y)>=0.63*fin)+1)*S; let sw=((v.heading-h0)*57.3); console.log(an?'stick':'keys ',s0,'mph: yaw',(pk*57.3).toFixed(0),'deg/s, heading after 1 s',Math.abs(sw).toFixed(0),'deg, lateral',la.toFixed(2),'g, 63% in',t63.toFixed(2),'s');}
// left-right flick
{const v=mk(); goTo(v,20); let t=0,mx=0,pr=0; while(t<2){const inp=Math.floor(t/0.5)%2?-1:1; v.ctl.throttle=.12; v.ctl.steer=v.handSteer(inp,true,S); v.step(S); t+=S; const j=Math.abs(v.yawRate-pr)/S; pr=v.yawRate; mx=Math.max(mx,j);} console.log('flick max yaw accel deg/s2',(mx*57.3).toFixed(0));}
// brake
for(const s0 of [30]){const v=mk(); goTo(v,s0); const z0=v.pos[2]; let t=0; while(v.speed>0.1&&t<20){v.ctl.throttle=0;v.ctl.brake=1;v.step(S);t+=S;} console.log('brake from',s0,(v.pos[2]-z0).toFixed(1),'m',t.toFixed(1),'s');}
