/* 배경 소리와 끄기 단추. 지도 코드는 건드리지 않고 html 의 s 표시(첫 장면이 떠 있음)만 지켜본다.
   소리는 audio 요소로만 낸다. WebAudio 로 내면 iOS가 '주변 소리'로 여겨 무음 스위치가 켜져 있을 때 들리지 않는다.
   audio 요소는 받으면서 바로 틀고, 통째로 풀지 않아 메모리도 적게 쓴다. 대신 iOS는 코드로 크기를 못 바꿔 지도에서도 같은 크기로 난다.
   바꿀 것은 아래 설정뿐이다. 페이지에서 window.배경음악설정 으로 덮을 수도 있다. */
(()=>{'use strict';
const 설정=Object.assign({
 파일:lt.u(new URL('bgm-33bdebb1.m4a',document.currentScript?.src||document.baseURI).href),  // 이 파일과 같은 폴더. en/, ja/ 에서 불러도 맞다. 만들기.py 가 이름에 내용의 지문을 넣어(bgm-지문.m4a), 소리를 바꾸면 주소도 바뀌고 옛 소리가 남지 않는다
 지도에서:'작게',        // '작게' 지도에서는 줄여 이어 튼다 / '멈춤' 지도로 넘어가면 멈춘다
 크기:1, 지도크기:.6,  // 첫 화면보다 조금 작게. iOS는 코드로 줄지 않아 파일 자체를 작게 만들었다
 켜는초:1.5, 끄는초:1, 지도로갈때초:7
},window.배경음악설정);
const H=document.documentElement,열쇠='bgm',말=({
 ko:{켜기:'배경 소리 켜기',끄기:'배경 소리 끄기',켜짐:'소리 켜짐',꺼짐:'소리 꺼짐',받음:'받는 중',받는중:'배경 소리를 받는 중입니다. 누르면 끕니다',오류:'소리를 불러오지 못했습니다. 다시 누르면 새로 시도합니다',이름:'배경 소리'},
 en:{켜기:'Turn background sound on',끄기:'Turn background sound off',켜짐:'Sound on',꺼짐:'Sound off',받음:'Loading',받는중:'Loading background sound. Press to turn it off',오류:'The sound could not be loaded. Press again to retry',이름:'Background sound'},
 ja:{켜기:'背景音をオンにする',끄기:'背景音をオフにする',켜짐:'音 オン',꺼짐:'音 オフ',받음:'読み込み中',받는중:'背景音を読み込んでいます。押すとオフにします',오류:'音を読み込めませんでした。もう一度押すと再試行します',이름:'背景音'}
})[(H.lang||'ko').slice(0,2)]||null;
if(!말||!window.HTMLMediaElement)return;
const 기억=v=>{try{if(v===undefined)return localStorage.getItem(열쇠);localStorage.setItem(열쇠,v)}catch(e){return null}};
const 첫장면=()=>H.classList.contains('s'),좁음=matchMedia('(max-width:820px)'),
 // 보던 사람인가: 새로고침, 뒤로 가기, 이 사이트의 다른 쪽(심층 정보, 기초 설명)에서 돌아옴. 이때는 첫 장면 없이 지도가 바로 열린다
 보던이=(performance.getEntriesByType?.('navigation')[0]?.type||'navigate')!=='navigate'||document.referrer.startsWith(location.origin+'/')||window.lg코드!==undefined,절약=()=>!!navigator.connection?.saveData||matchMedia('(prefers-reduced-data:reduce)').matches;

// 원함: 소리가 나야 하는가. 꼴: 실제 모습(꺼짐, 받는중, 남, 막힘, 오류). 단추는 꼴만 따른다. 자격: 아무 데나 처음 눌러도 켜 줄 사람인가
let 원함=false,꼴='꺼짐',자격=첫장면()||보던이,표=0,끄는중=0,움직임=0,잠김=false,앞자리=-1,그대로=0,지킴=0;
// 재생기 둘이 번갈아 튼다. 하나로 되풀이하면 iOS 쪽 브라우저는 되돌아갈 때 1초쯤 조용해진다. 끝나기 조금 앞서 다른 하나를 처음부터 틀어 겹친다
const 새것=()=>{const a=document.createElement('audio');a.loop=true;a.preload='none';return a},둘=[새것(),새것()];let 소리=둘[0],다음=둘[1],넘김중=0,미리=0,허락=false;
const 크기맞춤=v=>{if(!잠김)for(const a of 둘)a.volume=v},멈추기=()=>{for(const a of 둘)a.pause()},듣기=(k,f)=>{for(const a of 둘)a.addEventListener(k,()=>{if(a===소리)f()})};
// 잠김: iOS처럼 크기를 코드로 못 바꾸는 기기. 이 물음을 모르는 브라우저는 바꿔 보고 되돌아오는지로 안다
try{잠김=소리.matches(':volume-locked')}catch(e){소리.volume=.5;setTimeout(()=>{잠김=소리.volume===1},60)}

const 단추=document.createElement('button');단추.type='button';단추.id='bgm';
단추.innerHTML='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.500v5h3.500l4.500 4v-13l-4.500 4z"/><g class="물결"><path d="M15.500 9.200a4 4 0 0 1 0 5.600"/><path d="M18 6.800a7.400 7.400 0 0 1 0 10.400"/></g><path class="빗금" d="M16 9.500l5 5M21 9.500l-5 5"/></svg><span aria-hidden="true"></span>';
const 글=단추.lastChild;
function 그리기(새){if(새)꼴=새;const on=꼴==='남',받=꼴==='받는중';단추.className=on?'on':받?'load':'';단추.title=꼴==='오류'?말.오류:on?말.끄기:받?말.받는중:말.켜기;단추.setAttribute('aria-label',단추.title);글.textContent=on?말.켜짐:받?말.받음:말.꺼짐}
function 자리(){const 띠=좁음.matches&&document.querySelector('#top'),곳=!첫장면()&&(document.querySelector('#vwt')||띠||document.querySelector('#wrap'))||document.body;if(단추.parentNode!==곳){const f=document.activeElement===단추;곳.insertBefore(단추,곳===띠?띠.querySelector('.tb'):null);if(f)단추.focus({preventScroll:true})}단추.dataset.at=곳===document.body?'scene':곳===띠?'top':'map'}

// ── 소리 ──
const 알맞은=()=>첫장면()?설정.크기:설정.지도크기,그만=()=>{clearInterval(움직임);움직임=0};
function 크기로(값,초,끝){그만();if(잠김||!초){크기맞춤(값);끝?.();return}
 const v=소리.volume,t=performance.now();움직임=setInterval(()=>{const k=Math.min(1,(performance.now()-t)/초/1000);크기맞춤(v+(값-v)*k);if(k===1){그만();끝?.()}},40)}
// 누른 그 순간 안에서 바로 불러야 휴대폰이 허락한다. 앞에 기다리는 일(받기, 풀기)을 두지 말 것
function 틀기(누름){const 내=++표;끄는중=0;그만();if(!소리.getAttribute('src')||소리.error){소리.preload='auto';소리.src=설정.파일}
 if(누름&&!허락&&다음.paused){다음.preload='none';다음.src=설정.파일;다음.load();미리=0}   // 누른 순간에 불러 두어야 iOS가 나중에 둘째 재생기도 허락한다. 이때 받지는 않는다
 if(소리.paused)크기맞춤(.05);   // 0으로 두면 '소리 없는 재생'으로 여겨 나중에 막힌다
 if(꼴!=='남'||소리.paused)그리기('받는중');
 const p=소리.play();
 p?.then(()=>{if(누름)허락=true;if(내!==표||!원함||소리.paused)return;크기로(알맞은(),설정.켜는초);if(소리.readyState>2)그리기('남')},e=>{if(내!==표||!원함||e.name==='AbortError')return;그만();if(e.name==='NotAllowedError')그리기('막힘');else 잘못(e)})}
function 잘못(e){if(꼴==='오류')return;원함=false;자격=false;표++;그만();console.info('배경 소리를 불러오지 못했습니다',e?.message||'');그리기('오류')}
function 켜기(누름){원함=true;자격=false;틀기(누름);지켜보기()}
function 끄기(초,비움){원함=false;자격=false;표++;그리기('꺼짐');끄는중=1;크기로(0,소리.paused||소리.readyState<3?0:초,()=>{if(끄는중){끄는중=0;멈추기();if(비움)비우기()}})}
// 소리를 끈 사람에게는 더 받지 않는다. 주소를 떼면 받던 것도 멈춘다. 다시 켜면 처음부터 새로 튼다
function 비우기(){for(const a of 둘)if(a.getAttribute('src')){a.removeAttribute('src');a.load()}미리=넘김중=0;허락=false}
듣기('playing',()=>{if(소리.paused||끄는중)return;if(!원함){원함=true;지켜보기()}그리기('남')});   // 전화가 끝나 휴대폰이 스스로 이어 튼 때도 맞춘다
듣기('waiting',()=>{if(원함&&!소리.paused)그리기('받는중')});
듣기('error',()=>{if(소리.src&&원함)잘못(소리.error)});
듣기('ended',()=>{if(원함){소리.currentTime=0;틀기()}});   // 되풀이 표시를 안 따르는 기기 대비
// 전화, 이어폰 빠짐, 잠금 화면의 멈춤 단추로 멈춘 것이면 우리 단추도 꺼짐으로. 화면이 꺼지며 멈춘 것이면 두었다가 돌아오면 잇는다
듣기('pause',()=>setTimeout(()=>{if(원함&&소리.paused&&!document.hidden&&꼴==='남'){원함=false;그리기('꺼짐')}},700));
// 끝나기 25초 앞에 다음 것을 받아 두고, 1.5초 앞에 튼다. 못 틀면 지금 것이 스스로 처음으로 돌아간다(loop)
function 넘기기(){const 남은=소리.duration-소리.currentTime;if(!(남은<25)||넘김중)return;
 if(!미리){미리=1;다음.preload='auto';다음.src=설정.파일;다음.load()}
 if(남은>1.5)return;넘김중=1;const 옛=소리,새=다음;if(!잠김)새.volume=옛.volume;if(새.currentTime)새.currentTime=0;
 새.play().then(()=>{넘김중=미리=0;if(!원함||끄는중||옛!==소리||옛.paused&&!옛.ended){새.pause();return}
  소리=새;다음=옛;앞자리=-1;그리기('남');if(옛.currentTime<20)옛.pause();else 옛.loop=false;setTimeout(()=>{if(옛!==소리){옛.pause();옛.loop=true}},3000)},()=>{넘김중=0})}
// 틀고 있다는데 시간이 흐르지 않으면 나는 것이 아니다
function 지켜보기(){clearInterval(지킴);앞자리=-1;그대로=0;지킴=setInterval(()=>{if(!원함){clearInterval(지킴);return}if(소리.paused||document.hidden)return;const t=소리.currentTime;그대로=t===앞자리?그대로+1:0;const 흐름=앞자리>=0&&!그대로;앞자리=t;if(그대로>3&&꼴==='남')그리기('받는중');else if(흐름&&꼴==='받는중')그리기('남');넘기기()},250)}

// ── 누름 ──
단추.addEventListener('click',()=>{if(원함&&(꼴==='남'||꼴==='받는중')){기억('off');끄기(설정.끄는초,true)}else{기억('on');켜기(true)}});
// 휴대폰은 누르기 전에는 소리를 못 낸다. 화면 어디든 처음 누를 때 켠다. 첫 장면이 다 뜨기 전에 눌러도 놓치지 않는다. 소리 단추는 제 일이 따로 있으니 뺀다
function 첫누름(e){if(단추.contains(e.target)||e.type==='pointerdown'&&e.pointerType!=='mouse')return;
 if(원함){if(소리.paused)틀기(true)}else if(자격&&기억()!=='off'&&!절약())켜기(true)}
for(const k of['pointerdown','pointerup','touchend','click','keydown'])addEventListener(k,첫누름,{capture:true,passive:true});

// ── 다른 창으로 가거나 화면이 꺼지면 멈추고, 돌아오면 이어서 켠다 ──
function 쉬기(){표++;끄는중=0;그만();멈추기()}
function 숨음(){if(document.hidden)쉬기();else if(원함&&소리.paused)틀기()}
document.addEventListener('visibilitychange',숨음);addEventListener('pagehide',쉬기);addEventListener('pageshow',e=>{if(e.persisted)숨음()});

// ── 첫 장면과 지도 사이 ──
// 보던 사람이 지도로 돌아온 때에도, 끄지 않았으면 이어 튼다. 유적 주소로 바로 들어온 사람에게는 저절로 틀지 않는다
function 저절로(){if((첫장면()||보던이)&&!원함&&꼴!=='오류'&&기억()!=='off'&&!절약())켜기()}
let 앞=첫장면();new MutationObserver(()=>{const s=첫장면();if(s===앞)return;앞=s;자리();
 if(s){if(원함){if(!소리.paused)크기로(설정.크기,설정.켜는초)}else 저절로()}else if(원함){if(설정.지도에서==='멈춤')끄기(설정.지도로갈때초);else if(!소리.paused)크기로(설정.지도크기,설정.지도로갈때초)}}).observe(H,{attributes:true,attributeFilter:['class']});
// 첫 장면 그림이 다 뜨고 페이지가 한숨 돌린 뒤에 받는다. 그 전에 누르면 누른 때 바로 받는다
function 다뜸(){const c=document.querySelector('#scene');if(원함||!첫장면()&&!보던이)return;if(!document.hidden&&document.readyState==='complete'&&(!첫장면()||!c||c.classList.contains('on')))(window.requestIdleCallback||(f=>setTimeout(f,300)))(저절로,{timeout:2500});else setTimeout(다뜸,200)}
try{navigator.mediaSession.metadata=new MediaMetadata({title:말.이름,artist:document.title})}catch(e){}   // 휴대폰 잠금 화면에 뜨는 이름
좁음.addEventListener?.('change',자리);자리();그리기();다뜸();
window.배경음악={켜기:()=>켜기(),끄기:()=>끄기(설정.끄는초),상태:()=>({원함,꼴,막힘:꼴==='막힘'?true:꼴==='오류'?'오류':false,재생:꼴==='남'&&!소리.paused,크기:소리.volume,시각:소리.currentTime,잠김,받음:!!소리.src}),설정,get 소리(){return 소리},둘};
})();
