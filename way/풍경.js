import {distance, ink, relics, scenes, smooth} from './장면.js';

const BROW=.42, BROWZ=84;
const LOW=.78;   // gentler rises than the longer road had

const grassNames=Array.from({length:4},(_,i)=>'여린풀'+(i+1));
const maxDepth=155;
const TAU=2*Math.PI;
const hills = z => LOW*((1.26+.36*Math.sin(z*.047))*Math.sin((z+1)*TAU/26+.38*Math.sin(z*.043)) + .58*Math.sin(z*TAU/57-.6))
  - BROW*Math.exp(-(((z-BROWZ)/4.2)**2));   // the brow before the lantern is worn a little lower
const END=134, endLevel=hills(END)-.25;
const ground = z => {
  if(z<=121) return hills(z);
  const open=smooth(121,134,z), level=endLevel+.30*(1-Math.exp(-Math.max(0,z-END)/26));
  return hills(z)+(level-hills(z))*open;
};
const winding = z => 3.3*Math.sin(z*.188-.43)+1.19*Math.sin(z*.092+.22);
const roadX = z => {
  if(z<=130) return winding(z);
  const q=Math.max(0,z-137)/24, open=smooth(130,143,z);
  const last=winding(130)+10*q**1.55-1.4*Math.sin(q*3);
  return winding(z)+(last-winding(z))*open;
};
const wander=(z,side)=>side>0
  ? .13*Math.sin(z*.47+1.3)+.085*Math.sin(z*1.21+.4)+.04*Math.sin(z*2.9+1.7)
  : .13*Math.sin(z*.41+4.1)+.085*Math.sin(z*1.33+2.2)+.04*Math.sin(z*2.6-1.1);
const bankCurve = (u,z) => .043*(Math.cos(u*4.4+z*.09)-Math.cos(2.2+z*.09))
  + .017*(Math.sin(u*7.1-z*.13)-Math.sin(3.55-z*.13));
const noise = k => {
  const n = Math.sin(k*127.1+311.7)*43758.5453123;
  return n-Math.floor(n);
};

function initTerrain(canvas) {
  const gl=canvas.getContext('webgl2',{alpha:true,antialias:false,premultipliedAlpha:true});
  if (!gl) return null;
  const vertex = `#version 300 es
    out vec2 uv;
    void main() {
      vec2 p=vec2(float((gl_VertexID<<1)&2),float(gl_VertexID&2));
      uv=vec2(p.x,1.-p.y);
      gl_Position=vec4(p*2.-1.,0.,1.);
    }`;
  const fragment = `#version 300 es
    precision highp float;
    in vec2 uv;
    out vec4 color;
    uniform sampler2D rows, brush;
    uniform vec4 view;
    uniform float t, z0, cam, tall, halfRoad, station;
    float hash(vec2 p){p=fract(p*vec2(.1031,.1137));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*7.13);}
    float grit(vec2 p){
      vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
      return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);
    }
    void main() {
      float bank=.043*(cos(uv.x*4.4+z0*.09)-cos(2.2+z0*.09))
        + .017*(sin(uv.x*7.1-z0*.13)-sin(3.55-z0*.13));
      float lookup=clamp(uv.y-bank*(1.-tall)*(1.-smoothstep(.72,1.,uv.y)),0.,.9999);
      vec4 hit=texture(rows,vec2(lookup,.5));
      if(tall>.5) {
        float line=uv.y*view.w-.5, upper=floor(line);
        vec4 a=texelFetch(rows,ivec2(clamp(upper,0.,view.w-1.),0),0), b=texelFetch(rows,ivec2(clamp(upper+1.,0.,view.w-1.),0),0);
        hit=a.x>0.?mix(a,b,line-upper):b;
      }
      float q=hit.x;
      if(q<=0.){color=vec4(0.);return;}
      float depth=1./q;
      float z=depth+z0;
      float x=cam + ((uv.x-.5)*view.x-view.z)*depth/view.y;
      float side=x-hit.y;
      float cloth=texture(brush,vec2(x*.103+z*.026,z*.159)).r;
      float dry=texture(brush,vec2(x*.37+.31,z*.43+x*.028)).r;
      float fiber=texture(brush,vec2(x*.89+z*.075,z*.82)).r;
      float paperGrain=texture(brush,uv*vec2(3.6,2.6)).r-.52;
      float bankInk=texture(brush,vec2(x*.144+sin(z*.31)*.06,z*.15)).r;
      float cap=mix(.205,.160,station)*view.x*depth/view.y;
      float lane=.80*(1.-.12*station);
      lane=lane*cap/pow(pow(lane,4.)+pow(cap,4.),.25);
      float across=side;
      float vary=across>0. ? .13*sin(z*.47+1.3)+.085*sin(z*1.21+.4)+.04*sin(z*2.9+1.7)
                           : .13*sin(z*.41+4.1)+.085*sin(z*1.33+2.2)+.04*sin(z*2.6-1.1);
      if(tall>.5) {
        vary=across>0. ? .055*sin(z*.41+1.3)+.03*sin(z*1.07+.4) : .055*sin(z*.41*1.13+4.1)+.03*sin(z*1.07+2.2);
        lane=halfRoad;
      }
      float rel=across/lane;
      lane*=1.+1.12*vary;
      float margin=abs(across)-lane;
      float px=depth/view.y;
      float bite=grit(vec2(x*1.7,z*2.3))-.5, crumb=grit(vec2(x*5.1+7.,z*8.7))-.5, dust=grit(vec2(x*15.,z*27.))-.5;
      float near=smoothstep(26.,8.,depth), close=smoothstep(11.,4.,depth);
      float torn=(bite*.34+crumb*.17*near+dust*.09*close+(dry-.52)*.16)*min(1.,lane*1.5)*(1.-.74*tall);
      float soft=max(1.5*px,min(.045,lane*.12));
      float edge=smoothstep(-soft,soft,margin+torn);
      edge=max(edge,.72*smoothstep(-.30,-.02,margin)*smoothstep(.60,.70,grit(vec2(x*4.3+3.,z*7.1))+.25*dust));
      float tuft=smoothstep(.52,.70,grit(vec2(x*3.6,z*2.6))+.34*crumb+.2*dust);
      float crown=exp(-pow(rel/.20,2.))*tuft*.74;
      edge=max(edge,crown*near);
      edge=mix(edge,1.,tall>.5?smoothstep(36.,64.,depth):max(smoothstep(149.,162.,z),smoothstep(mix(16.,25.,smoothstep(116.,128.,z0)),mix(25.,39.,smoothstep(116.,128.,z0)),depth)));
      float shoulder=exp(-pow((margin-.21)*2.2,2.));
      float wash=.674+.029*sin(z*.19+x*.27)+.022*sin((x+z*.12)*.41);
      float strokes=((cloth-.52)*.25+(dry-.52)*.22+(fiber-.52)*.16)*(.71+.29*shoulder);
      float verge=smoothstep(-.20,.25,margin)*(1.-smoothstep(.31,1.38,margin));
      float fibersOnBank=1.-smoothstep(.36,.55,fiber);
      float field=wash+strokes-.020*shoulder+verge*(.06*(dry-.52)-.018-.074*fibersOnBank);
      float along=texture(brush,vec2(x*.83,z*.085)).r;
      float trail=.742+(dry-.55)*.030+(fiber-.55)*.022+(along-.52)*.050;
      float rut=(abs(rel)-.50-.05*sin(z*.7+sign(rel)))/.12;
      float track=exp(-rut*rut)*(.62+.5*grit(vec2(x*.9,z*.55)));
      trail-=.052*track*smoothstep(38.,12.,depth);
      trail+=.026*(grit(vec2(x*1.9,z*2.1))-.5)*near+(.034*crumb+.050*dust)*close;
      trail-=.034*smoothstep(-.30,-.02,margin)*near;
      for(int k=0;k<2;k++) {
        float fine=k==0?4.6:9.5;
        vec2 cell=vec2(across*fine+float(k)*.37,z*fine*.9), at=floor(cell);
        float some=hash(at+3.7+float(k)*11.), size=.10+.20*hash(at+9.1);
        vec2 off=fract(cell)-.5-.44*(vec2(hash(at+1.3),hash(at+5.9))-.5);
        float angle=6.28*hash(at+4.4), rim=size*(.82+.20*sin(2.*atan(off.y,off.x)+angle)+.09*sin(5.*atan(off.y,off.x)-angle));
        float stone=step(.80,some)*(1.-smoothstep(rim*.72,rim,length(off)));
        float seen=k==0?smoothstep(15.,5.,depth):smoothstep(7.,3.,depth);
        trail-=stone*(.030+.055*hash(at+2.2)+.030*smoothstep(0.,-rim,off.y))*seen;
      }
      float paper=mix(trail+paperGrain*.040,field+paperGrain*.082*(1.-.85*smoothstep(5.,16.,depth)),clamp(edge,0.,1.));
      float distant=smoothstep(6.,73.,depth);
      float gulf=smoothstep(.36,.65,texture(brush,vec2(x*.046+t*.007,z*.053)).r);
      float lowFog=exp(-pow((uv.y-.50)*6.8,2.))*(.067+.22*gulf);
      float fogAmount=min(.91,distant*.81+lowFog);
      if (tall>.5) fogAmount*=mix(.80,1.,clamp(edge,0.,1.));
      paper=mix(paper,.744,fogAmount);
      float mist=texture(brush,uv*vec2(1.58,2.6)+vec2(-t*.008,.13)).r;
      float fold=hit.w*(.74+.35*smoothstep(.31,.63,mist));
      paper=mix(paper,.718+.12*(mist-.50),min(.91,fold));
      float wide=texture(brush,vec2(x*.061+z*.004,z*.024+x*.006)).r+.6*texture(brush,vec2(x*.137-z*.003,z*.047)).r;
      paper+=(wide-.83)*.17*smoothstep(7.,17.,depth)*(1.-.6*smoothstep(40.,80.,depth))*clamp(edge,0.,1.);
      float grainScreen=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5;
      color=vec4(vec3(paper+grainScreen*.017*(1.-.6*smoothstep(6.,20.,depth))),1.)*clamp(hit.z,0.,1.);
    }`;
  const compile=(type,body)=>{
    const shader=gl.createShader(type);
    gl.shaderSource(shader,body);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader,gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(shader));
    return shader;
  };
  const program=gl.createProgram();
  gl.attachShader(program,compile(gl.VERTEX_SHADER,vertex));
  gl.attachShader(program,compile(gl.FRAGMENT_SHADER,fragment));
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program,gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program));
  gl.useProgram(program);
  const u=Object.fromEntries(['rows','brush','view','t','z0','cam','tall','halfRoad','station'].map(key=>[key,gl.getUniformLocation(program,key)]));
  const rowTex=gl.createTexture();
  gl.activeTexture(gl.TEXTURE0);
  gl.bindTexture(gl.TEXTURE_2D,rowTex);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.NEAREST);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.NEAREST);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
  gl.uniform1i(u.rows,0);
  gl.activeTexture(gl.TEXTURE1);
  const brushTex=gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D,brushTex);
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([145,145,145,255]));
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
  gl.uniform1i(u.brush,1);
  const texture=ink('들판');
  texture.addEventListener('load',()=>{
    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D,brushTex);
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,texture);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
  },{once:true});
  let rowCount=0, renderWidth=0, renderHeight=0;
  return (rows,view,time,changed)=>{
    if(renderWidth!==canvas.width||renderHeight!==canvas.height) {
      renderWidth=canvas.width;
      renderHeight=canvas.height;
      gl.viewport(0,0,renderWidth,renderHeight);
    }
    if(changed) {
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D,rowTex);
      if(rowCount===rows.length/4) gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,rowCount,1,gl.RGBA,gl.FLOAT,rows);
      else {
        rowCount=rows.length/4;
        gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA32F,rowCount,1,0,gl.RGBA,gl.FLOAT,rows);
      }
    }
    gl.uniform4f(u.view,view.w,view.f,view.sway,view.h);
    gl.uniform1f(u.t,time);
    gl.uniform1f(u.z0,view.z);
    gl.uniform1f(u.cam,view.cam);
    gl.uniform1f(u.tall,Number(view.way.tall));
    gl.uniform1f(u.halfRoad,view.way.half);
    gl.uniform1f(u.station,view.station);
    gl.drawArrays(gl.TRIANGLES,0,3);
  };
}

const grassStride=.43;
const reedNames=['갈대1','갈대2','갈대3'];
const turfNames=['길섶풀1','길섶풀2','길섶풀3'];
const rockNames=['바위1','바위2','바위3'];
const flowerNames=['들꽃1','들꽃2','들꽃3'];
const weedNames=['잡초1','잡초2'];
const grassRows=Array.from({length:Math.ceil(194/grassStride)},(_,row)=>{
  const blades=[];
  for(const side of [-1,1]) {
    const seed=row*13+(side===1?220:556);
    const patch=.88+.10*Math.sin(row*.102)+.045*Math.sin(row*.402);
    if(noise(seed+7)<patch) {
      blades.push({
        z:(row+noise(seed+5)*.8)*grassStride,
        offset:side*(.79+noise(seed+8)*.50),
        h:.16+noise(seed+1)*.22,
        name:grassNames[seed%grassNames.length],seed,side
      });
    }
    if(noise(seed+31)<.53+.16*Math.sin(row*.082+side*1.1)) {
      blades.push({
        z:(row+noise(seed+17)*.85)*grassStride,
        offset:side*(1.76+noise(seed+11)*4.5),
        h:.15+noise(seed+13)*.23,
        name:grassNames[(seed+3)%grassNames.length],seed:seed+19,side
      });
    }
    if(noise(seed+71)<.50+.22*Math.sin(row*.137+side*1.9)) {
      const far=noise(seed+73)<.45;
      blades.push({
        z:(row+noise(seed+72)*.9)*grassStride,
        offset:side*(far?1.5+noise(seed+74)*3.4:.98+noise(seed+74)*.42),
        h:(far?.20:.23)+noise(seed+75)*.15,
        name:turfNames[Math.floor(noise(seed+76)*turfNames.length)],seed:seed+23,side,turf:true
      });
    }
    if(Math.sin(row*.158+side*1.35)>.60&&noise(seed+44)<.62) {
      blades.push({
        z:(row+noise(seed+22)*.82)*grassStride,
        offset:side*(1.55+noise(seed+23)*1.9+(noise(seed+25)<.3?2.2:0)),
        h:.62+noise(seed+24)*.40,
        name:reedNames[Math.floor(noise(seed+26)*reedNames.length)],seed:seed+17,side,reed:true
      });
    }
    const odd=(k,chance,make)=>{ if(noise(seed+k)<chance) blades.push({z:(row+noise(seed+k+1)*.9)*grassStride,seed:seed+k,side,...make(noise(seed+k+2),noise(seed+k+3),noise(seed+k+4))}); };
    odd(110,.105+.06*Math.sin(row*.21+side*2.4),(a,b,c)=>({offset:side*(1.45+a*a*9),h:.17+b*b*.42,name:rockNames[Math.floor(c*3)],rock:true}));
    odd(130,.24+.12*Math.sin(row*.117-side),(a,b,c)=>({offset:side*(1.15+a*5.5),h:.15+b*.15,name:weedNames[Math.floor(c*2)],weed:true}));
    if(Math.sin(row*.131+side*2.2)>.10) odd(150,.42,(a,b,c)=>({offset:side*(1.2+a*4.6),h:.32+b*.20,name:flowerNames[Math.floor(c*3)],flower:true}));
    odd(170,.26,(a,b)=>({offset:side*(.10+a*.78),h:.030+b*b*.055,name:'잔돌',pebble:true,onRoad:true}));
    odd(190,.13,(a,b)=>({offset:side*a*.12,h:.075+b*.07,name:grassNames[Math.floor(b*4)],onRoad:true}));
    if(noise(seed+60)<.15) {
      blades.push({
        z:(row+noise(seed+62)*.86)*grassStride,
        offset:side*(1.1+noise(seed+64)*3.6),
        h:.065+noise(seed+65)*.06,
        name:'잔돌',seed:seed+54,side,pebble:true
      });
    }
  }
  return blades;
});
for (const name of [...grassNames,...turfNames,...reedNames,...rockNames,...flowerNames,...weedNames,'잔돌']) ink(name);

export const wide={
  tall:false, focal:.68, eye:1.65, half:.8, dots:8,
  distance, ground, path:roadX, wander,
  horizonAt:(view,z)=>view.h*.462+(ground(z+6)-ground(z+2))/4*view.h*.174,
  sight:centerCorrection,
  relics
};
const skyLine=(view,z)=>view.way.tall?view.h*view.way.horizon:view.way.horizonAt(view,z);

function terrainProfile(rowData,view,horizon,eye) {
  const {h,f,z,path:road,way:{ground}}=view;
  rowData.fill(0);
  let floor=h, crest=.76;
  const horizonBreaks=[];
  for(let depth=.9;depth<maxDepth;depth=depth*1.031+.045) {
    const at=z+depth;
    const y=horizon+(eye-ground(at))*f/depth;
    if (y>=floor) {
      if(floor===h) crest=depth;
      continue;
    }
    const a=Math.max(0,Math.round(y));
    const b=Math.min(Math.round(floor),h);
    const span=floor-y;
    const before=crest;
    const crossedHill=depth-before>2.4&&floor<h;
    if(crossedHill) horizonBreaks.push(a);
    crest=depth;
    for(let row=a;row<b;row++) {
      const d=crossedHill?depth:depth-(depth-before)*Math.max(0,Math.min(1,(row-y)/span));
      const index=row*4;
      rowData[index]=1/d;
      rowData[index+1]=road(z+d);
      rowData[index+2]=1;
    }
    floor=y;
  }
  const edge=Math.max(0,Math.min(h-1,Math.round(floor)));
  for(let y=edge;y<Math.min(h,edge+30);y++) rowData[y*4+2]=smooth(edge-5,edge+30,y);
  for(const ridge of horizonBreaks) {
    for(let y=Math.max(0,ridge-46);y<Math.min(h,ridge+47);y++) {
      rowData[y*4+3]=Math.max(rowData[y*4+3],1-smooth(0,46,Math.abs(y-ridge)));
    }
  }
  return edge;
}

function centerCorrection(view,z,horizon,eye) {
  const {h,f,path}=view;
  const row=h*.79;
  let near=.9,far=24;
  for(let i=0;i<15;i++) {
    const d=(near+far)*.5;
    if(horizon+(eye-ground(z+d))*f/d>row) near=d;
    else far=d;
  }
  const d=(near+far)*.5;
  const lean=(path(z+d)-path(z))*f/d;
  const keep=53;
  return keep*Math.tanh(lean/keep)-lean;
}

function ridgeBefore(rowData,h,rawY,depth) {
  const from=Math.max(0,Math.min(h-1,Math.floor(rawY)));
  const nearer=y=>rowData[y*4]>0&&1/rowData[y*4]<depth-1.1;
  if(!nearer(from)) return Infinity;
  let a=0,b=from;
  while(a<b) { const m=(a+b)>>1; if(nearer(m)) b=m; else a=m+1; }
  return a;
}
const vergeAt=(view,station,z,side)=>view.way.half*(view.way.tall?1:1-.12*station)*(1+1.12*view.way.wander(z,side));
function softSpot() {
  const c=document.createElement('canvas'); c.width=c.height=96;
  const g=c.getContext('2d'), s=g.createRadialGradient(48,48,0,48,48,48);
  s.addColorStop(0,'rgba(84,84,84,.85)'); s.addColorStop(.5,'rgba(84,84,84,.42)'); s.addColorStop(1,'rgba(84,84,84,0)');
  g.fillStyle=s; g.fillRect(0,0,96,96);
  return c;
}

function place(view,horizon,eye,sway,x,Z,high=0) {
  const {w,h,f,z,cam,way}=view, d=Z-z;
  const screenX=w*.5+(x-cam)*f/d+sway;
  const rawY=horizon+(eye-way.ground(Z)-high)*f/d;
  if(way.tall) return {x:screenX,y:rawY,rawY,scale:f/d,d};
  const bank=bankCurve(screenX/w,z)*h;
  let y=rawY;
  for(let i=0;i<3;i++) y=rawY+bank*(1-smooth(.72,1,y/h));
  return {x:screenX,y,rawY,scale:f/d,d};
}

const WIDE_HILLS=1.06;   // the drawn range against the height of the screen (길.css)
export function landscape(canvas,overlay,backdrop) {
  const drawGround=initTerrain(canvas);
  const fallback=drawGround?null:canvas.getContext('2d');
  const ctx=overlay.getContext('2d');
  let current={};
  let stamps=[];
  const silhouetteRatios=[.556,.536,1,.698,.562];
  const spot96=globalThis.document?softSpot():null;
  let rowData=new Float32Array(0);
  let lastZ,lastHorizon,profile,ratio=1;

  function size(w,h,way,title) {
    profile=null;
    ratio=Math.min(devicePixelRatio, way.tall||w<=650?1.45:1);
    canvas.width=Math.round(w*ratio);
    canvas.height=Math.round(h*ratio);
    overlay.width=Math.round(w*ratio);
    overlay.height=Math.round(h*ratio);
    ctx.setTransform(ratio,0,0,ratio,0,0);
    if(fallback) fallback.setTransform(ratio,0,0,ratio,0,0);
    current={w,h,way,f:Math.max(h*way.focal,!way.tall&&h<500?w*.38:0),path:way.path};
    rowData=new Float32Array(Math.ceil(h)*4);
    stamps=way.relics({...current,sight:z=>way.sight(current,z,skyLine(current,z),way.ground(z)+way.eye)},scenes);
    if(title) {
      const walk=Array.from({length:32},(_,n)=>{
        const p=scenes[2].at-.050+n*.0038, z=way.distance(p), eye=way.ground(z)+way.eye, horizon=skyLine(current,z);
        return {view:{...current,z,cam:current.path(z)},eye,horizon,sway:way.sight(current,z,horizon,eye)};
      });
      stamps=stamps.filter(s=>!s.rock||!walk.some(({view,eye,horizon,sway})=>{
        if(s.z-view.z<1.9) return false;
        const q=place(view,horizon,eye,sway,s.x,s.z), tall=s.h*q.scale, half=tall*(s.wide||1)+6;
        return Math.abs(q.x-title.x)<half+title.w&&q.y+tall*.12+5>title.y-title.h&&q.y-tall-5<title.y+title.h;
      }));
    }
  }

  function paint(progress,time,sway,bob,{trace=false,quiet=[],weights=[],wind=1,blow=0}={}) {
    const {w,h,way,f,path:road}=current, {tall}=way;
    const z=way.distance(progress);
    const cam=(way.cam??road)(z);
    const eye=way.ground(z)+way.eye;
    if(tall) bob=0;                      // a level horizon never nods
    const horizon=skyLine(current,z)+bob;
    const closest=scenes.reduce((best,s)=>Math.min(best,Math.abs(progress-s.at)),Infinity);
    const station=progress>.86?1:1-smooth(.018,.079,closest);
    const view={...current,z,cam,sway,station};
    const project=(x,Z,high=0)=>place(view,horizon,eye,sway,x,Z,high);

    const changed=profile===null||lastZ!==z||lastHorizon!==horizon;
    if(changed) {
      profile=terrainProfile(rowData,view,horizon,eye);
      lastZ=z;
      lastHorizon=horizon;
    }
    const edge=profile;
    const steer=way.sight(current,z,horizon,eye);
    sway+=steer;
    view.sway=sway;
    const skyShift=Math.max(-w*.037,Math.min(w*.037,cam*-2.5+sway*.06+Math.sin(z*.031)*22));
    const transform=tall?`translate(${(-way.turn(z)*Math.min(h*.5,h*WIDE_HILLS-w*1.02)-cam*1.4).toFixed(2)}px,0)`:`translate(${skyShift.toFixed(2)}px,${(-h*.072+(horizon-h*.46)*.23).toFixed(2)}px)`;
    if(backdrop.style.transform!==transform) backdrop.style.transform=transform;
    const visibleHeight=y=>{
      const index=Math.max(0,Math.min(h-1,Math.floor(y)))*4;
      return rowData[index]>0 ? 1/rowData[index] : Infinity;
    };
    if(drawGround) drawGround(rowData,view,time,changed);
    if(fallback&&changed) {
      fallback.clearRect(0,0,w,h);
      for(let y=edge;y<h;y+=2) {
        const depth=visibleHeight(y);
        if(!Number.isFinite(depth)) continue;
        const at=z+depth, center=project(road(at),at).x;
        const shaft=Math.min(way.half*f/depth,w*(tall?.5:.16));
        fallback.fillStyle=y%6===0?'#b0b0b0':'#a9a9a9';
        fallback.fillRect(0,y,w,2);
        fallback.fillStyle='#c6c6c6';
        fallback.fillRect(center-shaft,y,2*shaft,2);
      }
    }

    ctx.clearRect(0,0,w,h);
    const visible=[];
    const firstGrass=Math.max(0,Math.floor((z+1.1)/grassStride));
    const lastGrass=Math.min(grassRows.length,Math.ceil((z+49)/grassStride));
    for(let row=firstGrass;row<lastGrass;row++) {
      for(const item of grassRows[row]) {
        const d=item.z-z;
        if(d<1.45) continue;
        if(tall&&!way.keeps(item,d,noise(item.seed+301))) continue;
        const half=vergeAt(view,station,item.z,item.side);
        const spot=project(road(item.z)+(item.onRoad?item.offset*(tall?half/.8:1):item.offset+item.side*(half-.80)),item.z);
        if(spot.x<-90||spot.x>w+90||spot.y>h+25||spot.y<edge+h*.048) continue;
        if(visibleHeight(spot.rawY+2)<d-2.4) continue;
        const separation=smooth(edge+h*.048,edge+h*.13,spot.y);
        visible.push({...item,...spot,separation,grass:true});
      }
    }
    const anchors=[];
    const tracks=[];
    for(const item of stamps) {
      const sit=scenes[item.i];
      const depth=item.z-z;
      const weight=(weights[item.i]||0)*(item.rock?smooth(1.9,4.6,depth):1);
      if(depth<1.9||weight<=.004) continue;
      const point=project(item.x,item.z);
      const height=item.h*point.scale;
      const art=item.rock?ink(item.name):null;
      const width=height*(item.rock?(art.naturalWidth/art.naturalHeight||2):silhouetteRatios[item.i]);
      if(point.x+width<0||point.x-width>w||point.y-height>h) continue;
      const ridge=ridgeBefore(rowData,h,point.rawY,depth)+point.y-point.rawY;
      const hiddenPart=Math.max(0,point.y-ridge);
      if(hiddenPart>=height) continue;
      const nearGround=project(item.x-sit.side*.46,item.z+.15);
      if(trace) tracks.push({id:item.id,i:item.i,x:point.x,y:point.y,h:height,weight,depth,
        groundX:nearGround.x,groundY:nearGround.y});
      visible.push({...item,...point,weight,nearGround,ridge,foot:1-smooth(0,Math.max(5,height*.12),hiddenPart)});
      anchors.push({i:item.i,id:item.id,x:point.x,y:point.y,h:height,width,weight,shown:1-hiddenPart/height});
    }
    visible.sort((a,b)=>b.z-a.z);
    for(const item of visible) {
      const src=ink(item.name);
      if(!src.complete||!src.naturalWidth) continue;
      const dh=item.scale*item.h;
      if(dh<1) continue;
      const dw=dh*src.naturalWidth/src.naturalHeight*(item.grass?.91:1);
      const x=item.x,y=item.y;
      if(item.grass) {
        const still=item.pebble||item.rock;
        const lean=still?0:wind*(1.7*Math.sin(time*1.5-item.z*.28)+.93*Math.sin(time*2.4+item.seed))*(item.reed||item.flower?.016:item.turf?.010:.017)+blow*item.side*(item.turf?.05:.10)*(.7+.6*noise(item.seed+9));
        let calm=1;
        for(const q of quiet) calm*=1-.9*q.a*(1-smooth(.62,1.25,Math.max(Math.abs(x-q.x)/q.w,Math.abs(y-dh*.45-q.y)/q.h)));
        const amount=(item.reed?.60:item.turf?.58:item.rock?.80:item.flower?.62:item.weed?.60:item.pebble?(item.onRoad?.74:.46):item.onRoad?.46:.60)*(.80+.30*noise(item.seed+51))*(item.weed||item.flower||item.rock?smooth(1.5,3.0,item.d):1)
          *(1-smooth(9,item.reed||item.rock?58:item.flower||item.weed?34:49,item.d))*item.separation*calm*(tall?way.fade(item.d):1);
        if(amount<.012) continue;
        ctx.globalAlpha=amount;
        const sit=item.reed?.92:item.turf?.80:item.rock?.90:item.flower||item.weed?.95:.74;
        ctx.setTransform(ratio*item.side,0,-ratio*lean*item.side,ratio,ratio*x,ratio*y);
        ctx.drawImage(src,-dw*.5,-dh*sit,dw,dh);
      } else {
        const dots=item.rock?(1-smooth(16,46,Math.abs(x-(tall?w-17:w-79))-dw*.4))*(1-smooth(70,110,Math.abs(y-dh*.5-h*.5)-way.dots)):0;
        const alpha=item.weight*(item.i===4?.76:item.rock?.90-.55*dots:.84);
        const towardsPath=-scenes[item.i].side;
        const rockFoot=item.rock;
        ctx.setTransform(ratio,0,0,ratio,0,0);
        const ground=alpha*item.foot;
        if(ground>.004) {
          for(const [shift,wide,flat,force] of rockFoot
            ?[[.05,.66,Math.min(.30,.34*dh/dw+.06),.50]]
            :[[.08,1.7,.15,.26],[.26,.86,.13,.36],[0,.56,.09,.58]]) {
            const radius=Math.max(4,dw*wide);
            ctx.globalAlpha=ground*force;
            ctx.drawImage(spot96,x+towardsPath*shift*dw-radius,y-dh*(rockFoot?.06:.008)-radius*flat,2*radius,2*radius*flat);
          }
        }
        ctx.globalAlpha=alpha;
        const cut=Math.min(dh,dh-(y-item.ridge));
        if(cut>=dh&&item.flip) {
          ctx.setTransform(-ratio,0,0,ratio,ratio*x,ratio*y);
          ctx.drawImage(src,-dw*.5,-dh,dw,dh);
          ctx.setTransform(ratio,0,0,ratio,0,0);
        } else if(cut>=dh) ctx.drawImage(src,x-dw*.5,y-dh,dw,dh);
        else if(cut>1) {
          const k=src.naturalHeight/dh, melt=Math.min(cut*.5,12), body=cut-melt;
          ctx.drawImage(src,0,0,src.naturalWidth,body*k,x-dw*.5,y-dh,dw,body);
          for(let n=0;n<6;n++) {
            ctx.globalAlpha=alpha*(1-(n+.5)/6);
            ctx.drawImage(src,0,(body+melt*n/6)*k,src.naturalWidth,melt/6*k,x-dw*.5,y-dh+body+melt*n/6,dw,melt/6);
          }
        }
        if(rockFoot&&ground>.004) {
          const n=Math.round(item.z*10+Math.abs(item.x)*7);
          for(const [j,at,wide,tall] of [[n%3,-.30+.12*(n%2),.72,.42],[(n+1)%3,.34,.50,.34]]) {
            const tuft=ink(turfNames[j]);
            if(!tuft.complete||!tuft.naturalWidth) continue;
            const th=Math.max(5,dh*tall), tw=dw*wide;
            ctx.globalAlpha=ground*.62;
            ctx.drawImage(tuft,x+at*dw-tw*.5,y-th*.70,tw,th);
          }
        }
        if(!rockFoot&&ground>.004) {
          for(const [j,at,tall,wide] of [[0,-.62,.13,.62],[1,.55,.12,.34],[0,-.12,.085,.70],[2,.98,.16,.55],[1,-1.08,.10,.32]]) {
            const tuft=ink(turfNames[j]);
            if(!tuft.complete||!tuft.naturalWidth) continue;
            const base=Math.max(dw,dh*.42), th=Math.max(7,dh*tall), tw=base*wide;
            ctx.globalAlpha=ground*(Math.abs(at)>.9?.46:.68);
            ctx.drawImage(tuft,x+at*base*.62-tw*.5,y-th*.66,tw,th);
          }
        }
      }
    }
    ctx.setTransform(ratio,0,0,ratio,0,0);
    ctx.globalAlpha=1;

    for (const [seed,wide,pale] of [[0,.61,'#d6d6d622'],[2.7,.43,'#d3d3d317']]) {
      const fogX=w*(.48+.38*Math.sin(time*.093+progress*(tall?2:7)+seed));
      const fogY=h*(.52+.035*seed+.05*Math.sin(progress*12+seed))+bob*.4;
      ctx.save();
      ctx.translate(fogX,fogY);
      ctx.scale(1,tall?.28:.166);
      const radius=w*wide;
      const mist=ctx.createRadialGradient(0,0,0,0,0,radius);
      mist.addColorStop(0,pale);
      mist.addColorStop(.41,pale);
      mist.addColorStop(1,'#ebebeb00');
      ctx.fillStyle=mist;
      ctx.fillRect(-radius,-radius,2*radius,2*radius);
      ctx.restore();
    }
    const sampleY=Math.floor(h*.71);
    const sample=sampleY*4;
    const center=Number.isFinite(1/rowData[sample])?project(rowData[sample+1],z+1/rowData[sample]).x:w/2;
    const lowerRow=Math.floor(h*.94)*4;
    const scale=f*rowData[lowerRow];
    const breadth=2*Math.min(way.half*(1-.14*station)*scale,w*(tall?.5:.193-.050*station));
    const gap=id=>{
      const a=anchors.find(v=>v.id===id); let least=Infinity;
      for(let y=Math.max(edge+2,Math.floor(a.y-6));y<Math.min(h,a.y+h*.07);y+=2) {
        const d=visibleHeight(y);
        if(Number.isFinite(d)&&d<30) least=Math.min(least,Math.abs(place(view,horizon,eye,sway,rowData[y*4+1],z+d).x-a.x)-a.width*.5-Math.min(way.half*f/d,w*(tall?.5:.2)));
      }
      return least;
    };
    return {anchors,tracks,center,crest:edge,breadth,gap,horizon,steer};
  }

  return {size,paint,road:z=>current.path(z)};
}
