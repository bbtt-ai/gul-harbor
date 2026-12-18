import {CH} from './data.js';
// Спрайты нарезаны из page_11.png в assets/items/rRcC.png (скрипт tools/slice_sprites.py)
const SP={coffee:['r0c0','r0c2','r0c3','r0c4','r0c6'],bake:['r0c8','r0c9','r0c10','r0c11','r1c2'],sea:['r2c0','r2c1','r2c2','r2c4','r2c5'],tools:['r4c0','r4c2','r4c8','r4c9','r4c10'],build:['r5c1','r5c2','r5c3','r5c4','r5c6'],flower:['r6c0','r6c1','r6c2','r6c3','r6c4'],pet:['p14_r3c0','p14_r3c6','p14_r3c7','p14_r3c9','p14_r3c10'],craft:['p14_r0c0','p14_r0c1','p14_r0c2','p14_r0c3','p14_r0c5'],art:['p14_r2c0','p14_r2c1','p14_r2c2','p14_r2c4','p14_r2c5'],energy:['p14_r4c0','p14_r4c1','p14_r4c2','p14_r4c3','p14_r4c4'],money:['p14_r4c5','p14_r4c6','p14_r4c7','p14_r4c8','p14_r4c9'],gem:['p14_r5c0','p14_r5c1','p14_r5c2','p14_r5c3','p14_r5c4'],chest:['p14_r5c5','p14_r5c6','p14_r5c7','p14_r5c8','p14_r5c10']};
const cache={};export const src=(c,l)=>`assets/items/${SP[c][l-1]}.png`;
export function preload(){Object.keys(SP).forEach(c=>SP[c].forEach(n=>{const i=new Image();i.src=`assets/items/${n}.png`;cache[n]=i}))}
export const icon=(c,l,cls='')=>`<img class="ic ${cls}" draggable="false" src="${src(c,l)}" alt="${CH[c][l-1]}">`;

const sv=(b,c='ico')=>`<svg class="${c}" viewBox="0 0 24 24">${b}</svg>`;
export const ICO={lock:sv('<rect x="5" y="10" width="14" height="11" rx="2.5" fill="#d9a03a" stroke="#8a5a34" stroke-width="1.5"/><path d="M8 10V7a4 4 0 018 0v3" fill="none" stroke="#8a5a34" stroke-width="2.5"/>'),
check:sv('<circle cx="12" cy="12" r="10" fill="#4cc03a" stroke="#2c8a22" stroke-width="1.5"/><path d="M7 12.5l3.5 3.5L17 9" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>'),
hammer:sv('<rect x="10.5" y="9" width="3" height="13" rx="1.2" fill="#a8672d"/><rect x="4" y="3" width="16" height="7" rx="2" fill="#aeb6bc" stroke="#6d777e" stroke-width="1.5"/>'),
home:sv('<path d="M3 12L12 3l9 9" fill="none" stroke="#fff" stroke-width="2.4" stroke-linejoin="round"/><path d="M6 11v10h12V11" fill="#ffe7c2" stroke="#fff" stroke-width="1.5"/><rect x="10" y="14" width="4" height="7" fill="#d9603f"/>'),
grid:sv('<g fill="#ffe7c2" stroke="#fff" stroke-width="1"><rect x="3" y="3" width="8" height="8" rx="2"/><rect x="13" y="3" width="8" height="8" rx="2" fill="#ffb347"/><rect x="3" y="13" width="8" height="8" rx="2" fill="#ffb347"/><rect x="13" y="13" width="8" height="8" rx="2"/></g>'),
wheel:sv('<circle cx="12" cy="12" r="10" fill="#ffd45c" stroke="#b8860b" stroke-width="2"/><path d="M12 2v20M2 12h20M5 5l14 14M19 5L5 19" stroke="#b8860b" stroke-width="1.2"/><circle cx="12" cy="12" r="3" fill="#e2433a"/>'),
pin:sv('<path d="M3 4h18L12 21z" fill="#e2433a" stroke="#8f1018" stroke-width="1.5"/>'),
book:`<img class="ico" src="assets/items/p14_r2c8.png">`,star:`<img class="ico" src="assets/ui/star.png">`};
export const rig=(src,sp=50,cls='')=>`<div class="rig ${cls}" style="--sp:${sp}%"><img class="bd" src="${src}" draggable="false"><img class="hd" src="${src}" draggable="false"></div>`;
