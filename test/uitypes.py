import sys
from playwright.sync_api import sync_playwright
OUT='/tmp/shots'
name,vw,vh=sys.argv[1],int(sys.argv[2]),int(sys.argv[3])
cases=[('f_nature','saisie'),('m_cmpdec','saisie'),('m_divis','saisie'),('f_conj1','saisie'),('m_fracop','saisie'),('m_perim','saisie'),('g_continents','qcm'),('f_homo','qcm'),('h_dates5','saisie'),('s_chaine','saisie'),('f_fonction','saisie')]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=b.new_page(viewport={'width':vw,'height':vh},device_scale_factor=1)
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.route('**/*',lambda r:r.abort() if not r.request.url.startswith('http://localhost') else r.continue_())
    pg.goto('http://localhost:8765/index.html'); pg.wait_for_timeout(300)
    pg.click('#add'); pg.fill('#nm','Inès'); pg.click('#mok'); pg.wait_for_timeout(300)
    if name=='tab': pass
    pg.click('[data-t="animaux"]'); pg.wait_for_timeout(700); pg.evaluate("document.querySelector('.card').click()"); pg.wait_for_timeout(500)
    pg.screenshot(path=f'{OUT}/{name}-home.png')
    for sk,mode in cases:
        pg.evaluate(f"__game.force('{sk}','{mode}')"); pg.wait_for_timeout(250)
        for tries in range(6):
            t=pg.evaluate('__game.G.qs[__game.G.i].t')
            if (sk=='m_cmpdec' and t!='ord') or (sk=='s_chaine' and t!='ord') or (sk=='f_nature' and t!='sel') or (sk=='m_divis' and t!='multi'):
                pg.evaluate("__game.G.i++"); pg.evaluate("document.querySelector('#quit')"); 
                pg.evaluate(f"(()=>{{const g=__game.G;}})()")
                pg.evaluate("__game.force('%s','%s')"%(sk,mode)); pg.wait_for_timeout(150); continue
            break
        pg.screenshot(path=f'{OUT}/{name}-t-{sk}.png')
        # wrong answer to see correction
        t=pg.evaluate('__game.G.qs[__game.G.i].t')
        if t=='num': pg.click('[data-k="7"]'); pg.click('[data-k="ok"]')
        elif t=='txt': pg.click('[data-k="z"]'); pg.click('[data-k="ok"]')
        elif t=='qcm':
            ai=pg.evaluate('__game.G.qs[__game.G.i].ai'); pg.click(f'.mcq button[data-v="{(ai+1)%len(pg.query_selector_all(".mcq button"))}"]')
        elif t in('sel','multi'):
            pg.click('.selw .w, .multi .opt'); pg.click('#val')
        elif t=='ord':
            n=len(pg.query_selector_all('.pool .it'))
            for i in reversed(range(n)): pg.click(f'.pool .it[data-i="{i}"]')
            pg.click('#val')
        elif t=='pair':
            n=len(pg.query_selector_all('[data-l]'))
            for i in range(n): pg.click(f'[data-l="{i}"]'); pg.click(f'[data-r="{(i+1)%n}"]')
            pg.click('#val')
        pg.wait_for_timeout(400)
        pg.screenshot(path=f'{OUT}/{name}-w-{sk}.png')
    print(name,'erreurs',errs)
    b.close()
