import {CHAPTERS,DECOR} from './data.js';import {icon,face} from './assets.js';
const SPOTS=[{x:28,y:42},{x:52,y:50},{x:70,y:40},{x:42,y:56}],guests=new Map();let tick;
const BB={'04':{x:0,y:305,w:924,h:695},'24':{x:130,y:335,w:665,h:255}},DEF={x:40,y:325,w:840,h:665};
export function stage(S){const c=CHAPTERS[Math.min(S.ch,3)],n=c.tasks.length,d=c.tasks.filter((_,t)=>S.done.includes(S.ch+'.'+t)).length;return d===0?0:d>=n?2:1}
const COL=['#e8756a','#5fb8a8','#f2a443'];
// Выбранный дизайн рисуется прямо поверх картинки локации (координаты — пиксели исходной страницы)
function overlay(S,b){let g='';const ch=S.ch,pick=k=>S.choices[ch+'.'+k];
if(ch===0&&pick(2)!==undefined){const c=COL[pick(2)],tx=t=>175+(408-175)*t,L=(t,y0,y1)=>y0+(y1-y0)*t;for(let i=0;i<8;i++){const a=i/8,z=(i+1)/8;
g+=`<polygon fill="${i%2?'#fff4e6':c}" stroke="#0002" points="${tx(a)},${L(a,500,426)} ${tx(z)},${L(z,500,426)} ${tx(z)},${L(z,548,484)} ${tx(a)},${L(a,548,484)}"/>`}}
if(ch===1&&pick(2)!==undefined&&stage(S)>=1){const f=['sofa','hammock','armchair'][pick(2)];g+=`<image href="assets/decor/${f}.png" x="205" y="575" width="230" height="160" preserveAspectRatio="xMidYMid meet"/>`}
let o=document.getElementById('ovl');if(!o){o=document.createElementNS('http://www.w3.org/2000/svg','svg');o.id='ovl';document.getElementById('loc').append(o)}
o.setAttribute('viewBox',`${b.x} ${b.y} ${b.w} ${b.h}`);o.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none';o.innerHTML=g}
export function renderLoc(S){const c=CHAPTERS[Math.min(S.ch,3)],img=document.getElementById('locImg'),code=c.img[stage(S)],b=BB[code]||DEF,loc=document.getElementById('loc');
img.src=`assets/page_${code}.jpg`;loc.style.aspectRatio=b.w+'/'+b.h;img.style.cssText=`position:absolute;max-width:none;object-fit:fill;transform:none;filter:none;width:${924/b.w*100}%;left:${-b.x/b.w*100}%;top:${-b.y/b.h*100}%;height:auto`;overlay(S,b)}
const mk=(cls,t,x,y)=>{const d=document.createElement('div');d.className='npc '+cls;d.innerHTML=t;d.style.left=x+'%';d.style.bottom=y+'%';document.getElementById('npcs').append(d);return d};
export function initCrew(){const w=document.getElementById('npcs');w.innerHTML='';guests.clear();clearInterval(tick);
const mom=mk('crew','<div class="fl">'+face('g0')+'<img class="wipe" src="assets/items/r4c0.png"></div>',20,44),kid=mk('crew run','<div class="fl">'+face('g4')+'</div>',60,34),pet=mk('crew pet','<div class="fl"><img class="pi" src="assets/gens/pet.png"></div>',80,28);const fl=(e,d)=>e.querySelector('.fl').style.transform=`scaleX(${d})`;const T=[20,45,70];let k=0;
tick=setInterval(()=>{k++;const x=T[k%3];fl(mom,x<parseFloat(mom.style.left)?-1:1);mom.style.left=x+'%';// Квинн переходит между столами
const kx=5+Math.random()*80;fl(kid,kx<parseFloat(kid.style.left)?-1:1);kid.style.left=kx+'%';// дочка бегает
if(k%3===0){fl(pet,Math.random()<.5?-1:1);pet.style.left=75+Math.random()*15+'%'}},2500)}
export function sync(orders){for(const [o,g] of guests)if(!orders.includes(o)&&!g.leaving)leave(o,false);
orders.forEach((o,i)=>{if(guests.has(o))return;const s=SPOTS[i%SPOTS.length],d=mk('guest',`<div class="bub">${o.items.map(t=>icon(t.c,t.l,'sm')).join('')}</div><div class="fl">${face(o.who)}</div>`,-8,s.y);guests.set(o,d);requestAnimationFrame(()=>requestAnimationFrame(()=>{d.style.left=s.x+'%';d.classList.add('walking')}));setTimeout(()=>d.classList.remove('walking'),4000)})}
export function cheer(o){const g=guests.get(o);if(!g)return;g.classList.add('cheer');g.querySelector('.bub')?.remove();const h=document.createElement('b');h.innerHTML='<img src="assets/ui/star.png"><img src="assets/ui/star.png">';h.className='heart';g.append(h);leave(o,true)}
function leave(o,happy){const g=guests.get(o);if(!g)return;g.leaving=1;setTimeout(()=>{g.classList.add('walking');g.style.left='-12%';g.querySelector('.fl').style.transform='scaleX(-1)'},happy?1200:0);setTimeout(()=>{g.remove();guests.delete(o)},happy?5500:4500)}
