// 옛 사진 쪽. 만드는 곳=새디자인/옛사진방
(()=>{
'use strict';
const D=window.GP,L=window.GL,말=L.말,방=L.방,갈래=D.갈래,$=s=>document.querySelector(s),만들=(t,c,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e};
const 글=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const 수=n=>n.toLocaleString(L.언),채=(s,o)=>s.replace(/\{(\w+)\}/g,(_,k)=>o[k]),장=n=>채(말.몇장,{n:수(n)});
const 조용=matchMedia('(prefers-reduced-motion:reduce)'),손=matchMedia('(hover:none)'),좁=matchMedia('(max-width:820px)');
const 작은=n=>L.길+'app/gp/'+n+'.webp',큰=n=>'https://www.museum.go.kr/dryplate/imagePath.do?check=E&imgFile=pan'+n+'.jpg',박=n=>'https://www.museum.go.kr/dryplate/searchplate_view.do?relicnum='+n;
const 번호={},풀=a=>번호[a[0]]||(번호[a[0]]={n:a[0],t:a[1],k:갈래[a[2]],r:a[3],g:a[4],y:a[5],w:a[6],h:a[7],u:a[8]});
const 꼴=D.꼴,방사진=D.걸.map(a=>a.map(풀)),큰수=r=>꼴[r]==='둘'?2:1;
const 열수=()=>+getComputedStyle(document.documentElement).getPropertyValue('--c')||5;
const 건수=(r,c)=>Math.floor((방사진[r].length-큰수(r))/c)*c;
let 걷는=[];const 걷는셈=()=>{const c=열수();걷는=방사진.flatMap((a,r)=>a.slice(0,큰수(r)+건수(r,c)))};걷는셈();
const 곳해=p=>[L.곳[p.g]||'',p.y?채(말.촬영,{y:p.y}):''].filter(Boolean).join(' · ');
const 유이름=p=>p.u>=0?L.유[p.u]:'',지도길=p=>{const u=D.유[p.u];return (u[1]===2?L.길+'others.html':'../index.html')+'#'+encodeURIComponent(u[0])};
const 원문=L.언==='ko'?'':' lang="ko"';   const 줄임=s=>String(s).toLowerCase().replace(/\s+/g,'');
const 찾말=p=>p.z||(p.z=줄임([p.t,L.곳[p.g]||'',L.곳찾[p.g]||'',유이름(p),p.k,L.갈래[p.k],방[p.r].이름,p.n].join('|')));

let 모든=null,기다림=null;
const 쉴=f=>window.requestIdleCallback?requestIdleCallback(f,{timeout:300}):setTimeout(f,0);
const 전체=()=>기다림||(기다림=fetch(L.길+'app/gp/'+D.목록).then(r=>{if(!r.ok)throw 0;return r.json()}).then(a=>new Promise(ok=>{const o=[];let i=0,j=0;
    const 말틱=()=>{const e=Math.min(o.length,j+300);for(;j<e;j++)찾말(o[j]);if(j<o.length)쉴(말틱)};
    const 틱=()=>{const e=Math.min(a.length,i+400);for(;i<e;i++)o.push(풀(a[i]));if(i<a.length)쉴(틱);else{모든=o;ok(o);쉴(말틱)}};틱()})).catch(e=>{기다림=null;throw e}));
const 방전체=r=>모든.filter(p=>p.r===r);

const 읽=()=>{const o={};location.hash.slice(1).split('&').forEach(s=>{const i=s.indexOf('=');if(i>0)try{o[s.slice(0,i)]=decodeURIComponent(s.slice(i+1))}catch{}});return o};
const 쓸=o=>{const s=['q','k','r','p'].filter(k=>o[k]).map(k=>k+'='+encodeURIComponent(o[k])).join('&');return s?'#'+s:location.pathname+location.search};
const 옮=(o,밀)=>{const u=쓸(o);if(밀){history.pushState({깊:(history.state?.깊||0)+1},'',u);if('scrollRestoration' in history)history.scrollRestoration='manual'}else history.replaceState(history.state,'',u)};

const hero=$('#hero'),big=$('#big'),bw=big.firstElementChild;
bw.innerHTML=[...'1909—1945'].map((c,i)=>`<span class="k"><i style="--i:${i}">${c}</i></span>`).join('');
const 맞춤=()=>{const ks=[...bw.children],cv=document.createElement('canvas').getContext('2d'),cs=getComputedStyle(big);cv.font='700 100px '+cs.fontFamily;
  const M=ks.map(k=>{const m=cv.measureText(k.textContent);return{L:-m.actualBoundingBoxLeft/100,R:(m.width-m.actualBoundingBoxRight)/100}}),T=-.045,G=.07;
  ks.forEach((k,i)=>{if(!i)return;const 줄표=k.textContent==='—'||ks[i-1].textContent==='—';k.style.marginLeft=(줄표?G-M[i-1].R-M[i].L:T)+'em'});
  big.style.fontSize='100px';bw.style.marginLeft='0';const w=bw.getBoundingClientRect().width-(M[0].L+M[M.length-1].R)*100,m=parseFloat(cs.paddingLeft),z=Math.floor((innerWidth-2*m)/w*1000)/10;
  big.style.fontSize=z+'px';bw.style.marginLeft=-M[0].L*z+'px';hero.style.setProperty('--bt',big.offsetTop+big.offsetHeight+'px')};
const 자리잡=()=>hero.style.setProperty('--bt',big.offsetTop+big.offsetHeight+'px');자리잡();hero.classList.add('pos');
const 큰켜=()=>{맞춤();hero.classList.add('rdy')};
(document.fonts?.load?document.fonts.load('700 100px '+getComputedStyle(big).fontFamily,'1909—1945').catch(()=>{}):Promise.resolve()).then(()=>requestAnimationFrame(큰켜));
const hp=$('#hp'),첫들=D.들.map(풀);let 첫=0;
첫들.forEach((p,i)=>{const m=만들('img');if(i)m.dataset.s=작은(p.n);else{m.src=작은(p.n);m.className='on';m.fetchPriority='high'}m.alt=i?'':p.t;m.width=p.w;m.height=p.h;m.decoding='async';hp.append(m)});
const 첫바꿈=()=>{if(document.hidden||!v.hidden||scrollY>innerHeight)return;const 다음=hp.children[(첫+1)%첫들.length];if(다음.dataset.s){다음.src=다음.dataset.s;delete 다음.dataset.s;다음.decode?.().then(첫바꿈,()=>{});return}
  hp.children[첫].classList.remove('on');첫=(첫+1)%첫들.length;hp.children[첫].classList.add('on');hp.children[첫].alt=첫들[첫].t};
if(!조용.matches&&첫들.length>1)setInterval(첫바꿈,5000);
hp.onclick=()=>열(걷는,첫들[첫],hp.children[첫]);
$('#rooms').innerHTML=방.map((b,i)=>`<a href="#r${i+1}" data-r="${i}"><span>${글(b.이름)}</span><small>${수(D.방수[i])}</small></a>`).join('');
requestAnimationFrame(()=>requestAnimationFrame(()=>document.body.classList.add('go')));

const 칸=p=>`<button type="button" class="ce" data-n="${p.n}" aria-label="${글(채(말.크게,{t:p.t}))}"><span class="ph"><img src="${작은(p.n)}" alt="" width="${p.w}" height="${p.h}" loading="lazy" decoding="async"></span></button>`;
const 큰칸=p=>`<button type="button" class="fe" data-n="${p.n}" aria-label="${글(채(말.크게,{t:p.t}))}" style="--ar:${(p.w/p.h).toFixed(4)}"><img src="${작은(p.n)}" alt="${글(p.t)}" width="${p.w}" height="${p.h}" loading="lazy" decoding="async"></button>`;
const 이름표=p=>`<div class="rl"><b${원문}>${글(p.t)}</b><span>${글(곳해(p))}</span></div>`;
const walk=$('#walk');
walk.innerHTML=방.map((b,r)=>{const a=방사진[r],n=큰수(r),f=a.slice(0,n),k=꼴[r];
  const 머리=`<p class="rn">${r+1} / ${방.length}</p><h2 id="rh${r}">${글(b.이름)}<sup>${수(D.방수[r])}</sup></h2><p class="rd">${글(b.말)}</p>`;
  const 속=k==='하나'?`<div class="rt">${머리}${이름표(f[0])}</div>${큰칸(f[0])}`
    :k==='둘'?`<div class="rt">${머리}</div><div class="fp">${f.map(p=>`<div class="ff" style="--ar:${(p.w/p.h).toFixed(4)}">${큰칸(p)}${이름표(p)}</div>`).join('')}</div>`
    :`<div class="rt">${머리}</div>${큰칸(f[0])}${이름표(f[0])}`;
  return `<section class="rm" id="r${r+1}" data-r="${r}" aria-labelledby="rh${r}"><div class="rh ${{하나:'k1',둘:'k2',넓게:'k3'}[k]}">${속}</div><div class="gr"></div>${D.방수[r]>a.length?`<a class="all" href="#r=${r+1}" data-all="${r}"><span>${글(채(말.모두보기,{n:수(D.방수[r])}))}</span></a>`:''}</section>`}).join('');
const rms=[...walk.children],grs=rms.map(s=>s.querySelector('.gr'));
const 키=new ResizeObserver(es=>es.forEach(e=>e.target.style.setProperty('--h',e.target.offsetHeight+'px')));[hero,...rms].forEach(e=>키.observe(e));
const 방자리=r=>{let y=walk.offsetTop;for(let i=0;i<r;i++)y+=rms[i].offsetHeight+parseFloat(getComputedStyle(rms[i]).marginBottom);return y};
$('#rooms').onclick=e=>{const a=e.target.closest('a');if(!a)return;e.preventDefault();scrollTo({top:방자리(+a.dataset.r),behavior:조용.matches?'auto':'smooth'})};
const 본=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');본.unobserve(e.target)}}),{rootMargin:'0px 0px -6% 0px'});
let 지금열=0;const 걸린방=new Set();
const 방걸=r=>{const c=지금열,g=grs[r],n=건수(r,c),a=방사진[r].slice(큰수(r),큰수(r)+n),표=g.표=(g.표||0)+1;g.textContent='';let i=0;     const 틱=()=>{if(g.표!==표)return;const e=Math.min(a.length,i+c*2),m=document.createElement('template');m.innerHTML=a.slice(i,e).map(칸).join('');[...m.content.children].forEach((x,k)=>{x.style.setProperty('--j',(i+k)%c);본.observe(x)});g.append(m.content);i=e;if(i<a.length)requestAnimationFrame(틱)};틱()};
const 줄맞춤=()=>{const c=열수();if(c===지금열)return;지금열=c;걷는셈();grs.forEach((g,r)=>{const n=건수(r,c);g.hidden=!n;g.style.aspectRatio=n?`${c} / ${n/c}`:'';if(걸린방.has(r))방걸(r)})};
줄맞춤();
const 가까이=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const r=+e.target.dataset.r;가까이.unobserve(e.target);걸린방.add(r);방걸(r)}),{rootMargin:'120% 0px'});rms.forEach(s=>가까이.observe(s));
walk.querySelectorAll('.fe').forEach(e=>본.observe(e));
const 눌림=e=>{const b=e.target.closest('.ce,.fe');if(!b)return;열(res.hidden?걷는:결과,번호[b.dataset.n],b.querySelector('img'),b)};
walk.addEventListener('click',e=>{const a=e.target.closest('.all');if(a){e.preventDefault();두던=scrollY;옮({r:+a.dataset.all+1},true);그림();return}눌림(e)});

const now=$('#now'),top=$('#top');let 든=null,지금방=-1,틱중=0,본때=0,본뒤=0;
const 표=()=>{let a='';
  if(든){const p=번호[든.dataset.n];a=[p.t,곳해(p)].filter(Boolean).join(' · ')}
  else if(res.hidden&&지금방>=0)a=`${방[지금방].이름} · ${장(D.방수[지금방])}`;
  if(a)now.textContent=a;now.classList.toggle('on',!!a)};
const 든칸=c=>{if(c===든)return;든?.classList.remove('ac');든=c;c?.classList.add('ac');표()};
document.addEventListener('pointerover',e=>{if(e.pointerType==='mouse')든칸(e.target.closest?.('.ce,.fe'))});
document.addEventListener('focusin',e=>{if(e.target.matches?.('.ce,.fe'))든칸(e.target)});
const 굴림=()=>{틱중=0;const y=scrollY,h=innerHeight,방안=res.hidden;
    const T=방안?rms.map(s=>s.getBoundingClientRect()):null;let 가=든,볼=false;
  if(손.matches){const t=performance.now();if(t-본때>120){본때=t;볼=true;가=document.elementFromPoint(innerWidth/2,h/2)?.closest?.('.ce,.fe')||null}clearTimeout(본뒤);본뒤=setTimeout(()=>{본때=0;굴림()},160)}
  top.classList.toggle('sc',y>8);
  if(!방안){격놓();if(지금방!==-1){지금방=-1;표()}}
  else{let r=-1;       for(let i=rms.length-1;i>=0;i--){if(r<0&&T[i].top<h*.6&&T[i].bottom>h*.3)r=i;const s=rms[i],덮=i<rms.length-1&&T[i+1].top<=0;if(s.덮!==덮){s.덮=덮;s.style.visibility=덮?'hidden':''}}
    {const 덮=T[0].top<=0;if(hero.덮!==덮){hero.덮=덮;hero.style.visibility=덮?'hidden':''}}
    if(r!==지금방){지금방=r;표()}}
  if(볼)든칸(가)};
addEventListener('scroll',()=>{if(!틱중)틱중=requestAnimationFrame(굴림)},{passive:true});
addEventListener('resize',()=>{if(hero.classList.contains('rdy'))맞춤();else 자리잡();줄맞춤();격놓(1);if(!v.hidden){자리();줄칸()}});

const sb=$('#sb'),q=$('#q'),ch=$('#ch'),res=$('#res'),find=$('#find');let 결과=[],두던=0,격=null;
const 격놓=다시=>{if(!격||res.hidden)return;const el=격.el,목=격.목,c=열수(),cw=el.clientWidth/c,행=Math.ceil(목.length/c);
  if(다시||c!==격.c||Math.abs(cw-격.cw)>.01){격.c=c;격.cw=cw;el.style.height=행*cw+'px';격.줄.forEach(e=>e.remove());격.줄.clear()}
  const t=-el.getBoundingClientRect().top,h=innerHeight,a=Math.max(0,Math.floor((t-h*.8)/cw)),b=Math.min(행,Math.ceil((t+h*1.8)/cw));
  for(const [i,e] of 격.줄)if(i<a-4||i>=b+4){e.remove();격.줄.delete(i)}
  for(let i=a;i<b;i++)if(!격.줄.has(i)){const e=만들('div','vw',목.slice(i*c,i*c+c).map(칸).join(''));e.style.transform=`translateY(${i*cw}px)`;el.append(e);격.줄.set(i,e)}};
const 격보여=p=>{if(!격)return null;const i=격.목.indexOf(p);if(i<0)return null;const 줄=Math.floor(i/격.c),y=격.el.getBoundingClientRect().top+scrollY+줄*격.cw;
  if(y<scrollY+60||y+격.cw>scrollY+innerHeight-20)scrollTo(0,y-(innerHeight-격.cw)/2);격놓();return 격.el.querySelector(`[data-n="${p.n}"]`)};
ch.innerHTML=갈래.map(k=>`<button type="button" class="cp" data-k="${k}" aria-pressed="false">${글(L.갈래[k])}<small></small></button>`).join('');
const 말들=s=>s.trim().split(/\s+/).filter(Boolean).map(줄임);
const 찾음=(s,k)=>{const ws=말들(s);return 모든.filter(p=>(!k||p.k===k)&&ws.every(w=>찾말(p).includes(w)))};
const 갈래수=(s,k)=>{const 셈={};if(모든)for(const p of 찾음(s,''))셈[p.k]=(셈[p.k]||0)+1;else 갈래.forEach((x,i)=>셈[x]=D.갈래수[i]);
  ch.querySelectorAll('.cp').forEach(b=>{const n=셈[b.dataset.k]||0,on=b.dataset.k===k;b.lastElementChild.textContent=수(n);b.setAttribute('aria-pressed',on);b.disabled=!n&&!on})};
const 바열=on=>{sb.hidden=!on;find.setAttribute('aria-expanded',on);if(on){q.focus({preventScroll:true});전체().catch(()=>{})}};
const 그림=()=>{const o=읽(),s=o.q||'',k=갈래.includes(o.k)?o.k:'',찾는=!!(s.trim()||k),r=!찾는&&+o.r>=1&&+o.r<=방.length?+o.r-1:-1,on=찾는||r>=0;
  if(q.value!==s&&document.activeElement!==q)q.value=s;
  if(!on){갈래수('','');if(!res.hidden){res.hidden=true;res.innerHTML='';격=null;hero.hidden=walk.hidden=false;결과=[];scrollTo(0,두던);굴림()}return}
  if(res.hidden){if(!history.state?.깊)두던=0;hero.hidden=walk.hidden=true;res.hidden=false;지금방=-1}
  res.classList.toggle('rv',r>=0);if(찾는)바열(true);else if(!sb.hidden)바열(false);
  if(!모든){res.innerHTML=`<p class="no">${글(말.받는중)}</p>`;격=null;scrollTo(0,0);전체().then(그림,()=>{res.innerHTML=`<p class="no">${글(말.못받음)}</p>`});return}
  갈래수(s,k);결과=r>=0?방전체(r):찾음(s,k);const n=결과.length,머리=r>=0?글(방[r].이름):[s.trim()?채(말.따옴,{s:글(s.trim())}):'',k?글(L.갈래[k]):''].filter(Boolean).join(' · ');
  let h=`<div class="qh"><h2>${머리}</h2><span>${장(n)}</span></div>`;
  if(r>=0)h+=`<p class="qd">${글(방[r].말)}</p><p class="qm"><a href="./" data-back>${글(말.방으로)}</a></p>`;
  if(!n)h+=`<p class="no">${글(말.없음)}</p><div class="qs">${갈래.map(x=>`<button type="button" class="cp" data-k="${x}">${글(L.갈래[x])}</button>`).join('')}</div>`;
  else{if(r<0&&결과[0].u>=0&&결과.every(p=>p.u===결과[0].u))h+=`<p class="qm"><a class="mp" href="${지도길(결과[0])}">${글(채(말.지도에서,{s:유이름(결과[0])}))}</a></p>`;
    h+=`<div class="gr vg"></div>`}
  res.innerHTML=h;든칸(null);표();const el=res.querySelector('.vg');격=el?{el,목:결과,c:0,cw:0,줄:new Map()}:null;
  if(같은(s,k,r))격놓();else{scrollTo(0,0);격놓()}앞꼴=[s,k,r].join('|')};
let 앞꼴='';const 같은=(s,k,r)=>앞꼴===[s,k,r].join('|');
const 찾기옮=(s,k)=>{const o=읽(),전=!!(o.q||o.k||o.r),후=!!(s.trim()||k);
  if(전&&!후&&history.state?.깊){history.back();return}
  if(!전&&후)두던=scrollY;옮({q:s,k},!전&&후);그림()};
let 늦;q.addEventListener('input',()=>{clearTimeout(늦);늦=setTimeout(()=>찾기옮(q.value,읽().k||''),160)});
q.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();q.blur()}});
ch.onclick=e=>{const b=e.target.closest('.cp');if(b)찾기옮(q.value,읽().k===b.dataset.k?'':b.dataset.k)};
res.addEventListener('click',e=>{const b=e.target.closest('.cp'),뒤=e.target.closest('[data-back]');
  if(b){q.value='';찾기옮('',b.dataset.k)}
  else if(뒤){e.preventDefault();if(history.state?.깊)history.back();else{옮({});그림()}}
  else 눌림(e)});
find.onclick=()=>바열(sb.hidden);
$('#qx').onclick=()=>{q.value='';바열(false);if(읽().q||읽().k)찾기옮('','');find.focus()};

const v=$('#v'),vs=$('#vs'),vr=$('#vr'),vc=$('#vc'),vf=vc.parentNode,vn=$('#vn'),vg=$('#vg'),v1=$('#v1');
const tr=만들('div','tr'),칸들=[0,1,2].map(i=>{const s=만들('div','sl s'+i);tr.append(s);return s});vs.append(tr);
const vq=만들('div','vq');vr.append(vq);
let 줄=[],at=0,그=null,돌아갈=null,보던=false,보던y=0,탭=null,때=0,움=0,갈곳=-1,뒤채움=0,줄a=0,줄b=0;
const 옆=d=>줄.length>1?줄[(at+d+줄.length)%줄.length]:null;
const 넣=(s,p)=>{s.textContent='';s.p=p;if(!p)return null;const m=만들('img');m.src=작은(p.n);m.alt='';m.draggable=false;s.append(m);잼(s);return m};
const 잼=s=>{const m=s.firstElementChild,p=s.p;if(!m||!p)return;const pad=좁.matches?16:32,nb=vs.querySelector('.vm')?35:0,W=vs.clientWidth-2*pad,H=vs.clientHeight-2*pad-nb,z=Math.min(W/p.w,H/p.h);
  m.style.width=Math.round(p.w*z)+'px';m.style.height=Math.round(p.h*z)+'px'};
const 자리=()=>{칸들.forEach(잼);글자리()};
const 글자리=()=>{if(!그)return;const c=getComputedStyle(vf),왼=parseFloat(c.paddingLeft),끝=vf.clientWidth-parseFloat(c.paddingRight);vc.style.marginLeft=Math.max(0,Math.min(Math.round((vs.clientWidth-parseFloat(그.style.width))/2)-왼,끝-왼-320))+'px'};
const 글칸=p=>{vc.innerHTML=`<b${원문}>${글(p.t)}</b>${곳해(p)?`<p class="pl">${글(곳해(p))}</p>`:''}<p><a href="${박(p.n)}" target="_blank" rel="noopener">${글(말.소장)}<span class="dt"> · </span><span class="nw">${글(채(말.건판,{n:p.n}))}</span></a></p>${p.u>=0?`<p class="mp"><a href="${지도길(p)}">${글(채(말.지도에서,{s:유이름(p)}))}</a></p>`:''}`;
  vn.textContent=`${수(at+1)} / ${수(줄.length)}`;document.title=p.t+' | '+말.제목};
const 걸음=()=>좁.matches?48:56;
const 줄그림=가=>{const s=걸음(),a=Math.max(0,가-30),b=Math.min(줄.length,가+31);줄a=a;줄b=b;
  vq.innerHTML=줄.slice(a,b).map((p,j)=>`<button type="button" data-i="${a+j}" aria-label="${글(p.t)}" style="${좁.matches?'left':'top'}:${(a+j)*s}px"${a+j===at?' aria-current="true"':''}><img src="${작은(p.n)}" alt="" decoding="async"></button>`).join('')};
const 줄칸=()=>{const s=걸음(),길=줄.length*s-8+'px';vq.style.width=좁.matches?길:'';vq.style.height=좁.matches?'':길;줄그림(at)};
const 줄표=()=>{if(at<줄a+10&&줄a>0||at>=줄b-10&&줄b<줄.length)줄그림(at);
  vq.querySelector('[aria-current]')?.removeAttribute('aria-current');vq.querySelector(`[data-i="${at}"]`)?.setAttribute('aria-current','true');
  const s=걸음(),부=조용.matches?'auto':'smooth';if(좁.matches)vr.scrollTo({left:at*s+36-vr.clientWidth/2,behavior:부});else vr.scrollTo({top:at*s+40-vr.clientHeight/2,behavior:부})};
let 줄틱=0;vr.addEventListener('scroll',()=>{if(줄틱)return;줄틱=requestAnimationFrame(()=>{줄틱=0;const s=걸음(),가=Math.round(((좁.matches?vr.scrollLeft+vr.clientWidth/2-36:vr.scrollTop+vr.clientHeight/2-40))/s);if(가<줄a+8&&줄a>0||가>줄b-8&&줄b<줄.length)줄그림(Math.max(0,Math.min(줄.length-1,가)))})},{passive:true});
const 놓=가볍게=>{const p=줄[at],내=++때;vs.querySelector('.vm')?.remove();tr.classList.remove('mv');tr.style.transform='';
  그=넣(칸들[1],p);그.alt=p.t;if(가볍게){넣(칸들[0],null);넣(칸들[2],null)}else{넣(칸들[0],옆(-1));넣(칸들[2],옆(1))}vs.classList.toggle('one',줄.length<2);
    const m=그,im=new Image(),못=()=>{if(내!==때||m.dataset.big)return;if(!vs.querySelector('.vm')){vs.append(만들('p','vm',글(말.큰사진없음)));자리()}};
  const 재=setTimeout(못,9000);im.onload=()=>{clearTimeout(재);if(내!==때)return;m.src=im.src;m.dataset.big=1;if(vs.querySelector('.vm')){vs.querySelector('.vm').remove();자리()}};im.onerror=()=>{clearTimeout(재);못()};im.src=큰(p.n);
  글칸(p);자리();vc.classList.remove('off');if(!가볍게)줄표()};
const 끝=()=>{if(!움)return;clearTimeout(움);움=0;at=갈곳;놓()};
const 감=(d,j)=>{if(줄.length<2)return;끝();const 새=j??(at+d+줄.length)%줄.length;if(새===at){tr.classList.add('mv');tr.style.transform='';return}
  옮({...읽(),p:줄[새].n});
  if(조용.matches){at=새;놓();return}
  {const s=칸들[d>0?2:0];if(s.p!==줄[새])넣(s,줄[새])}
  갈곳=새;vc.classList.add('off');tr.classList.add('mv');tr.style.transform=`translate3d(${-d*100}%,0,0)`;움=setTimeout(끝,340)};
function 열(목록,p,원,단추,주소없이){끝();줄=목록.includes(p)?목록:걷는.includes(p)?걷는:모든?방전체(p.r):[p];at=줄.indexOf(p);돌아갈=단추||원||document.activeElement;
  const r0=원?.getBoundingClientRect();v.hidden=false;document.body.classList.add('lock');vq.innerHTML='';보던=!주소없이||!!history.state?.깊;보던y=scrollY;탭=null;놓(1);clearTimeout(뒤채움);뒤채움=setTimeout(()=>{if(v.hidden)return;줄칸();줄표();if(!움){넣(칸들[0],옆(-1));넣(칸들[2],옆(1))}},조용.matches?0:460);
  v1.setAttribute('aria-pressed',true);vg.setAttribute('aria-pressed',false);
  if(!주소없이)옮({...읽(),p:p.n},true);
  if(r0&&r0.width&&!조용.matches){const m=그,r1=m.getBoundingClientRect(),s=r0.width/r1.width;
    m.style.transformOrigin='0 0';m.style.transform=`translate(${r0.left-r1.left}px,${r0.top-r1.top}px) scale(${s})`;원.style.visibility='hidden';
    m.getBoundingClientRect();m.style.transition='transform .42s var(--ease)';m.style.transform='';
    setTimeout(()=>{m.style.transition='';m.style.transformOrigin='';원.style.visibility=''},440)}
  requestAnimationFrame(()=>{v.classList.add('on');requestAnimationFrame(()=>v.classList.add('lit'))});
  $('#vx').focus({preventScroll:true})}
const 닫힘=()=>{if(v.hidden)return;끝();v.classList.remove('on','lit');때++;document.body.classList.remove('lock');document.title=말.제목+' | TAP and SAJI';
  v1.setAttribute('aria-pressed',false);vg.setAttribute('aria-pressed',true);
  const 마침=()=>{v.hidden=true;칸들.forEach(s=>넣(s,null));그=null;vq.innerHTML=''};조용.matches?마침():setTimeout(마침,300);
    if(보던){const y=보던y,맞=()=>{if(Math.abs(scrollY-y)>1)scrollTo({top:y,behavior:'instant'})};if(돌아갈?.isConnected)돌아갈.focus({preventScroll:true});const 끝=()=>{for(const k of['scroll','wheel','touchstart','pointerdown','keydown'])removeEventListener(k,k=='scroll'?맞:끝)};맞();for(const k of['scroll','wheel','touchstart','pointerdown','keydown'])addEventListener(k,k=='scroll'?맞:끝,{passive:true});setTimeout(끝,700);return}   const p=줄[at];let b=null;
  if(!res.hidden)b=p&&격보여(p);
  else{b=p&&walk.querySelector(`[data-n="${p.n}"]`)||(돌아갈?.isConnected?돌아갈:null);
    if(b){const t=b.getBoundingClientRect(),s=b.closest('.rm');if(s&&(t.top<60||t.bottom>innerHeight-20))scrollTo(0,방자리(+s.dataset.r)+(t.top-s.getBoundingClientRect().top)-(innerHeight-t.height)/2)}}
  (b||돌아갈)?.focus?.({preventScroll:true})};
const 닫=()=>{const o=읽();if(!o.p){닫힘();return}if(history.state?.깊)history.back();else{delete o.p;옮(o);닫힘()}};
$('#vx').onclick=닫;$('#vback').onclick=e=>{e.preventDefault();닫()};
$('#vp').onclick=()=>감(-1);$('#vnx').onclick=()=>감(1);
vr.onclick=e=>{const b=e.target.closest('button');if(!b)return;끝();const i=+b.dataset.i;if(i!==at)감(Math.sign(i-at),i)};
vg.onclick=()=>{if(!v.hidden)닫()};
v1.onclick=()=>{if(!v.hidden)return;if(!res.hidden&&결과.length)열(결과,결과[0],null,v1);else if(res.hidden)열(걷는,지금방>=0?방사진[지금방][0]:걷는[0],null,v1)};
const 손들=new Set();let 시=null;
vs.addEventListener('pointerdown',e=>{if(e.button)return;손들.add(e.pointerId);if(손들.size>1){시=null;tr.classList.add('mv');tr.style.transform='';return}
  const 앞=e.target.tagName==='IMG'&&tr.contains(e.target);끝();const 밑=document.elementFromPoint(e.clientX,e.clientY),위=앞||밑?.tagName==='IMG'&&tr.contains(밑);시={x:e.clientX,y:e.clientY,t:performance.now(),img:위,밖:!위&&!e.target.closest('.vm'),끌:0}});
vs.addEventListener('pointermove',e=>{if(!시)return;const dx=e.clientX-시.x,dy=e.clientY-시.y;
  if(!시.끌&&Math.abs(dx)>8&&Math.abs(dx)>Math.abs(dy)*1.2&&줄.length>1){시.끌=1;tr.classList.remove('mv')}
  if(시.끌)tr.style.transform=`translate3d(${dx}px,0,0)`});
const 뗌=e=>{손들.delete(e.pointerId);const s=시;시=null;if(!s)return;const dx=e.clientX-s.x,dy=e.clientY-s.y,멀=Math.hypot(dx,dy),커=(window.visualViewport?.scale||1)>1.05;
  if(e.type==='pointercancel'||커){tr.classList.add('mv');tr.style.transform='';return}
  if(s.끌&&Math.abs(dx)>48){감(dx<0?1:-1);return}
  if(s.끌){tr.classList.add('mv');tr.style.transform='';return}
  const t=performance.now();if(멀>=10||t-s.t>=600)return;
  if(s.img||s.밖&&탭&&t-탭.t<1000&&Math.hypot(s.x-탭.x,s.y-탭.y)<24){탭={x:s.x,y:s.y,t};감(1)}else if(s.밖)닫()};
vf.onclick=e=>{if(e.target===vf&&!손.matches&&getSelection().isCollapsed)닫()};
vs.addEventListener('pointerup',뗌);vs.addEventListener('pointercancel',뗌);
for(const k of['contextmenu','dragstart'])document.addEventListener(k,e=>{const t=e.target;if(t.closest?.('#hp,.ce,.fe,#vs,#vr')&&!t.closest('a'))e.preventDefault()});
addEventListener('keydown',e=>{if(e.altKey||e.ctrlKey||e.metaKey)return;
  if(!v.hidden){if(e.key==='Escape'){e.preventDefault();닫()}else if(e.key==='ArrowRight'){e.preventDefault();감(1)}else if(e.key==='ArrowLeft'){e.preventDefault();감(-1)}
    else if(e.key==='Tab'){const fs=[...v.querySelectorAll('a[href],button')].filter(x=>x.offsetParent),a=fs[0],z=fs[fs.length-1];if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}
    return}
  if(e.key==='/'&&document.activeElement!==q){e.preventDefault();바열(true)}
  else if(e.key==='Escape'&&!sb.hidden){$('#qx').click()}});

const 길=()=>{그림();const o=읽();
  if(o.p&&!번호[o.p]&&!모든&&/^\d{6}$/.test(o.p)){전체().then(길,()=>{});return}
  const p=번호[o.p];
  if(p){if(v.hidden)열(res.hidden?걷는:결과,p,null,null,true);else{끝();if(줄[at]!==p){const j=줄.indexOf(p);if(j>=0){at=j;놓()}}}}
  else 닫힘()};
addEventListener('popstate',길);addEventListener('hashchange',길);
if('scrollRestoration' in history)history.scrollRestoration='manual';
길();굴림();
addEventListener('load',()=>setTimeout(()=>전체().catch(()=>{}),900));
})();
