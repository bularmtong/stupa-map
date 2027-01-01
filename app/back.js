{const 권=SUB?2:1,열쇠='지도자리',읽=()=>{try{return JSON.parse(sessionStorage.getItem(열쇠))||{}}catch{return{}}},좁=()=>innerWidth<=820,줄들=()=>[...document.querySelectorAll('#list li[data-id]')];
let 내린=null;
const 재기=()=>{const s=box(),b=s.getBoundingClientRect();if(!b.height||!$('#list').offsetParent)return;if(!s.scrollTop){내린=null;return}const li=줄들().find(e=>e.getBoundingClientRect().bottom>b.top+1);내린=li?[li.dataset.id,Math.round(li.getBoundingClientRect().top-b.top),Math.round(s.scrollTop)]:null};
let 곧=0;document.addEventListener('scroll',e=>{if(!곧&&e.target==box())곧=requestAnimationFrame(()=>{곧=0;재기()})},{capture:true,passive:true});
const 내리기=a=>{const s=box();if(!a){s.scrollTop=0;return}const n=볼줄().findIndex(r=>r.id==a[0]);if(n<0)return;if(n>=drawn)more(n-drawn+30);const li=줄들()[n];if(!li)return;s.scrollTop+=li.getBoundingClientRect().top-s.getBoundingClientRect().top-a[1];if(s.scrollTop<a[2]&&Math.abs(s.scrollTop-a[2])<4)s.scrollTop=a[2]};
let 예약=null;
$('#t2').addEventListener('click',()=>{if(예약){const a=예약;예약=null;내리기(a);requestAnimationFrame(()=>requestAnimationFrame(()=>내리기(a)))}});
const 적기=()=>{if(document.documentElement.classList.contains('s'))return;재기();const c=$('#card'),m=map?.getCenter(),거={};for(const i of 고름칸){const a=고른(i);if(a)거[i]=a}
const o={거,q:$('#q').value,v:+!!$('#fv')?.checked,w:+!!$('#ds')?.checked,o:+$('#flt').open,g:+$('#leg').classList.contains('shut'),l:+document.body.classList.contains('listing'),s:$('#nearbar')?.hidden===false?null:예약||내린,m:m&&!window.내위치씀&&[+m.lng.toFixed(6),+m.lat.toFixed(6),+map.getZoom().toFixed(4)]};
if(cur&&!c.hidden)Object.assign(o,{c:cur,d:+($('#more')?!$('#more').hidden:0),y:Math.round(c.scrollTop),p:[...c.querySelectorAll('.fold[aria-expanded=true]')].map(b=>b.getAttribute('aria-controls'))});
try{sessionStorage.setItem(열쇠,JSON.stringify({...읽(),[권]:o,권}))}catch{}};
addEventListener('pagehide',적기);document.addEventListener('visibilitychange',()=>document.hidden&&적기());
document.addEventListener('click',e=>{if(e.target.closest?.('a[href]'))적기()},true);
const 굳혀=a=>{const 한=()=>{if(!만짐)내리기(a)};한();requestAnimationFrame(()=>requestAnimationFrame(한))};
const 되살리기=(z,그곳)=>{for(const i of 고름칸){const s=$('#'+i);for(const o of s.options)o.selected=!!o.value&&!!z.거[i]?.map(v=>i=='fk'&&v=='탑'?'t':v).includes(o.value)}
$('#q').value=z.q;if($('#fv'))$('#fv').checked=!!z.v;if($('#ds'))$('#ds').checked=!!z.w;$('#flt').open=!!z.o;draw();
const 카=그곳||z.c;if(카&&by[카]){show(카,!!그곳||!z.m,!그곳&&!!z.d);if(!그곳){const c=$('#card');for(const p of z.p||[])c.querySelector(`.fold[aria-controls="${p}"]`)?.click();c.scrollTop=z.y;사진자리(c,z.y)}}else{cur=null;$('#card').hidden=true;mark()}
if(!그곳){접기(!!z.g);if(map&&z.m)map.jumpTo({center:[z.m[0],z.m[1]],zoom:z.m[2]});document.body.classList.toggle('listing',!!z.l);tabs()}
if(좁()&&!document.body.classList.contains('listing'))예약=z.s;else{내리기(z.s);document.fonts?.ready.then(()=>굳혀(z.s));if(!window.파일다옴)addEventListener('파일다옴',()=>굳혀(z.s),{once:true})}
document.activeElement?.blur()};
const 사진자리=(c,y)=>{if(!y)return;c.style.overflowAnchor='none';const o=new ResizeObserver(()=>{if(!만짐)c.scrollTop=y}),봄=()=>{for(const e of c.children)o.observe(e)},m=new MutationObserver(봄);봄();m.observe(c,{childList:true});setTimeout(()=>{o.disconnect();m.disconnect();c.style.overflowAnchor=''},3000)};
let 만짐=false;for(const t of['pointerdown','wheel','keydown','touchstart'])addEventListener(t,()=>{if(!만짐)$('#card').style.overflowAnchor='';만짐=true},{capture:true,passive:true});
const z=읽()[권];let 표='';try{표=decodeURIComponent(location.hash.slice(1))}catch{}
if(z&&window.돌아옴)try{되살리기(z,돌아옴=='글'&&by[표]?표:null);if(map&&!ready)map.once('load',()=>setTimeout(()=>{if(!예약)굳혀(z.s)}))}catch(e){console.info('떠나기 전 모습을 되살리지 못했습니다',e.message)}
document.documentElement.classList.remove('back-now');
if(map){const 맞춤=()=>{const c=map.getCanvas(),p=map.getContainer();if(p.clientWidth&&p.clientHeight&&(c.clientWidth!=p.clientWidth||c.clientHeight!=p.clientHeight))map.resize()};맞춤();requestAnimationFrame(맞춤);addEventListener('load',맞춤);map.once('load',맞춤)}}
