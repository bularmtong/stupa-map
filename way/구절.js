import {came,smooth,BRUSH,WORDS,LEAVE} from './장면.js';
import {GONE,scatter} from './흩날림.js';

const limit=v=>Math.max(0,Math.min(1,v));
const SEEP=.30;             // how softly the water arrives

export function verseStage(quote,brush,lines) {
  const pen=brush.getContext('2d');
  let phase='', clock=0, key='', w=0,h=0,ratio=1, drawn=-1, sheet=null, still=false, seed=0, laid=0, spot='', hurry=0, parting=false, hold=0;
  let shapeW=0,shapeH=0,mobile=false,viewW=0,lines4=[],waited=-1,away=null;
  const wind=scatter(document.getElementById('흩날림'));

  let soaker=null, soaked=null, asked=0, late=0, dry=false, wet=null, sheen=null;
  try {
    soaker=new Worker(new URL('번짐.js',import.meta.url));
    soaker.onmessage=({data})=>{ if(data.key===key) { soaked=data; waited=performance.now()-asked; came(); } };
    soaker.onerror=()=>{ dry=true; came(); };
  } catch { dry=true; }
  function measure() {
    if(!shapeW) return false;
    const next=[seed,shapeW,shapeH,viewW,...lines4.flat()].join('/');
    if(next===key) return true;
    const mx=mobile?Math.min(44,Math.floor((viewW-shapeW)/2)):100, my=mobile?76:96;
    key=next; w=shapeW+mx*2; h=shapeH+my*2; ratio=Math.min(devicePixelRatio,1.5);
    brush.width=Math.round(w*ratio); brush.height=Math.round(h*ratio);
    brush.style.width=w+'px'; brush.style.height=h+'px';
    drawn=-1; soaked=null; asked=performance.now(); waited=-1;
    if(!dry) soaker.postMessage({key,w:shapeW,h:shapeH,lines:lines4,mx,my,seed,mean:mobile?.123:.150,most:mobile?.274:.301});
    return true;
  }
  function spread(to,shown) {
    if(!soaked) return dry||!still&&performance.now()-asked>1200;     // the words do not wait for it for ever
    if(!still&&drawn===-1&&clock>.1) late=clock;
    const {W,H,d,t}=soaked, now=limit(shown-late/BRUSH)*(1+SEEP), ramp=new Float32Array(256);
    if(!wet||wet.width!==W||wet.height!==H) { wet??=document.createElement('canvas'); wet.width=W; wet.height=H; sheen=new ImageData(W,H); }
    for(let i=0;i<256;i++) ramp[i]=smooth(0,SEEP,now-i/255)/2;
    const px=new Uint32Array(sheen.data.buffer);
    for(let i=0;i<px.length;i++) px[i]=d[i]?(d[i]*ramp[t[i]]+.5)<<24|0x212121:0;
    wet.getContext('2d').putImageData(sheen,0,0);
    to.setTransform(1,0,0,1,0,0); to.clearRect(0,0,brush.width,brush.height);
    to.drawImage(wet,0,0,brush.width,brush.height);
    return true;
  }
  const wordsAt=t=>smooth(0,1,limit(t));
  function setWords(t) {
    lines.forEach((line,j)=>{
      const a=wordsAt((t*1.55-j*.18)), v=a.toFixed(3);
      if(line.shown===v) return;
      line.shown=v; line.style.opacity=v;
      line.style.transform=a<1&&!still?`translateY(${((1-a)*7).toFixed(2)}px)`:'';
    });
  }
  function layOut(all) {
    if(!wind||(all?wind.built()<0:wind.built()<1)) return false;
    const base=quote.getBoundingClientRect(), now=[key,seed,base.left,base.top].join('/');
    if(spot!==now) { spot=now; laid=0; }
    do {
      if(laid===0) copyWords();
      else if(laid===1) wind.take(sheet,brush,base.left+base.width/2-w/2,base.top+base.height/2-h/2,ratio,seed,viewW);
      else if(laid===2) { wind.draw(0); wind.ready(); }
      laid=Math.min(3,laid+1);
    } while(all&&laid<3);
    return true;
  }
  function copyWords() {
    sheet??=document.createElement('canvas');
    sheet.width=brush.width; sheet.height=brush.height;
    const to=sheet.getContext('2d');
    const base=quote.getBoundingClientRect(), left=base.left+base.width/2-w/2, top=base.top+base.height/2-h/2;
    to.setTransform(ratio,0,0,ratio,0,0);
    const range=document.createRange();
    for(const line of lines) {
      const walk=document.createTreeWalker(line,NodeFilter.SHOW_TEXT);
      to.globalAlpha=Number(line.shown||0);
      if(!to.globalAlpha) continue;
      while(walk.nextNode()) {
        const node=walk.currentNode, css=getComputedStyle(node.parentElement);
        to.font=`${css.fontWeight} ${css.fontSize} ${css.fontFamily}`;
        to.fillStyle=css.color;
        const m=to.measureText('가'), ascent=m.fontBoundingBoxAscent, tall=ascent+m.fontBoundingBoxDescent;
        for(let i=0;i<node.length;i++) {
          const c=node.data[i];
          if(!c.trim()) continue;
          range.setStart(node,i); range.setEnd(node,i+1);
          const r=range.getBoundingClientRect();
          to.fillText(c,r.left-left,r.top-top+(r.height-tall)/2+ascent);
        }
      }
    }
    to.globalAlpha=1;
  }

  return {
    shape(sw,sh,small,vw,at){ shapeW=sw; shapeH=sh; mobile=small; viewW=vw; lines4=at; },
    prepare(k){ if(!phase) { seed=k; measure(); } },
    get waited(){return waited;},
    get phase(){return phase;},
    get clock(){return clock;},
    get showing(){return phase!=='';},
    need(turned){ return phase==='come'?(turned?0:Math.max(0,BRUSH+WORDS+hold-clock))+LEAVE:phase==='go'?Math.max(0,LEAVE-clock*GONE):0; },
    settled(){ return phase==='come'&&clock>=BRUSH+WORDS+late&&(still||!wind||laid>2||wind.built()<0); },
    presence(){ return phase==='come'?smooth(0,.55,clock/BRUSH):phase==='go'?1-smooth(.2,.85,clock):0; },
    wind(){ return phase==='go'?smooth(0,.25,clock)*(1-smooth(.45,1,clock)):0; },
    alphas(){ return {wash:phase==='go'?1-clock:phase==='come'?limit(clock/BRUSH):0, words:phase==='go'?1-smooth(.1,1,clock):phase==='come'?wordsAt((clock-BRUSH)/WORDS*1.55):0}; },
    begin(k,quiet,stay=0) {
      hold=stay; seed=k; still=quiet; phase='come'; laid=0; hurry=0; late=0; clock=quiet?BRUSH+WORDS+hold:0; drawn=-1;
      pen.setTransform(1,0,0,1,0,0); pen.clearRect(0,0,brush.width,brush.height);
      away?.cancel(); quote.hidden=false; brush.style.visibility='';
      setWords(quiet?2:0);
    },
    leave(quiet) {
      if(phase!=='come') return;
      if(!quiet&&laid<3&&wind?.built()===1&&hurry++<6&&measure()&&layOut(false)&&laid<3) { parting=true; return; }
      if(quiet||!measure()||!layOut(true)) {
        phase=''; clock=0; drawn=-1;
        away=quote.animate([{opacity:1},{opacity:0}],{duration:350,easing:'ease-out'});
        away.onfinish=()=>{ if(!phase) quote.hidden=true; };
        return;
      }
      wind.show();
      phase='go'; clock=0; laid=0;
      for(const line of lines) line.style.opacity=line.shown='0';
      brush.style.visibility='hidden';
    },
    clear() { phase=''; clock=0; quote.hidden=true; drawn=-1; wind?.clear(); },
    step(dt) {
      if(!phase) return;
      if(phase==='go') {
        clock+=dt/GONE;
        if(clock>=1) this.clear();
        else wind.draw(clock*GONE);
        return;
      }
      if(parting) { parting=false; return; }
      if(!measure()) return;
      const before=clock;
      const shown=still?1:Math.min(1+late/BRUSH,clock/BRUSH);
      if(drawn!==shown) {
        if(!spread(pen,shown)) return;          // the ink is still being worked out
        if(soaked||dry) drawn=shown;
      }
      if(!still) { clock=before+dt; setWords((clock-BRUSH)/WORDS); if(clock>=BRUSH+WORDS+late&&laid<3) layOut(false); }
    }
  };
}
