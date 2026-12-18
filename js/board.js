import {CH,GENS,ORD} from './data.js';import {S,save,snap,clearHist} from './state.js';import {beep,fly} from './fx.js';
const W=7,H=8,N=W*H,GL=Object.keys(GENS);
const rnd=a=>a[Math.random()*a.length|0];
export function init(){if(S.board)return;S.board=Array(N).fill(null);GL.forEach((g,i)=>S.board[i+1]={g,uses:0});
for(let i=0;i<8;i++)free(true)&&place({c:rnd(ORD),l:1});[16,19,37].forEach(i=>{if(!S.board[i])S.board[i]={box:1}});[22,24,31].forEach(i=>{if(!S.board[i])S.board[i]={web:1,c:rnd(ORD),l:1}});newOrders()}
const freeCells=()=>S.board.map((x,i)=>x?-1:i).filter(i=>i>=0);
const free=()=>freeCells().length;
export function place(it){const f=freeCells();if(!f.length)return -1;const i=rnd(f);S.board[i]=it;return i}
export function newOrders(){while(S.orders.length<3){const n=1+(Math.random()*2|0),items=[];for(let k=0;k<n;k++)items.push({c:rnd(ORD),l:1+(Math.random()*3|0)});const m=Math.max(...items.map(i=>i.l));S.orders.push({who:rnd(['👩‍🍳','👴','👧','🧑‍🎨','👵']),items,coins:20*m*n,stars:m>2?1:0,xp:5*m*n})}}
export function tap(i){const c=S.board[i];if(!c||!c.g)return false;if(S.energy<1)return 'energy';const j=place({c:c.g,l:1});if(j<0)return 'full';snap();S.energy--;c.uses++;if(c.uses>=10){c.uses=0;c.cool=Date.now()+30000}save();beep(520);return j}
export function merge(a,b){const A=S.board[a],B=S.board[b];if(a===b||!A||!A.c||A.g||A.web||A.box||A.bub)return 'no';
if(!B){snap();S.board[b]=A;S.board[a]=null;save();return 'move'}
if(B.g||B.web||B.box||B.bub)return 'no';
if(A.c===B.c&&A.l===B.l&&A.l<CH[A.c].length){snap();S.board[b]={c:A.c,l:A.l+1};S.board[a]=null;
for(const n of near(b)){const x=S.board[n];if(x&&x.web&&x.c===A.c&&x.l===A.l)delete x.web}// паутина снимается слиянием рядом с таким же предметом
for(const n of near(b)){if(S.board[n]&&S.board[n].box)S.board[n]={c:rnd(ORD),l:1}}if(A.l+1>=3){const f=freeCells();if(f.length)S.board[rnd(f)]={c:A.c,l:A.l+1,bub:Date.now()+60000}}beep(600+A.l*80,.2);save();return 'merge'}
snap();S.board[a]=B;S.board[b]=A;save();return 'swap'}
const near=i=>[i-1,i+1,i-W,i+W].filter(n=>n>=0&&n<N&&Math.abs(n%W-i%W)<=1);
export const count=(c,l)=>S.board.filter(x=>x&&x.c===c&&!x.web&&x.l>=l).length;
export function takeItem(c,l){const i=S.board.findIndex(x=>x&&x.c===c&&!x.web&&x.l>=l);if(i<0)return false;S.board[i]=null;clearHist();return true}
export function canDeliver(o){const t={};o.items.forEach(i=>t[i.c+i.l]=(t[i.c+i.l]||0)+1);return o.items.every(i=>S.board.filter(x=>x&&x.c===i.c&&x.l===i.l&&!x.web).length>=t[i.c+i.l])}
export function deliver(k){const o=S.orders[k];if(!canDeliver(o))return null;o.items.forEach(i=>{const j=S.board.findIndex(x=>x&&x.c===i.c&&x.l===i.l&&!x.web);S.board[j]=null});clearHist();S.orders.splice(k,1);S.coins+=o.coins;S.stars+=o.stars||0;S.xp+=o.xp;if(Math.random()<.3)S.tickets++;newOrders();save();return o}
export function hintPair(){const m={};for(let i=0;i<N;i++){const x=S.board[i];if(!x||!x.c||x.web||x.l>=CH[x.c].length||x.bub||x.box)continue;const k=x.c+x.l;if(m[k]!==undefined)return[m[k],i];m[k]=i}return null}
export function toBag(a){const x=S.board[a];S.bagN=S.bagN||9;if(!x||!x.c||x.web||x.box||x.bub||S.bag.length>=S.bagN)return false;S.bag.push({c:x.c,l:x.l});S.board[a]=null;clearHist();save();return true}
export {W};
