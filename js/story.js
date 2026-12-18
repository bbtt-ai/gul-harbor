// Сюжетный движок: катсцена, диалоги с портретами, карточка улики, финальное обвинение (как в Gossip Harbor)
import {S,save} from './state.js';
import {CLUES} from './data.js';import {rig} from './assets.js';
const $=s=>document.querySelector(s),E=(t,c='',h='')=>{const e=document.createElement(t);e.className=c;e.innerHTML=h;return e};
const P=n=>`assets/chars/${n}.${n==='stranger'?'svg':'png'}`;export const clueIcon=i=>IC[i],clueText=i=>CLUES[i].replace(/^\S+\s/,'');
export const CHR={quinn:['Квинн','p_quinn'],captain:['Капитан','p_captain'],rose:['Миссис Роуз','p_rose'],cole:['Коул','p_cole'],lily:['Лили','p_lily'],stranger:['Мистер Грейвс','stranger'],
 quinn_sad:['Квинн','quinn_sad','full',26],lily_sad:['Лили','kid_sad','full',40],quinn_side:['Квинн','quinn_side','full',26],lily_side:['Лили','kid_side','full',38]};
const HAT='<svg class="hat" viewBox="0 0 100 50"><ellipse cx="50" cy="38" rx="48" ry="9" fill="#2b2420"/><path d="M22 36C22 10 34 4 50 4s28 6 28 32z" fill="#3a302a"/><rect x="22" y="26" width="56" height="8" fill="#6a2c70"/></svg>';
// ---- иконки улик (SVG, рисуются в стиле карточек)
const IC=[
`<svg viewBox="0 0 100 100"><rect x="28" y="40" width="44" height="50" rx="6" fill="#a7adb2" stroke="#4b5156" stroke-width="3"/><rect x="28" y="40" width="44" height="15" rx="5" fill="#cfd4d7" stroke="#4b5156" stroke-width="3"/><path d="M36 62l10 6-4 10 12-4 8 6" stroke="#6b4a2a" stroke-width="5" fill="none" opacity=".7"/><circle cx="62" cy="76" r="7" fill="#5a4636" opacity=".6"/><path d="M46 36c-6-8 2-12 0-20 8 4 14 12 8 20z" fill="#ff9a1f"/><path d="M48 34c-3-4 1-7 1-11 4 3 6 7 3 11z" fill="#ffe36b"/></svg>`,
`<svg viewBox="0 0 100 100"><path d="M26 10h48v80l-6-5-6 5-6-5-6 5-6-5-6 5-6-5-6 5z" fill="#fff" stroke="#8a8f94" stroke-width="3"/><g stroke="#9aa0a5" stroke-width="3"><path d="M34 26h32M34 36h22M34 46h32M34 56h18"/></g><path d="M34 68h32" stroke="#222" stroke-width="7" stroke-dasharray="2 2 4 2 2 3"/><text x="50" y="22" font-size="9" text-anchor="middle" fill="#c0392b" font-family="sans-serif">02:10</text></svg>`,
`<svg viewBox="0 0 100 100"><circle cx="32" cy="32" r="18" fill="none" stroke="#b8672d" stroke-width="9"/><circle cx="32" cy="32" r="6" fill="#e6a35b"/><path d="M45 45l38 38" stroke="#b8672d" stroke-width="9" stroke-linecap="round"/><path d="M68 68l10-10M76 76l10-10" stroke="#b8672d" stroke-width="8" stroke-linecap="round"/></svg>`,
`<svg viewBox="0 0 100 100"><path d="M50 48C30 18 8 30 16 52c6 14 26 6 34-4zM50 48c20-30 42-18 34 4-6 14-26 6-34-4z" fill="#8e3b96" stroke="#5a1f63" stroke-width="3"/><path d="M48 50L30 86l12-6 8 10 4-40zM52 50l16 36-12-6-6 10z" fill="#a84fb0" stroke="#5a1f63" stroke-width="3"/><circle cx="50" cy="48" r="7" fill="#b862c0" stroke="#5a1f63" stroke-width="3"/></svg>`];
const LENS='<svg class="lens" viewBox="0 0 100 100"><circle cx="40" cy="40" r="30" fill="#cfe9f7" fill-opacity=".55" stroke="#9aa4ad" stroke-width="7"/><path d="M26 30c4-8 14-12 22-8" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M62 62l28 28" stroke="#7a4a25" stroke-width="12" stroke-linecap="round"/></svg>';
const FIRE_AT=[[40,26,9],[52,20,11],[64,24,10],[76,30,8],[34,34,7],[58,34,9],[40,52,7],[72,50,8],[75,36,7],[50,48,6],[46,66,7],[62,64,6]];
const fireLayer=()=>{let h='<div class="glow"></div>';FIRE_AT.forEach(([x,y,s],i)=>h+=`<i class="fl" style="left:${x}%;top:${y}%;width:${s}%;animation-duration:${.5+i%5*.13}s;animation-delay:${-i*.17}s"></i><i class="fl s2" style="left:${x+1}%;top:${y+2}%;width:${s*.6}%;animation-duration:${.4+i%4*.1}s"></i>`);
 for(let i=0;i<22;i++){const x=28+Math.random()*50,y=22+Math.random()*40,z=4+Math.random()*5;h+=`<i class="fl s2" style="left:${x}%;top:${y}%;width:${z}%;animation-duration:${.35+Math.random()*.5}s;animation-delay:${-Math.random()}s"></i>`}
 for(let i=0;i<7;i++)h+=`<i class="smk" style="left:${30+i*8}%;animation-delay:${-i*1.3}s"></i>`;for(let i=0;i<26;i++)h+=`<i class="emb" style="left:${25+Math.random()*60}%;animation-delay:${-Math.random()*4}s;animation-duration:${2+Math.random()*3}s"></i>`;return h};
// ---- фоны
function setBg(o,b){const w=o.querySelector('.vnbg');if(!b)return;let h='';
 if(/^house/.test(b)){const m=b.split(':')[1]||'day';h=`<div class="fill" style="background-image:url(assets/scenes/house.jpg)"></div><div class="scene ${m}"><img src="assets/scenes/house.jpg">${m==='night'?'<div class="fx">'+fireLayer()+'</div>':'<div class="fx"><i class="smk" style="left:48%;animation-delay:-1s"></i><i class="smk" style="left:62%;animation-delay:-3s"></i></div>'}</div><div class="ground"></div>`}
 else if(/^loc:/.test(b)){h=`<div class="fill sea"></div><img class="locbg" src="assets/page_${b.slice(4)}.jpg"><div class="ground wood"></div>`}
 else if(b==='pier'){h='<div class="pier"><div class="beam"></div><div class="moon"></div><div class="sea2"></div><div class="deck"></div></div>'+Array.from({length:22},(_,i)=>`<i class="star" style="left:${(i*47)%100}%;top:${(i*29)%45}%;animation-delay:${-i*.3}s"></i>`).join('')}
 w.innerHTML=h;w.dataset.b=b}
// ---- плеер сцен
function shell(){const o=E('div','vn');o.innerHTML='<div class="vnw"><div class="vnbg"></div><div class="vntop"></div><div class="vnch L"></div><div class="vnch R"></div><div class="vnbox"><b class="nm"></b><div class="txt"></div><div class="chs"></div><button class="go"></button></div><div class="vnfade"></div></div>';document.body.append(o);return o}
const side=(o,s,id,dim)=>{const el=o.querySelector('.vnch.'+s);if(id===null){el.innerHTML='';return}if(!id)return;const c=CHR[id];if(!c)return;if(el.dataset.id!==id){el.dataset.id=id;el.className=`vnch ${s} ${c[2]||''}`;el.innerHTML=`<div class="pw">${rig(P(c[1]),c[3]||50)}</div>`}};
const w0=(o,v)=>o.querySelector('.vnw').classList.toggle('typing',!!v);
function type(o,text,cb){const t=o.querySelector('.txt');let i=0;clearInterval(o._ty);t.textContent='';o._full=text;o._typing=1;const go=o.querySelector('.go');go.style.visibility='hidden';
 w0(o,1);o._ty=setInterval(()=>{t.textContent=text.slice(0,++i);if(i>=text.length)fin()},22);const fin=()=>{w0(o,0);clearInterval(o._ty);t.textContent=text;o._typing=0;go.style.visibility='visible';cb&&cb()};o._fin=fin}
export function play(steps,done,o=shell(),i=0){const w=o.querySelector('.vnw');
 if(i===0){w.classList.add('in')}
 if(i>=steps.length){w.classList.add('out');setTimeout(()=>{o.remove();done&&done()},500);return}
 const s=steps[i],go=o.querySelector('.go'),box=o.querySelector('.vnbox'),top=o.querySelector('.vntop'),chs=o.querySelector('.chs');
 if(s.bg)setBg(o,s.bg);if(s.L!==undefined)side(o,'L',s.L);if(s.R!==undefined)side(o,'R',s.R);
 if(s.black!==undefined)o.querySelector('.vnfade').style.opacity=s.black?1:0;
 const who=s.who||'';const c=CHR[who];o.querySelector('.nm').textContent=s.name||(c?c[0]:'');o.querySelector('.nm').style.display=(s.name||c)?'':'none';
 o.querySelectorAll('.vnch').forEach(e=>e.classList.toggle('talk',!!c&&e.dataset.id===who));
 if(s.clue!==undefined){top.innerHTML=`<div class="cc">${LENS}<div class="ic">${IC[s.clue]}</div><b class="badge">★</b><i class="sp a"></i><i class="sp b"></i><i class="sp c"></i></div>`}else if(s.keepTop!==true)top.innerHTML='';
 go.className='go '+(s.alert?'alert':'');go.innerHTML=s.alert?'!':'<svg viewBox="0 0 40 30"><path d="M4 11h17V4l15 11-15 11v-7H4z" fill="#f4fff0"/></svg>';chs.innerHTML='';
 const next=()=>{if(o._typing)return o._fin();play(steps,done,o,i+1)};
 setTimeout(()=>type(o,s.t||'',()=>{if(s.c){go.style.visibility='hidden';s.c.forEach(([l,r])=>{const b=E('button','chb',l);b.onclick=e=>{e.stopPropagation();chs.innerHTML='';S.xp+=5;type(o,r,()=>{go.style.visibility='visible'})};chs.append(b)})}}),i===0?600:0);
 go.onclick=e=>{e.stopPropagation();if(s.c&&chs.children.length&&!o._typing)return;next()};box.onclick=()=>{if(o._typing)o._fin()};if(s.auto)setTimeout(next,s.auto)}
// ---- очередь, чтобы сцены шли одна за другой
let chain=Promise.resolve();export const later=fn=>{chain=chain.then(()=>new Promise(r=>fn(r)))};
// ---- ВСТУПИТЕЛЬНАЯ КАТСЦЕНА
export function intro(done){play([
 {bg:'house:night',black:1,t:'',auto:700,who:'',name:''},
 {black:0,t:'Ночь. Тихий приморский городок. Старое семейное кафе на краю пирса, единственное, что осталось Квинн от бабушки…',name:'Рассказчик'},
 {t:'…и сегодня ночью оно горит.',name:'Рассказчик'},
 {L:'quinn_side',R:'lily_sad',who:'lily_sad',t:'Мама! Мама, горит! Наш дом горит!'},
 {who:'quinn_side',t:'Не смотри, Лили, держись за меня крепче. Я здесь. Я рядом.'},
 {who:'quinn_side',t:'Столько лет я мечтала вернуться… и вот чем всё закончилось.'},
 {bg:'house:dawn',black:0,L:'quinn_sad',R:'lily_sad',who:'',name:'Утро',t:'К рассвету огонь погас. От кафе остались обгорелые доски и запах дыма. Квинн с дочкой стоят в старой, заплатанной одежде: больше у них ничего нет.'},
 {who:'lily_sad',t:'Мам, а мы сможем его починить?'},
 {who:'quinn_sad',t:'Сможем. Доска за доской, по кусочку. Мы сделаем кафе ещё лучше, чем было.'},
 {who:'quinn_sad',t:'А ещё я выясню, кто это сделал. Такие пожары не случаются сами.',alert:1}],done)}
// ---- Улика: карточка сверху, как на скрине
export function clue(i,ch,done){const L=['16','28','13','04'];play([{bg:'loc:'+L[Math.min(ch,3)],name:'Новая улика!',clue:i,t:CLUES[i].replace(/^\S+\s/,'')+'. Пригодится в расследовании.'}],done)}
// ---- Диалоги в конце глав
const D=[
[{L:'captain',R:'quinn',who:'captain',t:'Квинн, терраса снова живая! Я помню этот пирс ещё при твоей бабушке. В ту ночь я видел огонёк у воды.',c:[['Кого ты видел?','Силуэт в шляпе. Больше ничего, темно было.'],['Спасибо, Капитан','Заходи на кофе, первая чашка за мной.']]},{who:'quinn',t:'Значит, это не случайность. Надо искать дальше.'}],
[{L:'cole',R:'quinn',who:'cole',t:'Квинн, я знаю, что виноват перед тобой. Но поджигать кафе? Никогда.',c:[['Где ты был ночью?','В городе, в ночной пекарне. Спроси у пекаря, он меня запомнил.'],['Это твоя зажигалка?','Я такую потерял ещё летом. Кто-то мог её подобрать.']]},{who:'quinn',t:'Чек в 02:10 подтверждает его слова. Значит, он не поджигатель.'}],
[{L:'rose',R:'quinn',who:'rose',t:'Деточка, я спала! Хотя… возле пирса видела мужчину в шляпе. Он что-то искал.',c:[['Как он выглядел?','Высокий, в дорогом пальто. Шляпа с лентой.'],['Вы завидуете кафе?','Ох, милая… Я мечтала, чтобы твоя бабушка передала мне рецепты, и только.']]},{who:'quinn',t:'Шляпа с лентой… Теперь всё сходится.'}]];
export function chapterEnd(ch,done){const L=['16','28','13','04'];if(!D[ch])return done();play(D[ch].map((s,k)=>k?s:{bg:'loc:'+L[ch],...s}),done)}
// ---- ФИНАЛ: выбор виновного (скрин 2)
const SUS=[{n:'Коул',r:'бывший муж',img:'p_cole',t:'Коул: «Я был в ночной пекарне, у меня есть чек. Зажигалку потерял летом.»',no:'Чек из пекарни в 02:10 и его слова сходятся: Коул не мог быть у пирса.',lit:[1,0]},
{n:'Миссис Роуз',r:'соседка',img:'p_rose',t:'Миссис Роуз: «Я спала, деточка. Хотя ключ от погреба у меня когда-то был…»',no:'Роуз добра и честна. Ленту и зажигалку у неё не нашли, а ключ она сама отдала Капитану.',lit:[2]},
{n:'Незнакомец',r:'в шляпе',img:'stranger',sil:1,t:'Незнакомец: «…» Он молчит. Но на шляпе нет ленты, а у вас в руках как раз шёлковая лента.',ok:1,lit:[0,2,3]}];
export function accuse(done){const o=shell(),w=o.querySelector('.vnw');w.classList.add('in','acc');setBg(o,'pier');let sel=-1;const top=o.querySelector('.vntop'),box=o.querySelector('.vnbox'),go=o.querySelector('.go');
 top.innerHTML='<div class="clrow">'+[0,1,2,3].map(i=>`<div class="cl ${S.clues.includes(i)?'':'off'}" data-i="${i}">${IC[i]}</div>`).join('')+'</div><div class="susrow">'+SUS.map((s,k)=>`<div class="sc" data-k="${k}"><div class="in"><div class="f front"><b>?</b></div><div class="f back"><div class="pw" style="${s.sil?'filter:brightness(.15)':''}">${rig(P(s.img),50)}</div><em>${s.n}<small>${s.r}</small></em></div></div></div>`).join('')+'</div>';
 o.querySelector('.nm').textContent='Квинн';go.className='go alert';go.innerHTML='!';
 type(o,'Все улики собраны. Коснись карточки подозреваемого, выслушай его и обвини виновного.');
 const lit=a=>top.querySelectorAll('.cl').forEach(c=>c.classList.toggle('hl',a.includes(+c.dataset.i)));
 top.onclick=e=>{const c=e.target.closest('.sc');if(!c)return;sel=+c.dataset.k;top.querySelectorAll('.sc').forEach(x=>x.classList.toggle('sel',x===c));c.classList.add('flip');lit(SUS[sel].lit);o.querySelector('.nm').textContent=SUS[sel].n;type(o,SUS[sel].t)};
 box.onclick=()=>{if(o._typing)o._fin()};
 go.onclick=e=>{e.stopPropagation();if(o._typing)return o._fin();if(sel<0){w.classList.add('shake');setTimeout(()=>w.classList.remove('shake'),500);return}const s=SUS[sel],c=top.querySelectorAll('.sc')[sel];
  if(!s.ok){c.classList.add('wrong');o.querySelector('.nm').textContent='Квинн';type(o,'Нет, не сходится. '+s.no+' Попробуй ещё раз.');sel=-1;return}
  c.classList.add('right');go.style.display='none';box.onclick=null;
  setTimeout(()=>{w.classList.add('out');setTimeout(()=>{o.remove();ending(done)},500)},1400)}}
function ending(done){play([
 {bg:'house:dawn',L:'stranger',R:'quinn',who:'stranger',t:'Это я. Мне нужна была эта земля под отель. Но когда пламя вспыхнуло, я испугался и убежал. Лента с моей шляпы осталась на пирсе.'},
 {who:'quinn',t:'Вы чуть не отняли у нас всё. Теперь вы ответите за это перед судом.'},
 {L:'captain',R:'quinn',who:'captain',t:'Молодец, девочка. Бабушка бы тобой гордилась.'},
 {L:'lily',R:'quinn',who:'lily',t:'Мам, мы победили! Теперь кафе наше навсегда?'},
 {who:'quinn',t:'Навсегда, Лили. Добро пожаловать в «Кафе у моря»!',alert:0}],()=>{confetti();done&&done()})}
function confetti(){const c=E('div','conf');for(let i=0;i<60;i++)c.innerHTML+=`<i style="left:${Math.random()*100}%;background:hsl(${Math.random()*360},80%,60%);animation-delay:${Math.random()*1.5}s;animation-duration:${2+Math.random()*2}s"></i>`;document.body.append(c);setTimeout(()=>c.remove(),5000)}
