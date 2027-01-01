const names = ['당간지주','석등','주춧돌만 남은 절터','석불','삼층석탑'];
const titles = ['Afterglow','Footprints','First Light','Silence','Horizon'];
const labels = ['옛 사진 갤러리','고유섭','처음 만나는 석탑과 폐사지','폐사지의 매력','지도 펼치기'];
const links = ['https://stupa.kr/old/', 'https://stupa.kr/guide/goyuseop/', 'https://stupa.kr/guide/', 'https://stupa.kr/guide/#p9', 'https://stupa.kr/#map'];

export const stops = [0, .172, .344, .516, .688, .86];
export const scenes = names.map((name,i) => ({
  name, title:titles[i], label:labels[i], href:links[i],
  word:titles[i].toLowerCase().replace(' ','-'), at:stops[i+1], side:i%2===0?1:-1
}));
const START=40.2, PACE=.7;
export function distance(p) {
  const slowAt=.83, slowBy=.09, full=150*PACE, last=22*PACE;
  if(p<=slowAt) return START+p*full;
  const u=Math.min(1,(p-slowAt)/slowBy);
  const slowing=slowBy*(full*u+(last-full)*(u**3-.5*u**4));
  return START+full*slowAt+slowing+last*Math.max(0,p-slowAt-slowBy);
}
export const smooth = (a,b,v) => {
  const t = Math.min(1,Math.max(0,(v-a)/(b-a)));
  return t*t*(3-2*t);
};
export const picture = name => new URL('그림/'+name+'.webp',import.meta.url).href;
export const COME=[-.050,-.014], GO=[.030,.068];
export const presence=(i,p,[c,d]=[COME[1],GO[0]],from=COME[0],to=GO[1])=>{
  const {at}=scenes[i];
  return smooth(at+from,at+c,p)*(i===scenes.length-1?1:1-smooth(at+d,at+to,p));
};
export const verseRoad=(i,from=COME[0],to=GO[1])=>[i===0?.036:scenes[i-1].at+to,scenes[i].at+from];
export const BRUSH=1.55, WORDS=1.25, LEAVE=1.85;   // by LEAVE only a trace is still in the air
export const reading=(i,letters=0)=>(i?3.55:5.5)+Math.max(0,letters-36)*.04;
const bag = new Map();
const waiting=new Set();
export const whenInk=f=>waiting.add(f);
export let paintedFiles=0;
export const came=()=>{ paintedFiles++; for(const f of waiting) f(); };
export function ink(name) {
  if (!bag.has(name)) {
    const img = new Image();
    img.addEventListener('load',came,{once:true});
    img.src = picture(name);
    bag.set(name,img);
  }
  return bag.get(name);
}

const images=['당간지주','석등','','석불','붓탑'];
const sizes=[3.65,4.35,0,4.36,6.12];
const depths=[24,23,0,28,33];

function templeSite() {
  const list=[];
  const rows=[7.3,9.1,11.4,14.3,18,22.6];
  const right=[2.8,5.2,7.6,10,12.4,14.8];
  const left=[-2.55,-5.2,-7.9,-10.9,-13.6];
  const kind=['초석1','초석4','초석2','초석3','초석1','초석5'];
  rows.forEach((d,row)=>{
    for(const [c,x] of [...right.entries(),...left.entries()]) {
      const west=x<0, k=row*7+c*3+(west?11:0);
      if([4,17,30,39].includes(k)) continue;                       // a few stones are gone
      const name=k%5===2?'초석6':k%4===3?kind[(row+3)%6]:kind[row];
      list.push([d+.10*Math.sin(k*2.3),x+.09*Math.sin(k*1.7),.60+.05*Math.sin(k*3.1),name]);
    }
  });
  return list.concat(
     [[10.2,4.0,.92,'지붕돌1'],[12.8,8.8,.94,'지붕돌2'],[8.1,6.4,.52,'돌토막'],[6.3,3.6,.46,'장대석'],[6.2,7.7,.46,'장대석'],[16.1,4.0,1.0,'몸돌'],
      [16.0,11.3,.82,'면석'],[16.2,-4.1,.92,'지붕돌2'],[20.3,-9.0,.90,'지붕돌1'],[20.2,6.4,.50,'돌토막'],[20.4,-4.2,.50,'장대석'],[10.1,11.2,.54,'돌토막'],
      [25.4,4.1,.50,'장대석'],[25.2,-6.6,.78,'면석'],[9.4,-14.6,.80,'면석']]);
}
const WIDE={초석:1.05,지붕돌:1.2,몸돌:.75,면석:1.1,장대석:1.28,돌토막:1.0};

export function relics(view) {
  const {f,w}=view;
  return scenes.flatMap((scene,i)=>{
    const station=distance(scene.at);
    if(i===2) return templeSite().map(([d,x,h,name],n)=>({i,z:station+d,x:view.path(station+d)+x,h,name,
      wide:WIDE[name.replace(/\d/,'')]||1,id:name+'-'+n,flip:n%3===1&&!name.startsWith('지붕'),rock:true}));
    const depth=depths[i];
    const fraction=[.285,.315,0,.251,.264][i];
    const nearX=view.path(station)+(scene.side*w*fraction-view.sight(station))*depth/f;
    const farPath=view.path(station+depth);
    const verge=2.6;
    const x=farPath+scene.side*(i===4?8.6:Math.max(verge,scene.side*(nearX-farPath)));
    return [{i,x,z:station+depth,h:sizes[i],name:images[i],id:images[i]}];
  });
}
