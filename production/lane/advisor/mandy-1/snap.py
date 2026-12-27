import subprocess,sys,time,os
PAGE=os.environ.get('PAGE','view.html')
from playwright.sync_api import sync_playwright
p=subprocess.Popen(['python3','-m','http.server','8733'],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
try:
    with sync_playwright() as w:
        b=w.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']); g=b.new_page(viewport={'width':int(sys.argv[2]),'height':int(sys.argv[3])}); g.on('console',lambda m:print(m.text)); g.on('pageerror',lambda e:print(e))
        g.goto('http://localhost:8733/'+PAGE+'?w=%s&h=%s%s'%(sys.argv[2],sys.argv[3],('&'+sys.argv[4]) if len(sys.argv)>4 else '')); g.wait_for_function("document.title==='ok'",timeout=280000); open(sys.argv[1],'wb').write(__import__('base64').b64decode(g.evaluate("document.querySelector('canvas').toDataURL('image/png')").split(',')[1])); b.close()
finally: p.kill()
