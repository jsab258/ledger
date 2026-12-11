// Run I: the Settings page's scrolling box and the keyboard, focused.
import { open, shot } from './lib.mjs';
import { writeFileSync } from 'node:fs';
const g=await open(process.argv[2]||'dist',{seed:1990,label:'runI'});
const out=[]; const note=(id,what,res)=>{out.push({id,what,result:res});console.log(id,'|',what,'|',JSON.stringify(res));};
const key=(k,a='tap')=>g.door.press({device:'keyboard',control:k,action:a});
const act=async()=>await g.page.evaluate(()=>{const a=document.activeElement;let sc=null;for(const d of document.querySelectorAll('*')){const st=getComputedStyle(d);if((st.overflowY==='auto'||st.overflowY==='scroll')&&d.scrollHeight>d.clientHeight+4){sc={tag:d.tagName,cls:d.className,st:d.scrollTop,sh:d.scrollHeight,ch:d.clientHeight};break;}}const r=a&&a.getBoundingClientRect();return {tag:a&&a.tagName,text:(a&&(a.innerText||a.value)||'').replace(/\s+/g,' ').slice(0,40),top:r?Math.round(r.top):null,bottom:r?Math.round(r.bottom):null,scroll:sc};});
// to Settings from the title: New game, How, Subtitles, Settings => Down x3
for(let i=0;i<3;i++) await key('ArrowDown');
await key('Enter'); await g.door.tick({steps:2});
note('I1','opened Settings from the title',await act());
// Down 12 times, reading each
const tops=[];
for(let i=0;i<12;i++){await key('ArrowDown');await g.door.tick({steps:1});const a=await act();tops.push({i,text:a.text,top:a.top,st:a.scroll&&a.scroll.st});}
note('I2','12 Downs in Settings',tops);
// wheel down, then Down three times
await g.page.mouse.move(640,400); await g.page.mouse.wheel(0,900); await g.door.tick({steps:1});
const w1=await act();
await key('ArrowDown'); await g.door.tick({steps:1}); const w2=await act();
await key('ArrowDown'); await g.door.tick({steps:1}); const w3=await act();
note('I3','wheel 900 then Down twice',{afterWheel:w1,down1:w2,down2:w3});
await shot(g.page,'i-settings-wheel-down');
// PageDown and End
for(const k of ['PageDown','End','Home']){await key(k);await g.door.tick({steps:1});note('I4','key '+k,await act());}
writeFileSync('lane/notes-runI.json',JSON.stringify(out,null,1));
await g.close();
