// 다른 쪽(심층 정보, 기초 설명, 별책)에 갔다가 돌아오면 떠나기 전 모습 그대로 되살린다. app-1.js·near.js 뒤에 읽힌다.
// 기록은 이 창 안의 「지도자리」 하나뿐이고 어디로도 보내지 않는다. 창을 닫으면 사라진다. 내 위치를 쓴 뒤에는 지도 가운데가 방문자의 자리일 수 있어 아예 적지 않고, 돌아오면 고른 유적 자리를 편다.
// 되살리는 때(머리의 돌아옴): 뒤로 가기, 또는 이 사이트의 다른 쪽에서 넘어왔을 때. 새로고침, 처음 온 사람, 유적 주소로 바로 들어온 사람은 그대로 둔다
{const 권=SUB?2:1,열쇠='지도자리',읽=()=>{try{return JSON.parse(sessionStorage.getItem(열쇠))||{}}catch{return{}}},좁=()=>innerWidth<=820,줄들=()=>[...document.querySelectorAll('#list li[data-id]')];
let 내린=null; // 목록 맨 위에 보이는 곳과 그 어긋남. 휴대폰에서 목록이 접혀 있으면 잴 수 없어 마지막 값을 둔다
const 재기=()=>{const s=box(),b=s.getBoundingClientRect();if(!b.height||!$('#list').offsetParent)return;if(!s.scrollTop){내린=null;return}const li=줄들().find(e=>e.getBoundingClientRect().bottom>b.top+1);내린=li?[li.dataset.id,Math.round(li.getBoundingClientRect().top-b.top),Math.round(s.scrollTop)]:null};
// 휴대폰은 카드를 열면 목록이 접혀 잴 수 없다. 목록을 굴릴 때마다 적어 둔다(한 화면에 한 번)
let 곧=0;document.addEventListener('scroll',e=>{if(!곧&&e.target==box())곧=requestAnimationFrame(()=>{곧=0;재기()})},{capture:true,passive:true});
const 내리기=a=>{const s=box();if(!a){s.scrollTop=0;return}const n=shown.findIndex(r=>r.id==a[0]);if(n<0)return;if(n>=drawn)more(n-drawn+30);const li=줄들()[n];if(!li)return;s.scrollTop+=li.getBoundingClientRect().top-s.getBoundingClientRect().top-a[1];if(s.scrollTop<a[2]&&Math.abs(s.scrollTop-a[2])<4)s.scrollTop=a[2]};
let 예약=null; // 휴대폰에서 접혀 있던 목록은 펼칠 때 자리를 맞춘다
$('#t2').addEventListener('click',()=>{if(예약){const a=예약;예약=null;내리기(a);requestAnimationFrame(()=>requestAnimationFrame(()=>내리기(a)))}});
const 적기=()=>{if(document.documentElement.classList.contains('s'))return;재기();const c=$('#card'),m=map?.getCenter(),거={};for(const i of 고름칸){const a=고른(i);if(a)거[i]=a}
 const o={거,q:$('#q').value,v:+!!$('#fv')?.checked,w:+!!$('#ds')?.checked,o:+$('#flt').open,g:+$('#leg').classList.contains('shut'),l:+document.body.classList.contains('listing'),s:$('#nearbar')?.hidden===false?null:예약||내린,m:m&&!window.내위치씀&&[+m.lng.toFixed(6),+m.lat.toFixed(6),+map.getZoom().toFixed(4)]};
 if(cur&&!c.hidden)Object.assign(o,{c:cur,d:+($('#more')?!$('#more').hidden:0),y:Math.round(c.scrollTop),p:[...c.querySelectorAll('.fold[aria-expanded=true]')].map(b=>b.getAttribute('aria-controls'))});
 try{sessionStorage.setItem(열쇠,JSON.stringify({...읽(),[권]:o,권}))}catch{}};
addEventListener('pagehide',적기);document.addEventListener('visibilitychange',()=>document.hidden&&적기());
document.addEventListener('click',e=>{if(e.target.closest?.('a[href]'))적기()},true);
const 되살리기=(z,그곳)=>{for(const i of 고름칸){const s=$('#'+i);for(const o of s.options)o.selected=!!o.value&&!!z.거[i]?.map(v=>i=='fk'&&v=='탑'?'t':v).includes(o.value)}
 $('#q').value=z.q;if($('#fv'))$('#fv').checked=!!z.v;if($('#ds'))$('#ds').checked=!!z.w;$('#flt').open=!!z.o;draw();
 const 카=그곳||z.c;if(카&&by[카]){show(카,!!그곳||!z.m,!그곳&&!!z.d);if(!그곳){const c=$('#card');for(const p of z.p||[])c.querySelector(`.fold[aria-controls="${p}"]`)?.click();c.scrollTop=z.y;사진자리(c,z.y)}}else{cur=null;$('#card').hidden=true;mark()}
 if(!그곳){접기(!!z.g);if(map&&z.m)map.jumpTo({center:[z.m[0],z.m[1]],zoom:z.m[2]});document.body.classList.toggle('listing',!!z.l);tabs()}
 if(좁()&&!document.body.classList.contains('listing'))예약=z.s;else{내리기(z.s);document.fonts?.ready.then(()=>{if(!만짐)내리기(z.s)})}
 document.activeElement?.blur()};
// 카드의 사진과 늦게 끼어드는 칸만큼 아래가 밀린다. 손대기 전 3초는 자리를 다시 맞추고, 사파리가 스스로 더 굴리지 않게 한다
const 사진자리=(c,y)=>{if(!y)return;c.style.overflowAnchor='none';const o=new ResizeObserver(()=>{if(!만짐)c.scrollTop=y}),봄=()=>{for(const e of c.children)o.observe(e)},m=new MutationObserver(봄);봄();m.observe(c,{childList:true});setTimeout(()=>{o.disconnect();m.disconnect();c.style.overflowAnchor=''},3000)};
let 만짐=false;for(const t of['pointerdown','wheel','keydown','touchstart'])addEventListener(t,()=>{if(!만짐)$('#card').style.overflowAnchor='';만짐=true},{capture:true,passive:true});
const z=읽()[권];let 표='';try{표=decodeURIComponent(location.hash.slice(1))}catch{}
if(z&&window.돌아옴)try{되살리기(z,돌아옴=='글'&&by[표]?표:null);if(map&&!ready)map.once('load',()=>setTimeout(()=>{if(!만짐&&!예약)내리기(z.s)}))}catch(e){console.info('떠나기 전 모습을 되살리지 못했습니다',e.message)} // 지도가 다 열리면 고른 곳을 목록에 맞추느라 자리가 한 번 움직인다
document.documentElement.classList.remove('back-now');
// 지도 프로그램은 만들어질 때 잰 크기에서 첫 알림 하나를 흘려보낸다. 그 사이 칸 크기가 바뀌었으면 다시 맞춘다. 가운데와 확대는 그대로다
if(map){const 맞춤=()=>{const c=map.getCanvas(),p=map.getContainer();if(p.clientWidth&&p.clientHeight&&(c.clientWidth!=p.clientWidth||c.clientHeight!=p.clientHeight))map.resize()};맞춤();requestAnimationFrame(맞춤);addEventListener('load',맞춤);map.once('load',맞춤)}}
