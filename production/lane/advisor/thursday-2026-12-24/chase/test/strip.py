# a strip of pictures: strip.py out town who seed zoom from step count cols [w h]
import sys, io; from playwright.sync_api import sync_playwright; from PIL import Image
out,town,who,seed,zoom,t0,st,n,cols=sys.argv[1:10]; t0=float(t0); st=float(st); n=int(n); cols=int(cols); W,H=(int(sys.argv[10]),int(sys.argv[11])) if len(sys.argv)>11 else (420,320)
with sync_playwright() as p:
    b=p.chromium.launch(args=['--no-sandbox']); pg=b.new_page(viewport={'width':W,'height':H}); pg.goto('file:///tmp/claude-0/-home-claude/a86be163-abbc-5a28-a1a1-eb2e87deef58/scratchpad/chase/chase.html'); pg.evaluate("window.HOLD=true;document.getElementById('bar').style.display='none'"); pg.evaluate(f"document.getElementById('town').value='{town}';document.getElementById('who').value='{who}';document.getElementById('seed').value={seed};document.getElementById('see').checked=false;document.getElementById('line').checked=false;start();setZoom({zoom})")
    ims=[]; t=0
    for k in range(n):
        q=t0+k*st; m=round((q-t)*120); t=q; pg.evaluate(f"(()=>{{for(let i=0;i<{m};i+=60){{tick(Math.min(60,{m}-i));draw()}}for(let i=0;i<8;i++)draw()}})()"); ims.append(Image.open(io.BytesIO(pg.screenshot())))
    rows=(n+cols-1)//cols; S=Image.new('RGB',(W*cols,H*rows))
    for k,i in enumerate(ims): S.paste(i,(W*(k%cols),H*(k//cols)))
    S.save(out); print(pg.evaluate("T.chase.s.phase")); b.close()
