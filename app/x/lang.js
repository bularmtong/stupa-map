{const 칸=document.querySelector('#lang'),열쇠='언어이어';
document.addEventListener('pointerdown',e=>{if(칸.open&&!칸.contains(e.target))칸.open=false},true);
칸.addEventListener('keydown',e=>{if(e.key=='Escape'&&칸.open){e.stopPropagation();칸.open=false;칸.querySelector('summary').focus()}});
칸.addEventListener('click',e=>{const a=e.target.closest('a');if(!a)return;if(a.hasAttribute('aria-current')){e.preventDefault();칸.open=false;return}
const c=cur&&!document.querySelector('#card').hidden?cur:'',g=map?.getCenter();a.hash=c?encodeURIComponent(c):'map';
try{if(g&&!window.내위치씀)sessionStorage.setItem(열쇠,JSON.stringify({m:[+g.lng.toFixed(6),+g.lat.toFixed(6),+map.getZoom().toFixed(4)],t:Date.now()}));else sessionStorage.removeItem(열쇠)}catch{}});
let z=null;try{z=JSON.parse(sessionStorage.getItem(열쇠));sessionStorage.removeItem(열쇠)}catch{}
if(z&&map&&Date.now()-z.t<60000){let 만짐=false;for(const t of['pointerdown','wheel','keydown','touchstart'])addEventListener(t,()=>만짐=true,{capture:true,passive:true,once:true});
const 맞춤=()=>{if(!만짐){map.stop();map.jumpTo({center:[z.m[0],z.m[1]],zoom:z.m[2]})}};맞춤();if(!map.loaded())map.once('load',()=>setTimeout(맞춤))}}
