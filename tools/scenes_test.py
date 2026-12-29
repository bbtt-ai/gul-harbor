from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':420,'height':780});errs=[]
    pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto('http://localhost:8123/index.html');pg.wait_for_timeout(1500)
    pg.evaluate("document.querySelector('.stage').classList.add('night','fire','big')");pg.wait_for_timeout(2500);pg.screenshot(path='/tmp/f.png',clip={'x':0,'y':50,'width':420,'height':480})
    pg.evaluate("document.querySelector('.scn').remove()")
    pg.evaluate("""async()=>{const sc=await import('/js/scenes.js'),d=await import('/js/data.js');window.__w=0;sc.accuse([0,1,2,3],{final:d.FINAL,onWin:()=>window.__w=1})}""");pg.wait_for_timeout(1500)
    pg.mouse.click(420*.82,780*.5);pg.wait_for_timeout(600);pg.click('.bang');pg.wait_for_timeout(3500)
    for _ in range(12):
        if pg.locator('.scn').count()==0:break
        pg.locator('.stage').last.click();pg.wait_for_timeout(120);pg.locator('.stage').last.click();pg.wait_for_timeout(120)
    print('win',pg.evaluate("window.__w"),'ERR',errs)
