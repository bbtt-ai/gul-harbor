import {CH} from './data.js';
// Спрайты нарезаны из page_11.png в assets/items/rRcC.png (скрипт tools/slice_sprites.py)
const SP={coffee:['r0c0','r0c2','r0c3','r0c4','r0c6'],bake:['r0c8','r0c9','r0c10','r0c11','r1c2'],sea:['r2c0','r2c1','r2c2','r2c4','r2c5'],tools:['r4c0','r4c2','r4c8','r4c9','r4c10'],build:['r5c1','r5c2','r5c3','r5c4','r5c6'],flower:['r6c0','r6c1','r6c2','r6c3','r6c4'],pet:['p14_r3c0','p14_r3c6','p14_r3c7','p14_r3c9','p14_r3c10'],craft:['p14_r0c0','p14_r0c1','p14_r0c2','p14_r0c3','p14_r0c5'],art:['p14_r2c0','p14_r2c1','p14_r2c2','p14_r2c4','p14_r2c5'],energy:['p14_r4c0','p14_r4c1','p14_r4c2','p14_r4c3','p14_r4c4'],money:['p14_r4c5','p14_r4c6','p14_r4c7','p14_r4c8','p14_r4c9'],gem:['p14_r5c0','p14_r5c1','p14_r5c2','p14_r5c3','p14_r5c4'],chest:['p14_r5c5','p14_r5c6','p14_r5c7','p14_r5c8','p14_r5c10']};
const cache={};export const src=(c,l)=>`assets/items/${SP[c][l-1]}.png`;
export function preload(){Object.keys(SP).forEach(c=>SP[c].forEach(n=>{const i=new Image();i.src=`assets/items/${n}.png`;cache[n]=i}))}
export const icon=(c,l,cls='')=>`<img class="ic ${cls}" draggable="false" src="${src(c,l)}" alt="${CH[c][l-1]}">`;
export const face=(w,c='face')=>`<img class="${c}" draggable="false" src="assets/chars/${/^g\d+$/.test(w)?w:'g1'}.png">`;
