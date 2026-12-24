# pictures of chase.html: python3 test/look5.py <out folder> <chase 0..4> <seconds,...> [width] [height] [whole]
import sys, os; from playwright.sync_api import sync_playwright
out, i, secs = sys.argv[1], int(sys.argv[2]), [float(x) for x in sys.argv[3].split(',')]; w, h = (int(sys.argv[4]), int(sys.argv[5])) if len(sys.argv) > 5 else (1400, 860); page = 'file://' + os.path.abspath(os.path.join(os.path.dirname(__file__), '..', 'chase.html'))
with sync_playwright() as p:
    b = p.chromium.launch(args=['--no-sandbox']); pg = b.new_page(viewport={'width': w, 'height': h}); errs = []; pg.on('pageerror', lambda e: errs.append(str(e))); pg.goto(page)
    if 'whole' in sys.argv: pg.click('#whole')
    for s in secs: pg.evaluate(f'show({i},{s})'); pg.wait_for_timeout(120); f = f'{out}/c{i}_{int(s)}.png'; pg.screenshot(path=f); print(f)
    print('faults on the page:', errs[:3], '| wider than the window:', pg.evaluate('document.documentElement.scrollWidth>innerWidth')); b.close()
