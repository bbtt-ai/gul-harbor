import {CH,GENS,CHAPTERS,CLUES,SUSPECTS,INTRO,DLG,DECOR} from './data.js';import {S,save,undo} from './state.js';import * as B from './board.js';import {beep,fly} from './fx.js';import {preload,icon,src,ICO} from './assets.js';import * as U from './ui.js';import * as W from './world.js';import * as ST from './story.js';preload();
const $=s=>document.querySelector(s),boardEl=$('#board');let idle=0,hl=[];
B.init();
const modal=(h)=>{$('#mbox').innerHTML=h;$('#modal').hidden=false};const close=()=>$('#modal').hidden=true;
$('#modal').onclick=e=>{if(e.target.id==='modal'||e.target.id==='mx')close()};
function hud(){for(const k of['coins','gems','stars','energy','tickets','xp'])$('#'+k).textContent=S[k]}
function renderBoard(pop=-1){boardEl.innerHTML='';S.board.forEach((c,i)=>{const d=document.createElement('div');d.className='cell'+(c&&c.web?' web':'')+(c&&c.g?' gen':'');d.dataset.i=i;
if(c){const it=document.createElement('div');it.className='item'+(i===pop?' pop':'')+(hl.includes(i)?' hl':'');if(c.g)it.innerHTML=icon(c.g,1)+'<img class="gb" src="assets/ui/energy.png">';else it.innerHTML=c.box?icon('chest',1):icon(c.c,c.l);if(c.bub){it.innerHTML=icon(c.c,c.l)+'<img class="bubi" src="assets/items/p14_r6c4.png">';it.onclick=()=>buyBub(i)}if(c.g)it.title='⚡1';d.append(it);if(!c.g&&!c.web&&!c.box&&!c.bub){const s=document.createElement('small');s.textContent=c.l;d.append(s)}
if(c.cool&&c.cool>Date.now())d.style.opacity=.5}boardEl.append(d)});renderOrders();hud()}
function renderOrders(){setTimeout(()=>W.sync(S.orders),0);const o=$('#orders');o.innerHTML='';S.orders.forEach((r,k)=>{const d=document.createElement('div');d.className='ord'+(B.canDeliver(r)?' done':'');d.innerHTML=r.who+'<br>'+r.items.map(i=>icon(i.c,i.l,'sm')).join('')+`<br><small><img class="hi" src="assets/ui/coin.png">${r.coins}${r.stars?' <img class="hi" src="assets/ui/star.png">':''}</small>`;const b=document.createElement('button');b.textContent=B.canDeliver(r)?'Отдать':'…';b.disabled=!B.canDeliver(r);b.onclick=e=>{const o0=S.orders[k],g=B.deliver(k);if(g){W.cheer(o0);const p={x:e.clientX,y:e.clientY};fly(p,$('#coins'),'🪙');fly(p,$('#xp'),'✨');if(g.stars)fly(p,$('#stars'),'⭐');beep(800,.3);renderBoard();happy(g.who)}};d.append(b);o.append(d)})}
// drag & drop
let drag=null,ghost;
boardEl.onpointerdown=e=>{const c=e.target.closest('.cell');if(!c)return;const i=+c.dataset.i,x=S.board[i];idle=0;hl=[];if(!x)return;
if(x.g){if(x.cool&&x.cool>Date.now())return;const r=B.tap(i);if(r==='energy')return modal('<h3>Нет энергии ⚡</h3><button onclick="document.getElementById(\'modal\').hidden=true">Ок</button>');if(r==='full')return;renderBoard(r);return}
if(x.web||x.box||x.bub)return;drag=i;ghost=document.createElement('div');ghost.className='ghost';ghost.innerHTML=icon(x.c,x.l);document.body.append(ghost);mv(e)};
const mv=e=>{if(ghost){ghost.style.left=e.clientX+'px';ghost.style.top=e.clientY+'px'}};
addEventListener('pointermove',mv);addEventListener('pointercancel',()=>{if(ghost)ghost.remove();drag=null});
addEventListener('pointerup',e=>{if(drag===null)return;ghost.remove();const t=document.elementFromPoint(e.clientX,e.clientY)?.closest('.cell');const a=drag;drag=null;const bg=document.elementFromPoint(e.clientX,e.clientY)?.closest('#bagBtn');if(bg){if(B.toBag(a))renderBoard();return}if(!t)return;const j=+t.dataset.i,r=B.merge(a,j);
if(r==='merge'){const p={x:e.clientX,y:e.clientY};fly(p,$('#xp'),'✨');S.xp+=2;renderBoard(j)}else renderBoard()});
$('#undo').onclick=()=>{if(undo())renderBoard()};
// экраны
const M=(h)=>{$('#mbox').onclick=null;$('#mbox').innerHTML=h;$('#modal').hidden=false};const ref=()=>{renderBoard();hud()};
document.querySelectorAll('nav button').forEach(b=>b.onclick=()=>{if(b.dataset.m)return U[b.dataset.m](M,ref);document.querySelectorAll('.screen').forEach(s=>s.classList.toggle('active',s.id===b.dataset.s));if(b.dataset.s==='home')renderHome()});
// дом
const chap=()=>CHAPTERS[Math.min(S.ch,3)];
const key=(c,t)=>c+'.'+t;
function stage(){return W.stage(S)}
function renderHome(){const c=chap();W.renderLoc(S);$('#chTitle').textContent=`Глава ${S.ch+1}: ${c.t}`;
const T=$('#tasks');T.innerHTML='';let prevDone=true;c.tasks.forEach((t,i)=>{const k=key(S.ch,i),done=S.done.includes(k),lock=!prevDone&&!done;const d=document.createElement('div');d.className='task'+(lock?' lock':'');
const need=t.need?` + ${icon(t.need.c,t.need.l,'sm')} (с поля, ${B.count(t.need.c,t.need.l)}/1)`:'';d.innerHTML=`<span>${done?ICO.check:lock?ICO.lock:ICO.hammer} ${t.n}<br><small>${t.s?t.s+' '+ICO.star:''}${need}</small></span>`;
if(!done&&!lock){const b=document.createElement('button');b.textContent=t.final?'Разоблачить':'Ремонт';b.onclick=()=>doTask(i);if(!t.final&&(S.stars<t.s||(t.need&&!B.count(t.need.c,t.need.l))))b.disabled=true;d.append(b)}T.append(d);prevDone=done});
$('#clues').innerHTML='<b>Улики:</b> '+(S.clues.map(i=>`<span><i class="ci">${ST.clueIcon(i)}</i>${ST.clueText(i)}</span>`).join('')||'пока нет');spawnNpcs()}
function doTask(i){const c=chap(),t=c.tasks[i];if(t.final)return accuse();
const go=()=>{if(S.stars<t.s)return;if(t.need&&!B.takeItem(t.need.c,t.need.l))return;S.stars-=t.s;S.done.push(key(S.ch,i));S.xp+=10;if(t.clue!==undefined&&!S.clues.includes(t.clue)){S.clues.push(t.clue);S.xp+=20;{close();const ci=t.clue,cc=S.ch;ST.later(r=>ST.clue(ci,cc,r))}}else close();
if(c.tasks.slice(0,-0||undefined).every((_,k)=>S.done.includes(key(S.ch,k)))&&c.end){{const nx=()=>{S.ch++;S.coins+=100;S.energy+=20;save();close();renderHome();hud()};{const ce=S.ch;ST.later(r=>ST.chapterEnd(ce,()=>{nx();r()}))}}}save();beep(700,.3);renderHome();hud()};
if(t.choose){modal('<h3>Выбери дизайн</h3>'+t.choose.map((x,k)=>{const d=DECOR[key(S.ch,i)];return `<button data-k="${k}">${d?`<img src="assets/decor/${d[k][0]}.png" style="height:44px;vertical-align:middle"> `:''}${x}</button>`}).join(''));$('#mbox').onclick=e=>{const k=e.target.dataset?.k;if(k!==undefined){S.choices[key(S.ch,i)]=+k;go()}}}else go()}
function accuse(){if(S.clues.length<4)return modal('<h3>Улик маловато</h3><p>Найди все 4 улики: они открываются в заданиях.</p><button onclick="document.getElementById(\'modal\').hidden=true">Ок</button>');close();ST.later(r=>ST.accuse(()=>{S.done.push(key(3,2));S.ch=3;save();renderHome();hud();r()}))}
function firework(){for(let i=0;i<30;i++)setTimeout(()=>fly({x:innerWidth/2,y:innerHeight/2},document.body.appendChild(Object.assign(document.createElement('i'),{style:`position:fixed;left:${Math.random()*100}%;top:${Math.random()*50}%`})),'✨'),i*60)}
let crewOn=0;function spawnNpcs(){if(!crewOn){W.initCrew();crewOn=1}W.sync(S.orders)}
function happy(who){const p=document.createElement('div');p.textContent='💖';p.style.cssText='position:fixed;left:50%;top:20%;font-size:40px;z-index:60;transition:all 1s';document.body.append(p);requestAnimationFrame(()=>{p.style.top='5%';p.style.opacity=0});setTimeout(()=>p.remove(),1000)}
// игровой цикл
setInterval(()=>{idle+=.5;if(S.energy<50&&Math.random()<.05){S.energy++;save()}
if(idle>=3.5&&!hl.length&&$('#merge').classList.contains('active')){const p=B.hintPair();if(p){hl=p;renderBoard()}}
S.board.forEach((c,i)=>{if(c&&c.cool&&c.cool<=Date.now()){delete c.cool;renderBoard()}if(c&&c.bub&&c.bub<Date.now()){S.board[i]=null;S.coins+=20;renderBoard()}});hud()},500);
setInterval(()=>{S.coins+=10;happy();save()},60000);// питомец приносит бонус
function buyBub(i){const c=S.board[i];if(c&&c.bub&&S.gems>=5){S.gems-=5;delete c.bub;save();renderBoard(i)}}
if(!S.intro){ST.later(r=>ST.intro(()=>{S.intro=1;save();r()}))}
W.initCrew();crewOn=1;renderBoard();W.renderLoc(S);
$('#n1').innerHTML=ICO.grid;$('#n2').innerHTML=ICO.home;$('#n3').innerHTML=ICO.wheel;$('#n4').innerHTML=ICO.book;
