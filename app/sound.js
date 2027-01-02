(()=>{'use strict';
const 설정=Object.assign({
파일:lt.u(new URL('bgm-33bdebb1.m4a',document.currentScript?.src||document.baseURI).href),
지도에서:'작게',
크기:1, 지도크기:.6,
켜는초:1.5, 끄는초:1, 지도로갈때초:7
},window.배경음악설정);
const H=document.documentElement,열쇠='bgm',말=({
ko:{켜기:'배경 소리 켜기',끄기:'배경 소리 끄기',켜짐:'소리 켜짐',꺼짐:'소리 꺼짐',받음:'받는 중',받는중:'배경 소리를 받는 중입니다. 누르면 끕니다',오류:'소리를 불러오지 못했습니다. 다시 누르면 새로 시도합니다',이름:'배경 소리'},
en:{켜기:'Turn background sound on',끄기:'Turn background sound off',켜짐:'Sound on',꺼짐:'Sound off',받음:'Loading',받는중:'Loading background sound. Press to turn it off',오류:'The sound could not be loaded. Press again to retry',이름:'Background sound'},
ja:{켜기:'背景音をオンにする',끄기:'背景音をオフにする',켜짐:'音 オン',꺼짐:'音 オフ',받음:'読み込み中',받는중:'背景音を読み込んでいます。押すとオフにします',오류:'音を読み込めませんでした。もう一度押すと再試行します',이름:'背景音'}
})[(H.lang||'ko').slice(0,2)]||null;
if(!말||!window.HTMLMediaElement)return;
const 읽기=()=>{try{return localStorage.getItem(열쇠)}catch(e){return null}},적기=v=>{try{localStorage.setItem(열쇠,v)}catch(e){}},탭=v=>{try{if(v===undefined)return sessionStorage.getItem(열쇠);sessionStorage.setItem(열쇠,v)}catch(e){return null}},
정함=()=>({'always-on':'on','always-off':'off'})[읽기()]||'',길끔=v=>{try{if(v)sessionStorage.removeItem('bgm-way');return sessionStorage.getItem('bgm-way')==='off'}catch(e){return false}},기억=v=>v!==undefined?(길끔(1),정함()?탭(v):적기(v)):길끔()?'off':정함()?탭()||정함():읽기();
const 첫장면=()=>H.classList.contains('s')&&!H.classList.contains('enter'),좁음=matchMedia('(max-width:820px)'),
보던이=(performance.getEntriesByType?.('navigation')[0]?.type||'navigate')!=='navigate'||document.referrer.startsWith(location.origin+'/')||window.lg코드!==undefined,절약=()=>!!navigator.connection?.saveData||matchMedia('(prefers-reduced-data:reduce)').matches;
let 원함=false,꼴='꺼짐',자격=첫장면()||보던이||정함()==='on',표=0,끄는중=0,움직임=0,잠김=false,앞자리=-1,그대로=0,지킴=0;
const 새것=()=>{const a=document.createElement('audio');a.loop=true;a.preload='none';return a},둘=[새것(),새것()];let 소리=둘[0],다음=둘[1],넘김중=0,미리=0,허락=false;
const 크기맞춤=v=>{if(!잠김)for(const a of 둘)a.volume=v},멈추기=()=>{for(const a of 둘)a.pause()},듣기=(k,f)=>{for(const a of 둘)a.addEventListener(k,()=>{if(a===소리)f()})};
try{잠김=소리.matches(':volume-locked')}catch(e){소리.volume=.5;setTimeout(()=>{잠김=소리.volume===1},60)}
const 단추=document.createElement('button');단추.type='button';단추.id='bgm';
단추.innerHTML='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.500v5h3.500l4.500 4v-13l-4.500 4z"/><g class="물결"><path d="M15.500 9.200a4 4 0 0 1 0 5.600"/><path d="M18 6.800a7.400 7.400 0 0 1 0 10.400"/></g><path class="빗금" d="M16 9.500l5 5M21 9.500l-5 5"/></svg><span aria-hidden="true"></span>';
const 글=단추.lastChild;
function 그리기(새){if(새)꼴=새;const on=꼴==='남',받=꼴==='받는중';단추.className=on?'on':받?'load':'';단추.title=꼴==='오류'?말.오류:on?말.끄기:받?말.받는중:말.켜기;단추.setAttribute('aria-label',단추.title);글.textContent=on?말.켜짐:받?말.받음:말.꺼짐}
function 자리(){const 띠=좁음.matches&&document.querySelector('#top'),곳=!첫장면()&&(document.querySelector('#vwt')||띠||document.querySelector('#wrap'))||document.body;if(단추.parentNode!==곳){const f=document.activeElement===단추;곳.insertBefore(단추,곳===띠?띠.querySelector('.tb'):null);if(f)단추.focus({preventScroll:true})}단추.dataset.at=곳===document.body?'scene':곳===띠?'top':'map'}
const 알맞은=()=>첫장면()?설정.크기:설정.지도크기,그만=()=>{clearInterval(움직임);움직임=0};
function 크기로(값,초,끝){그만();if(잠김||!초){크기맞춤(값);끝?.();return}
const v=소리.volume,t=performance.now();움직임=setInterval(()=>{const k=Math.min(1,(performance.now()-t)/초/1000);크기맞춤(v+(값-v)*k);if(k===1){그만();끝?.()}},40)}
const 막힘=()=>!window.파일다옴&&!H.classList.contains('nx')&&performance.now()<20000;let 기다림=0;
function 틀기(누름){const 내=++표;끄는중=0;그만();if(막힘()){if(누름&&!허락){허락=true;미리=0;for(const a of 둘){a.preload='none';a.src=설정.파일;a.load()}}그리기('받는중');clearInterval(기다림);기다림=setInterval(()=>{if(막힘())return;clearInterval(기다림);if(원함&&소리.paused)틀기()},100);return}if(!소리.getAttribute('src')||소리.error){소리.preload='auto';소리.src=설정.파일}
if(누름&&!허락&&다음.paused){다음.preload='none';다음.src=설정.파일;다음.load();미리=0}
if(소리.paused)크기맞춤(.05);
if(꼴!=='남'||소리.paused)그리기('받는중');
const p=소리.play();
p?.then(()=>{if(누름)허락=true;if(내!==표||!원함||소리.paused)return;크기로(알맞은(),설정.켜는초);if(소리.readyState>2)그리기('남')},e=>{if(내!==표||!원함||e.name==='AbortError')return;그만();if(e.name==='NotAllowedError')그리기('막힘');else 잘못(e)})}
function 잘못(e){if(꼴==='오류')return;원함=false;자격=false;표++;그만();console.info('배경 소리를 불러오지 못했습니다',e?.message||'');그리기('오류')}
function 켜기(누름){원함=true;자격=false;틀기(누름);지켜보기()}
function 끄기(초,비움){원함=false;자격=false;표++;그리기('꺼짐');끄는중=1;크기로(0,소리.paused||소리.readyState<3?0:초,()=>{if(끄는중){끄는중=0;멈추기();if(비움)비우기()}})}
function 비우기(){for(const a of 둘)if(a.getAttribute('src')){a.removeAttribute('src');a.load()}미리=넘김중=0;허락=false}
듣기('playing',()=>{if(소리.paused||끄는중)return;if(!원함){원함=true;지켜보기()}그리기('남')});
듣기('waiting',()=>{if(원함&&!소리.paused)그리기('받는중')});
듣기('error',()=>{if(소리.src&&원함)잘못(소리.error)});
듣기('ended',()=>{if(원함){소리.currentTime=0;틀기()}});
듣기('pause',()=>setTimeout(()=>{if(원함&&소리.paused&&!document.hidden&&꼴==='남'){원함=false;그리기('꺼짐')}},700));
function 넘기기(){const 남은=소리.duration-소리.currentTime;if(!(남은<25)||넘김중)return;
if(!미리){미리=1;다음.preload='auto';다음.src=설정.파일;다음.load()}
if(남은>1.5)return;넘김중=1;const 옛=소리,새=다음;if(!잠김)새.volume=옛.volume;if(새.currentTime)새.currentTime=0;
새.play().then(()=>{넘김중=미리=0;if(!원함||끄는중||옛!==소리||옛.paused&&!옛.ended){새.pause();return}
소리=새;다음=옛;앞자리=-1;그리기('남');if(옛.currentTime<20)옛.pause();else 옛.loop=false;setTimeout(()=>{if(옛!==소리){옛.pause();옛.loop=true}},3000)},()=>{넘김중=0})}
function 지켜보기(){clearInterval(지킴);앞자리=-1;그대로=0;지킴=setInterval(()=>{if(!원함){clearInterval(지킴);return}if(소리.paused||document.hidden)return;const t=소리.currentTime;그대로=t===앞자리?그대로+1:0;const 흐름=앞자리>=0&&!그대로;앞자리=t;if(그대로>3&&꼴==='남')그리기('받는중');else if(흐름&&꼴==='받는중')그리기('남');넘기기()},250)}
단추.addEventListener('click',()=>{if(원함&&(꼴==='남'||꼴==='받는중')){기억('off');끄기(설정.끄는초,true)}else{기억('on');켜기(true)}});
function 첫누름(e){if(단추.contains(e.target)||e.type==='pointerdown'&&e.pointerType!=='mouse')return;
if(원함){if(소리.paused)틀기(true)}else if(자격&&기억()!=='off'&&!절약())켜기(true)}
for(const k of['pointerdown','pointerup','touchend','click','keydown'])addEventListener(k,첫누름,{capture:true,passive:true});
function 쉬기(){표++;끄는중=0;그만();멈추기()}
function 숨음(){if(document.hidden)쉬기();else if(원함&&소리.paused)틀기()}
document.addEventListener('visibilitychange',숨음);addEventListener('pagehide',쉬기);let 길로=0;addEventListener('pageshow',e=>{if(!e.persisted)return;if(길끔()){if(원함){길로=1;끄기(0)}}else if(길로){길로=0;저절로()}숨음()});
function 저절로(){if((첫장면()||보던이||정함()==='on')&&!원함&&꼴!=='오류'&&기억()!=='off'&&!절약())켜기()}
let 앞=첫장면();new MutationObserver(()=>{const s=첫장면();if(s===앞)return;앞=s;자리();
if(s){if(원함){if(!소리.paused)크기로(설정.크기,설정.켜는초)}else 저절로()}else if(원함){if(설정.지도에서==='멈춤')끄기(설정.지도로갈때초);else if(!소리.paused)크기로(설정.지도크기,설정.지도로갈때초)}}).observe(H,{attributes:true,attributeFilter:['class']});
function 다뜸(){const c=document.querySelector('#scene');if(원함||!첫장면()&&!보던이&&정함()!=='on')return;if(!막힘()&&!document.hidden&&document.readyState==='complete'&&(!첫장면()||!c||c.classList.contains('on')))(window.requestIdleCallback||(f=>setTimeout(f,300)))(저절로,{timeout:2500});else setTimeout(다뜸,200)}
try{navigator.mediaSession.metadata=new MediaMetadata({title:말.이름,artist:document.title})}catch(e){}
좁음.addEventListener?.('change',자리);자리();그리기();다뜸();
window.배경음악={정함,정하기:v=>{길끔(1);적기('always-'+v);탭('');v==='on'?켜기(true):끄기(설정.끄는초,true)},켜기:()=>켜기(),끄기:()=>끄기(설정.끄는초),상태:()=>({원함,꼴,막힘:꼴==='막힘'?true:꼴==='오류'?'오류':false,재생:꼴==='남'&&!소리.paused,크기:소리.volume,시각:소리.currentTime,잠김,받음:!!소리.src}),설정,get 소리(){return 소리},둘};
})();
