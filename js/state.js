const K='cafe_save_v3';
export const S=Object.assign({coins:100,gems:10,bagN:9,daily:null,stars:3,energy:50,tickets:1,xp:0,ch:0,intro:0,done:[],clues:[],choices:{},board:null,orders:[],bag:[]},JSON.parse(localStorage.getItem(K)||'{}'));
let hist=[];
export const save=()=>localStorage.setItem(K,JSON.stringify(S));
export const snap=()=>{hist.push(JSON.stringify(S.board));if(hist.length>20)hist.shift()};
export const undo=()=>{if(hist.length){S.board=JSON.parse(hist.pop());save();return true}};
export const clearHist=()=>{hist=[]};