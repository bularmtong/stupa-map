(()=>{
const 말=(...a)=>a[{ko:0,en:1,ja:2}[document.documentElement.lang]??0]??a[0],카=$('#card'),옮=window.tr||(x=>x),만=(꼴,o)=>Object.assign(document.createElement(꼴),o);
function 모음(){if(카.hidden)return;const 들=['#sr','#vs-fav','#x'].map(q=>카.querySelector(q)).filter(Boolean);let b=카.querySelector(':scope>#cdt');if(b&&들.every(e=>e.parentNode==b))return;
b??=만('div',{id:'cdt'});b.append(...들);for(const e of 들)e.title=e.querySelector('span:not(.vs-ic)')?.textContent||e.getAttribute('aria-label');const h=카.querySelector(':scope>#sh');if(!b.isConnected)h?h.after(b):카.prepend(b)}
new MutationObserver(()=>{모음();칸()}).observe(카,{childList:true});
function 칸(){const 줄=카.querySelector(':scope>.btns');if(!줄)return;const 들=[...줄.querySelectorAll(':scope>.b')],go=줄.querySelector('#mbgo'),gr=줄.querySelector(':scope>[aria-controls=gr]'),다섯=들.length==5,넓=들.length%2?다섯?go:go&&gr?줄.querySelector('#dm'):go||gr:null;줄.classList.toggle('n3',다섯);for(const b of 들)b.classList.toggle('w2',b==넓)}
const 줄임=[
(p,r)=>p.지&&r.지정.startsWith(r.시도+' ')&&(p.지=옮(r.지정.slice(r.시도.length+1))),
(p,r)=>p.꼴=옮(kname(r).split(' · ')[r.구분=='절터'?0:kname(r).split(' · ').length-1].replace(/\(.*\)/,'')),
p=>p.곳=/,/.test(p.곳)?p.곳.replace(/,.*$/,''):p.곳.replace(/^(\S+)\s(?=\S+$)/,''),
p=>p.때=p.때.replace(/\s*[(（][^)）]*[)）]/g,''),
p=>p.때=p.때.split(/[,、]/)[0],
p=>p.지='',
p=>p.꼴='',p=>p.때=p.때.split(';')[0]];
function 한줄(){const r=by[cur],m=카.querySelector(':scope>.meta');if(!r||!m||카.hidden)return;let s=m.querySelector('.cdm');if(!s){const f=m.querySelector('.fm');s=만('span',{className:'cdm'});m.replaceChildren(s,...f?[f]:[])}
const 에=x=>{const t=document.createElement('i');t.innerHTML=x;return t.textContent},p={곳:에(window.곳말?곳말(r):esc(r.시도)+시군(r)),꼴:옮(kname(r)),때:옮(r.시대상세=='알 수 없음'?'시대 미상':r.시대상세),지:r.지정!='비지정'&&옮(r.지정)},놓=()=>s.textContent=[p.곳,p.꼴,p.때,p.지].filter(Boolean).join(' · ');
놓();let n=0;if(m.clientWidth)while(m.scrollWidth>m.clientWidth&&n<줄임.length){줄임[n++](p,r);놓()}m.dataset.n=n}
const 붓=만('canvas',{}).getContext('2d');function 끝글(e,앞){const w=document.createTreeWalker(e,4),g=document.createRange(),들=[];while(w.nextNode())if(w.currentNode.data.trim())들.push(w.currentNode);const n=들.at(앞?0:-1);if(!n)return;const 자=[...Array(n.data.length).keys()].filter(k=>n.data[k].trim()),놓=k=>(g.setStart(n,k),g.setEnd(n,k+1),g.getBoundingClientRect()),차=앞?자:자.reverse(),r=놓(차[0]);let s='';for(const k of 차){if(Math.abs(놓(k).top-r.top)>3)break;s+=n.data[k]}
const c=getComputedStyle(n.parentElement);붓.font=`${c.fontWeight} ${c.fontSize} ${c.fontFamily}`;const m=붓.measureText(s),밑=r.top+(r.height+m.fontBoundingBoxAscent-m.fontBoundingBoxDescent)/2;return 앞?밑-m.actualBoundingBoxAscent:밑+m.actualBoundingBoxDescent}
function 가운데(){const d=카.querySelector('.pic.side .sd'),im=카.querySelector('.pic.side .ph1');if(!d||!d.offsetHeight||!im)return;d.style.transform='';const 줄들=[...d.children].filter(e=>e.offsetHeight),첫=줄들[0],끝=줄들.at(-1);if(!첫)return;const a=첫.getBoundingClientRect(),b=끝.getBoundingClientRect(),i=im.getBoundingClientRect();if(b.bottom-a.top>i.height)return;const 위=끝글(첫,1),밑=끝글(끝,0);if(위&&밑)d.style.transform=`translateY(${((i.top+i.bottom-위-밑)/2).toFixed(2)}px)`}
const 맞춤=()=>{한줄();가운데()},봄=new ResizeObserver(맞춤);document.fonts?.addEventListener?.('loadingdone',맞춤);
let 큐;const 큐알=()=>큐??=new Promise((f,g)=>{const s=만('script',{src:lt.u(BASE+'app/qr.js')});s.onload=f;s.onerror=()=>{큐=null;g()};document.head.append(s)});
function 티맵(r){const a=카.querySelector('#gr a[data-tmap]');if(!a||길찾기.폰)return;const b=만('button',{type:'button'});b.innerHTML=a.innerHTML;b.className='cdq';b.setAttribute('aria-expanded',false);b.setAttribute('aria-label',말('티맵, 휴대폰으로 찍는 QR 보기','TMAP, show a QR code for your phone','TMAP、スマートフォン用のQRを表示'));a.replaceWith(b);
b.onclick=async()=>{const 줄=b.closest('.go'),있=줄.nextElementSibling;if(있?.matches('.cdqr')){있.remove();b.setAttribute('aria-expanded',false);return}
try{await 큐알()}catch{return note(말('QR을 받지 못했습니다. 잠시 뒤 다시 눌러 주세요.','Could not load the QR code. Please try again.','QRを読み込めませんでした。もう一度押してください。'))}
if(!b.isConnected||줄.nextElementSibling?.matches('.cdqr'))return;const q=만('div',{className:'cdqr'});q.innerHTML=큐알그림(r)+`<p>${말('휴대폰으로 찍으면 이 유적의 길찾기가 열립니다. 거기서 「티맵」을 누르세요.','Scan with your phone to open directions for this place, then tap TMAP.','スマートフォンで読み取ると、この遺跡の行き方が開きます。そこでTMAPを押してください。')}</p>`;줄.after(q);b.setAttribute('aria-expanded',true);q.scrollIntoView({block:'nearest'})}}
const 큐알그림=r=>window.큐알(location.origin+location.pathname.replace(/index\.html$/,'')+'?tmap#'+encodeURIComponent(r.id));
let 채운='';function 정정(r){if(!window.석탑방명록)return'';const b=만('button',{type:'button',className:'cdz',title:말('고칠 곳 알리기','Suggest a correction','修正点を知らせる')});b.setAttribute('aria-label',b.title);b.innerHTML='<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17v-4.500a5 5 0 0 1 10 0V17M4.500 17h15v3.500h-15zM12 4.200V2.500M5.800 6.300 4.600 5.100M18.200 6.300l1.200-1.200M3.200 11.500h-1.200M22 11.500h-1.200M12 11v2.500"/></svg>';
b.onclick=()=>{석탑방명록.열기();const q=document.querySelector('.gb textarea');if(!q||q.value.trim()&&q.value!=채운)return;const 놓=t=>{q.value=t;q.dispatchEvent(new Event('input',{bubbles:true}))},i=document.createElement('i');i.innerHTML=window.곳말?곳말(r):esc(r.시도)+시군(r);
놓(채운=`[${r.이름} · ${i.textContent}]\n${말('고칠 곳','What to correct','直す点')}: \n${말('근거','Source','根拠')}: `);q.closest('dialog').addEventListener('close',()=>q.value==채운&&놓(''),{once:true})};return b}
function 짜기(){const r=by[cur],줄=카.querySelector(':scope>.btns');if(!r||카.hidden||!줄)return;모음();
const d=카.querySelector('#more dl');if(d&&!d.dataset.cd){d.dataset.cd=1;const 더=[['종류',kname(r)],['시대',r.시대상세=='알 수 없음'?'시대 미상':r.시대상세],r.지정!='비지정'&&['지정',r.지정]].filter(Boolean).flatMap(([a,b])=>[만('dt',{textContent:옮(a)}),만('dd',{textContent:옮(b)})]);d.prepend(...더);const h=만('h3',{className:'cdh',textContent:옮('유적 상세설명')});h.append(정정(r));카.querySelector('#more').prepend(h)}
칸();줄.style.setProperty('--n',줄.querySelectorAll(':scope>.b:not(#mbgo)').length);티맵(r);한줄();봄.disconnect();const m=카.querySelector(':scope>.meta');m&&봄.observe(m);const 진=카.querySelector(':scope>.pic');진&&봄.observe(진);가운데();
줄.classList.remove('two');if([...줄.querySelectorAll(':scope>.b')].some(b=>b.scrollWidth>b.clientWidth+1))줄.classList.add('two')}
const 본show=show;show=(...a)=>{본show(...a);짜기()};짜기();
for(const 때 of['focusin','input'])카.addEventListener(때,e=>{const f=e.target.matches('input')&&e.target.closest('.cm-f');if(!f||f.classList.contains('on'))return;f.classList.add('on');f.lastElementChild.scrollIntoView({block:'nearest'})});
if(/[?&]tmap/.test(location.search)&&cur&&window.길찾기?.폰){history.replaceState(history.state,'',location.pathname+location.hash);const b=카.querySelector('.fold[aria-controls=gr]');b?.click();카.querySelector('#gr [data-tmap]')?.classList.add('cdon')}
})();
