// 지도 화면에 더하는 기능: 내 주변, 지정·층수·첫걸음 거르기, 길찾기 단추, 유적 페이지 링크.
// app-1.js·app-2.js 바로 뒤에 읽힌다. 원래 코드는 고치지 않고 hit·draw·show·결그리기·고른것 다섯 함수를 감싼다.
{
const 지정칸=r=>r.지정=='비지정'?'비지정':/^(국보|보물|사적)$/.test(r.지정)?r.지정:(r.지정.match(/유형문화유산|기념물|문화유산자료/)||['그 밖의 지정'])[0];
// 층수: 지금 온전히 셀 수 있는 탑만 그 층수로 묶는다. 층이 없어져 원래 모습이 다르거나 세기 어려우면 x, 적힌 것이 없으면 n
const 층칸=r=>{if(r.구분!='탑')return'';const s=r.층수;if(!s)return'n';const m=s.match(/^(?:8각 |육각, )?(\d+)층(?!\s*남음|까지|만|\s*(?:몸돌|지붕돌|위로|정도|가운데))/);if(!m||/원래|불분명|분명하지|보임|무너진/.test(s))return'x';const n=+m[1];return n>=10?'10':[3,5,7,9].includes(n)?String(n):'x'};
const 첫=new Set(["T-11-0000090000000-34","T-11-0000110000000-35","GJ-T003","T-11-0000770000000-37","GJ-T008","GJ-T009","GJ-T005","GJ-T004","GJ-T006","GJ-T010","GJ-T001","GJ-T002","T-11-0000990000000-11","T-11-0000990000000-11-2","T-11-0000340000000-38","GJ-T025","GJ-T026","GJ-T007","T-11-0000350000000-36","T-11-0000100000000-35","T-12-0002230000000-51","T-11-0000160000000-37","T-12-0001890000000-37","T-11-0001870000000-37","T-12-0004590000000-33","T-11-0003320000000-51","T-11-0001300000000-37","GJ-T015","GJ-T014","T-12-0002260000000-31","T-12-0002250000000-31","T-12-0000370000000-35","T-12-0000370000000-35-2","T-11-0000440000000-36","T-11-0000440000000-36-2","T-12-0004440000000-51","GJ-T019","T-12-0002470000000-22","T-11-0002890000000-35","T-12-0001840000000-34","T-12-0002980000000-36","T-11-0000480000100-51","T-12-0000870000000-51","T-11-0003530000000-37","T-12-0000940000000-33","T-12-0000270000000-35","T-12-0007960000000-36","T-12-0007980000000-36","T-11-0001000000000-11","T-11-0000860000000-11","T-11-0000020000000-11","T-12-0004990000000-51","S-\uacbd\uae30\uc591\uc8fc008","S-\uacbd\uae30\uc5ec\uc8fc004","S-\uacbd\uae30\ud30c\uc8fc009","S-\uacbd\uae30\ud558\ub0a8003","S-\uacbd\uae30\uc548\uc131011","S-\uacbd\uae30\uc6a9\uc778018","S-\uc778\ucc9c\uac15\ud654017","S-\uac15\uc6d0\uc6d0\uc8fc002","S-\uac15\uc6d0\uc6d0\uc8fc011","S-\uac15\uc6d0\uac15\ub989002","S-\uac15\uc6d0\uac15\ub989008","S-\uac15\uc6d0\uc591\uc591004","S-\uac15\uc6d0\ud64d\ucc9c003","S-\ucda9\ubd81\ucda9\uc8fc008","S-\ucda9\ubd81\ucda9\uc8fc015","S-\ucda9\ubd81\uccad\uc8fc048","S-\ucda9\ubd81\ucda9\uc8fc033","S-\ucda9\ub0a8\ubd80\uc5ec040","S-\ucda9\ub0a8\ubd80\uc5ec011","S-\ucda9\ub0a8\ubd80\uc5ec033","S-\ucda9\ub0a8\ubcf4\ub839013","S-\ucda9\ub0a8\uc11c\uc0b0012","S-\ucda9\ub0a8\uc608\uc0b0001","S-\uc804\ubd81\uc775\uc0b0007","S-\uc804\ubd81\uc775\uc0b0013","S-\uc804\ubd81\uc775\uc0b0016","S-\uc804\ubd81\ub0a8\uc6d0017","S-\uc804\ubd81\uc784\uc2e4025","S-\uc804\ub0a8\uac15\uc9c4014","S-\uc804\ub0a8\uad11\uc591018","S-\uc804\ub0a8\uc601\uc554016","GJ-S004","GJ-S163","GJ-S098","GJ-S154","GJ-S236","GJ-S243","GJ-S242","GJ-S222","GJ-S018","GJ-S241","GJ-S221","GJ-S103","GJ-S175","S-\uacbd\ubd81\ud3ec\ud56d015","S-\uacbd\ubd81\uc131\uc8fc009","S-\uacbd\ubd81\uc758\uc131009","S-\uacbd\ub0a8\ud569\ucc9c025","S-\uacbd\ub0a8\uc758\ub839002","S-\uc6b8\uc0b0\uc6b8\uc8fc001"]);
for(const r of L){r._d=지정칸(r);r._f=층칸(r);r._1=첫.has(r.id)?'1':''}
// 거르기 두 칸(지정·층수): 지도의 여럿 고르기(고름칸·단추들·고른·바꾸기·판펴기)에 칸만 더한다. 고르는 목록, 고른 조건, 모두 지우기는 지도 것이 그대로 맡는다
const 선택={fd:['_d',[['국보','국보'],['보물','보물'],['사적','사적'],['유형문화유산','시도 유형문화유산'],['기념물','시도 기념물'],['문화유산자료','시도 문화유산자료'],['그 밖의 지정','그 밖의 지정'],['비지정','지정 안 됨']]],
 fs:['_f',[['3','3층'],['5','5층'],['7','7층'],['9','9층'],['10','10층 이상'],['x','그 밖이거나 일부만 남음'],['n','층수 기록 없음']]],
 ff:['_1',[['1','추천 첫걸음']]]},더한칸=Object.keys(선택).filter(i=>$('#'+i));
for(const i of 더한칸){const s=$('#'+i),[k,목]=선택[i];s.innerHTML='<option value="">전체</option>'+목.map(([v,t])=>[v,t,L.filter(r=>r.지도표시&&r[k]==v).length]).filter(x=>x[2]).map(([v,t,n])=>`<option value="${v}">${t} (${n.toLocaleString()})</option>`).join('');
 s.addEventListener('change',()=>draw());고름칸.push(i);const b=단추들[i]=document.createElement('button');if(i=='ff'){b.innerHTML='<span></span><i></i>';$('#fo').onchange=()=>바꾸기('ff','1');continue} // 첫걸음은 고를 것이 하나라 목록 대신 네모 칸으로 켜고 끈다
 b.type='button';b.className='sel';b.dataset.f=i;b.setAttribute('aria-haspopup','dialog');b.setAttribute('aria-expanded','false');b.innerHTML='<span></span><i></i>';s.tabIndex=-1;s.setAttribute('aria-hidden','true');const w=document.createElement('span');w.className='selw';s.replaceWith(w);w.append(b,s);
 b.onclick=e=>{e.preventDefault();판칸==i?판접기(true):판펴기(i)};b.onkeydown=e=>{if(e.key=='ArrowDown'||e.key=='ArrowUp'){e.preventDefault();판펴기(i)}}}
let 나=null;
const 본hit=hit;hit=r=>더한칸.every(i=>{const a=고른(i);return!a||a.includes(r[선택[i][0]])})&&본hit(r);
const 잰=(r,a=나)=>{const f=Math.PI/180,u=Math.sin((r.위도-a.lat)*f/2)**2+Math.cos(a.lat*f)*Math.cos(r.위도*f)*Math.sin((r.경도-a.lon)*f/2)**2;return 12742000*Math.asin(Math.sqrt(u))};
const 미=m=>m<1000?Math.round(m/10)*10+'m':m<10000?(m/1000).toFixed(1)+'km':Math.round(m/1000).toLocaleString()+'km';
const 본draw=draw;draw=keep=>{const 위=box().scrollTop,수=drawn;본draw(keep);if(!나)return;
 for(const r of shown)r._m=r.지도표시?잰(r):1/0;shown=[...shown].sort((a,b)=>a._m-b._m);if(!shown.length)return;$('#list').innerHTML='';drawn=0;more(keep===true?Math.max(60,수):60);if(keep===true)box().scrollTop=위};
window.__draw=()=>drawn;
new MutationObserver(()=>{for(const li of document.querySelectorAll('#list li[data-id]:not([data-f])')){li.dataset.f=1;if(첫.has(li.dataset.id))li.querySelector('.m').insertAdjacentHTML('beforeend',' <span class="fm">첫걸음</span>')}if(나)for(const li of document.querySelectorAll('#list li[data-id]:not([data-m])')){li.dataset.m=1;const r=by[li.dataset.id];if(r._m<1/0){const s=document.createElement('b');s.className='dist';s.textContent='약 '+미(r._m);li.querySelector('.m').append(' · ',s)}}}).observe($('#list'),{childList:true});
const 본결=결그리기;결그리기=()=>{본결();if($('#fo'))$('#fo').checked=!!고른('ff');const n=더한칸.reduce((n,i)=>i=='ff'?n:n+(고른(i)?.length||0),0);if(n)$('#fnum').textContent=(+$('#fnum').textContent||0)+n};
$('#reset').addEventListener('click',()=>{for(const i of 더한칸)$('#'+i).value='';끄기(false)},true);
// ── 내 주변: 내 위치 단추나 「다시 재기」를 누를 때마다 위치를 한 번만 읽어, 목록을 가까운 차례로 다시 놓는다. 스스로 읽거나 따라가며 읽지 않는다.
// 좌표는 이 변수에만 있고 저장·전송하지 않는다. 위치를 쓴 뒤에는 window.내위치씀 을 세워 back.js 가 지도 가운데를 적지 않게 한다
const 줄=document.createElement('div');줄.id='nearbar';줄.hidden=true;줄.setAttribute('role','status');$('#list').before(줄);
const 띠줄=document.createElement('button');띠줄.id='nearhint';띠줄.type='button';띠줄.hidden=true;$('#wrap').append(띠줄);
let 최근=null,기다림=false,어긋=0;
const 단=map?._controls?.find(c=>c instanceof maplibregl.GeolocateControl);
const 끄기=다시=>{나=최근=null;기다림=false;단?._updateMarker();줄.hidden=띠줄.hidden=true;if(다시)draw()};
const 가까이=()=>{const a=shown.filter(r=>r.지도표시).slice(0,5);if(!a.length||!나)return;const x=[나.lon,...a.map(r=>r.경도)],y=[나.lat,...a.map(r=>r.위도)];__map.fitBounds([[Math.min(...x),Math.min(...y)],[Math.max(...x),Math.max(...y)]],{padding:innerWidth<=820?{top:120,bottom:50,left:50,right:50}:110,maxZoom:14,duration:0})};
const 놓기=()=>{나=최근;draw();줄.innerHTML=`<p><b>내 위치에서 가까운 차례입니다.</b> ${어긋>500?`지금 위치는 약 ${미(어긋)}까지 어긋날 수 있습니다. `:''}직선거리이고, 어림한 위치의 유적은 다를 수 있습니다. 내 위치는 누를 때 한 번만 읽고, 저장하거나 이 사이트의 서버로 보내지 않습니다. 다만 둘레 지도 그림을 OpenFreeMap에서 받아 오므로 그곳은 대략 어느 둘레를 보는지 알 수 있습니다.</p><button type="button" class="txt" data-n="map">지도에서 보기</button><button type="button" class="txt" data-n="again">다시 재기</button><button type="button" class="txt" data-n="off">끄기</button>`;줄.hidden=false;
 const r=shown.find(r=>r.지도표시);띠줄.hidden=!r;if(r)띠줄.innerHTML=`<span>가장 가까운 곳 <b>${esc(r.이름)}</b> 약 ${미(r._m)}</span><u>가까운 차례로 보기</u>`;box().scrollTop=0};
띠줄.onclick=()=>{$('#t2').click();$('#side').scrollTop=0};
줄.onclick=e=>{const k=e.target.dataset?.n;if(k=='off')끄기(true);else if(k=='again'){기다림=true;단?.trigger()}else if(k=='map'){$('#t1').click();setTimeout(가까이,60)}};
if(단){
 document.addEventListener('click',e=>{if(!e.target.closest('.maplibregl-ctrl-geolocate'))return;기다림=true},true);
 단.on('geolocate',p=>{window.내위치씀=true;최근={lat:p.coords.latitude,lon:p.coords.longitude};어긋=p.coords.accuracy;if(기다림){기다림=false;놓기()}});
 단.on('error',x=>{기다림=false;note(x.code==1?'위치를 쓰지 못하게 되어 있습니다. 브라우저 설정에서 위치를 허용하거나 지역을 골라 찾아 주세요.':x.code==3?'위치를 읽는 데 시간이 너무 걸립니다. 하늘이 트인 곳에서 다시 눌러 주세요.':'지금 위치를 알 수 없습니다. 잠시 뒤 다시 눌러 주세요.')})}
// ── 카드: 지도 단추 넷을 「길찾기」 하나로 묶고, 위키정보와 유적 페이지 단추를 더한다. 구글·네이버 주소는 지도의 go2·at 이 만든 것 그대로 ──
let 길받;const 길받기=()=>{if(길받)return;const s=길받=document.createElement('script');s.src=lt.u(BASE+'app/road.js');s.onload=()=>{길받=null;if(window.길찾기&&cur&&!$('#card').hidden)show(cur)};s.onerror=()=>{길받=null;s.remove()};document.body.append(s)};const 꾸밈=()=>{if(!window.길찾기)return 길받기();const c=$('#card'),r=by[cur],b=c.querySelector('.btns');if(r&&첫.has(r.id)&&!c.querySelector('.fm'))c.querySelector('.meta')?.insertAdjacentHTML('beforeend',' <span class="fm">첫걸음</span>');if(!r||!b||c.querySelector('#gr,#wk'))return;const 쪽=window.유적쪽?.[r.id];
 for(const a of b.querySelectorAll('a[href*="google.com/maps"],a[href*="map.naver.com"]'))a.remove();c.querySelector('.alt')?.remove();
 const 줄=(t,x)=>`<div class="go"><b>${t}</b><span>${x}</span></div>`,안=(r.지도표시?줄('길 안내',길찾기.안내(r)):'')+(r.찾는말?줄('이름으로 찾기',go2(r.찾는말,' 지도','이름으로 찾기')):'')+(r.지도표시?줄('위치로 보기',go2(at(r),' 지도','위치로 보기')):'')+(r.절말?줄('절 이름으로 찾기',go2(r.절말,' 지도','절 이름으로 찾기')):'');
 const 적힘=/대략의 위치만/.test(c.textContent),알=!r.지도표시?'정확한 자리를 몰라 이름으로만 찾습니다. 다른 곳이 나올 수 있습니다.':r.위치정확도!='정확'?(r.위치정확도=='흐림'?적힘?'':'훼손을 막으려고 대략의 위치만 보입니다. ':'어림한 위치라 ')+'길찾기가 끝나는 곳이 실제 자리와 다를 수 있습니다.':'';
 // 자리를 모른다는 안내는 길찾기 안으로 옮겼으니 밖의 같은 줄은 뺀다. 옮긴 유물의 지금 주소는 밖에 둔다
 if(!r.지도표시&&안)for(const p of c.querySelectorAll(':scope>p.nt')){if(!/정확한 자리를 몰라/.test(p.textContent))continue;if(r.원래자리)p.textContent='지금 있는 곳: '+r.주소;else p.remove()}
 b.insertAdjacentHTML('beforeend',(안?길찾기.펼침('gr',길찾기.그림.길,'길찾기',안+(알?`<p class="nt">${알}</p>`:'')):'')+길찾기.위키('wk',lt.위키(r),esc)+(쪽?`<a class="b" id="pg" href="${BASE}place/${쪽}.html">심층 정보</a>`:''));길찾기.보이기(b);lt.위키칸(c)};
const 본show=show;show=(...a)=>{본show(...a);꾸밈()};if(cur)꾸밈();
draw();
}
