from playwright.sync_api import sync_playwright
import json
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':420,'height':780});errs=[]
    pg.on('pageerror',lambda e:errs.append(str(e)));pg.on('console',lambda m:m.type=='error' and errs.append(m.text));pg.on('requestfailed',lambda r:errs.append('FAIL '+r.url))
    pg.goto('http://localhost:8123/index.html');pg.wait_for_timeout(500);pg.click('#modal button')
    # --- логика через модули
    r=pg.evaluate("""async()=>{const B=await import('/js/board.js'),st=await import('/js/state.js'),S=st.S,out={};
      S.board=Array(56).fill(null);S.board[10]={c:'coffee',l:1};S.board[11]={c:'coffee',l:1};
      out.merge=B.merge(10,11);out.res=JSON.stringify(S.board[11]);out.src=S.board[10];
      S.board[20]={c:'sea',l:1};S.board[21]={c:'bake',l:1};out.nomerge=B.merge(20,21);out.swapped=S.board[21].c;
      S.board[30]={c:'coffee',l:5};S.board[31]={c:'coffee',l:5};out.maxlvl=B.merge(30,31);
      S.board[40]={c:'tools',l:2};S.orders=[{who:'x',items:[{c:'tools',l:2}],coins:10,stars:1,xp:1}];S.coins=0;const u=B.deliver(0);out.deliver=!!u;out.coins=S.coins;
      S.board[1]={g:'coffee',uses:0};S.energy=1;out.tap=B.tap(1);out.tap2=B.tap(1);
      S.board=Array(56).fill({c:'sea',l:1});out.full=B.tap(1);return out}""")
    print(json.dumps(r,ensure_ascii=False))
    # undo-эксплойт
    u=pg.evaluate("""async()=>{const B=await import('/js/board.js'),st=await import('/js/state.js'),S=st.S;S.board=Array(56).fill(null);S.board[5]={c:'tools',l:1};S.board[6]={c:'tools',l:1};B.merge(5,6);S.board[9]={c:'bake',l:2};S.orders=[{who:'x',items:[{c:'bake',l:2}],coins:5,stars:0,xp:1}];B.deliver(0);return st.undo()||false}""")
    print('undo after deliver blocked:',u is False or u==False)
    # drag мышью
    pg.evaluate("""async()=>{const st=await import('/js/state.js'),S=st.S;S.board=Array(56).fill(null);for(const i of[1,2,3,4,5,6,7,8,9])S.board[i]={g:['coffee','bake','sea','tools','flower','build','pet','craft','art'][i-1],uses:0};S.board[20]={c:'bake',l:1};S.board[22]={c:'bake',l:1};document.querySelector('#undo').click()}""")
    pg.reload();pg.wait_for_timeout(400);pg.evaluate("document.getElementById('modal').hidden=true")
    pg.evaluate("""async()=>{const st=await import('/js/state.js'),S=st.S;S.board=Array(56).fill(null);S.board[20]={c:'bake',l:1};S.board[22]={c:'bake',l:1};document.querySelector('.cell').click()}""")
    pg.click('[data-s=home]');pg.click('[data-s=merge]');pg.wait_for_timeout(300)
    a=pg.locator('.cell[data-i="20"]').bounding_box();c=pg.locator('.cell[data-i="22"]').bounding_box()
    pg.mouse.move(a['x']+20,a['y']+20);pg.mouse.down();pg.mouse.move(c['x']+20,c['y']+20,steps=5);pg.mouse.up();pg.wait_for_timeout(200)
    print('drag merge ->',pg.evaluate("JSON.stringify([window.__x,document.querySelector('.cell[data-i=\"22\"] small')?.textContent])"))
    # визуальные проверки
    pg.evaluate("""()=>{const s=JSON.parse(localStorage.cafe_save_v4||'{}');s.stars=40;s.done=['0.0','0.1','0.2'];s.choices={'0.2':2};s.bag=[{c:'sea',l:2}];localStorage.cafe_save_v4=JSON.stringify(s)}""");pg.reload();pg.wait_for_timeout(500);pg.evaluate("document.getElementById('modal').hidden=true")
    pg.click('[data-s=home]');pg.wait_for_timeout(500);pg.screenshot(path='/tmp/h1.png',clip={'x':0,'y':60,'width':420,'height':330})
    for m in ['shop','bag','wheel','daily']:
        pg.click(f'[data-m={m}]');pg.wait_for_timeout(300);pg.screenshot(path=f'/tmp/w_{m}.png');pg.evaluate("document.getElementById('modal').hidden=true")
    print('ERR',errs[:6])
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':420,'height':780});errs=[]
    pg.on('pageerror',lambda e:errs.append(str(e)));pg.on('requestfailed',lambda r:errs.append('FAIL '+r.url))
    pg.goto('http://localhost:8123/index.html');pg.wait_for_timeout(600);pg.click('#modal button');pg.wait_for_timeout(2500)
    pg.screenshot(path='/tmp/board.png');pg.click('[data-s=home]');pg.wait_for_timeout(2500);pg.screenshot(path='/tmp/home.png',clip={'x':0,'y':60,'width':420,'height':330})
    print('broken imgs',pg.evaluate("[...document.images].filter(i=>i.complete&&!i.naturalWidth).map(i=>i.src)"),errs)
