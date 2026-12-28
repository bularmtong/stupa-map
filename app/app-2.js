
const D=window.자료,SUB=D.권=="별책",L=D.목록;
for(const r of L){r.다른이름??=[];r.상세??=[];r.연결??=[];r.지도표시=r.위도!=null;r.현존상태??=""}
const by=Object.fromEntries(L.map(r=>[r.id,r]));const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const 국보=new Set(["A-경북-경주-187"]),보물=new Set(["S-충북제천010","S-경남함양021","S-경남창원007","A-충남-아산-059","A-경남-하동-013"]),꼴=r=>r.구분=='절터'?(r.부름=='사지'?'a':'b')+r.칸:r.종류=='탑재만 남음'?'j':'t',cls=r=>꼴(r)+(국보.has(r.id)?'g':보물.has(r.id)?'p':''),M=D.문구,칸=n=>M.칸[n-1].이름;
// 표시 모양: 지도·범례·목록·상세 창이 모두 이 그림을 쓴다. t=석탑, j=탑 돌만 남음, a1~a6=사지(이어진 원), b1~b6=절터(점선 원)
// 석탑: 넓고 얇은 지붕돌 세 장, 네모난 몸돌, 두 단 기단 / 사지·절터 그림과 멀리서 쓰는 단순한 그림(FAR)은 도구/웹재료/터아이콘.json. 1 보존 2 뚜렷 3 조금 4 안 보임 5 바뀜 6 현재 절
const TOP='M21.57 23.00L21.57 22.22L20.64 22.22L20.64 21.19L21.21 21.19L21.21 20.61L19.29 20.41L19.29 20.85L4.71 20.85L4.71 20.41L2.79 20.61L2.79 21.19L3.37 21.19L3.37 22.22L2.43 22.22L2.43 23.00ZM18.36 20.41L18.36 17.78L19.05 17.78L19.05 17.10L16.32 16.85L16.32 17.30L7.68 17.30L7.68 16.85L4.95 17.10L4.95 17.78L5.64 17.78L5.64 20.41ZM15.83 16.85L15.83 13.74L8.17 13.74L8.17 16.85ZM16.28 13.30L16.28 12.83L17.79 12.83L17.79 12.37L18.68 12.37L18.84 11.63L16.71 11.46L15.66 10.93L15.66 11.25L8.34 11.25L8.34 10.93L7.29 11.46L5.16 11.63L5.32 12.37L6.21 12.37L6.21 12.83L7.72 12.83L7.72 13.30ZM15.30 10.85L15.30 9.07L8.70 9.07L8.70 10.85ZM15.75 8.63L15.75 8.19L16.88 8.19L16.88 7.76L17.79 7.76L17.95 7.07L16.08 6.91L15.22 6.40L15.22 6.73L8.78 6.73L8.78 6.40L7.92 6.91L6.05 7.07L6.21 7.76L7.12 7.76L7.12 8.19L8.25 8.19L8.25 8.63ZM14.85 6.33L14.85 4.78L9.15 4.78L9.15 6.33ZM15.30 4.33L15.30 3.93L15.99 3.93L15.99 3.52L16.88 3.52L17.05 2.87L15.45 2.72L13.91 2.25L13.91 2.59L10.09 2.59L10.09 2.25L8.55 2.72L6.95 2.87L7.12 3.52L8.01 3.52L8.01 3.93L8.70 3.93L8.70 4.33ZM13.55 2.19L13.55 1.00L10.45 1.00L10.45 2.19Z',TOPs='M21.57 23.00L21.57 22.22L20.64 22.22L20.64 21.19L21.21 21.19L21.21 20.61L19.29 20.41L19.29 20.41L4.71 20.41L4.71 20.41L2.79 20.61L2.79 21.19L3.37 21.19L3.37 22.22L2.43 22.22L2.43 23.00ZM18.36 20.41L18.36 17.78L19.05 17.78L19.05 17.10L16.32 16.85L16.32 16.85L7.68 16.85L7.68 16.85L4.95 17.10L4.95 17.78L5.64 17.78L5.64 20.41ZM15.83 16.85L15.83 13.30L8.17 13.30L8.17 16.85ZM16.28 13.30L16.28 12.83L17.79 12.83L17.79 12.37L18.68 12.37L18.84 11.63L16.71 11.46L15.66 10.93L15.66 10.85L8.34 10.85L8.34 10.93L7.29 11.46L5.16 11.63L5.32 12.37L6.21 12.37L6.21 12.83L7.72 12.83L7.72 13.30ZM15.30 10.85L15.30 8.63L8.70 8.63L8.70 10.85ZM15.75 8.63L15.75 8.19L16.88 8.19L16.88 7.76L17.79 7.76L17.95 7.07L16.08 6.91L15.22 6.40L15.22 6.33L8.78 6.33L8.78 6.40L7.92 6.91L6.05 7.07L6.21 7.76L7.12 7.76L7.12 8.19L8.25 8.19L8.25 8.63ZM14.85 6.33L14.85 4.33L9.15 4.33L9.15 6.33ZM15.30 4.33L15.30 3.93L15.99 3.93L15.99 3.52L16.88 3.52L17.05 2.87L15.45 2.72L13.91 2.25L13.91 2.19L10.09 2.19L10.09 2.25L8.55 2.72L6.95 2.87L7.12 3.52L8.01 3.52L8.01 3.93L8.70 3.93L8.70 4.33ZM13.55 2.19L13.55 1.00L10.45 1.00L10.45 2.19Z';
const 먹='#2b2a27',돌='#857f74',국색='#7a3b2e',RED=먹,TEAL=먹,섞=(c,n)=>'#'+[1,3,5].map(i=>Math.round(parseInt(c.slice(i,i+2),16)*n+255*(1-n)).toString(16).padStart(2,'0')).join(''),물=(A,c)=>{const m=v=>!v||v=='none'||v=='#fff'?v:v=='#d3dde1'?섞(c,.24):v=='#e6ecee'?섞(c,.13):c;return A.map(([d,f,s,...w])=>[d,m(f),...(s?[m(s),...w]:[])])},GRAY='#55524c';
const ART={t:[[TOP,'#fff','#fff',3.4],[TOP,GRAY]],j:[[TOPs,'#fff','#fff',5.2],[TOPs,GRAY,GRAY,2.4],[TOPs,'#fff']],};
const NAME={t:'석탑',j:'탑 돌만 남음'};
const ico=(k,n,c='ic')=>`<svg class="${c}" width="${n}" height="${n}" viewBox="-2 -2 28 28" aria-hidden="true">${('tj'.includes(k[0])&&n<20?FAR:ART)[k].map(([d,f,s,w])=>`<path d="${d}" fill="${f||'none'}"${s?` stroke="${s}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`:''}/>`).join('')}</svg>`;
const paint=(k,A=ART)=>{const q=4,c=document.createElement('canvas');c.width=c.height=28*q;const x=c.getContext('2d');x.scale(q,q);x.translate(2,2);x.lineJoin=x.lineCap='round';for(const[d,f,s,w]of A[k]){const p=new Path2D(d);if(s){x.strokeStyle=s;x.lineWidth=w;}if(f){x.fillStyle=f;x.fill(p)}if(s)x.stroke(p)}return x.getImageData(0,0,28*q,28*q)};
const FAR={...M.그림.멀리,t:[[TOPs,'#fff','#fff',3.4],[TOPs,GRAY]],j:ART.j};Object.assign(ART,M.그림.가까이);for(const a of 'ab')M.칸.forEach((k,i)=>NAME[a+(i+1)]=(a=='a'?'사지':'절터')+', '+k.이름);const 급말=['국보','보물'];for(const k of Object.keys(NAME))for(const[g,c]of[['g',국색],['p',먹],['',돌]]){ART[k+g]=물(ART[k],c);FAR[k+g]=물(FAR[k],c);if(g)NAME[k+g]=NAME[k]}const 쓰는그림=new Set(L.map(cls));
// 화면에 보이는 크기(px): 확대 단계 10과 15 사이를 잇는다. 차례가 앞일수록 조금 크다
const SZ={t:[12.8,1.05,22.8,1.8],s:[12.8,1.05,22.8,1.8],w:[12.8,1.05,22.8,1.8]},무리=k=>ART[k]&&'tj'.includes(k[0])?'t':'45'.includes(k[1])?'w':'s',px=(k,s,z)=>{const[a,b,c,d]=SZ[k];if(z<10)return(a+b*s)*(.62+.38*Math.max(0,(z-6)/4));const t=Math.min(1,Math.max(0,(z-10)/5));return a+b*s+t*(c+d*s-a-b*s)};
const 시군=r=>r.시군구==r.시도+'시'?'시':' '+esc(r.시군구);
const kname=r=>r.구분=='절터'?r.부름+(r.종류=='절터(탑 있음)'?' · '+M.탑있음:r.종류=='절터(탑 돌 남음)'?' · '+M.탑돌남음:''):r.종류=='탑재만 남음'?M.석탑+' · 탑 돌만 남음':(r.종류.includes('석탑')?'':M.석탑+' · ')+r.종류;
const kinds=SUB?[['','전체'],...D.갈래.map(k=>['@'+k,k])]:[['','전체'],['탑','석탑 전체'],['석탑','석탑(보통 모양)'],['모전석탑','모전석탑(벽돌탑 모양)'],['전탑','전탑(벽돌탑)'],['청석탑','청석탑(검은 점판암)'],['특이한 형식','특이한 형식의 탑'],['탑재만 남음','탑 돌만 남은 곳'],['절터','폐사지(절터) 전체'],['절터(탑 있음)','폐사지(절터) · 탑 있음'],['절터(탑 돌 남음)','폐사지(절터) · 탑 돌 남음'],['옛 절터(현재 사찰)','옛 절터(현재 사찰)']];
$('#ln').textContent=M.거르기부름;$('#lc').textContent=M.거르기상태;
const 묶=s=>SUB?`<option value="">${M.전체}</option>`+s:`<option value="">${M.전체}</option><optgroup label="${M.석탑빠짐}">${s}</optgroup>`;
$('#fn').innerHTML=묶(['사지','절터'].map(k=>`<option value="${k}">${M.부름[k].띠}</option>`).join(''));
$('#fc').innerHTML=묶(`<option value="v">${M.볼것있음}</option>`+M.칸.map((k,i)=>`<option value="${i+1}">${k.이름}</option>`).join(''));
// 설명 상자와 나눈 기준: 글은 모두 도구/웹재료/현장상태_문구.json 에서 온다
const 줄=(k,t)=>`<span class="n">${ico(k,20)}${t}</span>`;$('#lb').textContent=M.단추;
$('#lg').innerHTML=`${SUB?`<div class="g1">${줄('j',NAME.j).replace('</svg>','</svg><i class="rd" title="멀리서는 채운 점"></i>')}</div>`:`<div class="g1">${줄('t',NAME.t)}${줄('j',NAME.j)}</div>`}<div class="hd">${ico('a1',24)}<span>${M.폐사지}</span></div><div class="g2"><div>${줄('a1',M.부름.사지.띠)}${줄('b1',M.부름.절터.띠)}<button class="txt" id="lm">${M.기준단추}</button></div><div>${M.칸.map((k,i)=>줄('a'+(i+1),k.띠)).join('')}</div></div>`;
const 상태글=n=>(n==6?M.옛절터:M.폐사지)+' · '+칸(n);
const 접기=x=>{$('#leg').classList.toggle('shut',x);$('#lb').setAttribute('aria-expanded',!x);$('#lb').setAttribute('aria-label',x?M.단추:M.단추접기)};접기(innerWidth<1340);$('#lb').onclick=()=>접기(!$('#leg').classList.contains('shut'));
const 기준줄=(k,a,b)=>`<li>${ico(k,22)}<span><b>${a}</b> ${b}</span></li>`,기준=()=>`<ul class="crit">${M.탑.map((x,i)=>SUB&&!i?'':기준줄('tj'[i],x.이름,x.뜻)).join('')}</ul><h3 class="ch">${M.상태제목}</h3><ul class="crit">${M.칸.map((k,i)=>기준줄('a'+(i+1),k.이름,k.뜻)).join('')}</ul><ul class="crit two">${['사지','절터'].map((k,i)=>기준줄('ab'[i]+1,k,`${M.부름[k].뜻} (${M.부름[k].모양})`)).join('')}</ul><p class="fine">${M.상태알림} ${M.기준알림}</p>`;
$('#lg').insertAdjacentHTML('beforeend',`<p id="tn-lg"><span>${ico('a1g',16)}${급말[0]}</span><span>${ico('a1p',16)}${급말[1]}</span></p>`);$('#lm').onclick=()=>{const g=$('#dlg');g.innerHTML=`<h2 id="gh" tabindex="-1">${M.기준제목}</h2>${기준()}<button class="b" onclick="this.closest('dialog').close()">${M.닫기}</button>`;g.setAttribute('aria-labelledby','gh');g.showModal();$('#gh').focus({preventScroll:true});g.scrollTop=0};
$('#lk').firstChild.textContent=SUB?'별책에 둔 이유':'종류';
$('#fk').innerHTML=kinds.map(k=>`<option value="${k[0]}">${k[1]}</option>`).join('');
$('#fe').innerHTML='<option value="">전체</option>'+['삼국','통일신라','고려','조선','미상'].filter(e=>L.some(r=>r.시대==e)).map(e=>`<option value="${e}">${e}</option>`).join('');
const tally=(a,k)=>{const o=new Map;for(const r of a)if(r[k])o.set(r[k],(o.get(r[k])||0)+1);return o};
$('#fa').innerHTML=`<option value="">전국</option>`+[...tally(L,'시도')].sort((x,y)=>D.시도차례.indexOf(x[0])-D.시도차례.indexOf(y[0])).map(([k,n])=>`<option value="${k}">${k} (${n})</option>`).join('');

$('#ti').textContent=$('#tt').textContent=D.제목;$('#su').textContent=D.설명;$('#other').textContent=D.다른쪽.글;$('#other').href=encodeURI(D.다른쪽.파일)+(D.다른쪽.파일.includes('?')?'':'#map');
lt.글=()=>{for(const r of L)r._t=[r.이름,...r.다른이름,r.시도,r.시군구,r.주소,r.요약,...r.상세].join(' ').replace(/\s/g,'').toLowerCase();
// 옛 시도 이름으로 찾아도 나오게 한다. 합쳐진 곳은 「전남」이면 옛 전라남도, 「광주」면 옛 광주광역시만 나온다
for(const r of L){const o={강원:'강원도',전북:'전라북도',제주:'제주도'}[r.시도]||(r.시군구=='군위군'?'경상북도경북':'');r._t+=' '+o;if(r.시도=='전남광주'){const[a,b]=/구$/.test(r.시군구)?['광주광역시','광주']:['전라남도','전남'];r._n=r._t+' 광주특별시';r._t=r._t.replace(/전남광주통합특별시/g,a).replace(/전남광주/g,b)+' '+a+b}}
};lt.글();
for(const r of L)r._nm=[r.이름,...r.다른이름].join(' ').replace(/\s/g,'').toLowerCase();
const 맞=(r,w)=>lt.찾기()||r._t.includes(w)||!!r._n&&/남광주|통합|광주특별/.test(w)&&r._n.includes(w);
// 폐사지는 넓은 터라 점 하나로 딱 떨어지지 않는다. 40m 안에 그 절터의 탑이 있으면 탑 표시에 가리지 않게 가장 남쪽 탑의 발치에 그린다(지도 링크와 좌표 자료는 그대로)
for(const r of L){r._y=r.위도;if(r.구분=='절터'&&r.지도표시)for(const i of r.연결){const t=by[i];if(t&&t.구분=='탑'&&t.지도표시&&t.위도<r._y&&Math.hypot((t.위도-r.위도)*111195,(t.경도-r.경도)*111195*Math.cos(r.위도*Math.PI/180))<=40)r._y=t.위도}}
// 자료는 놓인 차례가 곧 목록 차례다. 표시 크기는 차례를 따라 끊김 없이 조금씩 작아진다
L.forEach((r,i)=>{const x=(i+.5)/L.length;r._o=i;r._s=SUB?1+(1-x)**12:5-4*x**.45});
let cur=null,map=null,ready=false;
let 별만=()=>false;let q,fk,fe,fa,fn,fc,shown=[],drawn=0;
function hit(r){
 if(fa&&!fa.includes(r.시도))return false;if(q&&!q.every(w=>맞(r,w)))return false;if(fk&&!fk.some(k=>k[0]=='@'?r.규칙==k.slice(1):k=='t'?r.구분=='탑'&&r.종류!='탑재만 남음':k=='절터'||k=='탑'?r.구분==k:r.종류==k))return false;if(fe&&!fe.includes(r.시대)||fn&&!fn.includes(r.부름)||fc&&!fc.some(k=>k=='v'?r.칸<4:r.칸==k))return false;return true}
const item=r=>`<li data-id="${r.id}" class="${cur==r.id?'on':''}"><button><span class="n">${ico(cls(r),22)}<span>${esc(r.이름)}<i class="sr"> ${esc(NAME[cls(r)])}</i>${국보.has(r.id)||보물.has(r.id)?`<i class="sr">, ${급말[국보.has(r.id)?0:1]}</i>`:""}</span></span><span class="m">${esc(r.시도)}${시군(r)} · ${esc(r.시대)=='미상'?'시대 미상':esc(r.시대)}${r.지도표시?'':' · 위치 미확인'}</span><span class="m s2">${r.칸?상태글(r.칸):꼴(r)=='j'?M.석탑+' · '+NAME.j:M.석탑}</span></button></li>`;
// 목록은 60곳씩 나누어 그린다. 끝에 다가가면 이어서 그린다
const more=n=>{if(drawn>=shown.length)return;$('#list').insertAdjacentHTML('beforeend',shown.slice(drawn,drawn+n).map(item).join(''));drawn=Math.min(shown.length,drawn+n)};
const box=()=>innerWidth<=820?$('#side'):$('#list');
$('#list').onscroll=$('#side').onscroll=()=>{const l=box();if(l.scrollTop+l.clientHeight>l.scrollHeight-900)more(60)};
function draw(keep){q=$('#q').value.toLowerCase().trim().split(/\s+/).filter(Boolean);if(!q.length)q=null;[fk,fe,fa,fn,fc]=['fk','fe','fa','fn','fc'].map(고른);
 const a=L.filter(hit),m=a.filter(r=>r.지도표시),top=box().scrollTop,was=drawn;shown=q?a.filter(r=>r.지도표시||별만(r)||q.every(w=>r._nm.includes(w))):a.filter(r=>r.지도표시||별만(r));if(window.plArea)shown=shown.filter(plArea);
 const c={t:0,j:0,사지:0,절터:0};for(const r of shown)c[r.부름||꼴(r)]++;$('#cnt').innerHTML=[c.t&&`석탑 ${c.t.toLocaleString()}기`,c.j&&`탑 돌만 남은 곳 ${c.j}`,c.사지+c.절터&&`${M.폐사지} ${(c.사지+c.절터).toLocaleString()}곳(${['사지','절터'].filter(k=>c[k]).map(k=>k+' '+c[k].toLocaleString()).join(', ')})`].filter(Boolean).map(곳수).join('')||'맞는 곳 없음';
 $('#list').innerHTML=shown.length?'':'<li class="none"><p>맞는 곳이 없습니다. 조건을 줄여 보세요.</p></li>';drawn=0;more(keep===true?Math.max(60,was):60);if(keep===true)box().scrollTop=top;else if(innerWidth>820)$('#list').scrollTop=0;

 window.__shown=m.map(r=>r.id);결그리기();if(ready)map.getSource('p').setData(geo(m))}
function mark(){document.querySelector('#list li.on')?.classList.remove('on');const i=cur?shown.findIndex(r=>r.id==cur):-1;if(i>=drawn&&i<600)more(i-drawn+20);const li=cur&&document.querySelector(`#list li[data-id="${cur}"]`);if(li){li.classList.add('on');li.scrollIntoView({block:'nearest'})}
 if(ready&&cur)원맞춤(by[cur]);if(ready)map.getSource('sel').setData({type:'FeatureCollection',features:cur&&by[cur].지도표시?geo([by[cur]]).features:[]})}
const geo=m=>({type:'FeatureCollection',features:m.map(r=>({type:'Feature',geometry:{type:'Point',coordinates:[r.경도,r._y]},properties:{id:r.id,name:r.이름,k:cls(r),c:r.칸||0,s:r._s,o:r._o}}))});
// 지도 단추: 찾는말(지역+이름)이 있으면 이름으로 찾은 화면, 없으면 위치. 앱이 있으면 앱으로 열리는 구글 공식 주소와 네이버 지도 웹 주소
const GU=q=>`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`,NU=q=>`https://map.naver.com/p/search/${encodeURIComponent(q)}`,at=r=>r.위도+','+r.경도;
const go2=(q,t,w,c='')=>`<a${c?` class="${c}"`:''} target="_blank" rel="noopener" aria-label="구글 지도에서 ${w}" href="${GU(q)}">구글${t}</a><a${c?` class="${c}"`:''} target="_blank" rel="noopener" aria-label="네이버 지도에서 ${w}" href="${NU(q)}">네이버${t}</a>`;
const maps=r=>r.찾는말?go2(r.찾는말,' 지도','이름으로 찾기','b'):r.지도표시?go2(at(r),' 지도','위치 보기','b'):'';
const alt=r=>!r.찾는말?'':`<div class="alt">${r.지도표시?`<span><b>위치로 보기</b>${go2(at(r),'','위치로 보기')}</span>`:''}${r.절말?`<span><b>절 이름으로 찾기</b>${go2(r.절말,'','절 이름으로 찾기')}</span>`:''}</div>${(x=>x.length?`<p class="nt">${x.join('<br>')}</p>`:'')([r.원래자리&&`지금 있는 곳: ${esc(r.주소)}`,!r.지도표시&&'정확한 자리를 몰라 이름으로만 찾습니다. 다른 곳이 나올 수 있습니다.'].filter(Boolean))}`;
const PO={흐림:"훼손을 막으려고 대략의 위치만 보입니다.",정확:'두 자료 이상이 서로 맞는 위치입니다.',추정:'한 자료에만 있거나 어림한 위치입니다. 현장에서 조금 다를 수 있습니다.',불명:'믿을 만한 좌표가 없습니다.'};
let 온곳=null;
function show(id,fly,full){const r=by[id];if(!r)return;const 새=cur!=id;if(새)온곳=document.activeElement;cur=id;const c=$('#card');document.body.classList.remove('listing');tabs();if(innerWidth<1560)접기(true);
 c.innerHTML=`<button id="x" aria-label="닫기">×</button><p class="co">${esc(r.시도)}${시군(r)}</p><h2>${ico(cls(r),28)}<span>${esc(r.이름)}</span></h2><p class="meta">${esc(kname(r))}${' · '+(r.시대상세=='알 수 없음'?'시대 미상':esc(r.시대상세))}${r.지정!='비지정'?' · '+esc(r.지정):''}</p><div id="pic" class="pic" hidden></div>
 ${r.칸?`<div class="now">${ico(cls(r),24)}<span><b>${상태글(r.칸)}</b><br>${esc(r.이유)}</span></div>`:''}${r.별책이유?`<p class="no"><b>별책에 둔 이유</b><br>${esc(r.별책이유)}</p>`:''}${r.알림?`<p class="no"><b>${r.지도표시?'가기 전에':'지도에 없는 이유'}</b><br>${esc(r.알림)}</p>`:''}${r.위치안내?`<p class="cau">${r.지도표시?esc(r.위치안내):"좌표가 없어 목록에만 실었습니다."}</p>`:''}<p class="sum">${esc(r.요약)}</p>
 <div class="btns"><button class="b p" id="dm" aria-expanded="false">상세보기</button>${maps(r)}</div>${alt(r)}${r.지도표시&&(r.현존상태||'').startsWith('물에 잠긴')?'<p class="cau">댐 물속에 잠겨 직접 가 볼 수 없습니다.</p>':''}
 <div id="more" hidden>${lt.늦(r,()=>r.상세.length?`<h3>내력</h3>${r.상세.map(p=>`<p>${esc(p)}</p>`).join('')}`:'')}${r.볼것?`<h3>가서 볼 것</h3><p>${esc(r.볼것)}</p>`:''}
 <h3>기본 정보</h3><dl><dt>지금 상태</dt><dd>${esc(r.현존상태)}</dd>${r.높이||r.층수?`<dt>크기</dt><dd>${esc([r.층수,r.높이&&'높이 '+r.높이].filter(Boolean).join(', '))}</dd>`:''}${lt.늦(r,()=>rem(r))}${r.원래자리?`<dt>원래 자리</dt><dd>${esc(r.원래자리)}</dd>`:''}<dt>${r.원래자리?'지금 있는 곳':'주소'}</dt><dd>${esc(r.주소)}</dd>${r.다른이름.length?`<dt>다른 이름</dt><dd>${esc(r.다른이름.join(', '))}</dd>`:''}<dt>위치</dt><dd>${PO[!r.지도표시&&r.위치정확도=="흐림"?"불명":r.위치정확도]}</dd></dl>
 ${r.연결.length?`<h3>이어진 곳</h3><ul>${r.연결.map(i=>by[i]?`<li><button class="lk" data-go="${i}">${esc(by[i].이름)}</button></li>`:`<li><a href="${encodeURI(D.다른쪽.파일)}#${i}">${esc(D.다른쪽이름[i])}</a> (${SUB?'본편':'별책'}에 있음)</li>`).join('')}</ul>`:''}
 <details class="srcx"><summary><b>자료 출처</b><span class="so">더보기</span><span class="sx">접기</span></summary><ul class="src">${lt.늦(r,()=>r.출처.map(i=>D.출처표[i]).map(s=>`<li><a target="_blank" rel="noopener" href="${esc(s.주소)}">${esc(s.이름)}</a></li>`).join(''))}</ul></details></div>`;
 c.hidden=false;c.scrollTop=0;사진칸(r);c.classList.remove('full');if(새){c.classList.remove('new');void c.offsetWidth;c.classList.add('new');c.focus({preventScroll:true})}
 $('#x').onclick=()=>{c.hidden=true;cur=null;mark();const 갈=온곳&&온곳.isConnected&&온곳.offsetParent?온곳:$('#t2');if(갈.offsetParent)갈.focus({preventScroll:true})};
 $('#dm').onclick=e=>{const m=$('#more');m.hidden=!m.hidden;c.classList.toggle('full',!m.hidden);$('#dm').textContent=m.hidden?'상세보기':'접기';$('#dm').setAttribute('aria-expanded',!m.hidden);if(!m.hidden&&e?.isTrusted)requestAnimationFrame(()=>c.scrollTo({top:m.offsetTop,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'}))};
 c.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>show(b.dataset.go,true));
 if(full)$('#dm').click();
 if(fly&&map&&r.지도표시){const mob=innerWidth<=820;map.easeTo({center:[r.경도,r.위도],zoom:Math.max(map.getZoom(),14),offset:mob?[0,-innerHeight*.235]:[-200,0],duration:matchMedia('(prefers-reduced-motion:reduce)').matches?0:700})}
 mark()}
function rem(r){const x=r.남은것;if(!x)return'';const a=[...x.유산,...x.돌,...x.터];return(a.length?`<dt>남은 것</dt><dd>${esc(a.join(', '))}</dd>`:'')+(x.옮겨간곳.length?`<dt>옮겨 간 유물</dt><dd>${esc(x.옮겨간곳.join(', '))}에 있습니다.</dd>`:'')}
const note=t=>{const m=$('#msg');m.textContent=t;m.hidden=false;clearTimeout(note.t);note.t=setTimeout(()=>m.hidden=true,7000)};
function tabs(){const l=document.body.classList.contains('listing');$('#t1').classList.toggle('on',!l);$('#t2').classList.toggle('on',l);$('#t1').setAttribute('aria-pressed',!l);$('#t2').setAttribute('aria-pressed',l)}
$('#t1').onclick=()=>{document.body.classList.remove('listing');tabs()};$('#t2').onclick=()=>{document.body.classList.add('listing');tabs()};
$('#list').onclick=e=>{const li=e.target.closest('li[data-id]');if(li)show(li.dataset.id,true)};
['fk','fe','fn','fc'].forEach(i=>$('#'+i).onchange=()=>{const 탑=k=>k&&!/^@|절터/.test(k);if((i=='fn'||i=='fc')&&고른(i))for(const o of $('#fk').options)if(탑(o.value))o.selected=false;if(i=='fk'&&고른('fk')?.some(탑))$('#fn').value=$('#fc').value='';draw()});$('#q').oninput=()=>{clearTimeout(draw.t);draw.t=setTimeout(draw,120)};
$('#fa').onchange=()=>{draw();fit()};
const fit=()=>{const a=shown.filter(r=>r.지도표시);if(!map||!a.length)return;if(!fa)return home();const x=a.map(r=>r.경도),y=a.map(r=>r.위도);map.fitBounds([[Math.min(...x),Math.min(...y)],[Math.max(...x),Math.max(...y)]],{padding:window.vw여백?.()||(innerWidth<=820?40:70),maxZoom:14,duration:0})};
$('#reset').onclick=()=>{$('#q').value='';['fk','fe','fa','fn','fc'].forEach(i=>$('#'+i).value='');draw();home()};
$('#bn1').onclick=$('#bn2').onclick=()=>{$('#dlg').innerHTML=`<button class="dx" aria-label="닫기" onclick="this.closest('dialog').close()">×</button><h2 id="dh" tabindex="-1">이 지도 안내</h2><p>${SUB?'이름을 모르거나 볼 것이 적은 절터, 건물이 들어섰거나 지금은 다른 절이 된 자리, 탑 돌만 남은 곳을 따로 모은 별책 지도입니다. 석탑과 이름난 절터는 본편에 있습니다.':'전국의 옛 석탑과 폐사지(절은 없어지고 터만 남은 곳)를 모은 지도입니다.'} 지도의 표시나 목록을 누르면 설명이 열리고, <span class="vw-1w">「상세보기」에서</span> 내력과 출처를 볼 수 있습니다.</p>
<h3>${M.기준제목}</h3>${기준()}
<h3>찾아가기 전에</h3><p>위치가 추정인 곳이 많습니다. 사유지이거나 출입 제한 구역일 수도 있으니, 들어가도 되는 곳인지 먼저 확인해 주세요.</p>
${SUB?'':'<h3>첫걸음</h3><p>처음 찾아가기 좋은 석탑과 폐사지 81곳입니다. 「추천 첫걸음 유적지」를 누르면 이곳만 보입니다. 쌍탑이나 절터에 선 탑은 목록에 하나씩 따로 나옵니다. 더 긴 설명은 카드의 「심층 정보」에 있습니다.</p>'}
<h3>만든 사람</h3><p><a href="https://www.instagram.com/bul_arm_tong/" target="_blank" rel="noopener" aria-label="인스타그램 @bul_arm_tong, 새 탭">@bul_arm_tong</a></p><p class="cau">「남기는 말」에 적은 글은 제작자만 볼 수 있습니다.</p><div class="btns"><button type="button" class="b" id="bg2" aria-haspopup="dialog">남기는 말·건의하기</button><button class="b" onclick="this.closest('dialog').close()">닫기</button></div><div class="srcs"><details class="srcx"><summary><b>자료 출처</b><span class="so">더보기</span><span class="sx">접기</span></summary><ul><li>국가유산청 국가유산포털·국가유산 공개 자료</li><li>『한국사지총람 증보판』·『한국의 사지 현황조사 보고서』 (문화재청·불교문화재연구소, 지금의 국가유산청·불교문화유산연구소)</li><li>국립문화유산연구원 남산 유적 정보 (공공누리 제1유형)</li><li>『한국민족문화대백과사전』 (한국학중앙연구원)</li><li>일부 위치: © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> 기여자 (ODbL)</li></ul><p>곳마다 쓴 자료는 「상세보기」 맨 아래에 적었습니다. 설명은 이 자료를 참조해 만들었으며, 각 기관의 공식 의견은 아닙니다.</p><p>절터 사진 일부: 국가유산청·(재)불교문화유산연구소, <a href="https://templesite.co.kr/" target="_blank" rel="noopener">한국의 사지 아카이브</a> (공공누리 제4유형)</p><p><a target="_blank" rel="noopener" href="${BASE}licenses.txt">글꼴, 지도, 사진의 이용 조건</a></p></details><details class="srcx" id="dlgpv"><summary><b>개인정보</b><span class="so">더보기</span><span class="sx">접기</span></summary><p>가입하거나 글을 남길 때만 저장합니다. 남기지 않아도 지도는 그대로 볼 수 있습니다.</p><p><b>저장하는 것</b> 알아볼 수 없게 바꾼 구글 계정 번호, 별명, 답사 <span class="nw">인증(유적,</span> 날짜, 사진, 글, 고른 <span class="nw">항목),</span> 즐겨찾기, 내 소개, 댓글과 <span class="nw">채팅(닉네임,</span> 날짜, <span class="nw">글),</span> 신고, <span class="nw">「남기는 말」(이름,</span> 시각, <span class="nw">글),</span> 되돌리기 어렵게 바꾼 댓글 비밀번호.</p><p><b>저장하지 않는 것</b> 구글 이름과 이메일, 위치. 위치는 누른 때 기기 안에서만 쓰고, 접속 주소는 도배를 막는 데 알아볼 수 없게 바꿔 하루만 씁니다.</p><p><b>쓰는 곳</b> 로그인, 기록과 순위 보이기, 잘못된 글 막기. 별명, 답사 인증, 댓글, 채팅은 누구나 봅니다. 즐겨찾기와 비공개 소개는 본인만, <span class="nw">「남기는 말」과</span> 위치 제보는 제작자만 봅니다.</p><p><b>보관과 지우기</b> 지우거나 탈퇴할 때까지. 채팅과 로그인 없이 남긴 글도 지울 때까지 기한 없이 둡니다. 지우면 바로 없애고, 복구용 사본은 <span class="nw">7일(채팅</span> <span class="nw">30일)</span> 안에 사라집니다.</p><p><b>맡기는 곳</b> 남기는 순간 암호화해 미국 <a href="https://www.cloudflare.com/privacypolicy/" target="_blank" rel="noopener">Cloudflare</a> 서버에 보내 같은 기간 보관합니다. 로그인은 구글이 확인합니다. 팔거나 넘기지 않습니다.</p><p><b>내 권리</b> 순례록에서 고치고 지우고 탈퇴할 수 있습니다. 열람, 정정, 삭제, 처리 정지는 본인이나 법정대리인이 아래로 요청합니다.</p><p><b>기기에 남는 것</b> 로그인 상태와 설정. 브라우저에서 지울 수 있습니다. 광고와 방문 분석은 없습니다.</p><p><b>문의</b> <a href="mailto:bularmtongtong@gmail.com">bularmtongtong@gmail.com</a></p></details></div>`;$('#dlg').setAttribute('aria-labelledby','dh');$('#dlg').showModal();$('#dh').focus({preventScroll:true});$('#dlg').scrollTop=0};
const home=()=>map&&map.fitBounds([[126.1,33.2],[129.6,38.35]],{padding:innerWidth<=820?{top:112,bottom:20,left:10,right:54}:{top:parseFloat($("#wrap").style.getPropertyValue("--ft")||93)-19,bottom:$('#leg').classList.contains('shut')?(innerWidth<1200?78:24):$('#leg').offsetHeight+42,right:24,left:24},duration:0})&&(window.vw집=map.getCenter().toArray().join());

const BASE=new URL('.',location.href).href;
// ── 새 화면의 결: 띠 사진, 시대 띠, 눈금, 종이 지도 ──
// 띠 사진은 여덟 조각을 섞어 둔 것을 캔버스에 맞춰 그린다. 사진에서만 오른쪽 단추·끌기를 막는다
const 조각차례=[5,2,7,0,4,6,1,3],띠이름=['머리','별책머리','안내','방명록','빈들'],받는중={};const 사진들=이름=>받는중[이름]??=new Promise((f,x)=>{const s=document.createElement('script');s.src=lt.u(BASE+'app/photo-'+(띠이름.indexOf(이름)+1)+'.js');s.onload=()=>f(window.띠사진);s.onerror=x;document.head.append(s)});
const 띠=이름=>{const c=document.createElement('canvas');c.className='ph';c.setAttribute('aria-hidden','true');for(const k of['contextmenu','dragstart'])c.addEventListener(k,e=>e.preventDefault());
 const 보이면=new Promise(f=>{const o=new IntersectionObserver(e=>{if(e.some(x=>x.isIntersecting)){o.disconnect();f()}});o.observe(c)}); // 보일 때 그 한 장만 받는다
 보이면.then(()=>사진들(이름)).then(async p=>{const[src,w,h]=p[이름],i=new Image;i.src=src;await i.decode();c.width=w;c.height=h;const x=c.getContext('2d'),s=w/8;조각차례.forEach((k,n)=>x.drawImage(i,n*(s+8)+4,0,s,h,k*s,0,s,h));x.globalCompositeOperation='multiply';x.fillStyle='#fffdf6';x.fillRect(0,0,w,h);x.globalCompositeOperation='source-over';
  const g=document.createElement('canvas');g.width=g.height=160;const y=g.getContext('2d'),d=y.createImageData(160,160);for(let j=0;j<d.data.length;j+=4){const v=Math.random()*255;d.data[j]=d.data[j+1]=d.data[j+2]=v;d.data[j+3]=17}y.putImageData(d,0,0);x.fillStyle=x.createPattern(g,'repeat');x.fillRect(0,0,w,h)}).catch(()=>c.remove());return c};
{const b=document.querySelector('header .ph');b&&b.replaceWith(띠(SUB?'별책머리':'머리'))}
// 곳 수: '석탑 646기', '폐사지 1,568곳(사지 700, 절터 868)' 같은 글을 이름·숫자·나눈 수로 갈라 놓는다(어느 말이든 숫자를 기준으로)
function 곳수(x){if(typeof G!='undefined'&&G)x=tr(x);const m=x.match(/^(.*?)([\d][\d,]*)(기|곳|基|か所|カ所|箇所)?\s*(?:[(（](.*)[)）])?(.*)$/);return m?`<span><i>${(m[1]+m[5]).trim()}</i><b>${m[2]}${m[3]?`<small>${m[3]}</small>`:''}</b>${m[4]?`<em>${m[4].replace(/, /g,' · ')}</em>`:''}</span>`:`<span>${x}</span>`}
// 안내 창과 방명록 창의 머리 사진
const 머리붙이기=()=>{const d=$('#dlg');if(d.querySelector('#dh')&&!d.querySelector('.ph'))d.prepend(띠('안내'));const g=document.querySelector('dialog.gb');if(g&&g.firstChild&&!g.querySelector('.ph'))g.prepend(띠('방명록'))};new MutationObserver(머리붙이기).observe($('#dlg'),{childList:true});new MutationObserver(머리붙이기).observe(document.body,{childList:true});
// 글쇠: Esc 로 카드를 닫는다(열린 창이 있으면 그 창이 먼저 닫힌다). 글쇠 자리는 원래 있던 곳으로 돌아간다
addEventListener('keydown',e=>{if(e.key!='Escape'||e.defaultPrevented||document.querySelector('dialog[open]')||document.documentElement.classList.contains('s')||$('#card').hidden)return;const q=document.activeElement;if(q?.id=='q'&&q.value)return;$('#x').click()});
document.addEventListener('click',e=>{if(e.target.closest('#again,#home'))setTimeout(()=>{$('#dlg').open&&$('#dlg').close();첫장면.열기()})});
// 시대 띠: 지도 아래의 연표. 누르면 그 시대만 남는다. 값은 거르기 칸(#fe) 하나에만 있다
const 시대들=['삼국','통일신라','고려','조선','미상'].filter(e=>L.some(r=>r.시대==e));$('#era').innerHTML=시대들.map(e=>`<button type="button" data-e="${e}" aria-pressed="false"><span>${e=='미상'?'미상':e}</span><i></i></button>`).join('');
$('#era').onclick=e=>{const b=e.target.closest('button');if(!b)return;const s=$('#fe');if(s.multiple)return 바꾸기('fe',b.dataset.e);s.value=s.value==b.dataset.e?'':b.dataset.e;draw()};
function 결그리기(){const 지금=fe;fe='';const n={};for(const r of L)if(r.지도표시&&hit(r))n[r.시대]=(n[r.시대]||0)+1;fe=지금;for(const b of $('#era').children){b.setAttribute('aria-pressed',[].concat(지금||[]).includes(b.dataset.e));b.lastChild.textContent=(n[b.dataset.e]||0).toLocaleString()}$('#era').classList.toggle('has',!!지금);$('#fnum').textContent=['fk','fe','fn','fc'].reduce((n,i)=>n+[...$('#'+i).selectedOptions].filter(o=>o.value).length,0)||'';고른것();if(!shown.length)$('#list li')?.prepend(띠('빈들'))}
$('#find').onclick=()=>{$('#t2').click();$('#q').focus()};
const 좌표=r=>r.지도표시?(d=>`${r.위도.toFixed(d)}°N &nbsp;${r.경도.toFixed(d)}°E`)(r.위치정확도=='정확'?5:3):'';
// 눈금: 지금 보이는 지도의 위도·경도를 둘레에 새긴다
let 눈금예약=0;const 도=(v,s)=>{let d=Math.floor(v+1e-9),m=(v-d)*60,x=Math.round(m*100)/100;if(x>=60){d++;x=0}return d+'°'+(s<1?String(Math.floor(x+1e-6)).padStart(2,'0')+'′':'')+(s<1/60?String(Math.round((x%1)*60)).padStart(2,'0')+'″':'')};
function 눈금(){눈금예약=0;const c=$('#nl');if(!map||!c.offsetParent)return;const W=$('#wrap').clientWidth,H=$('#wrap').clientHeight,d=Math.min(devicePixelRatio||1,2);if(c.width!=W*d||c.height!=H*d){c.width=W*d;c.height=H*d;c.style.width=W+'px';c.style.height=H+'px'}const x=c.getContext('2d');x.setTransform(d,0,0,d,0,0);x.clearRect(0,0,W,H);
 const m=$('#map'),l=m.offsetLeft,t=m.offsetTop,w=m.clientWidth,h=m.clientHeight,b=map.getBounds(),폭=b.getEast()-b.getWest(),s=[1/360,1/180,1/60,1/30,1/12,1/6,.25,.5,1,2].find(v=>폭/v<w/105)||5,z=s/5;x.strokeStyle='#6d6b64';x.fillStyle='#4b4a45';x.font='11.5px StupaGothic,"Apple SD Gothic Neo","Noto Sans KR",sans-serif';x.lineWidth=1;x.beginPath();x.rect(l-5.5,t-5.5,w+11,h+11);
 x.textAlign='center';x.textBaseline='alphabetic';for(let i=Math.ceil(b.getWest()/z);i*z<b.getEast();i++){const g=i*z,X=Math.round(l+map.project([g,b.getNorth()]).x)+.5,big=i%5==0;if(X<l+1||X>l+w-1)continue;x.moveTo(X,t);x.lineTo(X,t-(big?9:5.5));if(big&&X>l+26&&X<l+w-26)x.fillText(도(g,s),X,t-12)}
 for(let i=Math.ceil(b.getSouth()/z);i*z<b.getNorth();i++){const g=i*z,Y=Math.round(t+map.project([b.getWest(),g]).y)+.5,big=i%5==0;if(Y<t+1||Y>t+h-1)continue;for(const[a,k]of[[l,-1],[l+w,1]]){x.moveTo(a,Y);x.lineTo(a+k*(big?9:5.5),Y);if(big&&Y>t+26&&Y<t+h-26){x.save();x.translate(a+k*(k<0?12:21),Y);x.rotate(-Math.PI/2);x.fillText(도(g,s),0,0);x.restore()}}}x.stroke()}
const 눈금청=()=>{눈금예약||=requestAnimationFrame(눈금)};
// 종이 지도: 바탕 지도의 색만 낮추고 길·이름은 그대로 읽히게 둔다. 산 그늘은 멀리서만 보인다
const 종이=s=>{const P={park:'#d9ddd0',landcover_wood:'#c9cfbe',landcover_grass:'#d8dccd',landcover_sand:'#e6e2d4',landuse_pitch:'#dddfd4',landuse_track:'#dddfd4',landuse_cemetery:'#d9dccf',landuse_hospital:'#e9e4e0',landuse_school:'#e6e6da',building:'#dcd9d1'};
 s.layers=s.layers.filter(l=>l.id!='natural_earth'&&!/^(poi_|building-3d|highway-shield|road_shield|airport)/.test(l.id));for(const l of s.layers){const p=l.paint??={},i=l.id;if(i=='background')p['background-color']='#efeee9';else if(i=='water')p['fill-color']='#c4ced2';else if(P[i])p['fill-color']=P[i];else if(/^waterway_(tunnel|river|other)/.test(i))p['line-color']='#b3c1c7';else if(i=='park_outline')p['line-color']='#d3d8c9';else if(i=='landuse_residential')p['fill-color']='rgba(221,217,208,.7)';
  else if(l.type=='line'&&/casing/.test(i))p['line-color']=/motorway|trunk|secondary|link/.test(i)?'#c3bcad':'#d1cec6';else if(l.type=='line'&&/motorway(?!_link)|motorway_link/.test(i))p['line-color']='#ece1c9';else if(l.type=='line'&&/trunk|secondary|(road|bridge|tunnel)_link/.test(i))p['line-color']='#f6f1e3';
  if(l.type=='symbol'&&JSON.stringify(l.layout?.['text-field']||'').includes('name')){l.layout['text-field']=LBL();p['text-halo-color']='rgba(243,242,237,.9)';if(/^label/.test(i))p['text-color']=/city|state|country/.test(i)?'#2b2a27':'#4a4944';if(/^water/.test(i))p['text-color']='#5b7079'}}
 return s};
const 산그늘=()=>{const 놓=()=>{map.addSource('san',{type:'image',url:산그늘그림[0],coordinates:산그늘그림[1]});const b=map.getStyle().layers.find(l=>/^(waterway|water$)/.test(l.id));map.addLayer({id:'san',type:'raster',source:'san',maxzoom:12,paint:{'raster-opacity':['interpolate',['linear'],['zoom'],5,.62,8.5,.5,11,.18,12,0],'raster-fade-duration':500,'raster-resampling':'linear'}},b?.id)};lt.산때().then(o=>{if(o){window.산그늘그림=[lt.u(BASE+'app/hill.avif'),lt.산자리];return 놓()}const s=document.createElement('script');s.src=lt.u(BASE+'app/hill.js');s.onload=놓;document.head.append(s)})};

// 고른 곳의 둥근 표시: 가까이에서는 탑은 발치, 터는 위쪽 끝이 실제 자리라 그림의 한가운데가 자리에서 비켜난다. 그만큼 원을 옮긴다. 지도는 붙는 자리(icon-anchor)를 확대 단계의 정수로만 따져서, 9.5로 적혀 있어도 실제로는 10부터 바뀐다
const 먹가운데={};function 가운데(k,A){const q=(A==FAR?'f':'i')+k;if(먹가운데[q])return 먹가운데[q];const d=paint(k,A),w=d.width;let a=w,b=0,c=w,e=0;for(let y=0;y<w;y++)for(let x=0;x<w;x++)if(d.data[(y*w+x)*4+3]>127){a=Math.min(a,x);b=Math.max(b,x+1);c=Math.min(c,y);e=Math.max(e,y+1)}return 먹가운데[q]=[(a+b)/8-14,(c+e)/8-14]}
function 원맞춤(r){const k=cls(r),무=무리(k),탑=무=='t',Z=9.5,값=(z,A,붙)=>{const p=px(무,r._s,z)/24,[x,y]=가운데(k,A);return['literal',[x*p,y*p+(붙?(탑?-14:14)*p:0)]]},가=탑?ART:FAR,e=1e-4;
 const t=['interpolate',['linear'],['zoom'],6,값(6,탑?FAR:ART,0),Z-e,값(Z-e,탑?FAR:ART,0),Z,값(Z,가,0),10-e,값(10-e,가,0),10,값(10,가,1),11-e,값(11-e,가,1),11,값(11,ART,1),15,값(15,ART,1)];for(const i of['on-s','on-t'])map.setPaintProperty(i,'circle-translate',t)}
// ── 여럿 고르기: 같은 갈래에서는 고른 것 가운데 하나라도 맞으면, 갈래끼리는 모두 맞아야 보인다. 값은 언제나 원래 고르기 칸(select multiple)에만 있다 ──
function 고른(i){const a=[...$('#'+i).selectedOptions].map(o=>o.value).filter(Boolean);return a.length?a:null}
const 고름칸=['fa','fk','fe','fn','fc'],칸이름=i=>{const l=$('#'+i).closest('label');return[...l.childNodes].filter(n=>n.nodeType==3||n.nodeType==1&&!n.matches('select,input,button,.selw')).map(n=>n.textContent).join('').trim()},고른글=o=>o.textContent.trim().replace(/\s*[(（][\d,]+[)）]$/,'');
const 바꾸기=(i,v)=>{const s=$('#'+i);if(!v)for(const o of s.options)o.selected=false;else for(const o of s.options)if(!o.value)o.selected=false;else if(o.value==v)o.selected=!o.selected;s.dispatchEvent(new Event('change',{bubbles:true}))};
// 고르기 칸마다 단추를 얹고, 누르면 여러 개를 고르는 목록을 편다. 휴대폰에서는 아래에서 올라온다
const 단추들={};let 판=null,판칸='',찾='';
for(const i of 고름칸){const s=$('#'+i),b=단추들[i]=document.createElement('button');b.type='button';b.className='sel';b.dataset.f=i;b.setAttribute('aria-haspopup','dialog');b.setAttribute('aria-expanded','false');b.innerHTML='<span></span><i></i>';s.tabIndex=-1;s.setAttribute('aria-hidden','true');const w=document.createElement('span');w.className='selw';s.replaceWith(w);w.append(b,s);
 b.onclick=e=>{e.preventDefault();판칸==i?판접기(true):판펴기(i)};b.onkeydown=e=>{if(e.key=='ArrowDown'||e.key=='ArrowUp'){e.preventDefault();판펴기(i)}}}
const 판접기=되돌=>{if(!판)return;const b=단추들[판칸];판.remove();판=null;판칸='';b.classList.remove('open');b.setAttribute('aria-expanded','false');if(되돌)b.focus({preventScroll:true})};
const 판표시=()=>{if(!판)return;const a=고른(판칸)||[];for(const o of 판.querySelectorAll('[role=option]'))o.setAttribute('aria-selected',o.dataset.v?a.includes(o.dataset.v):!a.length);판.querySelector('output').textContent=shown.length.toLocaleString()+'곳'};
function 판펴기(i){판접기();const s=$('#'+i),b=단추들[i],p=판=document.createElement('div'),줄=o=>`<div role="option" tabindex="-1" data-v="${esc(o.value)}"><i></i><span>${esc(o.textContent.trim())}</span></div>`;판칸=i;찾='';p.className='pick';p.setAttribute('role','dialog');p.setAttribute('aria-label',칸이름(i)+' 고르기');
 p.innerHTML=`<div class="pk-h"><b>${esc(칸이름(i))}</b><output></output><button type="button" class="b p">완료</button></div><div class="pk-l" role="listbox" aria-multiselectable="true" aria-label="${esc(칸이름(i))}, 여러 개를 고를 수 있음">${[...s.children].map(x=>x.tagName=='OPTGROUP'?`<div class="pk-g" role="presentation">${esc(x.label)}</div>`+[...x.children].map(줄).join(''):줄(x)).join('')}</div>`;
 document.body.append(p);b.classList.add('open');b.setAttribute('aria-expanded','true');판표시();const l=p.lastChild,항=[...l.querySelectorAll('[role=option]')];
 if(innerWidth>820){const r=b.getBoundingClientRect(),아래=innerHeight-r.bottom-14,위=r.top-14,H=p.scrollHeight+2,올=H>아래&&위>아래;p.style.minWidth=r.width+'px';p.style.maxHeight=Math.min(올?위:아래,440)+'px';p.style.left=Math.min(r.left,innerWidth-p.offsetWidth-10)+'px';올?p.style.bottom=innerHeight-r.top+5+'px':p.style.top=r.bottom+5+'px'}
 const o=l.querySelector('[aria-selected=true]')||항[0];o.focus({preventScroll:true});o.scrollIntoView({block:'nearest'});
 p.onclick=e=>{const o=e.target.closest('[role=option]');if(o){바꾸기(i,o.dataset.v);o.focus({preventScroll:true})}else if(e.target.closest('.b'))판접기(true)};
 p.onkeydown=e=>{const n=항.indexOf(document.activeElement),가=k=>{e.preventDefault();const o=항[Math.max(0,Math.min(항.length-1,k))];o.focus();o.scrollIntoView({block:'nearest'})};
  if(e.key=='Escape'){e.preventDefault();e.stopPropagation();return 판접기(true)}
  if(e.key=='Tab'){const z=p.querySelector('.b');if(innerWidth>820||!e.shiftKey&&document.activeElement==z){판접기(true)}return}
  if(n<0)return;e.stopPropagation();
  if(e.key=='ArrowDown')가(n+1);else if(e.key=='ArrowUp')가(n-1);else if(e.key=='PageDown')가(n+8);else if(e.key=='PageUp')가(n-8);else if(e.key=='Home')가(0);else if(e.key=='End')가(항.length);else if(e.key=='Enter'||e.key==' '){e.preventDefault();바꾸기(i,항[n].dataset.v)}
  else if(e.key.length==1&&!e.metaKey&&!e.ctrlKey){찾+=e.key.toLowerCase();clearTimeout(p.t);p.t=setTimeout(()=>찾='',700);const k=항.findIndex(o=>o.textContent.toLowerCase().startsWith(찾));if(k>=0)가(k)}}}
addEventListener('pointerdown',e=>{if(판&&!판.contains(e.target)&&!e.target.closest?.('.sel'))판접기()},true);let 넓이=innerWidth;addEventListener('resize',()=>{if(innerWidth!=넓이){넓이=innerWidth;판접기()}});$('#side').addEventListener('scroll',e=>{if(innerWidth>820&&!e.target.closest?.('#list,select'))판접기()},true);
// 표시 설명의 그림도 누르면 하나씩 더해지고 다시 누르면 빠진다
{const 값=[...(SUB?[['fk','@탑 돌만 남음']]:[['fk','t'],['fk','탑재만 남음']]),['fn','사지'],['fn','절터'],...M.칸.map((_,i)=>['fc',i+1]).filter(x=>SUB||x[1]!=5)];document.querySelectorAll('#lg span.n').forEach((s,k)=>{const b=document.createElement('button');b.type='button';b.className='n';[b.dataset.f,b.dataset.v]=값[k];b.setAttribute('aria-pressed','false');b.append(...s.childNodes);s.replaceWith(b)})}
$('#lg').setAttribute('role','group');$('#lg').setAttribute('aria-label','지도 표시 필터');$('#lg').addEventListener('click',e=>{const b=e.target.closest('button.n');if(b)바꾸기(b.dataset.f,b.dataset.v)});
// 고른 조건: 하나씩 또는 한꺼번에 지운다. 단추 글, 표시 설명, 시대 띠도 여기서 함께 맞춘다
function 고른것(){const c=$('#chips');let 글='',수=0;
 for(const i of 고름칸){const s=$('#'+i),b=단추들[i],a=[...s.selectedOptions].filter(o=>o.value).map(o=>[o.value,고른글(o)]);수+=a.length;b.classList.toggle('set',!!a.length);b.disabled=s.disabled;b.firstChild.textContent=a.length?a[0][1]:s.options[0]?.textContent||'전체';b.lastChild.textContent=a.length>1?`외 ${a.length-1}`:'';b.setAttribute('aria-label',`${칸이름(i)}: ${a.length?a.map(x=>x[1]).join(', '):s.options[0]?.textContent||'전체'}`);
  글+=a.map(([v,t])=>`<button type="button" data-i="${i}" data-v="${esc(v)}" aria-label="${esc(칸이름(i)+' '+t)} 지우기">${esc(t)}</button>`).join('')}
 c.innerHTML=글+(수>1?'<button type="button" class="all">모두 지우기</button>':'');c.hidden=!글;
 for(const b of document.querySelectorAll('#lg button.n'))b.setAttribute('aria-pressed',!!고른(b.dataset.f)?.includes(b.dataset.v));
 const 표=['fk','fn','fc'].reduce((n,i)=>n+(고른(i)?.length||0),0);for(const[e,n]of[[$('#lb'),표],[$('#t2'),수]])n?e.dataset.n=n:delete e.dataset.n;판표시()}
$('#chips').setAttribute('aria-label','고른 조건');
$('#chips').onclick=e=>{const b=e.target.closest('button');if(!b)return;const k=[...$('#chips').children].indexOf(b);if(b.dataset.i)바꾸기(b.dataset.i,b.dataset.v);else{const 옮=!!fa;for(const i of 고름칸)$('#'+i).value='';draw();옮&&fit()}($('#chips').children[Math.min(k,$('#chips').children.length-1)]||$('#q')).focus({preventScroll:true})};
$('#chips').addEventListener('wheel',e=>{const c=e.currentTarget;if(c.scrollWidth>c.clientWidth&&Math.abs(e.deltaY)>Math.abs(e.deltaX)){e.preventDefault();c.scrollLeft+=e.deltaY}},{passive:false}); // 한 줄에 다 안 들어가면 바퀴로도 옆으로 넘긴다

const LBL=()=>['coalesce',['get','name:ko'],['get','name']];
// ── 유적 사진: 카드에는 이 사이트에 담은 작은 사진(app/pic)을 먼저 쓰고, 없는 것만 원본 서버(국가유산청·위키미디어 공용)의 작은 그림을 받는다. 큰 그림은 누를 때 원본 서버에서 받고, 거절되면 작은 사진을 그대로 보여 준다 ──
const KH='https://www.khs.go.kr/unisearch/images/',WT='https://thumb.wikimedia.org/wikipedia/commons/thumb/',WO='https://upload.wikimedia.org/wikipedia/commons/',WP='https://commons.wikimedia.org/wiki/File:';
const 사진풀기=c=>{if(c[0]=='s')return sj풀기(c);if(c[0]=='k'){const [,p,k,t,w,h,kb,y,d,s]=c,q=k.split('-'),n=p.lastIndexOf('/');return{w,h,kb,d,작은:KH+p.slice(0,n)+'/thumb'+p.slice(n),큰:KH+p,이:'국가유산청'+(s?` (${s})`:'')+(y?`, ${y}년`:''),조건:`공공누리 제${t}유형`+(t==2?' (상업 이용 안 됨)':''),조건주소:`https://www.kogl.or.kr/info/licenseType${t}.do`,원본:k&&`https://www.heritage.go.kr/heri/cul/culSelectDetail.do?ccbaKdcd=${q[0]}&ccbaAsno=${q[1]}&ccbaCtcd=${q[2]}`,곳:'국가유산포털'}}
 if(c[0]=='u'){const [,n,a,t,큰,원,w,h,kb,d]=c;return{w,h,kb,d,작은:BASE+'app/pic/'+n+'.webp',큰,이:a,조건:`공공누리 제${t}유형`,조건주소:`https://www.kogl.or.kr/info/licenseType${t}.do`,원본:원,곳:원.includes('//portal.nrich')?'국립문화유산연구원 경주남산유적':원.includes('//encykorea')?'한국민족문화대백과사전':'국가유산포털'}} // 따로 찾은 사진: 위치를 흐린 곳은 원본 주소가 없어 우리 사진만 크게 보이고 연결 줄이 없다
 const [,p,a,l,u,w,h,b,d]=c,n=p.slice(5);return{w,h,kb:0,d,작은:WT+p+'/330px-'+n,큰:b?WT+p+'/960px-'+n:WO+p,이:a,조건:l,조건주소:u,원본:WP+n,곳:'위키미디어 공용'}};
const 밖=(u,t,c='')=>`<a target="_blank" rel="noopener"${c} href="${esc(u)}">${t}</a>`;
const 사진목=(B,i)=>(B.p[i]||[]).map((c,k)=>{const a=사진풀기(c),n=B.s?.[i]?.[k];if(n)a.우리=BASE+'app/pic/'+n+'.webp';return a});
const 사진책받기=(r=by[cur])=>lt.칸(r).then(()=>window.유적사진);
const 링크칸=(p,u,g,t='사진 보러 가기')=>{p.className='pic l';p.innerHTML=밖(u,t)+`<span>${esc(g)}</span>`;p.hidden=false};
// 카드의 사진 칸은 안쪽 폭을 꽉 채운다. 자르지 않고 폭과 높이의 비율대로 한 줄에 놓는다(1~3장). 한 줄로 채우면 너무 높아지는 곳(세로 사진 한 장 따위)은 사진 옆에 요약 글을 놓는다
const 사진높이=()=>innerWidth<=820?[84,132,132]:[120,250,184]; // 한 줄의 가장 낮은·높은 높이, 글을 옆에 둘 때의 높이
const 사진고름=(L,폭)=>{const [낮,높]=사진높이(),비=a=>a.w/a.h,재=x=>(폭-6*(x.length-1))/x.reduce((s,a)=>s+비(a),0),맞=x=>재(x)>=낮&&재(x)<=높,N=L.slice(0,9);if(!L.length)return null;
 if(재([L[0]])>=낮&&재([L[0]])<=높*(innerWidth<=820?1:1.16))return[L[0]];if(L[0].sj&&재([L[0]])<낮)return[L[0]];let 답=null;const 봄=x=>{if(맞(x)&&(!답||재(x)>재(답)+8))답=x};
 for(let i=1;i<N.length;i++)봄([N[0],N[i]]);if(!답)for(let i=1;i<N.length;i++)for(let j=i+1;j<N.length;j++)봄([N[0],N[i],N[j]]);return 답};
function 사진칸(r){const p=$('#pic');if(!p)return;const 글=$('#card .sum'),자리=글&&document.createComment('');글?.before(자리);const 상태=$('#card>.now'),상자리=상태&&document.createComment('');상태?.before(상자리);const 되돌림상태=()=>{상자리&&상자리.after(상태)},되돌=()=>{자리&&자리.after(글);되돌림상태()}; // 옆에 놓았던 글을 제자리로
 const 그림=B=>{if(cur!=r.id||!p.isConnected)return;const 모두=사진목(B,r.id),g=B.l[r.id];if(!모두.length){if(g)링크칸(p,g[1],g[0]);sj받기(r.id).then(L=>{if(L&&cur==r.id&&p.isConnected){B.p[r.id]=L;p.innerHTML='';p.className='pic';p.hidden=true;그림(B)}});return}
  const 이름=모두.length>1?` · ${모두.length}장`:'',그=new Map(); let 폭=0,쓸=모두;
  const 칸=a=>{let b=그.get(a);if(b)return b;b=document.createElement('button');b.type='button';b.className='ph1';b.setAttribute('aria-haspopup','dialog');b.setAttribute('aria-label',`${r.이름} 사진 크게 보기`+(모두.length>1?`, ${모두.indexOf(a)+1}번째`:''));b.style.setProperty('--r',(a.w/a.h).toFixed(4));
   const i=new Image(a.w,a.h);i.alt=r.이름;i.decoding='async';if(a.sj){i.loading='lazy';b.classList.add('sj')}let 번=0;i.onload=()=>a.됨=1;i.onerror=()=>{if(!p.isConnected||lt.되돌(i,a))return;if(a.우리&&i.dataset.우){delete i.dataset.우;i.src=a.작은;return}if(!번++){b.classList.add('w');setTimeout(()=>{if(p.isConnected){b.classList.remove('w');i.src=a.작은}},2500);return}a.됨=0;쓸=모두.filter(x=>그.has(x)&&x.됨!==0);놓기(true)}; // 서버가 거절하면 잠시 뒤 한 번만 다시 묻고, 그래도 안 되면 받은 사진으로만 채운다
   if(a.우리)i.dataset.우=1;b.append(i);lt.고르기(i,a);b.onclick=()=>크게(r,모두,b,모두.indexOf(a));그.set(a,b);return b};
  const 놓기=다시=>{if(cur!=r.id||!p.isConnected)return;if(!쓸.length){되돌();관.disconnect();if(모두[0].sj){delete B.p[r.id];p.replaceChildren();p.className='pic';p.hidden=true;return g?링크칸(p,g[1],g[0]):0}if(!모두[0].원본){p.hidden=true;return}return 링크칸(p,모두[0].원본,'사진을 불러오지 못했습니다','원본 페이지에서 보기')}
   p.hidden=false;const w=p.clientWidth;if(!w||w==폭&&!다시)return;폭=w;const 담=쓸.filter(a=>a.우리),볼=담.length?담:쓸,줄=사진고름(볼,w),앞=document.activeElement?.closest?.('#pic')?document.activeElement:null;
   크.className='lk';크.textContent='크게 보기'+이름;const 틀=document.createElement('div');틀.className='ps';
   if(줄){p.className='pic row';되돌();틀.append(...줄.map(칸))}
   else{p.className='pic side';const a=볼[0],b=칸(a),곁=document.createElement('div');곁.className='sd';글&&곁.append(글);되돌림상태();const 기둥=document.createElement('div');기둥.className='pw';기둥.append(b,크);틀.append(기둥,곁);p.replaceChildren(틀);const [,,h0]=사진높이(),가=(h,몫=.56)=>b.style.setProperty('--h',Math.min(h,w*몫/(a.w/a.h))+'px'),합=()=>[...곁.children].reduce((s,e)=>{const c=getComputedStyle(e);return s+e.offsetHeight+(parseFloat(c.marginTop)||0)+(parseFloat(c.marginBottom)||0)},0),맞춤=()=>{가(h0);for(let k=0;k<2;k++){const t=합();if(t>b.offsetHeight)가(Math.min(t,h0*1.3))}if(합()>h0*1.3)가(h0,.4);return 합()<=b.offsetHeight+3};맞춤();
    // 글이 짧아 옆이 비면 절터는 상태 설명을, 석탑은 「볼 것」이나 층수·높이·지금 상태를 채운다. 들어갈 때만
    const 덧=r.볼것||[r.층수,r.높이,r.현존상태].filter(Boolean).join(' · ');let v=상태;if(!v&&덧){v=document.createElement('p');v.className='see';v.textContent=덧}
    if(v){곁.append(v);if(!맞춤()){if(v==상태)되돌림상태();else v.remove();맞춤()}}곁.style.setProperty('--ph',b.offsetHeight+'px')}
   if(줄)p.replaceChildren(틀,크);if(모두[0].sj)크.after(sj줄());
   if(앞?.isConnected&&앞!=document.activeElement)앞.focus({preventScroll:true})};
  const 크=document.createElement('button');크.type='button';크.onclick=()=>크게(r,모두,크,0);
  const 관=new ResizeObserver(()=>{if(!p.isConnected)관.disconnect();else 놓기()});놓기();관.observe(p)};
 r._lt?그림(window.유적사진):사진책받기(r).then(그림,()=>{})}
function 크게(r,L,온,첫=0){let g=$('#pv');if(!g){g=document.createElement('dialog');g.id='pv';document.body.append(g);g.addEventListener('click',e=>{if(e.target==g)g.close()})}
 let n=첫;const 아낌=navigator.connection?.saveData,큼=a=>a.kb>1500||아낌;
 g.setAttribute('aria-labelledby','pvt');g.innerHTML=`<div class="pv-h"><h2 id="pvt" tabindex="-1">${esc(r.이름)}</h2><span id="pvn" aria-live="polite"></span><button type="button" class="pv-x" aria-label="닫기">×</button></div><div class="pv-s"></div><div class="pv-f"><div class="pv-c"></div>${L.length>1?'<div class="pv-b"><button type="button" class="b" aria-label="앞 사진">←</button><button type="button" class="b" aria-label="다음 사진">→</button></div>':''}</div>`;
 const q=s=>g.querySelector(s),칸=q('.pv-s');
 const 넘김=d=>{n=(n+d+L.length)%L.length;보임()};
 function 보임(){const a=L[n],내=a;q('#pvn').textContent=L.length>1?`${n+1} / ${L.length}`:'';
  q('.pv-c').innerHTML=a.sj?sj설명(a):`${a.d?`<b>${esc(a.d)}</b>`:''}<p>찍은 이 ${esc(a.이)}</p><p>이용 조건 ${/^공공누리/.test(a.조건)?`<small>${esc(a.조건)}</small>`:밖(a.조건주소,esc(a.조건))}</p>${a.원본?`<p>${밖(a.원본,a.곳+'에서 원본 보기')}</p>`:''}`;
  칸.innerHTML='';const 앞=new Image(a.w,a.h);앞.alt=r.이름+(a.d?', '+a.d:'');앞.className='s';lt.앞(앞,a,!!a.큰&&!큼(a));칸.append(앞);
  const 안됨=()=>{앞._lt?.();칸.querySelector('.pv-m')?.remove();칸.insertAdjacentHTML('beforeend',`<p class="pv-m">${a.우리?'큰 사진이 지금 열리지 않아 작은 사진을 보여 드립니다.':'큰 사진을 불러오지 못했습니다.'} ${a.원본?밖(a.원본,'원본 페이지에서 보기'):''}</p>`)};
  let 우=a.우리;앞.onerror=()=>{if(우){우='';앞.src=a.작은}else if(L[n]==내)앞.remove()};
  const 받기=()=>{const m=document.createElement('p');m.className='pv-m';m.setAttribute('role','status');m.textContent='큰 사진을 받고 있습니다';if(칸.contains(document.activeElement))q('#pvt').focus({preventScroll:true});칸.querySelector('.pv-m')?.remove();칸.append(m);const b=new Image(a.w,a.h);b.alt=앞.alt;b.onload=()=>{if(L[n]!=내||!g.open)return;칸.replaceChildren(b)};b.onerror=()=>{if(L[n]==내)안됨()};b.src=a.큰;g.멈춤=()=>{b.onload=b.onerror=null;if(!b.complete)b.src=''}};
  g.멈춤?.();g.멈춤=null;if(!a.큰)return;if(큼(a)){const b=document.createElement('button');b.type='button';b.className='b pv-m';b.textContent='원본 크기로 보기'+(a.kb?` · ${a.kb<1024?a.kb+'KB':(a.kb/1024).toFixed(1)+'MB'}`:'');b.onclick=받기;칸.append(b)}else 받기()}
 q('.pv-x').onclick=()=>g.close();const [앞단추,뒤단추]=g.querySelectorAll('.pv-b button');if(앞단추){앞단추.onclick=()=>넘김(-1);뒤단추.onclick=()=>넘김(1)}
 g.onkeydown=e=>{if(L.length>1&&(e.key=='ArrowLeft'||e.key=='ArrowRight')){e.preventDefault();넘김(e.key=='ArrowLeft'?-1:1)}};
 let x0=null,y0;칸.ontouchstart=e=>{x0=e.touches.length==1?e.touches[0].clientX:null;y0=e.touches[0].clientY};칸.ontouchend=e=>{if(x0==null||L.length<2||window.visualViewport?.scale>1.05)return;const d=e.changedTouches[0].clientX-x0,h=e.changedTouches[0].clientY-y0;if(Math.abs(d)>50&&Math.abs(d)>Math.abs(h)*1.5)넘김(d>0?-1:1)};
 g.onclose=()=>{g.멈춤?.();g.멈춤=null;g.innerHTML='';온?.isConnected&&온.focus({preventScroll:true})};
 보임();g.showModal();q('#pvt').focus({preventScroll:true})}

// ── 한국의 사지 아카이브 사진(공공누리 제4유형): 파일을 옮겨 담지 않고 아카이브 서버의 것을 그대로 불러온다. 자르거나 덧입히지 않는다. 다른 사진이 없는 곳에서만 쓴다 ──
const sj뿌리='https://d133rm4ogbfdzw.cloudfront.net/memex/',sj첫='https://templesite.co.kr/';
const sj받음={};const sj글=이름=>sj받음[이름]??=new Promise((g,b)=>{const s=document.createElement('script');s.src=lt.u(BASE+'app/'+이름+'.js');s.onload=()=>g();s.onerror=()=>{s.remove();delete sj받음[이름];b()};document.body.append(s)});
// 목록: {곳:묶음 번호}, 묶음: {곳:[아카이브 쪽 번호('' 는 첫 화면), [[보통,큰,폭,높이]…]]}
const sj받기=id=>sj글('sj').then(()=>{const n=window.사지목?.[id];if(n==null)return null;return sj글('sj-'+n).then(()=>{const v=window.사지칸?.[id];return v?v[1].map(([m,l,w,h])=>['s',m,l,w,h,v[0]]):null})}).catch(()=>null);
const sj주소=t=>t?sj뿌리+t.replace('?','?Expires=').replace('&','&Signature=')+'&Key-Pair-Id=K2ACQX3DHH72RZ':'';
const sj풀기=c=>{const [,m,l,w,h,u]=c;return{sj:1,w,h,kb:0,d:'',작은:sj주소(m),큰:sj주소(l),이:'국가유산청·(재)불교문화유산연구소',조건:'공공누리 제4유형',원본:u?sj첫+'search/'+u:sj첫,곳:'한국의 사지 아카이브'}};
const sj줄=()=>{const s=document.createElement('span');s.className='sjs';s.textContent='사지 아카이브 · 공공누리 4유형';return s};
const sj설명=a=>`<p>출처: 국가유산청·(재)불교문화유산연구소, 한국의 사지 아카이브</p><p>${밖('https://www.kogl.or.kr/info/licenseType4.do','공공누리 제4유형')} (출처 표시, 비상업적 이용, 변경 금지)</p><p>${밖(a.원본,a.원본==sj첫?'한국의 사지 아카이브 첫 화면':'아카이브의 이 유적 쪽 보기')}</p>`;
document.head.insertAdjacentHTML('beforeend','<style>.pic .ph1.sj img,.pv-s img{object-fit:contain}.pic .sjs{display:block;width:0;min-width:100%;margin:4px 0;font-size:12px;line-height:1.5;color:var(--sub)}</style>');

draw();
try{map=new maplibregl.Map({container:'map',center:[127.9,36],zoom:7,minZoom:5,maxZoom:18,attributionControl:{compact:false},dragRotate:false,pitchWithRotate:false,localIdeographFontFamily:'StupaGothic,"Apple SD Gothic Neo","Noto Sans KR",sans-serif'});
map.setStyle('https://tiles.openfreemap.org/styles/liberty',{transformStyle:(a,s)=>종이(s)});map.on('move',눈금청);map.on('resize',눈금청);눈금청();map.touchZoomRotate.disableRotation();map.addControl(new maplibregl.NavigationControl({showCompass:false}),'top-left');map.addControl(new maplibregl.GeolocateControl({trackUserLocation:false}),'top-left');map.addControl(new maplibregl.ScaleControl({maxWidth:90}),'bottom-right');home();
map.on('error',e=>{if(!ready)note('배경 지도를 불러오지 못했습니다. 인터넷 연결을 확인해 주세요. 목록과 설명은 그대로 보실 수 있습니다.')});
map.on('load',()=>{for(const k in ART)if(쓰는그림.has(k))map.addImage('i-'+k,paint(k),{pixelRatio:4});for(const k in FAR)if(쓰는그림.has(k))map.addImage('f-'+k,paint(k,FAR),{pixelRatio:4});const 터그림=['step',['zoom'],['concat','f-',['get','k']],11,['concat','i-',['get','k']]];
 map.addSource('p',{type:'geojson',data:geo([])});map.addSource('sel',{type:'geojson',data:geo([])});
 // 멀리서는 모든 곳을 작은 점으로 깔고, 겹치지 않는 만큼만 차례가 앞인 곳부터 그림 표시를 얹는다. 가까이 가면(9.5단계) 모두 그림으로 보인다
 const Z=9.5,isT=['match',['get','k'],['t','j','tg','jg','tp','jp'],true,false],급색=['match',['slice',['get','k'],-1],'g',국색,'p',먹,돌],T=isT,S=['!',isT];
 map.addLayer({id:'dot',type:'circle',source:'p',maxzoom:Z,layout:{'circle-sort-key':['-',0,['get','o']]},paint:{'circle-radius':['interpolate',['linear'],['zoom'],6,['+',['match',['get','c'],0,1.5,1.35],['*',.22,['get','s']]],Z,['+',['match',['get','c'],0,2.6,2.4],['*',.4,['get','s']]]],'circle-color':['match',['get','c'],0,급색,'#fbfaf7'],'circle-opacity':.9,'circle-stroke-color':['match',['get','c'],0,'#fff',급색],'circle-stroke-width':['match',['get','c'],0,.6,1],'circle-stroke-opacity':['match',['get','c'],[4,5],.7,.95]}});
 const size=k=>{const[a,b,c,d]=SZ[k],e=v=>['/',['*',v,['+',a,['*',b,['get','s']]]],24];return['interpolate',['linear'],['zoom'],6,e(.62),10,e(1),15,['/',['+',c,['*',d,['get','s']]],24]]};
 const base={'icon-allow-overlap':['step',['zoom'],false,Z,true],'icon-ignore-placement':['step',['zoom'],false,Z,true],'icon-padding':['step',['zoom'],2.5,Z,1],'symbol-sort-key':['step',['zoom'],['get','o'],Z,['-',0,['get','o']]]};
 const glow=(id,f,c)=>map.addLayer({id,type:'circle',source:'sel',filter:f,paint:{'circle-radius':['interpolate',['linear'],['zoom'],10,17,15,25],'circle-color':c,'circle-opacity':.24,'circle-stroke-color':c,'circle-stroke-width':1.5,'circle-stroke-opacity':.7}});
 glow('on-s',S,TEAL);glow('on-t',T,RED);
 const C=(...n)=>['match',['get','c'],n,true,false],그림=(id,f,k)=>map.addLayer({id,type:'symbol',source:'p',filter:f,layout:{...base,'icon-image':터그림,'icon-anchor':['step',['zoom'],'center',Z,'top'],'icon-size':size(k)}});
 // 흐린 표시(4·5)를 맨 아래에 깔아, 겹치면 볼 것이 있는 곳이 위에 오게 한다
 그림('weak',C(4,5),'w');그림('hall',C(6),'s');그림('site',C(1,2,3),'s');
 map.addLayer({id:'tap',type:'symbol',source:'p',filter:T,layout:{...base,'icon-image':['step',['zoom'],['concat','f-',['get','k']],12,['concat','i-',['get','k']]],'icon-anchor':['step',['zoom'],'center',Z,'bottom'],'icon-size':size('t')}});
 // 고른 곳은 멀리서도 그림이 꼭 보이게 한 번 더 얹는다
 const pick=(id,f,k,앞='i-')=>map.addLayer({id,type:'symbol',source:'sel',maxzoom:Z,filter:f,layout:{'icon-allow-overlap':true,'icon-ignore-placement':true,'icon-image':['concat',앞,['get','k']],'icon-anchor':'center','icon-size':size(k)}});
 pick('pk-w',C(4,5),'w');pick('pk-s',C(1,2,3,6),'s');pick('pk-t',T,'t','f-');
 const lab=(id,z,f,up)=>map.addLayer({id,type:'symbol',source:'p',minzoom:z,filter:f,layout:{'text-field':['get','name'],'text-font':['Noto Sans Regular'],'text-size':13,'text-offset':['interpolate',['linear'],['zoom'],10,['literal',[0,up?-1.75:1.25]],15,['literal',[0,up?-2.75:2.28]]],'text-anchor':up?'bottom':'top','symbol-sort-key':['get','o'],'text-optional':true},paint:{'text-color':up?GRAY:TEAL,'text-halo-color':'#fff','text-halo-width':1.8}});
 lab('l5',10.5,['all',T,['<',['get','o'],50]],1);lab('lt',12.5,['all',T,['>=',['get','o'],50]],1);lab('ls',12.8,S,0);
 const mid=window.__mid=id=>{const r=by[id],k=무리(cls(r)),q=map.project([r.경도,r._y]),h=px(k,r._s,map.getZoom())*14/12/2;if(map.getZoom()<10)return{x:q.x,y:q.y};return{x:q.x,y:q.y+(k=='t'?-h:h)}};
 ready=true;map.__지도됨=1;map.once("idle",산그늘);눈금청();draw(true);mark();window.__map=map;
 map.on('click',e=>{const p=e.point,f=map.queryRenderedFeatures([[p.x-9,p.y-9],[p.x+9,p.y+9]],{layers:['tap','site','hall','weak','dot'].filter(l=>map.getLayer(l))});if(!f.length)return;const d=x=>{const q=mid(x.properties.id);return Math.hypot(q.x-p.x,q.y-p.y)};f.sort((a,b)=>d(a)-d(b));if(map.getZoom()>=9&&window.plPick?.(f,p))return;const id=f[0].properties.id;show(id,false);if(map.getZoom()<9)return map.easeTo({center:[by[id].경도,by[id].위도],zoom:9.8,duration:500,offset:innerWidth<=820?[0,-innerHeight*.18]:[-200,0]});const h=map.getContainer().clientHeight,q=map.project([by[id].경도,by[id].위도]);if(innerWidth<=820&&q.y>h*.36)map.panBy([0,q.y-h*.25],{duration:300})});
 for(const l of['tap','site','hall','weak','dot']){map.on('mouseenter',l,()=>map.getCanvas().style.cursor='pointer');map.on('mouseleave',l,()=>map.getCanvas().style.cursor='')}})}catch(e){note('이 브라우저에서는 지도를 그릴 수 없습니다. 목록과 설명은 보실 수 있습니다.')}
const go=()=>{let i='';try{i=decodeURIComponent(location.hash.slice(1))}catch{}if(by[i])show(i,true)};addEventListener('hashchange',go);go();window.__draw=()=>drawn;
