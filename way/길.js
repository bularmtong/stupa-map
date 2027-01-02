import {scenes,stops,smooth,ink,paintedFiles,presence,verseRoad as roadOf,whenInk,BRUSH,WORDS,LEAVE,reading as readingTime} from './장면.js';
import {landscape,wide} from './풍경.js';

const $ = s => document.querySelector(s);
const moving = matchMedia('(prefers-reduced-motion: reduce)');
const query = new URLSearchParams(location.search);
const park = query.has('가만');
const reduced = () => moving.matches || query.has('정지');
const isUpright=()=>innerHeight>innerWidth*1.12;
let upright=null, way=wide;
if(isUpright()) way=upright=(await import('./세로.js')).upright;
const board = landscape($('#땅'),$('#풀과돌'),$('#산'));
// A hand-held screen walks at its own pace; the computer keeps the one it had.
//   most: the quickest step · near: the step while a stone is beside us, so its name can be read and pressed · verse: the quickest step under a verse · tempo: how fast the verse is written and blown away
//   stay: seconds the whole verse is there to read · letter: seconds more for each letter past 24 · self: the unhurried walk when no one pulls
const PACE={most:.068,near:.037,verse:.034,tempo:1.9,stay:2.1,letter:.035,self:.015};
const held=matchMedia('(pointer:coarse)');
const hand=()=>way.tall||held.matches&&Math.min(innerWidth,innerHeight)<=500?PACE:null;
const BESIDE=[-.030,.036];
const verseRoad=i=>roadOf(i,way.come,way.go);
const nav = $('#굽이');
const cues=[...document.querySelectorAll('.걷기표시,.당김표시')];
const quote = $('#구절');
const logo = $('#로고');
const sound = $('#소리');
const figureWord = $('#한자');
const reading = $('#읽는음');
const meaning = $('#풀이');
const citation = quote.querySelector('figcaption');
const tags = [];
let verse={phase:'',clock:0,showing:false,waiting:true,shape(){},prepare(){},need:()=>0,settled:()=>true,presence:()=>0,wind:()=>0,alphas:()=>({wash:0,words:0}),step(){},clear(){}};
let air={blowing:false,size(){},strength:()=>0,start(){},stop(){},step(){}};
let setOut;
function firstSteps() {
  return setOut??=Promise.all([import('./구절.js'),import('./바람.js'),askVerses()]).then(([{verseStage},{breeze}])=>{
    verse=verseStage(quote,$('#붓칠'),[figureWord,reading,meaning,citation]);
    air=breeze($('#잎'));
    air.size(viewportWidth,viewportHeight,mobile);
    frozen='';
    wake();
    document.fonts.load('25px 경전','一').catch(()=>{});
  }).catch(err=>console.error(err));
}
const buttons = [];
const choicesKey='stupa-길-구절-최근';
let excerpts=[];
let sampled=[];
const askVerses=()=>fetch('명언_70.json').then(r=>{
  if(!r.ok) throw new Error('구절을 불러오지 못했습니다.');
  return r.json();
}).then(list=>{
  const forced=Number.parseInt(query.get('명언'),10);
  let last=[];
  try {
    const stored=JSON.parse(localStorage.getItem(choicesKey)||'[]');
    if(Array.isArray(stored)) last=stored;
  } catch {}
  sampled=list.map((section,i)=>{
    const n=section.명언.length;
    if(forced>=1&&forced<=n) return forced-1;
    const previous=typeof last[i]==='string'?section.명언.findIndex(q=>q.한자===last[i]):last[i];
    if(!Number.isInteger(previous)||previous<0||previous>=n||n===1) return Math.floor(Math.random()*n);
    const k=Math.floor(Math.random()*(n-1));
    return k>=previous?k+1:k;
  });
  if(!(forced>=1&&forced<=Math.max(...list.map(s=>s.명언.length)))){
    try { localStorage.setItem(choicesKey,JSON.stringify(list.map((section,i)=>section.명언[sampled[i]].한자))); } catch {}
  }
  excerpts=list.map((section,i)=>section.명언[sampled[i]]);
  wake();
}).catch(err=>console.error(err));

for(const [i,label] of ['들머리',...scenes.map(s=>s.name)].entries()) {
  const button=document.createElement('button');
  button.type='button';
  button.setAttribute('aria-label',label);
  const caption=document.createElement('span');
  caption.textContent=label;
  caption.setAttribute('aria-hidden','true');
  button.append(caption);
  button.addEventListener('click',()=>{gliding=Math.abs(stops[i]-position)>.09;seek(stops[i]);});
  nav.append(button);
  buttons.push(button);
}
for(const [i,scene] of scenes.entries()) {
  const panel=document.createElement('article');
  panel.className='이름표';
  panel.hidden=true;
  const word=document.createElement('img');
  word.dataset.src='글씨/'+scene.word+'.svg';
  word.alt=scene.title;
  const link=document.createElement('a');
  link.href=scene.href;
  link.textContent=scene.label;
  link.append(document.querySelector('.지도 .화살').cloneNode(true));
  const alternate=document.createElement('span');
  alternate.className='이름글';
  alternate.textContent=scene.title;
  alternate.hidden=true;
  word.addEventListener('error',()=>{
    word.hidden=true;
    alternate.hidden=false;
  },{once:true});
  panel.append(word,alternate,link);
  $('#이름자리').append(panel);
  tags.push({panel,word,link});
  link.addEventListener('focus',()=>hold=Infinity);
  link.addEventListener('blur',()=>{hold=performance.now();wake();});
  link.addEventListener('click',event=>{
    if(i===4) try { sessionStorage.setItem('wind-home','/'); } catch {}
    if(i===4||way.tall) goInto(event,i);
  });
}
const entry=window.길첫자리;
const savedPosition=()=>entry?.travel??0;
const limit=v=>Math.max(0,Math.min(1,v));
const travelAt=y=>maxTravel?limit(1-y/maxTravel):0;
const scrollAt=p=>Math.round((1-p)*maxTravel);
function seek(p,behavior) {
  hold=performance.now()+650;
  wake();
  window.scrollTo({top:scrollAt(p),behavior:behavior??(reduced()?'instant':'smooth')});
}
logo.addEventListener('click',event=>{
  event.preventDefault();
  gliding=position>.09;
  seek(0);
});
document.querySelector('.지도').addEventListener('click',goMap);
let leaving=false, departureTimer;
function goMap(event) {
  if(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey||reduced()) return;
  event.preventDefault();
  if(leaving) return;
  leaving=true;
  const map=event.currentTarget.href;
  (window.구름문?Promise.resolve():import('./구름.js')).then(()=>구름문.덮고가기(map)).catch(()=>leaveForMap(map));
}
function leaveForMap(href) {
  const box=logo.getBoundingClientRect();
  logo.style.setProperty('--mx',((innerWidth<=650?16:24)-box.left)+'px');
  logo.style.setProperty('--my',((innerWidth<=650?16:28)-box.top)+'px');
  logo.classList.add('지도로');
  if(way?.tall) intoMist(-1);
  departureTimer=setTimeout(()=>location.assign(href),850);
}
function intoMist(i) {
  const stage=document.documentElement;
  stage.style.setProperty('--ox',(i<0?50:100-labelX(i)*100)+'%');
  if(i>=0) tags[i].panel.classList.add('누름');
  stage.classList.add('떠남');
}
function goInto(event,i) {
  if(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey||reduced()) return;
  event.preventDefault();
  if(leaving) return;
  leaving=true;
  const href=event.currentTarget.href;
  if(i===4) return import('./들판문.js').then(m=>m.enter(href)).catch(()=>location.assign(href));
  intoMist(i);
  departureTimer=setTimeout(()=>location.assign(href),760);
}
function rememberPosition() {
  if(!entry?.visit) return;
  try {sessionStorage.setItem('stupa-길-자리:'+entry.visit,String(position));} catch {}
}
addEventListener('pagehide',()=>{
  clearTimeout(departureTimer);
  rememberPosition();
});
addEventListener('pageshow',event=>{
  if(event.persisted) scrollTo(0,scrollAt(position));
  leaving=false;
  logo.classList.remove('지도로');
  document.documentElement.classList.remove('떠남');
  for(const {panel} of tags) panel.classList.remove('누름');
  wake();
});

let audio;
sound.addEventListener('click',async()=>{
  if(!audio) {
    const Audio=window.AudioContext||window.webkitAudioContext;
    if(!Audio) return;
    const ac=new Audio();
    const source=ac.createBufferSource();
    const buffer=ac.createBuffer(1,ac.sampleRate*12,ac.sampleRate);
    const channel=buffer.getChannelData(0);
    let a=0,b=0;
    for(let i=0;i<channel.length;i++){
      const white=Math.random()*2-1;
      a=(a+.023*white)/1.023;
      b=(b+.072*white)/1.072;
      channel[i]=a*.87+b*.28;
    }
    source.buffer=buffer;
    source.loop=true;
    const shaper=ac.createBiquadFilter();
    shaper.type='lowpass'; shaper.frequency.value=470;
    const volume=ac.createGain();
    volume.gain.value=.00001;
    const breeze=ac.createOscillator();
    const depth=ac.createGain();
    breeze.frequency.value=.13; depth.gain.value=210;
    breeze.connect(depth).connect(shaper.frequency);
    source.connect(shaper).connect(volume).connect(ac.destination);
    source.start(); breeze.start();
    audio={ac,volume};
  }
  const on=sound.getAttribute('aria-pressed')==='false';
  try { on?sessionStorage.removeItem('bgm-way'):sessionStorage.setItem('bgm-way','off'); } catch {}
  if(on) await audio.ac.resume();
  sound.setAttribute('aria-pressed',String(on));
  audio.volume.gain.setTargetAtTime(on?.43:.00001,audio.ac.currentTime,.25);
});

let position=savedPosition(), prior=way.distance(position)/7.7, phase=0, wave=0, start=0, previous=0, hold=window.길구름?Infinity:performance.now()+600;
let active=-1, marked=-1, quoteKey=-1, quoteContent=-1, touch=false, painted, frozen='', gliding=false;
let awake=false, autoTimer=0, gustTimer=0, clock=0, breath=1, pace=.036, odd=0, movedAt=performance.now();
let maxTravel=0, viewportWidth=0, viewportHeight=0, mobile=false, lastTarget=savedPosition();
let savedAt=0,lastSaved=savedPosition();
let quoteHeight=0, quoteWidth=0, cueGone=position>.002, pulledY;
new ResizeObserver(([entry])=>{
  if(entry.contentRect.width&&(quote.offsetWidth!==quoteWidth||quote.offsetHeight!==quoteHeight)) { sizeVerse(); wake(); }
}).observe(quote);
function sizeVerse() {
  if(quoteContent===-1) return;
  const out=quote.hidden, range=document.createRange();
  quote.hidden=false;
  quoteWidth=quote.offsetWidth; quoteHeight=quote.offsetHeight;
  const from=quote.getBoundingClientRect().left;
  const at=[figureWord,reading,meaning,citation].map(line=>{
    range.selectNodeContents(line);
    const r=range.getBoundingClientRect();
    return [r.left-from,line.offsetTop,r.right-from,line.offsetTop+line.offsetHeight].map(Math.round);
  });
  quote.hidden=out;
  verse.shape(quoteWidth,quoteHeight,mobile,viewportWidth,at);
}
const labelX=i=>(way.labelX??[.285,.785,.222,.715,.285])[i];
const labelRatios=()=>way.labelY??[.585,.55,.599,.466,.505];
const tallest=$('#키');
const box=()=>{
  if(isUpright()&&!upright) { import('./세로.js').then(m=>{upright=m.upright;box();}); return; }
  const at=lastTarget, next=isUpright()?upright:wide, W=innerWidth, H=Math.max(innerHeight,tallest.offsetHeight);
  maxTravel=Math.max(0,document.documentElement.scrollHeight-innerHeight);
  if(W===viewportWidth&&H===viewportHeight&&next===way) return;
  viewportWidth=W;
  viewportHeight=H;
  way=next;
  mobile=viewportWidth<=650;
  if(Math.abs(scrollY-scrollAt(at))>1) scrollTo(0,scrollAt(at));
  board.size(viewportWidth,viewportHeight,way,{x:viewportWidth*labelX(2),y:viewportHeight*labelRatios()[2],w:way.tall?76:78,h:way.tall?31:36});
  prior=way.distance(position)/7.7;
  air.size(viewportWidth,viewportHeight,mobile);
  sizeVerse();
  wake();
  frozen='';
};
box();
addEventListener('resize',box);
const userInput=()=>{if(!document.activeElement?.matches('.이름표 a')) hold=performance.now(); wake();};
addEventListener('scroll',()=>wake(),{passive:true});
for(const event of ['wheel','touchmove','keydown']) addEventListener(event,()=>{gliding=false;},{passive:true});
document.addEventListener('visibilitychange',()=>{if(!document.hidden) wake();});
moving.addEventListener('change',()=>{frozen='';wake();});
whenInk(()=>wake());
for(const event of ['wheel','touchmove','keydown','pointerdown']) addEventListener(event,userInput,{passive:true});
addEventListener('touchstart',event=>{touch=true;pulledY=event.touches[0]?.clientY;userInput();},{passive:true});
document.addEventListener('touchmove',event=>{
  const y=event.touches[0]?.clientY;
  if(event.touches.length===1&&scrollY<=1&&y>pulledY&&event.cancelable) event.preventDefault();
  pulledY=y;
},{passive:false});
for(const event of ['touchend','touchcancel']) addEventListener(event,()=>{touch=false;pulledY=undefined;userInput();},{passive:true});

const stopsAhead=stops.slice(1);
const preload = [
  ['당간지주'],['석등'],['초석1','초석2','초석3','초석4','초석5','초석6','지붕돌1','지붕돌2','몸돌','면석','장대석','돌토막'],['석불'],['붓탑']
];
const loaded = new Set();
let carried=0;
let oldScroll=scrollY;
const frames=[];
const state={ready:false,frames,measure:false,inspect:false,choices:()=>sampled.slice(),
  get:()=>({position,target:lastTarget,painted,active,quote:quoteKey,sway:cameraSway,bob:cameraBob,tagAlpha,verse:verse.phase,verseClock:verse.clock,alphas:verse.alphas(),waited:verse.waited,awake,gust:air.blowing}),
  gust:()=>firstSteps().then(()=>{air.start();wake();}),begin:()=>firstSteps(),write:i=>excerpts[i]&&writeVerse(i)};
let cameraSway=0,cameraBob=0,tagAlpha=0;
window.길확인=state;

function wake() {
  if(awake||document.hidden) return;
  awake=true; previous=0;
  clearTimeout(autoTimer);
  requestAnimationFrame(render);
}
function rest(now,still) {
  awake=false;
  clearTimeout(autoTimer);
  if(still||park||leaving) return;
  const atStop=stopsAhead.some(s=>lastTarget>=s-.001&&lastTarget<s+.012);
  if(!atStop&&lastTarget<stops.at(-1)&&hold<now+9000) autoTimer=setTimeout(wake,Math.max(60,hold+1230-now));
}
function nextGust(wait) {
  clearTimeout(gustTimer);
  gustTimer=setTimeout(()=>{
    if(document.hidden||leaving) return nextGust(9000);
    if(!reduced()) firstSteps().then(()=>{ air.start(); wake(); });
    nextGust(15000+Math.random()*13000);
  },wait);
}

function render(now) {
  if(document.hidden) { previous=0; awake=false; return; }
  if(!start) start=now;
  const delta=previous?now-previous:16.667;
  const dt=Math.min(.05,Math.max(.001,delta/1000));
  previous=now;
  const still=reduced();
  const offset=scrollY;
  if(Math.abs(offset-oldScroll)>1.5) userInput();
  let target=travelAt(offset);
  if(!still&&!park&&!touch&&!leaving&&!document.hidden&&now-hold>(hand()&&!cueGone?6000:1200)) {
    const stopped=stopsAhead.some(s=>target>=s-.001&&target<s+.012);
    const next=stops.find(s=>s>target+.001);
    if(!stopped&&next!==undefined) {
      carried+=(hand()?.self??.00115)*maxTravel*dt;
      const n=Math.floor(carried);
      if(n>0) {
        carried-=n;
        scrollTo(0,Math.max(scrollAt(next),offset-n));
        target=travelAt(scrollY);
      }
    }
  } else carried=0;
  oldScroll=scrollY;
  lastTarget=target;
  const viewKey=still?[target,paintedFiles,excerpts.length,quoteWidth,quoteHeight].join('/'):'';
  if(still&&viewKey===frozen) { rest(now,still); return; }
  frozen=viewKey;
  if(still&&air.blowing) air.stop();
  const walk=hand(), tempo=walk?.tempo??1;
  const diff=(target-position)*(1-Math.exp(-dt*1.9));
  if(still) position=target;
  else {
    const ahead=Math.sign(target-position);
    let most=walk?.most??.036;
    if(walk&&ahead&&!gliding) for(const {at} of scenes) {
      const off=Math.max(at+BESIDE[0]-position,position-at-BESIDE[1]);
      most=Math.min(most,walk.near+Math.max(0,off)*1.6);
    }
    for(let i=0;i<scenes.length&&ahead&&!gliding;i++) {
      const [a,b]=verseRoad(i), gate=ahead>0?a:b, end=ahead>0?b:a;
      const before=(gate-position)*ahead, left=(end-position)*ahead, stroll=versePace(i);
      if(left>0) most=Math.min(most,before>0?stroll+before*2.4:walk?.verse??VERSE_PACE);
      if(left>0&&before<=0) {
        const turned=cameBy===end, need=verse.need(turned)/tempo;
        if(need>0) most=Math.min(most,Math.max(verse.phase==='go'||turned?0:.0045,left/Math.max(.12,need)));
      }
    }
    pace=most<pace?most:Math.min(most,pace+dt*(walk?.05:.03));
    position+=Math.max(-pace*dt,Math.min(pace*dt,diff));
  }
  if(Math.abs(target-position)<.00008) position=target;
  if(position!==lastSaved&&(still||now-savedAt>300)) {
    rememberPosition();
    lastSaved=position;
    savedAt=now;
  }
  const atRest=still?1:(1-smooth(.0018,.006,Math.abs(target-position)))*smooth(230,510,now-hold);
  const readable=opacity=>opacity+(opacity>.085?1-opacity:-opacity)*atRest;
  if(!cueGone&&target>.005) {
    cueGone=true;
    for(const cue of cues) cue.classList.add('걷는중');
  } else if(cueGone&&state.ready===false) for(const cue of cues) cue.classList.add('걷는중');

  const metric=way.distance(position)/7.7;
  const velocity=(metric-prior)/dt;
  prior=metric;
  const fast=Math.min(1,Math.abs(velocity)/.45);
  const inStep=smooth(.002,.014,Math.abs(velocity));
  if(inStep>.02) phase+=Math.sign(velocity)*inStep*(1+(2.1-1)*fast)*dt;
  else phase+=(Math.round(phase*2)/2-phase)*(1-Math.exp(-dt*4));
  const amplitude=inStep*(.45+.55*fast);
  wave+=(amplitude-wave)*(1-Math.exp(-dt*(amplitude>wave?5:2)));
  const a=still?0:2.15*wave*(way.step??1);
  const sway=cameraSway=a*.32*Math.sin(phase*Math.PI);
  const bob=cameraBob=a*(Math.sin(phase*2*Math.PI)+.12*Math.sin(phase*4*Math.PI+.6));
  const stop=stops.reduce((i,s,j)=>Math.abs(position-s)<Math.abs(position-stops[i])?j:i,0);
  for(const [i,scene] of scenes.entries()){
    if(Math.abs(scene.at-position)<.150&&!loaded.has(i)) {
      loaded.add(i);
      for(const name of preload[i]) ink(name);
      tags[i].word.src=tags[i].word.dataset.src;
    }
  }
  active=-1;
  tagAlpha=0;
  if(marked!==stop) {
    buttons[marked]?.removeAttribute('aria-current');
    buttons[stop].setAttribute('aria-current','true');
    marked=stop;
  }
  const labelAt=scenes.map((_,i)=>readable(presence(i,position,way.clear,way.come,way.go)));
  const near=labelAt.findIndex(v=>v>.006);
  const quiet=[{x:viewportWidth-(mobile?56:88),y:viewportHeight-(mobile?52:68),w:mobile?46:54,h:mobile?46:50,a:.85}];
  if(near!==-1&&labelAt[near]>.01) quiet.push({x:viewportWidth*labelX(near),y:viewportHeight*labelRatios()[near],
    w:mobile?92:150,h:mobile?46:62,a:labelAt[near]});
  const quoteShown=verse.presence();
  if(quoteShown>.01) quiet.push({x:viewportWidth/2,y:way.tall?viewportHeight*.5:viewportHeight*.30+quoteHeight/2,
    w:quoteWidth/2+(mobile?14:40),h:quoteHeight/2+26,a:quoteShown});
  const travelling=Math.abs(target-position)>0||wave>.01||touch;
  if(travelling) movedAt=now;
  const gale=air.strength();
  breath+=((now-movedAt<1400?1:gale*1.25)-breath)*(1-Math.exp(-dt*1.6));
  if(!still) clock+=dt;
  const idle=now-movedAt>1400&&!verse.showing;
  if(!idle||still||(odd^=1)||!painted||state.inspect) painted=board.paint(position,still?0:clock,sway,bob,{trace:state.inspect,quiet,weights:labelAt,wind:still?0:breath,blow:still?0:verse.wind()});
  if(!still) air.step(dt);
  state.ready=true;
  if(state.measure) frames.push(delta);

  for(const [i,tag] of tags.entries()) {
    const opacity=labelAt[i];
    const hidden=opacity<=.006;
    if(tag.panel.hidden!==hidden) tag.panel.hidden=hidden;
    if(hidden) continue;
    active=i;
    tagAlpha=opacity;
    const x=viewportWidth*labelX(i);
    const y=viewportHeight*labelRatios()[i]+cameraBob*.15;
    const xCSS=x.toFixed(2)+'px';
    const yCSS=y.toFixed(2)+'px';
    const alpha=opacity.toFixed(3);
    if(tag.x!==xCSS) tag.panel.style.setProperty('--x',tag.x=xCSS);
    if(tag.y!==yCSS) tag.panel.style.setProperty('--y',tag.y=yCSS);
    if(tag.alpha!==alpha) tag.panel.style.opacity=tag.alpha=alpha;
    const order=opacity>.65?0:-1;
    if(tag.link.tabIndex!==order) tag.link.tabIndex=order;
  }

  if(position>.0015) firstSteps();
  const here=excerpts.findIndex((_,i)=>{const [a,b]=verseRoad(i);return position>=a&&position<=b;});
  let wanted=-1;
  if(here!==-1&&!gliding&&!verse.waiting) {
    const [a,b]=verseRoad(here);
    const leaving=versePace(here)*LEAVE/tempo;
    const out=target>=b?position>=b-leaving:target<=a?position<=a+leaving:false;
    if(!out) wanted=here;
  }
  if(still) {
    if(verse.showing&&(wanted===-1||wanted!==quoteContent)) verse.leave(true);
    if(wanted!==-1&&!verse.showing) { writeVerse(wanted); verse.begin(verseSeed(wanted),true,stayOf(wanted)); }
  } else if(verse.phase==='come'&&wanted!==quoteContent) verse.leave(false);
  else if(!verse.showing&&wanted!==-1) {
    const [a,b]=verseRoad(wanted);
    cameBy=position-a<b-position?a:b;
    writeVerse(wanted); sizeVerse(); verse.begin(verseSeed(wanted),false,stayOf(wanted));
  }
  if(!still&&!verse.showing&&!verse.waiting&&excerpts.length) {
    const on=target>=position?excerpts.findIndex((_,i)=>verseRoad(i)[1]>position):excerpts.findLastIndex((_,i)=>verseRoad(i)[0]<position);
    if(on!==-1&&on!==quoteContent) { writeVerse(on); verse.prepare(verseSeed(on)); }
  }
  verse.step(dt*tempo);
  quoteKey=verse.showing?quoteContent:-1;
  if(gliding&&Math.abs(target-position)<.004&&now-hold>200) gliding=false;

  const strolling=!still&&!park&&target<stops.at(-1)&&!stopsAhead.some(s=>target>=s-.001&&target<s+.012)&&now-hold>(walk&&!cueGone?6000:1200);
  const busy=still?false:travelling||now-movedAt<2600||now-hold<700||breath>.02||air.blowing||strolling||(verse.showing&&!verse.settled());
  if(busy) requestAnimationFrame(render);
  else rest(now,still);
}
const VERSE_PACE=.0115;
const stayOf=i=>{   // in the verse's own time
  const walk=hand(), letters=excerpts[i]?.풀이.length||0;
  return walk?walk.tempo*(walk.stay+(i?0:.6)+Math.max(0,letters-24)*walk.letter):readingTime(i,letters);
};
const versePace=i=>{ const [a,b]=verseRoad(i), walk=hand(); return Math.min(walk?.verse??VERSE_PACE,(b-a)*(walk?.tempo??1)/(BRUSH+WORDS+stayOf(i)+LEAVE)); };
let cameBy=-1;
const verseSeed=i=>i*14+(sampled[i]||0);
function writeVerse(i) {
  if(quoteContent===i) return;
  const entry=excerpts[i];
  const phrases=entry.한자.trim().split(/\s+/);
  const chineseWidth=entry.한자.replace(/\s/g,'').length*(mobile?20:38)+(mobile?10:16)*(phrases.length-1);
  const koreanWidth=Math.min(505,entry.풀이.length*11);
  quote.style.setProperty('--quote-size',Math.max(160,chineseWidth,koreanWidth)+'px');
  figureWord.replaceChildren(...phrases.map(phrase=>{
    const part=document.createElement('span');
    part.textContent=phrase;
    return part;
  }));
  reading.textContent=entry.음;
  meaning.replaceChildren(...entry.풀이.split(/(?<=,)\s+/).flatMap((clause,n)=>{   // a small screen turns the line at the commas
    const part=document.createElement('span');
    part.textContent=clause;
    return n?[' ',part]:[part];
  }));
  citation.textContent=entry.출처;
  quoteContent=i;
  sizeVerse();
}
wake();
Promise.resolve(window.길구름).then(()=>{ if(window.길구름) hold=performance.now()+600; wake(); nextGust(7000); });
