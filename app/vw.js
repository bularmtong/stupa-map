(()=>{
const 말=(...a)=>a[{ko:0,en:1,ja:2}[document.documentElement.lang]??0]??a[0],칸=document.createElement('div'),글=document.createElement('p'),줄=document.createElement('div');let 잰=0,다시=0,꼴='';
칸.id='nom';칸.hidden=true;글.setAttribute('role','status');줄.className='btns';칸.append(글,줄);$('#wrap').append(칸);
const 단=(t,f)=>{const b=document.createElement('button');b.type='button';b.className='b';b.textContent=t;b.onclick=f;줄.append(b)},못만듦=()=>window.지도틀림||!map,
목록=()=>{if(innerWidth<=820)$('#t2').click();else{const q=$('#q');q.scrollIntoView({block:'nearest'});q.focus()}},
시도=()=>{if(못만듦())return fetch(location.pathname,{method:'HEAD',cache:'no-store'}).then(()=>location.reload(),()=>note(말('인터넷 연결을 확인해 주세요.','Please check your internet connection.','インターネット接続を確認してください。')));
잰=map.__틀림=0;다시=1;map.setStyle(null);지도받기();보기()};
function 보기(){const 새=!못만듦()&&ready?'':못만듦()||!map.__꼴&&(map.__틀림?잰>=3:잰>=30)?'못':잰>=8||다시?'늦':'';if(새==꼴)return;꼴=새;const 든=줄.contains(document.activeElement);줄.replaceChildren();칸.hidden=!새;if(!새)return;
글.textContent=새=='못'?말('지도를 그리지 못했습니다.','The map could not be drawn.','地図を表示できませんでした。'):말('지도를 불러오는 데 시간이 걸리고 있습니다.','The map is taking a while to load.','地図の読み込みに時間がかかっています。');
단(말('목록에서 찾기','Find in the list','一覧で探す'),목록);if(새=='못')단(말('다시 시도','Try again','もう一度試す'),시도);if(든)줄.lastChild.focus()}
const 표=setInterval(()=>{if(!document.hidden)잰+=.5;보기();if(!못만듦()&&ready){clearInterval(표);if(map.__틀림>2)note(말('배경 지도를 다 받지 못했습니다. 유적 표시와 목록은 그대로 보실 수 있습니다.','Some of the background map did not load. Site marks and the list still work.','背景の地図を一部読み込めませんでした。遺跡の印と一覧はそのまま使えます。'))}},500);보기()
})();
(()=>{
const 말=(...a)=>a[{ko:0,en:1,ja:2}[document.documentElement.lang]??0]??a[0],폰=()=>innerWidth<=820,틀=$('#wrap'),카=$('#card'),필=window.필터통,도구=document.querySelector('.tools');
const 만=(꼴,id,html='',c='')=>{const e=document.createElement(꼴);if(id)e.id=id;if(c)e.className=c;if(꼴=='button')e.type='button';e.innerHTML=html;return e};
const 네=q=>{const e=typeof q=='string'?$(q):q;if(!e||e.checkVisibility?.({visibilityProperty:true})===false)return null;const b=e.getBoundingClientRect();return b.width&&b.height?b:null};
const 값놓기=(e,k,v)=>{if(e.style.getPropertyValue(k)!=v)e.style.setProperty(k,v)};
const 알림=만('div','vwn');알림.setAttribute('role','status');document.body.append(알림);let 알림표=0;
let 지도에=0;const 알림자리=()=>{const W=틀.getBoundingClientRect(),s=알림.style;s.cssText='';if(지도에&&!폰()&&W.width)for(const[k,v]of[['x',W.left+W.width/2],['y',W.top+W.height/2],['w',W.width-48]])s.setProperty('--vw'+k,Math.round(v)+'px')};new ResizeObserver(알림자리).observe(틀);
window.vw알림=(t,쉼=2200,지=0)=>{clearTimeout(알림표);알림.textContent="";requestAnimationFrame(()=>{알림.textContent=t;지도에=지;알림자리();알림.classList.add('on')});알림표=setTimeout(()=>알림.classList.remove('on'),쉼)};
const 묶음=만('div','vwr'),도구줄=만('div','vwt');도구줄.setAttribute('role','group');도구줄.setAttribute('aria-label',말('지도 도구','Map tools','地図の操作'));묶음.append(도구줄);카.before(묶음);
const 왼위=$('#map .maplibregl-ctrl-top-left'),들이기=()=>{if(왼위)for(const e of[...왼위.children])도구줄.append(e);for(const q of['#bgm','#lang']){const e=$(q);if(e&&e.parentNode!=도구줄&&!(q=='#bgm'&&e.dataset.at=='scene')){도구줄.append(e);if(q=='#bgm')e.dataset.at='map'}}
const b=틀.querySelector(':scope>#vs-bar');if(b){묶음.append(b);b.querySelectorAll('button:not(#ctb,#hgb)').forEach((x,n)=>{if(n&&!x.querySelector('.vwl'))x.append(만('span','',['',말('순위','Ranking','ランキング'),말('순례록','Log','巡礼記録')][n],'vwl'))})}};
들이기();new MutationObserver(들이기).observe(틀,{childList:true});if(왼위)new MutationObserver(들이기).observe(왼위,{childList:true});
const 출처=$('#map .maplibregl-ctrl-bottom-right');
let 곁폭=0;function 자리(){const W=틀.getBoundingClientRect();if(!W.width)return;const 출=네(출처),출위=출?출.top:W.bottom-(폰()?50:45);
if(!폰()){const 온=$('#vs-only');if(온)온.style.top=온.style.visibility='';묶음.className='';const 밑=Math.max(71,Math.round(W.bottom-출위+5));값놓기(틀,'--vb',밑+'px');let 올=밑;const 나=묶음.getBoundingClientRect();for(const q of['#leg','#gd1','#bg1']){const r=네(q);if(r&&r.right+8>나.left)올=Math.max(올,Math.round(W.bottom-r.top+8))}
값놓기(틀,'--vr',올+'px');값놓기(틀,'--cm',Math.max(220,Math.round(W.height-올-묶음.offsetHeight-43-10))+'px');const m=묶음.getBoundingClientRect();묶음.style.visibility=$('#flt')?.open&&['#flt>.f','#chips'].some(q=>{const r=네(q);return r&&r.right+4>m.left&&r.bottom+4>m.top})?'hidden':''}
else{묶음.style.visibility="";const 카b=카.hidden||!카.offsetHeight?null:{top:W.top+카.offsetTop},바닥=카b?Math.min(카b.top,출위):출위,높=도구줄.children.length?[...도구줄.querySelectorAll('button,summary')].filter(e=>!e.closest('#lang div')).length*44+2:0,온=$('#vs-only'),온있=온&&!온.hidden;if(온있){const 곁줄=네('#nearhint');온.style.top=곁줄?Math.round(곁줄.bottom-W.top+8)+'px':'';온.style.visibility=카b&&바닥-온.getBoundingClientRect().bottom<66?'hidden':''}
const 설들=[...document.querySelectorAll('.vwd:not([hidden])')];곁폭=0;틀.classList.remove('vwlow');설들.forEach(설명자리);const 빼고=Math.max(W.top,...['#mq .mr','#mq .mc','#leg','#find','#nearhint'].map(q=>네(q)?.bottom||0),온있&&온.style.visibility!='hidden'?온.getBoundingClientRect().bottom:0);
값놓기(틀,'--vr',Math.round(W.bottom-바닥+8)+'px');const 위=Math.max(빼고,...설들.map(e=>네(e)?.bottom||0)),방=바닥-위-8,설=!카b&&설들.length>0&&방<높+70,빈=바닥-빼고-8;묶음.className=(카b&&방<높+70?'few':설?(빈>=높+70?'':빈>=240?'row':'few'):방<높+70?'row':'')+(바닥-W.top<120?' none':'');
if(설){const t=네(도구줄),눕=묶음.classList.contains('row'),b=네(눕?도구줄:'#vs-bar');if(t&&!눕)곁폭=Math.floor(t.left-W.left-16);if(W.height<600||눕||!t){틀.classList.add('vwlow');값놓기(틀,'--vd',Math.floor((b?b.top:바닥)-Math.max(빼고,W.top+8)-16)+'px')}}}
for(const e of document.querySelectorAll('.vwd'))설명자리(e);글자리();const 더=테설?.querySelector('.ko-m'),글=테설?.querySelector('p');if(폰()&&더&&카.hidden&&글.clientHeight)더.hidden=!(테설.classList.contains('ko-o')||글.scrollHeight>글.clientHeight+1)}
function 글자리(){const 글=$('#msg');if(!글)return;const s=글.style;s.left=s.right=s.width=s.maxWidth=s.transform='';if(!폰())return;const a=네(글),b=네(도구줄);if(!a||!b||a.bottom+8<=b.top||a.top>=b.bottom||a.right+8<=b.left)return;const W=틀.getBoundingClientRect(),폭=b.left-8-W.left-8;if(폭<180)return;s.left='8px';s.right='auto';s.width=s.maxWidth=Math.floor(폭)+'px';s.transform='none'}
{const 글=$('#msg');글&&new MutationObserver(글자리).observe(글,{attributes:true,attributeFilter:['hidden'],childList:true})}
addEventListener('click',e=>{const 글=$('#msg');if(글&&!글.hidden&&e.target.closest?.('#t2,#sat[aria-pressed=false]')&&(e.target.closest('#t2')||!$('#map').classList.contains('sat')))글.hidden=true});
{const o=new ResizeObserver(()=>requestAnimationFrame(자리));for(const e of[틀,$('#lw'),$('#leg'),묶음,카,출처,필,필?.querySelector('.fb')])e&&o.observe(e);new MutationObserver(자리).observe(카,{attributes:true,attributeFilter:['hidden']});new MutationObserver(자리).observe(틀,{attributes:true,attributeFilter:['style','data-h']})}
window.vw여백=()=>{const W=틀.getBoundingClientRect(),M=$('#map').getBoundingClientRect(),r=네(묶음);return 폰()?{top:Math.max(40,...['#mq .mc','#leg','.vwd:not([hidden])'].map(q=>(네(q)?.bottom||0)-M.top+26)),bottom:r?Math.round(M.bottom-r.bottom+62):40,left:34,right:66}:{top:(parseFloat(틀.style.getPropertyValue('--ft'))||90)+4,bottom:r?Math.round(M.bottom-r.top+22):70,left:70,right:70}};
{const o=new ResizeObserver(()=>requestAnimationFrame(자리)),봄=()=>{for(const q of['#nearhint','#vs-only','#thb','#vwf'])$(q)&&o.observe($(q))};봄();new MutationObserver(봄).observe(틀,{childList:true})}
{let 손=false,전='';for(const k of['pointerdown','wheel','keydown','touchstart'])addEventListener(k,()=>{손=true},{capture:true,once:true,passive:true});const 다시=()=>{const t=틀.style.getPropertyValue('--ft');if(손||폰()||!카.hidden||t==전||!map||!window.vw집)return;if(map.getCenter().toArray().join()!=vw집)return;전=t;home()};다시();new MutationObserver(다시).observe(틀,{attributes:true,attributeFilter:['style']})}
const 찾=$('#q'),지움=$('#reset'),곁=만('div','vwq'),찾틀=만('label','','','vws');지움.textContent=말('초기화','Reset','リセット');지움.type='button';지움.setAttribute('aria-label',말('필터와 찾는 말 초기화','Reset all filters and search','フィルターと検索をリセット'));곁.append(찾틀);
function 곁자리(){const 초=document.activeElement;if(!폰()){찾틀.append(찾);곁.append(지움);const m=$('#fmini')||필.querySelector('#fmini');if(m)곁.append(m);필.firstElementChild.prepend(곁)}else{곁.remove();도구.prepend(찾);(도구.querySelector('.fth')||도구.querySelector('.fq')).append(지움)}if(초&&초!=document.activeElement&&초.isConnected)초.focus?.({preventScroll:true})}
곁자리();matchMedia('(min-width:821px)').addEventListener('change',()=>{곁자리();자리()});
const 보는중=()=>$('#vs-only')?.hidden===false,걸림=()=>고름칸.some(i=>고른(i))||!!찾.value.trim()||!!$('#fv')?.checked||보는중();
const 지움표=()=>{const n=!걸림();지움.setAttribute('aria-disabled',n);지움.classList.toggle('off',n)};찾.addEventListener('input',지움표);$('#fv')?.addEventListener('change',지움표);
let 걸렸음=true;addEventListener('click',e=>{if(e.target.closest?.('#reset'))걸렸음=걸림()},true);
지움.addEventListener('click',e=>{if(!e.isTrusted)return;if(!걸렸음){e.stopImmediatePropagation();return}if(보는중())$('#vs-only .txt')?.click()},true);
{const f=$('#flt>.f'),칸=i=>$('#'+i)?.closest('label'),머=(k,a,b)=>{const p=만('p','',`<b>${a}</b>${b?`<span>${b}</span>`:''}`,'vwg g-'+k);return p};
if(SUB)f.prepend(머('s','폐사지·탑 돌 함께',''));
else{const 놓=(...e)=>f.append(...e.filter(Boolean));놓(머('a',말('석탑·폐사지 함께','Pagodas and temple sites','石塔・廃寺址の両方')),칸('fk'),칸('fe'),칸('fd'),머('t',말('석탑만','Pagodas only','石塔だけ'),말('고르면 폐사지는 빠짐','hides temple sites','選ぶと廃寺址は除外')),칸('fs'),머('s',말('폐사지만','Temple sites only','廃寺址だけ'),말('고르면 석탑은 빠짐','hides pagodas','選ぶと石塔は除外')),칸('fc'))}
for(const i of['fk','fe','fd','fs','fn','fc'])칸(i)?.classList.add('c-'+i);
if(!SUB&&document.documentElement.lang=='ko'){const l=칸('fs');for(const n of l.childNodes)if(n.nodeType==3&&n.data.trim()){n.data='층수';break}}}
const 풀=(i,f=()=>true)=>{let n=0;for(const o of $('#'+i)?.options||[])if(o.value&&o.selected&&f(o.value)){o.selected=false;n++}return n},탑값=v=>!/^@|절터/.test(v),터값=v=>/절터/.test(v);
if(!SUB)document.addEventListener('change',e=>{const i=e.target.id,a=i&&고름칸.includes(i)&&고른(i);if(!a)return;let n=0;
if(i=='fs'){n=풀('fn')+풀('fc')+풀('fk',터값);if(n)vw알림(말('층수는 석탑에만 있어 폐사지 조건을 풀었습니다.','Stories apply to pagodas only, so the temple-site filters were cleared.','層数は石塔だけの条件なので、廃寺址の条件を外しました。'),3200)}
else if(i=='fn'||i=='fc'||i=='fk'&&a.every(터값)){n=풀('fs')+(i=='fk'?0:풀('fk',탑값));if(n)vw알림(말('폐사지만 보는 조건이라 석탑 조건을 풀었습니다.','This filter shows temple sites only, so the pagoda filters were cleared.','廃寺址だけの条件なので、石塔の条件を外しました。'),3200)}},true);
{const 셈={};for(const r of L)if(r.지도표시&&r._d){const s=셈[r._d]??=[0,0];s[r.구분=='절터'?1:0]++}
const 본=판펴기;판펴기=i=>{본(i);if(i!='fd'||!판)return;for(const o of 판.querySelectorAll('[role=option]')){const s=셈[o.dataset.v],t=o.querySelector('span');if(!s||!t)continue;t.textContent=t.textContent.replace(/\s*[(（][\d,]+[)）]\s*$/,'');const e=만('em','',[s[0]&&말('석탑','Pagodas','石塔')+' '+s[0].toLocaleString(),s[1]&&말('폐사지','Temple sites','廃寺址')+' '+s[1].toLocaleString()].filter(Boolean).join(' · '),'vwe');o.append(e)}if(!폰()){const 왼=parseFloat(판.style.left);판.style.left='0';판.style.left=Math.max(10,Math.min(왼,innerWidth-판.offsetWidth-10))+'px'}}}
let 첫설=null,앞테=$('#ft')&&고른('ft')?.[0]||'';
if($('#ff')&&$('#fo')){첫설=만('section','vwf','','vwd');첫설.hidden=true;첫설.setAttribute('role','status');틀.append(첫설);let 앞=!!고른('ff');
$('#ff').addEventListener('change',()=>{const 켬=!!고른('ff');if(켬&&!앞){$('#reset').click();if(보는중())$('#vs-only .txt')?.click();for(const o of $('#ff').options)o.selected=o.value=='1';앞=true}else 앞=켬},true);
첫설.addEventListener('click',e=>{if(e.target.closest('button')){바꾸기('ff','1');$('#fo').offsetParent&&$('#fo').focus({preventScroll:true})}});
const 첫수=L.filter(r=>r._1&&r.지도표시).length;let 글='';
window.vw첫=()=>{앞=!!고른('ff');if(!앞){첫설.hidden=true;return}const n=shown.length,새=`<div><h2>추천 첫걸음 유적지</h2><span>${n&&n<첫수?`지금 조건에 ${n}곳`:''}</span></div><p>${n?'<span class="가">석탑은 백과와 연구 자료 두 건 이상이 다룬 탑을 중심으로, 폐사지는 지정과 정비, 터의 크기, 눈에 보이는 돌, 들어가 볼 수 있는지를 보고 골랐습니다.</span><span class="짧">자료 여러 건이 다룬 탑과 볼 것이 남은 터입니다.</span>':'추천 첫걸음 가운데 지금 고른 조건에 맞는 곳이 없습니다.'}${$('#places')?` <a class="vwm" href="${$('#places').getAttribute('href')}">더보기</a>`:''}</p><button type="button" aria-label="추천 첫걸음 끄기">×</button>`;if(글!=새)첫설.innerHTML=글=새;첫설.hidden=false;설명자리(첫설)}}
const 테설=$('#thb');테설?.classList.add('vwd');
function 설명자리(e){if(!e||e.hidden)return;const p=e.querySelector('p');if(e==테설&&p&&!p.firstElementChild){const t=p.textContent,m=t.match(/^.+?[.。](?=\s|$|[^\d\s])/)?.[0];if(m&&m.length<t.length-2){p.textContent='';p.append(만('span','','','가'),만('span','','','짧'));p.firstChild.textContent=t;p.lastChild.textContent=m}}
const W=틀.getBoundingClientRect();let 왼,위,폭;if(폰()){왼=8;폭=곁폭||W.width-16;위=Math.max(8,...['#leg','#find','#mq .mr','#mq .mc','#nearhint','#vs-only'].map(네).filter(Boolean).map(b=>b.bottom-W.top+8))}
else{왼=41;위=parseFloat(틀.style.getPropertyValue('--ft'))||90;폭=Math.min(434,(카.hidden?W.width-41:카.offsetLeft-14)-왼);if(!필.classList.contains('mini')&&필.offsetWidth>200)폭=Math.min(폭,필.offsetWidth);const 온=네('#vs-only');if(온)위=Math.max(위,온.bottom-W.top+8)}
e.classList.toggle('sm',!폰()&&폭<250);const c=`left: ${Math.round(왼)}px; top: ${Math.round(위)}px; width: ${Math.round(폭)}px;`;if(e.style.cssText!=c)e.style.cssText=c;
e.classList.remove('no');if(!폰()){const 밑=Math.min(...['#vwr','#lw'].map(네).filter(b=>b&&b.left<W.left+왼+폭&&b.right>W.left+왼).map(b=>b.top),W.bottom);if(폭<140||e.getBoundingClientRect().bottom>밑-6)e.classList.add('no')}}
window.vw띠=e=>{설명자리(e);폰()&&자리()};
const 본draw=draw;draw=k=>{const 테=$('#ft')&&고른('ft')?.[0]||'';if(테&&테!=앞테&&$('#ff')&&고른('ff'))풀('ff');앞테=테;본draw(k);window.vw첫?.();지움표()};
new MutationObserver(지움표).observe(틀,{childList:true,subtree:true,attributes:true,attributeFilter:['hidden']});window.vw첫?.();지움표();
let 머리그림=null;const 창봄=new MutationObserver(m=>{for(const x of m)창표(x.target.closest('dialog.vs'))});
function 창표(d){if(!d)return;const h=d.querySelector('#vs-t')?.textContent,b=$('#vs-bar'),B=b&&[...b.children].filter(e=>!e.matches('#ctb,#hgb')),n=h&&B?[B[0].textContent,B[1].title,B[2].title].indexOf(h):-1,k=['stay','rank','log'][n]||(h&&h==$('#hg-h')?.textContent?'note':'');if(d.dataset.vw!=k)k?d.dataset.vw=k:delete d.dataset.vw;d.classList.toggle('dol',!!k);if(k&&!d.querySelector(':scope>.ph')){머리그림??=띠('빈들');d.prepend(머리그림)}}
new MutationObserver(m=>{for(const x of m)for(const n of x.addedNodes)if(n.matches?.('dialog.vs')){창봄.observe(n,{childList:true});창표(n)}}).observe(document.body,{childList:true});
{const 받음=new Set,미리=e=>{const a=e.target.closest?.('a[href]');if(!a||a.origin!=location.origin||a.pathname==location.pathname||받음.has(a.pathname)||navigator.connection?.saveData||!a.closest('#lw,#side,#mbn'))return;받음.add(a.pathname);fetch(a.pathname,{priority:'low'}).catch(()=>{})};for(const k of['pointerover','touchstart','focusin'])document.addEventListener(k,미리,{capture:true,passive:true})}
자리();requestAnimationFrame(자리);document.fonts?.ready.then(자리);if(map)map.once('load',자리);
})();
