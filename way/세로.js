import {smooth} from './장면.js';

const TAU=2*Math.PI, HALF=.60, LONG=1.6, FIRST=6+12.73*LONG, APART=12.73*LONG, EASE=.5;   // LONG: how much more road lies under one length of scroll
const FULL=74*LONG, EVEN=.32, GAP=.172, STOP=.86, OVER=.06, LAST=14, CALM=FULL*(1-EVEN);
export const distance=p=>{
  if(p<=STOP) return 6+p*FULL-EVEN*FULL*GAP/TAU*Math.sin(p*TAU/GAP);
  const u=Math.min(1,(p-STOP)/OVER);
  return 6+FULL*STOP+OVER*(CALM*u+(LAST-CALM)*(u**3-.5*u**4))+LAST*Math.max(0,p-STOP-OVER);
};
const bend=z=>2.0*Math.sin((z-FIRST)*Math.PI/APART)+.8*Math.sin(z*TAU/67+.8);
const walker=z=>EASE*bend(z+3);
const ground=z=>.20*Math.sin(z*TAU/61+.8);
const wander=(z,side)=>.055*Math.sin(z*.41*(side>0?1:1.13)+(side>0?1.3:4.1))+.03*Math.sin(z*1.07+(side>0?.4:2.2));

const images=['당간지주','석등','','석불','붓탑'];
const sizes=[5.7,6.3,0,6.4,7.6], depths=[21,21,0,22,32], across=[.185,.265,0,.27,.18], CLEAR=[2.3,2.3,0,2.95,2.3];
function temple() {
  const list=[], kind=['초석1','초석4','초석2','초석3','초석1','초석5'];
  [6.4,8.5,11,14.2,18.2,23.2].forEach((d,row)=>{
    for(const [c,x] of [2.05,3.75,5.5,7.4,9.4,-2.0,-3.7,-5.5,-7.4].entries()) {
      const k=row*7+c*3;
      if(Math.abs(x)>1.6+d*.42||[9,20,31,34].includes(k)) continue;      // out of the frame, or long gone
      list.push([d+.10*Math.sin(k*2.3),x+.09*Math.sin(k*1.7),.58+.06*Math.sin(k*3.1),k%5===2?'초석6':k%4===3?kind[(row+3)%6]:kind[row]]);
    }
  });
  [[10.4,2.75],[10.9,4.3],[12.6,3.1],[13.0,5.0],[15.9,4.4],[16.4,-3.1],[16.9,-5.0],[20.2,3.0],[20.9,6.3],[20.4,-2.6],[21.0,-6.2],[25.2,4.2],[25.8,6.6],[25.4,-3.4],[26.2,-5.2],[29.5,2.6],[29.8,5.4],[29.4,-4.3],[30.1,-7.2]]
    .forEach(([d,x],k)=>list.push([d,x,.56+.07*Math.sin(k*2.7),k%4===1?'초석6':kind[(k*5+2)%6]]));
  return list.concat([[7.5,2.9,.62,'지붕돌1'],[12.5,-2.9,.72,'지붕돌2'],[9.7,-2.9,.40,'장대석'],[9.8,4.6,.44,'돌토막'],[16.1,2.9,.86,'몸돌'],
    [16.3,6.4,.70,'지붕돌2'],[20.8,-4.6,.74,'면석'],[20.6,4.6,.46,'장대석'],[5.4,-1.95,.34,'돌토막'],[26,2.4,.72,'지붕돌1'],[25.6,-7,.5,'장대석']]);
}
const WIDE={초석:1.05,지붕돌:1.2,몸돌:.75,면석:1.1,장대석:1.28,돌토막:1.0};

export const upright={
  tall:true, focal:.52, eye:3.2, horizon:.492, step:.20, dots:62,
  distance, ground, path:bend, cam:walker,
  wander, half:HALF,
  sight:()=>0,
  turn:z=>(z-6)/(distance(1)-6),
  clear:[-.016,.030], come:-.040, go:.056,
  labelX:[.245,.735,.68,.735,.245], labelY:[.505,.505,.484,.505,.505],
  relics(view,scenes) {
    return scenes.flatMap((scene,i)=>{
      const station=distance(scene.at);
      if(i===2) return temple().map(([d,x,h,name],n)=>({i,z:station+d,x:bend(station+d)+x,h,name,wide:WIDE[name.replace(/\d/,'')]||1,
        id:name+'-'+n,flip:n%3===1&&!name.startsWith('지붕'),rock:true}));
      const depth=depths[i], z=station+depth, near=walker(station)+scene.side*view.w*across[i]*depth/view.f;
      return [{i,z,x:bend(z)+scene.side*Math.max(CLEAR[i],scene.side*(near-bend(z))),h:sizes[i],name:images[i],id:images[i]}];
    });
  },
  keeps(item,d,chance) {
    if(item.reed) return Math.abs(item.offset)>2.3&&chance<.5;
    if(item.pebble||item.rock) return chance<.62;
    return chance<.72;
  },
  fade:d=>smooth(2.5,6.2,d)
};
