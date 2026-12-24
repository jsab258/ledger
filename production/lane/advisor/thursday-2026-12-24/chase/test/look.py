# pictures of a chase from above: look.py out_prefix town who seed zoom t1,t2,...  [over]
import sys; from playwright.sync_api import sync_playwright
out,town,who,seed,zoom,ts=sys.argv[1:7]; over=len(sys.argv)>7
with sync_playwright() as p:
    b=p.chromium.launch(args=['--no-sandbox']); pg=b.new_page(viewport={'width':1100,'height':720}); errs=[]; pg.on('pageerror',lambda e:errs.append(str(e))); pg.goto('file:///tmp/claude-0/-home-claude/a86be163-abbc-5a28-a1a1-eb2e87deef58/scratchpad/chase/chase.html'); pg.evaluate("window.HOLD=true"); pg.evaluate(f"document.getElementById('town').value='{town}';document.getElementById('who').value='{who}';document.getElementById('seed').value={seed};document.getElementById('line').checked=true;start();setZoom({zoom});setOver({str(over).lower()})")
    t=0
    for q in [float(x) for x in ts.split(',')]:
        n=round((q-t)*120); t=q
        pg.evaluate(f"(()=>{{for(let i=0;i<{n};i+=60){{tick(Math.min(60,{n}-i));if({n}-i<900)draw()}}for(let i=0;i<30;i++)draw()}})()"); pg.screenshot(path=f"{out}-{q:g}.png")
    print(errs[:3], pg.evaluate("T.chase.s.phase")); b.close()
