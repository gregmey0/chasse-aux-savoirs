import sys, json
from playwright.sync_api import sync_playwright
OUT='/tmp/shots'
import os; os.makedirs(OUT,exist_ok=True)
def run(name,vw,vh,scale=1):
    with sync_playwright() as p:
        b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
        ctx=b.new_context(viewport={'width':vw,'height':vh},device_scale_factor=scale)
        pg=ctx.new_page()
        errs=[]
        pg.on('pageerror',lambda e:errs.append(str(e)))
        pg.on('console',lambda m:errs.append('console:'+m.text) if m.type=='error' and 'net::' not in m.text and 'Failed to load' not in m.text else None)
        pg.route('**/*',lambda r:r.abort() if not r.request.url.startswith('http://localhost') else r.continue_())
        pg.goto('http://localhost:8765/index.html')
        pg.wait_for_timeout(400)
        shot=lambda n:pg.screenshot(path=f'{OUT}/{name}-{n}.png')
        # create profile
        pg.click('#add'); pg.fill('#nm','Lucas'); pg.click('[data-cl="5"]'); pg.click('#mok'); pg.wait_for_timeout(300)
        shot('1theme')
        pg.click('[data-t="sport"]'); pg.wait_for_timeout(900); shot('2starter')
        pg.evaluate("document.querySelector('.card').click()"); pg.wait_for_timeout(500); shot('3home')
        # quiz: iterate through types
        seen=set()
        for m in ['maths','fr','sci','hg']:
            pg.click(f'[data-m="{m}"]'); pg.wait_for_timeout(300)
            for i in range(10):
                t=pg.evaluate('__game.G.qs[__game.G.i].t'); src=pg.evaluate('__game.G.qs[__game.G.i].from||""')
                key=f'{m}-{t}{src}'
                if key not in seen and len(seen)<40:
                    seen.add(key); shot(f'q-{key}')
                # answer correctly via data
                q=pg.evaluate('__game.G.qs[__game.G.i]')
                if t=='qcm': pg.click(f'.mcq button[data-v="{q["ai"]}"]')
                elif t=='num' or t=='txt':
                    a=q['a']; s=a if isinstance(a,str) else pg.evaluate(f'fmt({json.dumps(a)})')
                    for ch in s:
                        if ch in ' ': continue
                        k='−' if ch in '-−' else ch
                        pg.evaluate(f'document.querySelector(\'[data-k="{k}"]\')?.click()') if k!="'" else pg.evaluate('document.querySelector(\'[data-k="&#39;"],[data-k="\\\'"]\')?.click()')
                    pg.click('[data-k="ok"]')
                elif t=='sel':
                    for i2 in q['ok']: pg.click(f'.selw .w[data-i="{i2}"]')
                    pg.click('#val')
                elif t=='multi':
                    for i2 in q['ok']: pg.click(f'.multi .opt[data-i="{i2}"]')
                    pg.click('#val')
                elif t=='ord':
                    for i2 in range(len(q['items'])): pg.click(f'.pool .it[data-i="{i2}"]')
                    pg.click('#val')
                elif t=='pair':
                    for i2 in range(len(q['pairs'])):
                        pg.click(f'[data-l="{i2}"]'); pg.click(f'[data-r="{i2}"]')
                    pg.click('#val')
                pg.wait_for_timeout(250)
                if pg.query_selector('#cont'):
                    if (m=='maths' and i==1) : shot('wrong')
                    pg.click('#cont')
                else:
                    pg.wait_for_timeout(2000)
            pg.wait_for_timeout(300)
            if m=='maths': shot('4result')
            if pg.query_selector('#open'):
                pg.click('#open'); pg.wait_for_timeout(300); shot('5pack')
                for k in range(3): pg.evaluate("document.querySelector('#pack').click()"); pg.wait_for_timeout(150)
                pg.wait_for_timeout(1200)
                pg.evaluate("document.querySelectorAll('.card').forEach(c=>c.click())")
                pg.wait_for_timeout(1400); 
                if m=='maths': shot('6cards')
                pg.click('#home'); pg.wait_for_timeout(300)
            else:
                print('pas gagné',m, pg.evaluate('__game.G&&__game.G.ok'))
                pg.click('#home') if pg.query_selector('#home') else None
        shot('7home2')
        pg.click('#col'); pg.wait_for_timeout(400); shot('8col')
        pg.click('.cell'); pg.wait_for_timeout(500); shot('9detail'); pg.click('#mok')
        pg.click('#back'); pg.click('[data-t="animaux"]'); pg.wait_for_timeout(700); shot('10starter-an')
        pg.evaluate("document.querySelector('.card').click()"); pg.wait_for_timeout(400)
        pg.click('[data-t="pokemon"]'); pg.wait_for_timeout(700); shot('11starter-pk'); pg.evaluate("document.querySelector('.card').click()"); pg.wait_for_timeout(400)
        pg.click('#back'); pg.click('#parent'); pg.fill('#pg','1234'); pg.click('#mok'); pg.wait_for_timeout(400); shot('12parent')
        print(name,'erreurs:',errs[:10]); print('types vus',sorted(seen))
        b.close()
run(sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),float(sys.argv[4]) if len(sys.argv)>4 else 1)
