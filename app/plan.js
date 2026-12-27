// 기획안에서 고른 기능 묶음. near·fbar·theme 뒤, back·visit 앞에 읽힌다
(()=>{
// ════ 00_공통 ════
const 말=(...a)=>a[{ko:0,en:1,ja:2}[document.documentElement.lang]??0]??a[0],폰=()=>innerWidth<=820,카=$('#card'),판틀=$('#wrap'),곳글=n=>말(`${n.toLocaleString()}곳`,`${n.toLocaleString()} ${n==1?'place':'places'}`,`${n.toLocaleString()}か所`);
const 네모=q=>{const e=typeof q=='string'?$(q):q;if(!e||e.checkVisibility?.({visibilityProperty:true})===false)return null;const b=e.getBoundingClientRect();return b.width?b:null},만들=(꼴,id,html='')=>{const e=document.createElement(꼴);if(id)e.id=id;if(꼴=='button')e.type='button';e.innerHTML=html;return e};
// ── 휴대폰 뒤로 가기 ── 카드의 높이(1 작게, 2 절반, 3 전체)와 그 위에 덮은 것(찾기 결과, 겹친 표시 목록)의 수만큼 이 쪽의 기록을 쌓는다. 뒤로 가기를 누르면 하나씩 풀리고, 다 풀린 다음에야 지도를 떠난다.
// 답사 창과 방명록 창은 저마다 기록을 하나씩 더 쌓는다({답사},{방명록}). 그 창이 열려 있는 동안에는 건드리지 않고 닫힌 다음에 맞춘다
let 층=0,덮=null; // 덮={닫기}
const 깊이=()=>폰()?(카.hidden||document.body.classList.contains('listing')?0:층)+(덮?1:0):0; // 목록이 지도를 덮은 동안 그 뒤에 남은 카드는 보이지 않으므로 세지 않는다. 지도로 돌아오면 다시 쌓는다
let 상태=history.state,주소=location.href,가는중=0,손댐=!!navigator.userActivation?.hasBeenActive;
const 원래쌓기=history.pushState.bind(history),원래바꾸기=history.replaceState.bind(history),남의창=s=>!!(s&&(s.답사||s.방명록));
history.pushState=(s,...a)=>{원래쌓기(s,...a);상태=s;주소=location.href};history.replaceState=(s,...a)=>{원래바꾸기(s,...a);상태=s;주소=location.href};
const 적을것=n=>({층:n,곳:카.hidden?null:cur});
function 기록맞춤(){if(가는중||남의창(상태))return;const 있=상태?.층||0,할=깊이();
 if(할>있){if(!손댐)return;for(let n=있+1;n<=할;n++)history.pushState(적을것(n),'')} // 손대기 전에 쌓은 기록은 브라우저가 건너뛰므로 첫 손길까지 기다린다
 else if(할<있){가는중=setTimeout(()=>{가는중=0},900);history.go(할-있)}
 else if(할&&상태.곳!=적을것(할).곳)history.replaceState(적을것(할),'')}
for(const t of['click','keydown','touchend'])addEventListener(t,()=>{if(!손댐){손댐=true;setTimeout(기록맞춤)}},true);
addEventListener('popstate',e=>{const 앞=상태;상태=e.state;if(남의창(앞)){주소=location.href;return 기록맞춤()}
 if(가는중){clearTimeout(가는중);가는중=0;if(location.href!=주소)history.replaceState(상태,'',주소);return 기록맞춤()} // 스스로 물린 것. 그 사이 바뀐 주소(테마)는 지킨다
 주소=location.href;if(!폰()||남의창(상태))return;const n=상태?.층||0;
 if(!깊이()){if(n&&by[상태.곳]){다음층=Math.min(3,n);show(상태.곳,false)}return} // 앞으로 가기
 if(덮&&깊이()>n)덮.닫기();if(!카.hidden&&층!=n&&!덮){if(n)높이로(Math.min(3,n));else $('#x').click()}});
let 다음층=0;const 덮기=닫기=>{덮={닫기:()=>{덮=null;닫기();기록맞춤()}};기록맞춤();return 덮};
new MutationObserver(()=>기록맞춤()).observe(document.body,{attributes:true,attributeFilter:['class']});
setTimeout(()=>{if(!깊이()&&상태?.층)기록맞춤()},1000); // 새로고침으로 카드가 닫혔으면 남은 기록을 치운다

// ════ 01_카드높이와뒤로 ════
// 카드 높이 3단계(휴대폰): 손잡이나 제목을 끌거나 눌러서 바꾼다
const 손잡=만들('div','sh','<button type="button" id="hd"><i></i></button>'),한줄=만들('p','one'),잡=손잡.firstChild;
const 높이값=n=>{const H=innerHeight,W=판틀.clientHeight;return Math.min(W,n==1?Math.max(148,Math.round(H*.18)):n==2?Math.round(H*.5):W)};
const 높이글=n=>말(['','작게','절반','전체'],['','small','half','full'],['','小','半分','全体'])[n];
function 높이로(n,맞=true){층=n;if(!폰()||카.hidden)return;카.dataset.h=n;카.style.height='';카.style.setProperty('--ch',높이값(n)+'px');판틀.style.setProperty('--ch',높이값(n)+'px');판틀.dataset.h=n;if(n==1)카.scrollTop=0;잡.setAttribute('aria-label',말(`카드 높이 바꾸기, 지금 ${높이글(n)}`,`Change card height, now ${높이글(n)}`,`カードの高さを変える、今は${높이글(n)}`));if(맞)보이게();기록맞춤()}
// 고른 유적이 카드나 위쪽 줄에 가리면 보이는 곳 가운데로 지도를 옮긴다
function 보이게(){if(!map||!ready||카.hidden||층>2||!by[cur]?.지도표시)return;const 옮=()=>{if(!폰()||카.hidden||층>2||!by[cur]?.지도표시)return;const m=$('#map').getBoundingClientRect(),p=__mid(cur),위=Math.max(0,(네모('#mq .mr')?.bottom||m.top)-m.top)+34,밑=판틀.getBoundingClientRect().bottom-높이값(층)-m.top-34;if(p.x<0||p.x>m.width||p.y<-60||p.y>m.height+60)return;const dx=p.x<34?p.x-60:p.x>m.width-34?p.x-m.width+60:0,dy=p.y>밑||p.y<위?p.y-(위+밑)/2:0;if(dx||dy)map.panBy([dx,dy],{duration:matchMedia('(prefers-reduced-motion:reduce)').matches?0:260})};
 map.isMoving()?map.once('moveend',옮):옮()}
function 카드꾸밈(){const x=카.querySelector(':scope>#x')||$('#x');if(!x)return;if(x.parentNode!=손잡)손잡.querySelector('#x')?.remove();if(폰()){if(!손잡.isConnected||손잡.parentNode!=카)카.prepend(손잡);if(손잡.nextSibling!=x)손잡.after(x);if(!카.querySelector('#one')){한줄.textContent=(by[cur]?.요약||'').match(/^.+?[.。!?](?=\s|$|[^\d\w])/)?.[0]||by[cur]?.요약||'';카.querySelector('h2').after(한줄)}}
 else{if(손잡.isConnected)카.prepend(x);손잡.remove();한줄.remove();delete 카.dataset.h;delete 판틀.dataset.h;카.style.height=''}}
const 본show1=show;show=(id,...a)=>{const 열림=!카.hidden,앞층=층,받은=다음층;다음층=0;const 되=상태?.층&&상태.곳==id&&!열림&&!남의창(상태)?Math.min(3,상태.층):0;본show1(id,...a);if(카.hidden)return;카드꾸밈();if(!열림)층=0;높이로(받은||(a[1]?3:0)||되||(열림&&앞층==1?1:2))};
new MutationObserver(()=>{if(카.hidden){층=0;delete 판틀.dataset.h;카.style.height='';기록맞춤()}}).observe(카,{attributes:true,attributeFilter:['hidden']});
// 상세보기는 전체로, 길찾기·위키정보를 펴면 적어도 절반으로
카.addEventListener('click',e=>{if(!폰())return;if(e.target.closest('#dm')&&$('#more')&&!$('#more').hidden)높이로(3);else if(층==1&&e.target.closest('.fold'))높이로(2);else if(층==1&&!끈&&e.target.closest('h2,#one'))높이로(2)});
let 끈=false;잡.addEventListener('click',()=>{if(!끈)높이로(층==3?2:층+1)});
잡.addEventListener('keydown',e=>{const d=e.key=='ArrowUp'?1:e.key=='ArrowDown'?-1:0;if(!d)return;e.preventDefault();const n=층+d;if(n>=1&&n<=3)높이로(n)});
카.addEventListener('pointerdown',e=>{끈=false;if(!폰()||e.button||!e.target.closest('#sh,h2')||e.target.closest('#x'))return;const y0=e.clientY,h0=카.offsetHeight,id=e.pointerId;let y=y0,t=e.timeStamp,v=0,끄는=false;
 const 움=e=>{if(e.pointerId!=id)return;const d=e.clientY-y0;if(!끄는&&Math.abs(d)<7)return;if(!끄는){끄는=끈=true;카.classList.add('drag');try{카.setPointerCapture(id)}catch{}}const dt=e.timeStamp-t;if(dt>0)v=.6*(e.clientY-y)/dt+.4*v;y=e.clientY;t=e.timeStamp;카.style.height=Math.max(60,Math.min(높이값(3),h0-d))+'px'};
 const 놓=e=>{if(e.pointerId!=id)return;removeEventListener('pointermove',움);removeEventListener('pointerup',놓);removeEventListener('pointercancel',놓);if(!끄는)return;카.classList.remove('drag');const h=카.offsetHeight;if(e.timeStamp-t>90)v=0;let n=[1,2,3].reduce((a,b)=>Math.abs(높이값(b)-h)<Math.abs(높이값(a)-h)?b:a);
  if(v<-.45)n=[1,2,3].find(k=>높이값(k)>h)||3;else if(v>.45)n=[3,2,1].find(k=>높이값(k)<h)||0;else if(h<높이값(1)*.6)n=0;n?높이로(n):$('#x').click();setTimeout(()=>끈=false,60)};
 addEventListener('pointermove',움);addEventListener('pointerup',놓);addEventListener('pointercancel',놓)});
addEventListener('resize',()=>{if(카.hidden)return;카드꾸밈();if(폰())높이로(층||2,false);else 기록맞춤()});
if(!카.hidden){카드꾸밈();높이로(2)}

// ════ 03_이지역 ════
// ── 이 지역에서 보기 ── 지도를 옮기면 단추가 뜨고, 누를 때만 목록이 지금 화면 안의 유적으로 바뀐다. 지도의 표시와 다른 필터는 그대로다. 화면 범위는 이 변수에만 있고 저장하거나 보내지 않는다
const 지역칸=만들('div','ar','<button type="button" class="ag"></button><button type="button" class="ab" hidden></button><button type="button" class="ax" hidden></button>'),[지역볼,지역목록,지역풀]=지역칸.children;지역칸.hidden=true;판틀.append(지역칸);
const 지역줄=만들('div','arl',`<span>${말('지도에서 고른 지역 안의 유적만 보입니다.','Only places in the chosen map area are listed.','地図で選んだ範囲の遺跡だけを表示しています。')}</span><button type="button" class="txt">${말('지역 풀기','Clear area','範囲を解除')}</button>`);지역줄.hidden=true;$('#list').before(지역줄);
지역풀.textContent=말('풀기','Clear','解除');지역풀.setAttribute('aria-label',말('지역 풀기','Clear area','範囲を解除'));
let 지역=null,옮김=false,지역열쇠='';const 갈래열쇠=()=>JSON.stringify([고른('fa'),$('#ft')&&고른('ft')]),화면안=b=>r=>r.지도표시&&r.경도>=b[0]&&r.경도<=b[2]&&r._y>=b[1]&&r._y<=b[3],화면=()=>{const b=map.getBounds();return[b.getWest(),b.getSouth(),b.getEast(),b.getNorth()]};
const 지역풀기=(그리기=true)=>{if(!지역)return;지역=null;window.plArea=null;if(그리기)draw();지역표()};
function 지역표(){지역줄.hidden=!지역;const m=ready&&window.__shown.length,안=옮김&&m?window.__shown.filter(i=>화면안(화면())(by[i])).length:0,볼=옮김&&안>0&&(지역||안<m*.92);
 지역볼.hidden=!볼;지역볼.textContent=지역?말('이 지역에서 다시 보기','Search this area again','この範囲で見直す'):말('이 지역에서 보기','List this area','この範囲で見る');
 지역목록.hidden=!지역||볼;지역풀.hidden=!지역;if(지역){const n=shown.length;지역목록.textContent=폰()?말(`이 지역 ${곳글(n)} 목록 보기`,`${곳글(n)} here · See list`,`この範囲 ${곳글(n)} · 一覧へ`):말(`목록에 이 지역 ${곳글(n)}`,`${곳글(n)} in this area listed`,`一覧はこの範囲の${곳글(n)}`)}지역목록.disabled=!폰();
 지역칸.hidden=!볼&&!지역;지역자리()}
// 놓을 자리: 필터·테마 설명·가까운 곳 줄 바로 아래, 시작선은 그 줄과 같다
function 지역자리(){if(지역칸.hidden)return;const W=판틀.getBoundingClientRect(),밑=(...q)=>q.map(x=>네모(x)?.bottom).filter(Boolean);let 왼=12,위;if(폰())위=Math.max(12,...밑('#mq .mr','#mq .mc','#nearhint','#vs-only','#thb').map(y=>y-W.top+6));else{const z=네모('.maplibregl-ctrl-top-left .maplibregl-ctrl-group');왼=z?z.right-W.left+14:41;위=Math.max(parseFloat(판틀.style.getPropertyValue('--ft'))||42,...밑('#thb','#vs-only').map(y=>y-W.top+8))}지역칸.style.left=Math.round(왼)+'px';지역칸.style.top=Math.round(위)+'px'}
지역볼.onclick=()=>{지역=화면();지역열쇠=갈래열쇠();window.plArea=화면안(지역);옮김=false;draw();if(!폰())$('#list').scrollTop=0;else $('#side').scrollTop=0;지역표();지역칸.querySelector('button:not([hidden]):not(:disabled)')?.focus({preventScroll:true})};
지역목록.onclick=()=>{$('#t2').click();box().scrollTop=0};지역풀.onclick=()=>지역풀기();지역줄.lastChild.onclick=()=>{지역풀기();$('#q').offsetParent&&$('#list').focus?.()};
map?.on('moveend',e=>{if(e.originalEvent){옮김=true;지역표()}else if(옮김||지역)지역표()});
const 본draw3=draw;draw=k=>{if(지역&&갈래열쇠()!=지역열쇠){지역=null;window.plArea=null}본draw3(k);지역표()}; // 시도나 테마를 바꾸면 지도가 옮겨 가므로 지역은 풀린다
$('#reset').addEventListener('click',()=>{옮김=false;지역=null;window.plArea=null},true);$('#chips').addEventListener('click',e=>{if(e.target.closest('.all')){지역=null;window.plArea=null}},true);
{const o=new ResizeObserver(지역자리);for(const q of['#wrap','#thb','#fbar','#nearhint','#vs-only','#mq'])$(q)&&o.observe($(q));new MutationObserver(지역자리).observe(판틀,{attributes:true,attributeFilter:['style','data-h']})}

// ════ 05_공유 ════
// ── 공유 ── 그 유적이 바로 열리는 주소. 휴대폰은 공유 창을 열고, 안 되는 곳에서는 주소를 복사한다. 주소에는 유적 번호만 들어가고 방문자의 위치는 들어가지 않는다
const 유적주소=id=>location.origin+location.pathname.replace(/index\.html$/,'')+'#'+encodeURIComponent(id),공유글=말('공유','Share','共有');
const 복사=async t=>{try{await navigator.clipboard.writeText(t);return true}catch{}const a=document.createElement('textarea');a.value=t;a.style.cssText='position:fixed;top:0;opacity:0';document.body.append(a);a.select();let 됨=false;try{됨=document.execCommand('copy')}catch{}a.remove();return 됨};
async function 공유하기(r){const url=유적주소(r.id),자료={title:r.이름,url};if(길찾기.폰&&navigator.share&&(!navigator.canShare||navigator.canShare(자료)))try{return await navigator.share(자료)}catch(e){if(e.name=='AbortError')return}
 note(await 복사(url)?말('유적 주소를 복사했습니다. 붙여 넣어 보내세요.','Link copied. Paste it anywhere to share.','リンクをコピーしました。貼り付けて送れます。'):말('복사하지 못했습니다. 이 주소를 길게 눌러 복사해 주세요: ','Could not copy. Please copy this link: ','コピーできませんでした。このリンクをコピーしてください: ')+url)}
function 공유붙임(){const r=by[cur];if(!r||카.hidden||카.querySelector('#sr'))return;const b=만들('button','sr',`<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 14.500V3.800M8 7.300l4-3.800 4 3.800M7 11H5.200v9.300h13.600V11H17"/></svg><span>${공유글}</span>`);b.setAttribute('aria-label',말(`${r.이름} 공유`,`Share ${r.이름}`,`${r.이름}を共有`));b.onclick=()=>공유하기(r);카.prepend(b);requestAnimationFrame(공유자리)}
// 즐겨찾기 글자 폭이 말마다 달라 그 왼쪽 끝을 재서 놓는다
const 공유자리=()=>{const b=카.querySelector('#sr'),v=카.querySelector('#vs-fav');if(!b||!v?.offsetWidth)return;const 오=카.clientWidth-v.offsetLeft+2;b.style.right=오+'px';const c=카.querySelector('.co');if(c)c.style.marginRight=오+b.offsetWidth-parseFloat(getComputedStyle(카).paddingRight)+4+'px'};new ResizeObserver(공유자리).observe(카);
const 본show5=show;show=(...a)=>{본show5(...a);공유붙임()};if(cur)공유붙임();

// ════ 06_없을때 ════
// ── 맞는 곳이 없을 때 ── 걸린 조건을 하나씩 푸는 단추와 가까운 다른 유적. 거리는 내 위치를 이미 켜 둔 때만 쓰고, 이 때문에 위치를 새로 묻지 않는다
let 내자리=null;map?._controls?.find(c=>c instanceof maplibregl.GeolocateControl)?.on('geolocate',p=>{내자리=[p.coords.longitude,p.coords.latitude]});
const 거리=(a,r)=>{const f=Math.PI/180,u=Math.sin((r.위도-a[1])*f/2)**2+Math.cos(a[1]*f)*Math.cos(r.위도*f)*Math.sin((r.경도-a[0])*f/2)**2;return 12742000*Math.asin(Math.sqrt(u))};
const 셈=()=>{const 둠=[q,fk,fe,fa,fn,fc];q=$('#q').value.toLowerCase().trim().split(/\s+/).filter(Boolean);if(!q.length)q=null;[fk,fe,fa,fn,fc]=['fk','fe','fa','fn','fc'].map(고른);const n=L.filter(hit).filter(r=>(r.지도표시||별만(r)||q&&q.every(w=>r._nm.includes(w)))&&(!window.plArea||plArea(r))).length;[q,fk,fe,fa,fn,fc]=둠;return n};
// 걸린 조건들: 이름, 잠깐 꺼 보기(되돌리는 함수를 준다), 정말 끄기
function 조건들(){const 나=[],Q=$('#q').value.trim();if(Q)나.push([`「${Q}」`,()=>{const v=$('#q').value;$('#q').value='';return()=>$('#q').value=v},()=>{$('#q').value='';draw()}]);
 for(const i of 고름칸){const a=고른(i);if(!a)continue;const s=$('#'+i),글=[...s.selectedOptions].map(고른글);나.push([i=='ff'?말('추천 첫걸음'):글.length>2?`${글[0]} ${말(`외 ${글.length-1}`,`+${글.length-1}`,`ほか${글.length-1}`)}`:글.join(', '),()=>{const o=[...s.selectedOptions];for(const x of o)x.selected=false;return()=>{for(const x of o)x.selected=true}},()=>{for(const x of s.options)x.selected=false;s.dispatchEvent(new Event('change',{bubbles:true}))}])}
 const v=$('#fv');if(v?.checked)나.push([말('즐겨찾기','Favorites','お気に入り'),()=>{v.checked=false;return()=>v.checked=true},()=>v.click()]);
 const 답=$('#ds');if(답?.checked)나.push([말('답사 지역','With reviews','感想あり'),()=>{답.checked=false;return()=>답.checked=true},()=>답.click()]);
 if(지역)나.push([말('이 지역','This area','この範囲'),()=>{const f=window.plArea;window.plArea=null;return()=>window.plArea=f},()=>지역풀기()]);return 나}
function 가까운(){let 곳=null,잰=false;if(내자리&&!$('#nearbar').hidden){곳=내자리;잰=true}else if(지역)곳=[(지역[0]+지역[2])/2,(지역[1]+지역[3])/2];else if(fa){const a=L.filter(r=>r.지도표시&&fa.includes(r.시도));if(a.length)곳=[a.reduce((s,r)=>s+r.경도,0)/a.length,a.reduce((s,r)=>s+r.위도,0)/a.length]}else if(map&&map.getZoom()>=8.5){const c=map.getCenter();곳=[c.lng,c.lat]}
 return 곳?[잰,L.filter(r=>r.지도표시&&r.칸!=4&&r.칸!=5).map(r=>[거리(곳,r),r]).sort((a,b)=>a[0]-b[0]).slice(0,5)]:null}
const 빈판=만들('div','no0');빈판.hidden=true;판틀.append(빈판);
function 없음그림(){const li=$('#list li.none');빈판.hidden=true;if(!li||shown.length)return;const 걸=조건들();if(!걸.length)return;
 const 단=걸.map(([글,꺼],k)=>{const 되돌림=꺼(),n=셈();되돌림();return[n,`<button type="button" class="b" data-k="${k}"><span>${esc(글)} ${말('빼기','remove','を外す')}</span><small>${곳글(n)}</small></button>`]}).sort((a,b)=>b[0]-a[0]).map(x=>x[1]).join('')+(걸.length>1?`<button type="button" class="txt" data-k="all">${말('조건 모두 지우기','Clear all filters','条件をすべて消す')}</button>`:'');
 const 누름=e=>{const k=e.target.closest('[data-k]')?.dataset.k;if(k==null)return;e.stopPropagation();if(k=='all')$('#reset').click();else 걸[+k][2]();(폰()&&!document.body.classList.contains('listing')?$('#mi'):$('#q')).blur()};
 const 글=말('맞는 곳이 없습니다. 조건을 하나씩 빼 보세요.','No places match. Try removing a filter.','合う場所がありません。条件を一つずつ外してみてください。');li.querySelector('p').textContent=글;
 li.insertAdjacentHTML('beforeend',`<div class="nb">${단}</div>`);li.onclick=누름;const 곁=가까운();
 if(곁?.[1].length){for(const[m,r]of 곁[1])r._m=곁[0]?m:1/0;$('#list').insertAdjacentHTML('beforeend',`<li class="nh">${곁[0]?말('내 위치에서 가까운 다른 유적','Other places near you','現在地に近いほかの遺跡'):말('가까운 다른 유적','Other places nearby','近くのほかの遺跡')}</li>`+곁[1].map(x=>item(x[1])).join(''))}
 빈판.innerHTML=`<p>${글}</p><div class="nb">${단}</div>`;빈판.onclick=누름;빈판.hidden=false;빈자리()}
function 빈자리(){if(빈판.hidden||!폰())return;const W=판틀.getBoundingClientRect();빈판.style.top=Math.max(12,...['#mq .mr','#mq .mc','#thb','#vs-only','#nearhint','#ar'].map(x=>네모(x)?.bottom).filter(Boolean).map(y=>y-W.top+6))+'px'}
const 본draw6=draw;draw=k=>{본draw6(k);없음그림()};new ResizeObserver(빈자리).observe($('#thb')||판틀);

// ════ 07_국보보물크게 ════
// ── 전국 화면 정리 ── 숫자로 묶지 않고 점은 그대로 둔다. 국보·보물 석탑과, 국보·보물이 남은 절터만 더 크게 하고 자리가 겹치면 먼저 놓는다. 가까이 갈수록 차이가 줄어 10단계부터는 지금과 같다
const 큰곳=SUB?["S-충북제천010","S-경남함양021","S-경남창원007","A-충남-아산-059","A-경북-경주-187","A-경남-하동-013"]:["T-11-0002890000000-35","T-11-0000770000000-37","GJ-S159","GJ-T008","GJ-T009","GJ-T005","T-11-0000350000000-36","S-전북남원020","S-경북안동023","S-전남화순021","S-경기여주004","T-11-0000100000000-35","T-11-0000990000000-11","S-전북익산013","S-경북김천001","T-11-0000440000000-36-2","GJ-T001","S-전북익산007","GJ-T002","T-11-0000060000000-33","S-충남부여040","T-11-0000020000000-11","S-경남합천025","T-11-0000480000100-51","S-경기양주008","T-11-0000440000000-36","GJ-T003","T-11-0000990000000-11-2","S-충남태안003","T-11-0000090000000-34","GJ-T004","GJ-S004","GJ-T007","T-11-0000860000000-11","T-11-0000110000000-35","S-경북의성030","T-11-0000160000000-37","S-서울013","GJ-S017","S-경북봉화027","GJ-T016","T-12-0002470000000-22","T-11-0001220000000-51","S-전북남원017","T-12-0004440000000-51","S-충북충주033","S-경북예천002","S-강원원주033","S-충북제천021","T-12-0000370000000-35","GJ-T015","S-경북성주009","S-전남담양007","S-경기안성011","T-12-0002980000000-36","S-충남서산012","T-12-0002660000000-38","T-11-0001000000000-11","T-11-0000340000000-38","T-12-0012420000000-38","S-경북군위013","S-충남당진028","GJ-S018","T-11-0003480000000-34","S-충남예산066","S-충남공주005","GJ-T006","S-충북충주035","S-충남공주013","GJ-T010","S-강원강릉008","S-충남서산026","GJ-T028","S-충북충주011","S-충남천안019","T-11-0001050000000-38","GJ-S154","S-경남창녕011","GJ-S221","T-12-0001330000000-36","T-12-0006090000000-37","T-12-0001890000000-37","GJ-S222","GJ-S036","T-12-0002260000000-31","GJ-S245","T-12-0005180000000-38","T-12-0018080000000-31","S-전남강진014","T-12-0000190000000-34","T-12-0004590000000-33","T-12-0001690000000-37","T-12-0000870000000-51","S-강원원주002","GJ-T025","GJ-S102","T-12-0000940000000-33","GJ-T026","S-경남창녕002","T-11-0001870000000-37","GJ-T031","T-12-0000370000000-35-2","GJ-T018","T-12-0018320000000-51","S-경북영주001","S-충남논산001","T-12-0000270000000-35","S-경기하남003","S-충북청주030","T-12-0001850000000-34","S-강원양양004","T-12-0002230000000-51","S-전남영암016","GJ-T030","S-전북임실025","T-12-0011870000000-50","T-12-0007980000000-36","T-12-0011120000000-38","GJ-S236","S-충남천안017","GJ-S243","GJ-T014","GJ-T027","T-12-0007960000000-36","GJ-S241","S-경남함안018","S-전남담양001","T-12-0001880000000-37","GJ-S024","GJ-S103","T-12-0004800000000-38","GJ-T019","S-강원홍천003","T-12-0001120000000-36","GJ-T022","GJ-S098","GJ-S037","S-충북충주008","S-강원영월023","S-강원인제012","S-경남산청003","GJ-S179","S-전북남원013","S-충남보령013","T-11-0003520000000-34","S-충북제천009","S-경북의성009","T-12-0007500000000-51","T-11-0003320000000-51","GJ-S152","S-강원강릉002","S-강원원주011","S-경북영양008","GJ-T012","S-전북익산011","T-11-0001300000000-37","T-11-0003530000000-37","GJ-T017","T-11-0002090000000-31","S-강원양양007","S-전남광양020","T-12-0004050000000-33","S-경남거창005","T-12-0002480000000-22","T-12-0003120000000-38","S-경북칠곡006","T-12-0000520000000-37","S-경북의성002","S-충남천안012","T-12-0002970000000-37-2","S-경북상주022","S-경북청도017","T-12-0000200000000-34","T-12-0003950000000-36-2","T-12-0008290000000-36","S-충북괴산012","S-인천강화015","T-12-0011150000000-36","T-12-0000920000000-31","T-12-0000570000000-37","S-강원속초003","T-12-0002240000000-34","T-12-0004640000000-51","T-12-0022740000000-37","GJ-S148","T-12-0011180000000-52","S-전남보성014","S-경북구미023","S-전북정읍004","S-강원춘천024","T-12-0014330000000-36","T-12-0009430000000-36","T-12-0012830000000-36","S-경북청도046","T-12-0020690000000-37","T-12-0004650000000-37","T-12-0006060000000-37","T-12-0005450000000-51","T-12-0002490000000-37","S-경남거창011","S-경남창녕010","T-12-0004700000000-37","S-경남밀양010","T-12-0004350000000-31","S-경남합천044","S-경북안동049","T-12-0004740000000-38","S-경남산청004","S-전남보성015","T-12-0001090000000-24","T-12-0000770000000-51","S-경남거창014","T-12-0013380000000-33","T-12-0006780000000-37","S-경남의령002","S-경북영양017","S-경남함양011","T-12-0000470000000-34","T-12-0006770000000-37-2","S-충남홍성044","T-12-0004980000000-37","T-12-0000300000000-35","T-12-0012770000000-51","S-경북봉화029","GJ-T029","T-12-0016560000000-37","S-경남함양013","S-전북남원035","T-12-0002500000000-21","S-경북영양015","GJ-S096","S-경북문경036","GJ-S011","T-12-0004660000000-38","GJ-S166","T-12-0013220000000-36","T-12-0001320000000-36","T-12-0005330000000-33","S-경기시흥003","T-12-0000730000000-38","S-경북영천004","T-12-0000250000000-35","T-12-0006780000000-37-2","S-경북상주023","T-12-0006100000000-37","T-12-0004990000000-51","S-경북칠곡003","S-충남청양021","T-12-0003270000000-37","GJ-S126","S-전남순천004","S-경북상주059","T-12-0001170000000-37","T-12-0006830000000-37","S-전북김제001","S-경북영주012","T-12-0020210000000-34","T-12-0006060000000-37-2","S-경북안동021","S-강원강릉011","GJ-T023","T-12-0005400000000-51","S-경기용인018","T-12-0004670000000-38","T-12-0001510000000-36","S-경북구미009","GJ-S022","T-12-0002250000000-31","T-12-0005090000000-36","T-12-0003010000000-36","T-12-0006820000000-22","GJ-T020","GJ-S118","S-경북영천006","S-광주042","T-12-0005100000000-37","S-충남부여038","GJ-T024","S-경남합천031","S-전북정읍007","S-전남영광004","T-12-0003570000000-22","S-경남함양001","S-경남함양007","S-경북예천010","T-12-0013710000000-33","T-12-0000720000000-38","GJ-T013","S-경기이천015","T-12-0001660000000-11","T-12-0004730000000-38","T-12-0005800000000-11","T-12-0006750000000-37","T-12-0003000000000-36","S-경북고령005","S-경북구미022","S-경북구미003","T-12-0001140000000-37","T-12-0011140000000-38","S-제주제주027","T-12-0012850000000-34","S-경북울진003","S-경북영천013","T-12-0012960000000-33","T-12-0006770000000-37","T-12-0000120000000-31","T-12-0011130000000-38","S-전남곡성001","GJ-S038","T-12-0000950000000-33","T-12-0012760000000-51","S-경남합천038","T-12-0004290000000-37","S-전북정읍021","S-전남영암012","T-12-0006740000000-37","T-12-0001840000000-34","T-12-0001290000000-38","S-강원강릉012","T-12-0014710000000-38","T-12-0001670000000-35","T-12-0000130000000-31","T-12-0003090000000-35","S-울산울주025","S-전남보성008","GJ-S155","S-경북영양016","T-12-0000180000000-34","T-12-0001130000000-37","S-강원고성002","T-12-0003540000000-34","S-경북구미024","T-12-0005200000000-38","T-12-0000520000000-37-2","S-충북진천022","S-충남홍성047","T-12-0003820000000-26","S-충북단양011","T-12-0012840000000-34","S-경기하남002","T-12-0004260000000-37","T-12-0005290000000-36","S-경북예천007","S-울산울주001","S-충남서천019","T-12-0004970000000-51","S-경북안동055","T-12-0001290000000-38-2","S-강원화천002","T-12-0000560000000-37","T-12-0002970000000-37","S-경북성주002","T-12-0002940000000-38","S-충북청주001","S-강원춘천023","T-12-0000910000000-31","GJ-T021","S-강원양양006","T-12-0003950000000-36","GJ-S165","S-전남나주017","T-12-0003730000000-38","S-경남거창001","T-12-0005060000000-36","T-12-0009450000000-36","T-12-0004430000000-51","GJ-S224","T-12-0001100000000-24","GJ-S146","S-서울015","GJ-S041","S-울산울주012","S-전남곡성009","GJ-S169","GJ-S237","S-광주020","S-전북익산001","T-12-0012750000000-51","S-전남진도008","GJ-S229","S-충남부여018","S-충북충주016","T-12-0004690000000-37","T-12-0006070000000-37","T-12-0005350000000-33","S-경북영주009","T-12-0003200000000-36","T-12-0002480000000-22-2","T-12-0013380000000-33-2","S-경기안양007","S-경남함안004","S-전북남원044","T-12-0005040000000-36","GJ-S275","T-12-0001010000000-34","S-충남아산038","T-12-0012990000000-33","S-경남진주003","S-전북고창011","T-12-0000790000000-51","S-경남진주001","GJ-S047","T-12-0011860000000-37","GJ-S025","S-경북영주011","GJ-S188","S-경남합천017","S-충북괴산017","T-12-0002760000000-35","S-경북군위004","T-12-0003790000000-38","S-강원홍천013","T-12-0011190000000-11","T-12-0008310000000-36","S-서울004","T-12-0000510000000-37","T-12-0007950000000-36","T-12-0000500000000-36","S-경남창녕012","T-12-0004680000000-38","S-경남밀양012","S-강원춘천003","S-경북안동032","T-12-0000100000000-23","T-12-0000290000000-35","T-12-0005110000000-33","S-경북청도015","S-전북남원050","S-충북청주016"],크게하기=()=>{const G=['match',['get','id'],큰곳,true,false],곱=(e,n)=>['*',e,['case',G,n,1]];
 for(const l of['weak','hall','site','tap'])if(map.getLayer(l)){const s=map.getLayoutProperty(l,'icon-size'),k=map.getLayoutProperty(l,'symbol-sort-key');s[4]=곱(s[4],1.45);map.setLayoutProperty(l,'icon-size',s);k[2]=['-',k[2],['case',G,5000,0]];map.setLayoutProperty(l,'symbol-sort-key',k)}
 const r=map.getPaintProperty('dot','circle-radius');r[4]=곱(r[4],1.4);r[6]=곱(r[6],1.15);map.setPaintProperty('dot','circle-radius',r);map.setLayoutProperty('dot','circle-sort-key',['+',map.getLayoutProperty('dot','circle-sort-key'),['case',G,5000,0]])};
if(map&&큰곳.length)map.__지도됨?크게하기():map.once('load',크게하기);

// ════ 08_위성 ════
// ── 위성 사진 보기 ── EOX의 2024년판(CC BY-NC-SA 4.0: 광고·수익이 없는 개인·교육용은 출처를 적고 무료, 가입·열쇠 없음). 이 지도에 광고나 수익이 생기면 아래 해를 2016으로 바꾼다(2016년판은 CC BY 4.0이라 어디에나 쓸 수 있으나 경주에 구름이 많다). 켤 때만 받아 온다. 유적 표시는 지금 자리 그대로라 대략의 위치만 보이는 절터는 사진 위에서도 대략의 자리다
if(map){const 해=2024,자유=해==2016;let 켬=false,알림=false;const 글=()=>켬?말('위성 사진 끄기','Turn off satellite view','衛星写真を消す'):말('위성 사진 보기','Satellite view','衛星写真を見る');
 const 단=만들('button','sat',`<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M12 3.500l8.500 4.500-8.500 4.500L3.500 8z"/><path d="M3.500 12l8.500 4.500 8.500-4.500M3.500 16l8.500 4.500 8.500-4.500"/></svg><span>${말('위성','Sat.','衛星')}</span>`);단.type='button';
 // 사진 위에서는 지명을 밝은 글씨로 바꾸고, 끄면 원래 값으로 되돌린다
 const 옛=new Map,글씨=()=>{if(!ready)return;for(const l of map.getStyle().layers)if(l.type=='symbol'&&l.source!='eox'&&l['source-layer']&&map.getPaintProperty(l.id,'text-color')!==undefined){if(!옛.has(l.id))옛.set(l.id,['text-color','text-halo-color','text-halo-width'].map(k=>[k,map.getPaintProperty(l.id,k)]));for(const[k,v]of 켬?[['text-color','#fbfaf6'],['text-halo-color','rgba(18,24,18,.85)'],['text-halo-width',1.4]]:옛.get(l.id))map.setPaintProperty(l.id,k,v)}};
 const 표=()=>{단.setAttribute('aria-pressed',켬);단.setAttribute('aria-label',글());단.title=글();$('#map').classList.toggle('sat',켬);글씨()};표();
 map.addControl({onAdd(){const d=document.createElement('div');d.className='maplibregl-ctrl maplibregl-ctrl-group';d.append(단);return d},onRemove(){}},'top-left');
 단.onclick=()=>{if(!ready)return;켬=!켬;
  if(켬&&!map.getSource('eox')){map.addSource('eox',{type:'raster',tileSize:256,maxzoom:14,tiles:['https://tiles.maps.eox.at/wmts/1.0.0/s2cloudless'+(자유?'':'-'+해)+'_3857/default/g/{z}/{y}/{x}.jpg'],attribution:'<a href="https://cloudless.eox.at" target="_blank" rel="noopener">EOxCloudless</a> by EOX IT Services GmbH (Contains modified Copernicus Sentinel data '+해+') <a href="https://creativecommons.org/licenses/'+(자유?'by':'by-nc-sa')+'/4.0/" target="_blank" rel="noopener">CC '+(자유?'BY':'BY-NC-SA')+' 4.0</a>'});
   const 앞=map.getStyle().layers.find(l=>l.id=='boundary_3'||l.type=='symbol'&&!/one_way/.test(l.id))?.id;map.addLayer({id:'eox',type:'raster',source:'eox',paint:{'raster-fade-duration':200,'raster-saturation':-.18,'raster-brightness-min':.05}},앞)}
  else if(map.getLayer('eox'))map.setLayoutProperty('eox','visibility',켬?'visible':'none');
  표();if(켬&&!알림){알림=true;(innerWidth>820&&window.vw알림?t=>vw알림(t,7000):note)(말(해+'년에 찍은 위성 사진입니다. 산과 들의 모양을 보는 용도이며 탑 하나하나는 보이지 않습니다.','Satellite images from '+해+'. They show the terrain, not individual pagodas.',해+'年の衛星写真です。山や野の地形を見るためのもので、塔の姿までは写りません。'))}};}

// ════ 09_지도위검색 ════
// ── 휴대폰: 지도 위 검색창과 빠른 필터 ── 검색창은 유적을 찾아가는 데만 쓴다. 지도의 표시와 목록은 바꾸지 않고, 고르면 그 유적으로 가서 작은 카드를 연다
const 찾칸=만들('div','mq',`<div class="mr"><label class="mi"><svg width="19" height="19" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><circle cx="8.5" cy="8.5" r="6"/><path d="M13 13l4.600 4.600"/></svg><input id="mi" type="search" enterkeyhint="search" autocomplete="off" autocorrect="off" spellcheck="false" role="combobox" aria-expanded="false" aria-controls="ml" aria-autocomplete="list"></label><button type="button" id="mx" hidden>×</button></div><div class="mc" role="group"></div><div id="ml" role="listbox" hidden></div>`);판틀.append(찾칸);
const 글칸=찾칸.querySelector('#mi'),빼기=찾칸.querySelector('#mx'),줄칸=찾칸.querySelector('.mc'),답칸=찾칸.querySelector('#ml');글칸.placeholder=말('이름, 동네, 인물로 찾기','Name, place or person','名前、地名、人物');글칸.setAttribute('aria-label',말('지도에서 유적 찾기','Find a place on the map','地図で遺跡を探す'));답칸.setAttribute('aria-label',말('찾은 유적','Places found','見つかった遺跡'));빼기.setAttribute('aria-label',말('찾기 지우기','Clear search','検索を消す'));줄칸.setAttribute('aria-label',말('빠른 필터','Quick filters','クイックフィルター'));
// 빠른 필터: 값은 원래 고르기 칸에만 있다. 여기서는 그 칸을 켜고 끄기만 한다
const 칸켬=(i,v)=>v.every(x=>고른(i)?.includes(x)),칸바꿈=(i,v)=>{const s=$('#'+i),켬=!칸켬(i,v);for(const o of s.options)if(!o.value)o.selected=false;else if(v.includes(o.value))o.selected=켬;s.dispatchEvent(new Event('change',{bubbles:true}))};
const 빠른=[...(SUB?[[말('볼 것이 남은 곳'),'fc',['v']],['사지','fn',['사지']],['절터','fn',['절터']]]:[[말('국보·보물','Treasures','国宝・宝物'),'fd',['국보','보물']],$('#fo')&&['추천 첫걸음','ff',['1']],[말('석탑','Pagodas','石塔'),'fk',['탑']],[말('폐사지','Temple sites','廃寺址'),'fk',['절터']]]).filter(x=>x&&$('#'+x[1])),...($('#ft')?[[말('테마','Themes','テーマ'),'ft']]:[])];
for(const [글,i,v] of 빠른){const b=만들('button','',esc(글));if(v){b.onclick=()=>칸바꿈(i,v)}else{b.className='th';b.setAttribute('aria-haspopup','dialog');b.onclick=e=>{e.stopPropagation();단추들.ft.click()}}b.dataset.q=i+(v||'');줄칸.append(b)}
const 빠른표=()=>[...줄칸.children].forEach((b,k)=>{const [,i,v]=빠른[k];b.setAttribute('aria-pressed',v?칸켬(i,v):!!고른(i))});
const 본draw9=draw;draw=k=>{본draw9(k);빠른표()};빠른표();
let 답=[],짚=-1,답덮=null;
const 찾은=t=>{const w=t.toLowerCase().trim().split(/\s+/).filter(Boolean);if(!w.length)return[];const 붙=w.join('');return L.filter(r=>w.every(x=>맞(r,x))&&(r.지도표시||w.every(x=>r._nm.includes(x)))).map(r=>[r._nm.startsWith(붙)?0:r._nm.includes(붙)?1:w.every(x=>r._nm.includes(x))?2:3,r]).sort((a,b)=>a[0]-b[0]||a[1]._o-b[1]._o).map(x=>x[1])};
const 답높이=()=>{const v=window.visualViewport,t=찾칸.getBoundingClientRect().top+54;답칸.style.maxHeight=Math.max(150,Math.min(판틀.getBoundingClientRect().bottom,(v?v.offsetTop+v.height:innerHeight))-t-8)+'px'};
function 답그리기(){const t=글칸.value;빼기.hidden=!t;if(!t.trim()){답닫기();return}답=찾은(t);짚=-1;if(!카.hidden)$('#x').click();
 답칸.innerHTML=답.length?답.slice(0,20).map((r,n)=>`<div role="option" id="mo${n}" data-id="${esc(r.id)}" aria-selected="false">${ico(cls(r),22)}<span><b>${esc(r.이름)}</b><small>${[esc(r.시도)+시군(r),r.지도표시?'':말('위치 미확인','location unknown','位置不明')].filter(Boolean).join(' · ')}</small></span></div>`).join('')+(답.length>20?`<div role="option" id="mo20" class="al" aria-selected="false">${말(`목록에서 모두 보기 · ${곳글(답.length)}`,`See all ${곳글(답.length)} in the list`,`一覧ですべて見る · ${곳글(답.length)}`)}</div>`:''):`<p>${말('찾는 유적이 없습니다. 이름의 일부만 적어 보세요.','No places found. Try part of a name.','見つかりません。名前の一部で試してください。')}</p>`;
 답칸.hidden=false;답칸.scrollTop=0;찾칸.classList.add('on');글칸.setAttribute('aria-expanded','true');답높이();if(!답덮)답덮=덮기(()=>{답덮=null;답접기()})}
const 답접기=()=>{답칸.hidden=true;찾칸.classList.remove('on');글칸.setAttribute('aria-expanded','false');글칸.removeAttribute('aria-activedescendant')},답닫기=()=>{if(답덮)답덮.닫기();else 답접기()};
function 답고름(e){if(e.classList.contains('al')){const t=글칸.value;비움();$('#q').value=t;draw();$('#t2').click();box().scrollTop=0;return}const id=e.dataset.id,r=by[id];글칸.value='';빼기.hidden=true;글칸.blur();덮=null;답덮=null;답접기();다음층=r.지도표시?1:2;show(id,true)}
const 비움=()=>{글칸.value='';빼기.hidden=true;답닫기()};
글칸.oninput=()=>{clearTimeout(답그리기.t);답그리기.t=setTimeout(답그리기,90)};글칸.onfocus=()=>{if(글칸.value.trim())답그리기()};빼기.onclick=()=>{비움();글칸.focus()};
글칸.onkeydown=e=>{if(e.isComposing)return;const 줄=[...답칸.querySelectorAll('[role=option]')];if(e.key=='Escape'){e.preventDefault();e.stopPropagation();비움();return}if(e.key=='Enter'){e.preventDefault();clearTimeout(답그리기.t);답그리기();const z=[...답칸.querySelectorAll('[role=option]')],x=z[Math.max(0,짚)];if(x)답고름(x);return}
 if(e.key!='ArrowDown'&&e.key!='ArrowUp'||!줄.length)return;e.preventDefault();짚=Math.max(0,Math.min(줄.length-1,짚+(e.key=='ArrowDown'?1:-1)));줄.forEach((o,n)=>o.setAttribute('aria-selected',n==짚));글칸.setAttribute('aria-activedescendant',줄[짚].id);줄[짚].scrollIntoView({block:'nearest'})};
답칸.addEventListener('click',e=>{const o=e.target.closest('[role=option]');if(o)답고름(o)});답칸.addEventListener('touchmove',()=>글칸.blur(),{passive:true});
$('#map').addEventListener('pointerdown',()=>{if(!답칸.hidden)답닫기();글칸.blur()},true);window.visualViewport?.addEventListener('resize',()=>답칸.hidden||답높이());
// 검색창과 「표시 설명」이 한 줄에 나란히 놓인다. 표시 설명의 폭은 말마다 달라 잰다
const 폭맞춤=()=>{const b=$('#leg').classList.contains('shut')&&네모('#leg');if(b)판틀.style.setProperty('--lw',Math.ceil(b.width)+8+'px')};new ResizeObserver(폭맞춤).observe($('#leg'));폭맞춤();
// 고른 유적이 지금 걸린 필터에 없으면 지도에 그림이 없다. 그때만 그 자리에 그림을 얹는다(목록과 표시 수는 그대로)
const 얹=만들('div','ovi');얹.setAttribute('aria-hidden','true');$('#map').append(얹);
const 얹기=()=>{const r=cur&&!카.hidden&&ready&&by[cur];if(!r||!r.지도표시||window.__shown.includes(cur)||map.getZoom()<9.5){얹.hidden=true;return}const n=Math.round(px(무리(cls(r)),r._s,map.getZoom())*28/24),p=__mid(cur);if(얹.dataset.k!=cur+n){얹.dataset.k=cur+n;얹.innerHTML=ico(cls(r),n)}얹.style.transform=`translate(${p.x-n/2}px,${p.y-n/2}px)`;얹.hidden=false};얹.hidden=true;
map?.on('move',얹기);const 본mark=mark;mark=()=>{본mark();얹기()};const 본draw9b=draw;draw=k=>{본draw9b(k);얹기()};

// ════ 10_테마여백 ════

// ════ 11_겹친표시 ════
// ── 겹친 표시 고르기 ── 누른 자리에 표시가 여럿 겹쳐 있으면 이름과 종류를 적은 작은 목록을 띄운다. 하나뿐이면 지금처럼 바로 연다. 숫자로 묶지 않고, 전국이 보이는 거리에서는 지금처럼 확대가 먼저다
let 겹판=null,겹앞=null;const 겹닫기=되돌=>{if(!겹판)return;겹판.remove();겹판=null;if(되돌)map.getCanvas().focus({preventScroll:true})};
window.plPick=(f,p)=>{const ids=[...new Set(f.map(x=>x.properties.id))];if(덮&&겹판)덮.닫기();if(ids.length<2)return false;
 겹판=만들('div','ov',`<div class="oh"><b id="ovh">${말(`여기에 ${곳글(ids.length)}`,`${ids.length} places here`,`ここに${곳글(ids.length)}`)}</b><button type="button" class="ox" aria-label="${말('닫기','Close','閉じる')}">×</button></div><div class="ol">${ids.map(i=>`<button type="button" data-id="${esc(i)}">${ico(cls(by[i]),22)}<span><b>${esc(by[i].이름)}</b><small>${esc(NAME[cls(by[i])])}</small></span></button>`).join('')}</div>`);겹판.setAttribute('role','dialog');겹판.setAttribute('aria-labelledby','ovh');판틀.append(겹판);
 const m=$('#map'),W=판틀.clientWidth,x=m.offsetLeft+p.x,y=m.offsetTop+p.y,위끝=폰()?(네모('#mq .mr')?.bottom||0)-판틀.getBoundingClientRect().top+6:46,밑끝=폰()&&!카.hidden?판틀.clientHeight-높이값(층)-8:m.offsetTop+m.clientHeight-8,오=폰()||카.hidden?W-12:카.offsetLeft-10;
 겹판.style.maxHeight=Math.max(150,Math.min(330,밑끝-위끝))+'px';const w=겹판.offsetWidth,h=겹판.offsetHeight;겹판.style.left=Math.max(12,Math.min(오-w,x-w/2))+'px';겹판.style.top=Math.max(위끝,Math.min(밑끝-h,y+20+h<밑끝?y+20:y-20-h))+'px';
 const 내덮=덮기(()=>겹닫기(false)),닫=()=>{if(덮==내덮)내덮.닫기()};겹판.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(!b.dataset.id)return 닫();const id=b.dataset.id;덮=null;겹닫기(false);show(id,false);보이게()};
 겹판.onkeydown=e=>{const z=[...겹판.querySelectorAll('.ol button')],n=z.indexOf(document.activeElement);if(e.key=='Escape'){e.preventDefault();e.stopPropagation();닫();map.getCanvas().focus({preventScroll:true})}else if(e.key=='ArrowDown'||e.key=='ArrowUp'){e.preventDefault();z[Math.max(0,Math.min(z.length-1,n+(e.key=='ArrowDown'?1:-1)))].focus()}};
 겹판.querySelector('.ol button').focus({preventScroll:true});return true};
map?.on('movestart',()=>{if(겹판&&덮)덮.닫기()});addEventListener('pointerdown',e=>{if(겹판&&덮&&!겹판.contains(e.target)&&!e.target.closest?.('#map'))덮.닫기()},true);map?.on('click',e=>{if(겹판&&겹판.dataset.t&&e.originalEvent.timeStamp!=겹판.dataset.t&&덮)덮.닫기();if(겹판)겹판.dataset.t=e.originalEvent.timeStamp});

// ════ 12_목록과지도 ════
// ── 넓은 화면: 목록과 지도 잇기 ── 목록에 마우스를 올리거나 글쇠로 가면 지도에서 그 표시가 도드라진다. 지도는 움직이지 않고, 떼면 되돌아온다. 지도 화면 밖 유적이면 아무것도 하지 않는다. 휴대폰에는 없다
const 도드=만들('div','hv');도드.hidden=true;도드.setAttribute('aria-hidden','true');$('#map').append(도드);let 도드곳='';
const 도드라짐=id=>{const r=id&&by[id];도드곳='';도드.hidden=true;if(!r||폰()||!ready||!r.지도표시)return;const m=map.getContainer(),p=__mid(id);if(p.x<0||p.y<0||p.x>m.clientWidth||p.y>m.clientHeight)return;도드곳=id;const 큰=Math.round(Math.max(30,px(무리(cls(r)),r._s,map.getZoom())*28/24*1.3));도드.innerHTML=ico(cls(r),큰);도드.style.setProperty('--c',r.구분=='절터'?TEAL:RED);도드.style.transform=`translate(${p.x}px,${p.y}px)`;도드.hidden=false};
const 줄유적=e=>e.target.closest?.('#list li[data-id]')?.dataset.id;
$('#list').addEventListener('pointerover',e=>{if(e.pointerType=='touch')return;const i=줄유적(e);if(i!=도드곳)도드라짐(i)});$('#list').addEventListener('pointerleave',()=>도드라짐(''));
$('#list').addEventListener('focusin',e=>{if(e.target.matches(':focus-visible'))도드라짐(줄유적(e))});$('#list').addEventListener('focusout',()=>도드라짐(''));
map?.on('move',()=>도드곳&&도드라짐(도드곳));const 본draw12=draw;draw=k=>{본draw12(k);도드라짐('')};

})();
