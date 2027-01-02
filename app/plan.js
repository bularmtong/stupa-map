(()=>{
const 말=(...a)=>a[{ko:0,en:1,ja:2}[document.documentElement.lang]??0]??a[0],폰=()=>innerWidth<=820,카=$('#card'),판틀=$('#wrap'),곳글=n=>말(`${n.toLocaleString()}곳`,`${n.toLocaleString()} ${n==1?'place':'places'}`,`${n.toLocaleString()}か所`);
const 네모=q=>{const e=typeof q=='string'?$(q):q;if(!e||e.checkVisibility?.({visibilityProperty:true})===false)return null;const b=e.getBoundingClientRect();return b.width?b:null},만들=(꼴,id,html='')=>{const e=document.createElement(꼴);if(id)e.id=id;if(꼴=='button')e.type='button';e.innerHTML=html;return e};
let 층=0,덮=null;
const 깊이=()=>폰()?(카.hidden||document.body.classList.contains('listing')?0:층)+(덮?1:0):0;
let 상태=history.state,주소=location.href,가는중=0,손댐=!!navigator.userActivation?.hasBeenActive;
const 원래쌓기=history.pushState.bind(history),원래바꾸기=history.replaceState.bind(history),남의창=s=>!!(s&&(s.답사||s.방명록));
history.pushState=(s,...a)=>{원래쌓기(s,...a);상태=s;주소=location.href};history.replaceState=(s,...a)=>{원래바꾸기(s,...a);상태=s;주소=location.href};
const 적을것=n=>({층:n,곳:카.hidden?null:cur});
function 기록맞춤(){if(가는중||남의창(상태))return;const 있=상태?.층||0,할=깊이();
if(할>있){if(!손댐)return;for(let n=있+1;n<=할;n++)history.pushState(적을것(n),'')}
else if(할<있){가는중=setTimeout(()=>{가는중=0},900);history.go(할-있)}
else if(할&&상태.곳!=적을것(할).곳)history.replaceState(적을것(할),'')}
for(const t of['click','keydown','touchend'])addEventListener(t,()=>{if(!손댐){손댐=true;setTimeout(기록맞춤)}},true);
addEventListener('popstate',e=>{const 앞=상태;상태=e.state;if(남의창(앞)){주소=location.href;return 기록맞춤()}
if(가는중){clearTimeout(가는중);가는중=0;if(location.href!=주소)history.replaceState(상태,'',주소);return 기록맞춤()}
주소=location.href;if(!폰()||남의창(상태))return;const n=상태?.층||0;
if(!깊이()){if(n&&by[상태.곳]){다음층=Math.min(3,n);show(상태.곳,false)}return}
if(덮&&깊이()>n)덮.닫기();if(!카.hidden&&층!=n&&!덮){if(n)높이로(Math.min(3,n));else $('#x').click()}});
let 다음층=0;const 덮기=닫기=>{덮={닫기:()=>{덮=null;닫기();기록맞춤()}};기록맞춤();return 덮};
new MutationObserver(()=>기록맞춤()).observe(document.body,{attributes:true,attributeFilter:['class']});
setTimeout(()=>{if(!깊이()&&상태?.층)기록맞춤()},1000);
const 손잡=만들('div','sh','<button type="button" id="hd"><i></i></button>'),한줄=만들('p','one'),잡=손잡.firstChild;
const 높이값=n=>{const H=innerHeight,W=판틀.clientHeight;return Math.min(W,n==1?140:n==2?Math.round(H*.5):W)};
const 높이글=n=>말(['','작게','절반','전체'],['','small','half','full'],['','小','半分','全体'])[n];
function 높이로(n,맞=true){층=n;if(!폰()||카.hidden)return;카.dataset.h=n;카.style.height='';카.style.setProperty('--ch',높이값(n)+'px');판틀.style.setProperty('--ch',높이값(n)+'px');판틀.dataset.h=n;if(n==1)카.scrollTop=0;잡.setAttribute('aria-label',말(`카드 높이 바꾸기, 지금 ${높이글(n)}`,`Change card height, now ${높이글(n)}`,`カードの高さを変える、今は${높이글(n)}`));if(맞)보이게();기록맞춤()}
function 보이게(){if(!map||!ready||카.hidden||층>2||!by[cur]?.지도표시)return;const 옮=()=>{if(!폰()||카.hidden||층>2||!by[cur]?.지도표시)return;const m=$('#map').getBoundingClientRect(),p=__mid(cur),위=Math.max(0,(네모('#mq .mr')?.bottom||m.top)-m.top)+34,밑=판틀.getBoundingClientRect().bottom-높이값(층)-m.top-34;if(p.x<0||p.x>m.width||p.y<-60||p.y>m.height+60)return;const dx=p.x<34?p.x-60:p.x>m.width-34?p.x-m.width+60:0,dy=p.y>밑||p.y<위?p.y-(위+밑)/2:0;if(dx||dy)map.panBy([dx,dy],{duration:matchMedia('(prefers-reduced-motion:reduce)').matches?0:260})};
map.isMoving()?map.once('moveend',옮):옮()}
function 카드꾸밈(){const x=카.querySelector(':scope>#x')||$('#x');if(!x)return;if(x.parentNode!=손잡)손잡.querySelector('#x')?.remove();if(폰()){if(!손잡.isConnected||손잡.parentNode!=카)카.prepend(손잡);if(손잡.nextSibling!=x)손잡.after(x);if(!카.querySelector('#one')){한줄.textContent=by[cur]?.문장?.[0]||(by[cur]?.요약||'').match(/^.+?[.。!?](?=\s|$|[^\d\w])/)?.[0]||by[cur]?.요약||'';카.querySelector('h2').after(한줄)}}
else{if(손잡.isConnected)카.prepend(x);손잡.remove();한줄.remove();delete 카.dataset.h;delete 판틀.dataset.h;카.style.height=''}}
const 본show1=show;show=(id,...a)=>{const 열림=!카.hidden,앞층=층,받은=다음층;다음층=0;const 되=상태?.층&&상태.곳==id&&!열림&&!남의창(상태)?Math.min(3,상태.층):0;본show1(id,...a);if(카.hidden)return;카드꾸밈();if(!열림)층=0;높이로(받은||(a[1]?3:0)||되||(열림&&앞층==1?1:2))};
new MutationObserver(()=>{if(카.hidden){층=0;delete 판틀.dataset.h;카.style.height='';기록맞춤()}}).observe(카,{attributes:true,attributeFilter:['hidden']});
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
let 범=null,맞출=false,읽은=null,둔=0;const 목록=$('#list'),열림=()=>!폰()||document.body.classList.contains('listing');
const 안=r=>{if(!범){const b=map.getBounds();범=[b.getWest(),b.getEast(),b.getSouth(),b.getNorth()];queueMicrotask(()=>범=null)}return r.경도>=범[0]&&r.경도<=범[1]&&r._y>=범[2]&&r._y<=범[3]};
const 잘림=()=>!!map&&!맞출&&$('#nearbar')?.hidden!==false&&열림(),집글=()=>!!map&&!맞출&&$('#nearbar')?.hidden!==false&&집인가(),덜보임=()=>window.첫묶음&&map.getZoom()<(window.vw집줌??6.3)+.7;window.plCut=()=>잘림()&&!집인가();window.plArea=r=>!r.지도표시||안(r);
const 수줄=만들('p','pln');수줄.setAttribute('role','status');목록.before(수줄);
const 맞춤=a=>{a=a.filter(r=>r.지도표시);if(!map||!a.length)return;const x=a.map(r=>r.경도),y=a.map(r=>r._y);map.fitBounds([[Math.min(...x),Math.min(...y)],[Math.max(...x),Math.max(...y)]],{padding:폰()?{top:40,bottom:40,left:40,right:60}:window.vw여백?.()||70,maxZoom:12,duration:0})};
function 수표(목=볼줄()){const n=목.filter(r=>r.지도표시).length,t=!shown.length||!map||집글()||plCut()&&n==shown.filter(r=>r.지도표시).length?'':plCut()?덜보임()?말(`지금 지도 안에 <b>${곳글(n)}</b>, 확대하면 모두 보입니다`,`<b>${곳글(n)}</b> in this area. Zoom in to see all`,`この範囲に<b>${곳글(n)}</b>、拡大するとすべて表示`):말(`지금 지도에 보이는 <b>${곳글(n)}</b>`,`<b>${곳글(n)}</b> on the map`,`地図に見える<b>${곳글(n)}</b>`):맞출?수줄.innerHTML:말(`가까운 차례로 <b>${곳글(n)}</b>`,`<b>${곳글(n)}</b>, nearest first`,`近い順に<b>${곳글(n)}</b>`);if(수줄.innerHTML!=t)수줄.innerHTML=t;수줄.hidden=!t}
function 빈화면(){if(목록.querySelector('.pl0'))return;const n=shown.filter(r=>r.지도표시).length;목록.innerHTML=`<li class="none pl0"><p>${말('지금 지도에 보이는 유적이 없습니다.','Nothing in this part of the map.','いまの地図に見える遺跡はありません。')}</p><div class="nb"><button type="button" class="b"><span>${말(`맞는 ${곳글(n)} 모두 보기`,`Show all ${곳글(n)}`,`${곳글(n)}をすべて見る`)}</span></button></div></li>`;drawn=0;
목록.querySelector('.pl0 button').onclick=()=>{조건들().length?맞춤(shown):home()}}
const 줄들=()=>[...목록.children].filter(e=>e.dataset.id);
function 새로(){if(!shown.length||!열림())return;const 목=볼줄(),상=box(),위=상.scrollTop;수표(목);if(!목.length)return 빈화면();
const 천=상.getBoundingClientRect().top,앞=줄들();if(Math.abs(위-둔)>1){const e=위>0&&앞.find(e=>e.getBoundingClientRect().bottom>천+1);읽은=e?{i:e.dataset.id,y:e.getBoundingClientRect().top-천}:null}
const 고=cur&&앞.find(e=>e.dataset.id==cur),고y=고?고.getBoundingClientRect().top-천:-1,자리=new Map(목.map((r,n)=>[r.id,n]));let 닻=null;
if(읽은){if(자리.has(읽은.i))닻=읽은;else if(고&&고y>=0&&고y<상.clientHeight&&자리.has(cur))닻={i:cur,y:고y};else{const n=shown.findIndex(r=>r.id==읽은.i),r=n<0?null:shown.slice(n).find(r=>자리.has(r.id));닻={i:(r||목[목.length-1]).id,y:0}}}
const 할=목.slice(0,Math.max(60,닻?자리.get(닻.i)+40:0,Math.min(drawn,300)));if(할.length==앞.length&&앞.length==목록.children.length&&앞.every((e,n)=>e.dataset.id==할[n].id)){drawn=할.length;return}
const 둘=new Set(할.map(r=>r.id)),있=new Map();for(const e of [...목록.children])둘.has(e.dataset.id)?있.set(e.dataset.id,e):e.remove();
const 틀=document.createElement('ul');틀.innerHTML=할.filter(r=>!있.has(r.id)).map(item).join('');for(const e of [...틀.children])있.set(e.dataset.id,e);
let 곳=목록.firstChild;for(const r of 할){const e=있.get(r.id);e==곳?곳=곳.nextSibling:목록.insertBefore(e,곳)}drawn=할.length;
if(닻)상.scrollTop+=있.get(닻.i).getBoundingClientRect().top-천-닻.y;둔=상.scrollTop}
if(map){map.on('move',()=>{범=null});map.on('moveend',새로);map.on('resize',새로)}
const 본draw3=draw;draw=k=>{본draw3(k);if(k!==true){읽은=null;둔=box().scrollTop}const 목=볼줄();if(shown.length&&열림()&&!목.length)빈화면();수표(목)};
if(map){const 칸=map.getCanvasContainer();let 눌=null,끎=false;const 멀=e=>Math.hypot(e.clientX-눌[0],e.clientY-눌[1])>3,듣=(k,f)=>칸.addEventListener(k,f,true);
듣('mousedown',e=>{눌=[e.clientX,e.clientY];끎=false});듣('mousemove',e=>{if(눌&&e.buttons&&멀(e))끎=true});듣('click',e=>{if(눌&&e.detail&&(끎||멀(e)))e.stopImmediatePropagation();눌=null})}
{let 앞자리=null,맞은='',때=0;const 자=()=>map.getCenter().toArray().map(v=>v.toFixed(5))+'/'+map.getZoom().toFixed(3);
$('#q').addEventListener('input',()=>{if(!map||폰())return;clearTimeout(때);const 있=!!$('#q').value.trim();맞출=있;if(!있){if(앞자리&&맞은==자())map.jumpTo(앞자리);앞자리=null;return}
때=setTimeout(()=>{맞출=false;const a=shown.filter(r=>r.지도표시);if(a.length&&잘림()&&!a.every(안)){앞자리||={center:map.getCenter(),zoom:map.getZoom()};맞춤(a);맞은=자()}새로()},450)});
$('#reset').addEventListener('click',()=>{clearTimeout(때);맞출=false;앞자리=null},true)}
const 짧은=i=>{let h=2166136261,r='';for(const c of new TextEncoder().encode(i))h=Math.imul(h^c,16777619)>>>0;for(let k=0;k<7;k++){r=(h%36).toString(36)+r;h=Math.floor(h/36)}return r};
const 유적주소=id=>location.origin+location.pathname.replace(/index\.html$/,'')+(SUB||document.documentElement.lang!='ko'?'#'+encodeURIComponent(id):'s/'+짧은(id)),공유글=말('공유','Share','共有');
const 복사=async t=>{try{await navigator.clipboard.writeText(t);return true}catch{}const a=document.createElement('textarea');a.value=t;a.style.cssText='position:fixed;top:0;opacity:0';document.body.append(a);a.select();let 됨=false;try{됨=document.execCommand('copy')}catch{}a.remove();return 됨};
async function 공유하기(r){const url=유적주소(r.id),자료={title:r.이름,url};if(window.길찾기?.폰&&navigator.share&&(!navigator.canShare||navigator.canShare(자료)))try{return await navigator.share(자료)}catch(e){if(e.name=='AbortError')return}
note(await 복사(url)?말('유적 주소를 복사했습니다. 붙여 넣어 보내세요.','Link copied. Paste it anywhere to share.','リンクをコピーしました。貼り付けて送れます。'):말('복사하지 못했습니다. 이 주소를 길게 눌러 복사해 주세요: ','Could not copy. Please copy this link: ','コピーできませんでした。このリンクをコピーしてください: ')+url)}
function 공유붙임(){const r=by[cur];if(!r||카.hidden||카.querySelector('#sr'))return;const b=만들('button','sr',`<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 14.500V3.800M8 7.300l4-3.800 4 3.800M7 11H5.200v9.300h13.600V11H17"/></svg><span>${공유글}</span>`);b.setAttribute('aria-label',말(`${r.이름} 공유`,`Share ${r.이름}`,`${r.이름}を共有`));b.onclick=()=>공유하기(r);카.prepend(b);자리봄.observe(b);requestAnimationFrame(공유자리)}
const 공유자리=()=>{const b=카.querySelector('#sr'),v=카.querySelector('#vs-fav');if(b&&v&&!v.자리봄){v.자리봄=1;자리봄.observe(v)}if(!b||!v?.offsetWidth)return;const 오=카.clientWidth-v.offsetLeft+2;b.style.right=오+'px';const c=카.querySelector('.co');if(c)c.style.marginRight=오+b.offsetWidth-parseFloat(getComputedStyle(카).paddingRight)+4+'px'};const 자리봄=new ResizeObserver(공유자리);자리봄.observe(카);new MutationObserver(()=>{const v=카.querySelector('#vs-fav');if(v&&!v.자리봄)공유자리()}).observe(카,{childList:true,subtree:true});
const 본show5=show;show=(...a)=>{본show5(...a);공유붙임()};if(cur)공유붙임();
let 내자리=null;map?._controls?.find(c=>c instanceof maplibregl.GeolocateControl)?.on('geolocate',p=>{내자리=[p.coords.longitude,p.coords.latitude]});
const 거리=(a,r)=>{const f=Math.PI/180,u=Math.sin((r.위도-a[1])*f/2)**2+Math.cos(a[1]*f)*Math.cos(r.위도*f)*Math.sin((r.경도-a[0])*f/2)**2;return 12742000*Math.asin(Math.sqrt(u))};
const 셈=()=>{const 둠=[q,fk,fe,fa,fn,fc];q=$('#q').value.toLowerCase().trim().split(/\s+/).filter(Boolean);if(!q.length)q=null;[fk,fe,fa,fn,fc]=['fk','fe','fa','fn','fc'].map(고른);const n=L.filter(hit).filter(r=>(r.지도표시||별만(r)||q&&q.every(w=>r._nm.includes(w)))).length;[q,fk,fe,fa,fn,fc]=둠;return n};
function 조건들(){const 나=[],Q=$('#q').value.trim();if(Q)나.push([`「${Q}」`,()=>{const v=$('#q').value;$('#q').value='';return()=>$('#q').value=v},()=>{$('#q').value='';draw()}]);
for(const i of 고름칸){const a=고른(i);if(!a)continue;const s=$('#'+i),글=[...s.selectedOptions].map(고른글);나.push([i=='ff'?말('추천 첫걸음'):글.length>2?`${글[0]} ${말(`외 ${글.length-1}`,`+${글.length-1}`,`ほか${글.length-1}`)}`:글.join(', '),()=>{const o=[...s.selectedOptions];for(const x of o)x.selected=false;return()=>{for(const x of o)x.selected=true}},()=>{for(const x of s.options)x.selected=false;s.dispatchEvent(new Event('change',{bubbles:true}))}])}
const v=$('#fv');if(v?.checked)나.push([말('즐겨찾기','Favorites','お気に入り'),()=>{v.checked=false;return()=>v.checked=true},()=>v.click()]);
const 답=$('#ds');if(답?.checked)나.push([말('답사 지역','With reviews','感想あり'),()=>{답.checked=false;return()=>답.checked=true},()=>답.click()]);return 나}
function 가까운(){let 곳=null,잰=false;if(내자리&&!$('#nearbar').hidden){곳=내자리;잰=true}else if(fa){const a=L.filter(r=>r.지도표시&&fa.includes(r.시도));if(a.length)곳=[a.reduce((s,r)=>s+r.경도,0)/a.length,a.reduce((s,r)=>s+r.위도,0)/a.length]}else if(map&&map.getZoom()>=8.5){const c=map.getCenter();곳=[c.lng,c.lat]}
return 곳?[잰,L.filter(r=>r.지도표시&&r.칸!=4&&r.칸!=5).map(r=>[거리(곳,r),r]).sort((a,b)=>a[0]-b[0]).slice(0,5)]:null}
const 빈판=만들('div','no0');빈판.hidden=true;판틀.append(빈판);
function 없음그림(){const li=$('#list li.none');빈판.hidden=true;if(!li||shown.length)return;const 걸=조건들();if(!걸.length)return;
const 단=걸.map(([글,꺼],k)=>{const 되돌림=꺼(),n=셈();되돌림();return[n,`<button type="button" class="b" data-k="${k}"><span>${esc(글)} ${말('빼기','remove','を外す')}</span><small>${곳글(n)}</small></button>`]}).sort((a,b)=>b[0]-a[0]).map(x=>x[1]).join('')+(걸.length>1?`<button type="button" class="txt" data-k="all">${말('초기화','Reset','リセット')}</button>`:'');
const 누름=e=>{const k=e.target.closest('[data-k]')?.dataset.k;if(k==null)return;e.stopPropagation();if(k=='all')$('#reset').click();else 걸[+k][2]();(폰()&&!document.body.classList.contains('listing')?$('#mi'):$('#q')).blur()};
const 글=말('맞는 곳이 없습니다. 조건을 하나씩 빼 보세요.','No places match. Try removing a filter.','合う場所がありません。条件を一つずつ外してみてください。');li.querySelector('p').textContent=글;
li.insertAdjacentHTML('beforeend',`<div class="nb">${단}</div>`);li.onclick=누름;const 곁=가까운();
if(곁?.[1].length){for(const[m,r]of 곁[1])r._m=곁[0]?m:1/0;$('#list').insertAdjacentHTML('beforeend',`<li class="nh">${곁[0]?말('내 위치에서 가까운 다른 유적','Other places near you','現在地に近いほかの遺跡'):말('가까운 다른 유적','Other places nearby','近くのほかの遺跡')}</li>`+곁[1].map(x=>item(x[1])).join(''))}
빈판.innerHTML=`<p>${글}</p><div class="nb">${단}</div>`;빈판.onclick=누름;빈판.hidden=false;빈자리()}
function 빈자리(){if(빈판.hidden||!폰())return;const W=판틀.getBoundingClientRect();빈판.style.top=Math.max(12,...['#mq .mr','#mq .mc','#thb','#vs-only','#nearhint'].map(x=>네모(x)?.bottom).filter(Boolean).map(y=>y-W.top+6))+'px'}
const 본draw6=draw;draw=k=>{본draw6(k);없음그림()};new ResizeObserver(빈자리).observe($('#thb')||판틀);
const 큰곳=[...국보,...보물],먼저놓기=()=>{const G=['match',['get','id'],큰곳,true,false];
for(const l of['weak','hall','site','tap'])if(map.getLayer(l)){const k=map.getLayoutProperty(l,'symbol-sort-key');k[2]=['-',k[2],['case',G,5000,0]];map.setLayoutProperty(l,'symbol-sort-key',k)}
map.setLayoutProperty('dot','circle-sort-key',['+',map.getLayoutProperty('dot','circle-sort-key'),['case',G,5000,0]])};
if(map&&큰곳.length)map.__지도됨?먼저놓기():map.once('load',먼저놓기);
if(map){const 해=2024,자유=해==2016;let 켬=false,알림=false;const 글=()=>켬?말('위성 사진 끄기','Turn off satellite view','衛星写真を消す'):말('위성 사진 보기','Satellite view','衛星写真を見る');
const 단=만들('button','sat',`<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M12 3.500l8.500 4.500-8.500 4.500L3.500 8z"/><path d="M3.500 12l8.500 4.500 8.500-4.500M3.500 16l8.500 4.500 8.500-4.500"/></svg><span>${말('위성','Sat.','衛星')}</span>`);단.type='button';
const 옛=new Map,글씨=()=>{if(!ready)return;for(const l of map.getStyle().layers)if(l.type=='symbol'&&l.source!='eox'&&l['source-layer']&&map.getPaintProperty(l.id,'text-color')!==undefined){if(!옛.has(l.id))옛.set(l.id,['text-color','text-halo-color','text-halo-width'].map(k=>[k,map.getPaintProperty(l.id,k)]));for(const[k,v]of 켬?[['text-color','#fbfbfb'],['text-halo-color','rgba(18,24,18,.85)'],['text-halo-width',1.4]]:옛.get(l.id))map.setPaintProperty(l.id,k,v)}};
const 표=()=>{단.setAttribute('aria-pressed',켬);단.setAttribute('aria-label',글());단.title=글();$('#map').classList.toggle('sat',켬);글씨()};표();
map.addControl({onAdd(){const d=document.createElement('div');d.className='maplibregl-ctrl maplibregl-ctrl-group';d.append(단);return d},onRemove(){}},'top-left');
단.onclick=()=>{if(!ready)return;켬=!켬;
if(켬&&!map.getSource('eox')){map.addSource('eox',{type:'raster',tileSize:256,maxzoom:14,tiles:['https://tiles.maps.eox.at/wmts/1.0.0/s2cloudless'+(자유?'':'-'+해)+'_3857/default/g/{z}/{y}/{x}.jpg'],attribution:'<a href="https://cloudless.eox.at" target="_blank" rel="noopener">EOxCloudless</a> by EOX IT Services GmbH (Contains modified Copernicus Sentinel data '+해+') <a href="https://creativecommons.org/licenses/'+(자유?'by':'by-nc-sa')+'/4.0/" target="_blank" rel="noopener">CC '+(자유?'BY':'BY-NC-SA')+' 4.0</a>'});
const 앞=map.getStyle().layers.find(l=>l.id=='boundary_3'||l.type=='symbol'&&!/one_way/.test(l.id))?.id;map.addLayer({id:'eox',type:'raster',source:'eox',paint:{'raster-fade-duration':200,'raster-saturation':-.18,'raster-brightness-min':.05}},앞)}
else if(map.getLayer('eox'))map.setLayoutProperty('eox','visibility',켬?'visible':'none');
표();if(켬&&!알림){알림=true;(innerWidth>820&&window.vw알림?t=>vw알림(t,7000,1):note)(말(해+'년에 찍은 위성 사진입니다. 산과 들의 모양을 보는 용도이며 탑 하나하나는 보이지 않습니다.','Satellite images from '+해+'. They show the terrain, not individual pagodas.',해+'年の衛星写真です。山や野の地形を見るためのもので、塔の姿までは写りません。'))}};}
const 찾칸=만들('div','mq',`<div class="mr"><label class="mi"><svg width="19" height="19" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><circle cx="8.5" cy="8.5" r="6"/><path d="M13 13l4.600 4.600"/></svg><input id="mi" type="search" enterkeyhint="search" autocomplete="off" autocorrect="off" spellcheck="false" role="combobox" aria-expanded="false" aria-controls="ml" aria-autocomplete="list"></label><button type="button" id="mx" hidden>×</button></div><div class="mc" role="group"></div><div id="ml" role="listbox" hidden></div>`);판틀.append(찾칸);
const 글칸=찾칸.querySelector('#mi'),빼기=찾칸.querySelector('#mx'),줄칸=찾칸.querySelector('.mc'),답칸=찾칸.querySelector('#ml');글칸.placeholder=말('이름, 동네, 인물로 찾기','Name, place or person','名前、地名、人物');글칸.setAttribute('aria-label',말('지도에서 유적 찾기','Find a place on the map','地図で遺跡を探す'));답칸.setAttribute('aria-label',말('찾은 유적','Places found','見つかった遺跡'));빼기.setAttribute('aria-label',말('찾기 지우기','Clear search','検索を消す'));줄칸.setAttribute('aria-label',말('빠른 필터','Quick filters','クイックフィルター'));
const 칸켬=(i,v)=>v.every(x=>고른(i)?.includes(x)),칸바꿈=(i,v)=>{const s=$('#'+i),켬=!칸켬(i,v);for(const o of s.options)if(!o.value)o.selected=false;else if(v.includes(o.value))o.selected=켬;s.dispatchEvent(new Event('change',{bubbles:true}))};
const 빠른=[...(SUB?[[말('부처나 탑 돌이 있는 곳'),'fc',['v']],['사지','fn',['사지']],['절터','fn',['절터']]]:[[말('국보·보물','Treasures','国宝・宝物'),'fd',['국보','보물']],$('#fo')&&['추천 첫걸음','ff',['1']],[말('석탑','Pagodas','石塔'),'fk',['t']],[말('폐사지','Temple sites','廃寺址'),'fk',['절터']]]).filter(x=>x&&$('#'+x[1])),...($('#ft')?[[말('테마','Themes','テーマ'),'ft']]:[])];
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
const 폭맞춤=()=>{const b=$('#leg').classList.contains('shut')&&네모('#leg');if(b)판틀.style.setProperty('--lw',Math.ceil(b.width)+8+'px')};new ResizeObserver(폭맞춤).observe($('#leg'));폭맞춤();
const 얹=만들('div','ovi');얹.setAttribute('aria-hidden','true');$('#map').append(얹);
const 얹기=()=>{const r=cur&&!카.hidden&&ready&&by[cur];if(!r||!r.지도표시||window.__shown.includes(cur)||map.getZoom()<9.5){얹.hidden=true;return}const n=Math.round(px(무리(cls(r)),r._s,map.getZoom())*28/24),p=__mid(cur);if(얹.dataset.k!=cur+n){얹.dataset.k=cur+n;얹.innerHTML=ico(cls(r),n)}얹.style.transform=`translate(${p.x-n/2}px,${p.y-n/2}px)`;얹.hidden=false};얹.hidden=true;
map?.on('move',얹기);const 본mark=mark;mark=()=>{본mark();얹기()};const 본draw9b=draw;draw=k=>{본draw9b(k);얹기()};
let 겹판=null,겹앞=null;const 겹닫기=되돌=>{if(!겹판)return;겹판.remove();겹판=null;if(되돌)map.getCanvas().focus({preventScroll:true})};
window.plPick=(f,p)=>{const ids=[...new Set(f.map(x=>x.properties.id))];if(덮&&겹판)덮.닫기();if(ids.length<2)return false;
겹판=만들('div','ov',`<div class="oh"><b id="ovh">${말(`여기에 ${곳글(ids.length)}`,`${ids.length} places here`,`ここに${곳글(ids.length)}`)}</b><button type="button" class="ox" aria-label="${말('닫기','Close','閉じる')}">×</button></div><div class="ol">${ids.map(i=>`<button type="button" data-id="${esc(i)}">${ico(cls(by[i]),22)}<span><b>${esc(by[i].이름)}</b><small>${esc(NAME[cls(by[i])])}</small></span></button>`).join('')}</div>`);겹판.setAttribute('role','dialog');겹판.setAttribute('aria-labelledby','ovh');판틀.append(겹판);
const m=$('#map'),W=판틀.clientWidth,x=m.offsetLeft+p.x,y=m.offsetTop+p.y,위끝=폰()?(네모('#mq .mr')?.bottom||0)-판틀.getBoundingClientRect().top+6:46,밑끝=폰()&&!카.hidden?판틀.clientHeight-높이값(층)-8:m.offsetTop+m.clientHeight-8,오=폰()||카.hidden?W-12:카.offsetLeft-10;
겹판.style.maxHeight=Math.max(150,Math.min(330,밑끝-위끝))+'px';const w=겹판.offsetWidth,h=겹판.offsetHeight;겹판.style.left=Math.max(12,Math.min(오-w,x-w/2))+'px';겹판.style.top=Math.max(위끝,Math.min(밑끝-h,y+20+h<밑끝?y+20:y-20-h))+'px';
const 내덮=덮기(()=>겹닫기(false)),닫=()=>{if(덮==내덮)내덮.닫기()};겹판.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(!b.dataset.id)return 닫();const id=b.dataset.id;덮=null;겹닫기(false);show(id,false);보이게()};
겹판.onkeydown=e=>{const z=[...겹판.querySelectorAll('.ol button')],n=z.indexOf(document.activeElement);if(e.key=='Escape'){e.preventDefault();e.stopPropagation();닫();map.getCanvas().focus({preventScroll:true})}else if(e.key=='ArrowDown'||e.key=='ArrowUp'){e.preventDefault();z[Math.max(0,Math.min(z.length-1,n+(e.key=='ArrowDown'?1:-1)))].focus()}};
겹판.querySelector('.ol button').focus({preventScroll:true});return true};
map?.on('movestart',()=>{if(겹판&&덮)덮.닫기()});addEventListener('pointerdown',e=>{if(겹판&&덮&&!겹판.contains(e.target)&&!e.target.closest?.('#map'))덮.닫기()},true);map?.on('click',e=>{if(겹판&&겹판.dataset.t&&e.originalEvent.timeStamp!=겹판.dataset.t&&덮)덮.닫기();if(겹판)겹판.dataset.t=e.originalEvent.timeStamp});
const 도드=만들('div','hv');도드.hidden=true;도드.setAttribute('aria-hidden','true');$('#map').append(도드);let 도드곳='';
const 도드라짐=id=>{const r=id&&by[id];도드곳='';도드.hidden=true;if(!r||폰()||!ready||!r.지도표시)return;const m=map.getContainer(),p=__mid(id);if(p.x<0||p.y<0||p.x>m.clientWidth||p.y>m.clientHeight)return;도드곳=id;const 큰=Math.round(Math.max(30,px(무리(cls(r)),r._s,map.getZoom())*28/24*1.3));도드.innerHTML=ico(cls(r),큰);도드.style.setProperty('--c',r.구분=='절터'?TEAL:RED);도드.style.transform=`translate(${p.x}px,${p.y}px)`;도드.hidden=false};
const 줄유적=e=>e.target.closest?.('#list li[data-id]')?.dataset.id;
$('#list').addEventListener('pointerover',e=>{if(e.pointerType=='touch')return;const i=줄유적(e);if(i!=도드곳)도드라짐(i)});$('#list').addEventListener('pointerleave',()=>도드라짐(''));
$('#list').addEventListener('focusin',e=>{if(e.target.matches(':focus-visible'))도드라짐(줄유적(e))});$('#list').addEventListener('focusout',()=>도드라짐(''));
map?.on('move',()=>도드곳&&도드라짐(도드곳));const 본draw12=draw;draw=k=>{본draw12(k);도드라짐('')};
})();
