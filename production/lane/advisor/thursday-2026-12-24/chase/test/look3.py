# pictures of the page at chosen seconds: python3 test/look3.py <how> <town> <who> <seed> <zoom> <hour> sec sec ...
import sys; from playwright.sync_api import sync_playwright
how,town,who,seed,zoom,hour=sys.argv[1:7]; secs=[float(x) for x in sys.argv[7:]]
with sync_playwright() as p:
    b=p.chromium.launch(args=['--no-sandbox']); pg=b.new_page(viewport={'width':1200,'height':760}); errs=[]; pg.on('pageerror',lambda e:errs.append(str(e))); pg.goto('file:///tmp/claude-0/-home-claude/a86be163-abbc-5a28-a1a1-eb2e87deef58/scratchpad/chase/chase.html')
    pg.evaluate(f"window.HOLD=true;for(const [k,v] of Object.entries({{how:'{how}',town:'{town}',who:'{who}',seed:{seed},hour:'{hour}'}}))document.getElementById(k).value=v;start();setZoom({zoom})"); t=0
    for i,s in enumerate(secs):
        pg.evaluate(f"(()=>{{for(let i=0;i<{int((s-t)*2)};i++){{tick(60);draw()}}for(let i=0;i<25;i++)draw()}})()"); t=s; pg.screenshot(path=f'data/lk{i}.png'); print(s, pg.evaluate("document.getElementById('end').textContent+' | '+T.chase.s.phase+' | '+T.chase.crews.map(c=>c.car.gone?'-':c.s.role+':'+c.s.tactic).join(' ')+' | '+T.frank.state"))
    print(errs[:3]); b.close()
