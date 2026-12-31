// 첫 화면 「지도 펼치기」의 구름과 같은 식(잡음 두 겹, 같은 빠르기, 끝 색 #eee)에, 덮인 동안에도 흐르는 옅은 결을 더했다. 문을 누른 뒤에만 받는다.
// 받기: 누르는 동안 「길」의 첫 파일을 미리 받는다. 표시: 구름의 때와 자리를 다음 쪽에 넘긴다. 덮고가기: 지도 화면에서 구름을 덮고 넘어간다.
// 「길」의 머리조각이 구름때를 주면, 첫 그림이 나오기 전에 넘겨받은 모양 그대로 덮고 길이 준비되면 걷는다.
window.구름문=(()=>{
const 식=`#version 300 es
precision highp float;out vec4 o;uniform vec2 R,O;uniform float S,T,P;
float h(vec2 p){uvec2 u=uvec2(ivec2(floor(p)))*uvec2(1597334673u,3812015801u);uint n=(u.x^u.y)*1597334673u;n^=n>>15;n*=2246822519u;n^=n>>13;return float(n>>8)/16777215.;}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float v=0.,a=.5;for(int i=0;i<4;i++){v+=a*n(p);p=mat2(1.6,1.2,-1.2,1.6)*p+3.1;a*=.5;}return v;}
void main(){vec2 q=(vec2(gl_FragCoord.x,R.y-gl_FragCoord.y)-O)/S;float p=P*P*(3.-2.*P);
float f1=fb(vec2(q.x*2.2-T*.030,q.y*5.+T*.006)),f2=fb(vec2(q.x*3.2-T*.09,q.y*12.)+f1*1.7);
float c=smoothstep(0.,1.,clamp((p*2.35-.62)+(f2-.5)*1.1+(f1-.5)*.7,0.,1.));c=max(c,smoothstep(.72,.9,P));c*=smoothstep(.02,.24,P);
float g=.753+.34*fb(vec2(q.x*4.-T*.6,q.y*9.)+f1*1.5);o=vec4(vec3(g)*c,c);}`;
const 걸음=2.5;                              // 첫 화면과 같은 빠르기: P가 0에서 1까지 2.5초
const 폭=()=>{const w=innerWidth,h=innerHeight;return h>w&&w<=820?h*1.79:Math.max(w*1.0755,h*1.527)};   // 첫 화면 사진 폭. 구름 덩어리 크기가 같아진다
function 짓기(c){
  const gl=c.getContext('webgl2',{alpha:true,antialias:false,powerPreference:'low-power'});if(!gl)return [];
  const p=gl.createProgram();
  for(const [k,s] of [[gl.VERTEX_SHADER,'#version 300 es\nin vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'],[gl.FRAGMENT_SHADER,식]]) {const x=gl.createShader(k);gl.shaderSource(x,s);gl.compileShader(x);gl.attachShader(p,x);}
  gl.bindAttribLocation(p,0,'a');gl.linkProgram(p);return [gl,gl.getProgramParameter(p,gl.LINK_STATUS)&&p];
}
function 구름(앞,결){                         // 결=[때(시계), 그때의 T, 사진의 x, y, 폭]. 이어서 그리며 결의 때와 T를 고쳐 적는다. 옮김(뒤): P를 뒤까지 옮긴다. 다 옮겨도 끝()까지 계속 흐른다
  const [,,x,y,S]=결;
  const c=document.createElement('canvas'),w=innerWidth,h=innerHeight,d=Math.min(1,1100/Math.max(w,h));
  c.id='구름';c.setAttribute('aria-hidden','true');c.style.cssText='position:fixed;left:0;top:0;width:100vw;height:'+h+'px;min-height:100%;z-index:2147483000';
  c.width=Math.round(w*d);c.height=Math.round(h*d);
  const [gl,p]=짓기(c);
  let 그림;
  if(p) {
    gl.useProgram(p);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
    const U=k=>gl.getUniformLocation(p,k),T=U('T'),P=U('P');gl.viewport(0,0,c.width,c.height);gl.uniform2f(U('R'),c.width,c.height);gl.uniform2f(U('O'),x*d,y*d);gl.uniform1f(U('S'),S*d);
    그림=v=>{gl.uniform1f(T,결[1]);gl.uniform1f(P,v);gl.drawArrays(gl.TRIANGLES,0,3);};
  }
  let v=앞,갈,간=0,됨,앞때=0,멈=0,빠=1;
  if(그림) {
    그림(앞);
    requestAnimationFrame(function 돌(t){     // 화면이 끊겨도 구름이 건너뛰지 않게 한 칸을 50ms까지만 센다
      if(멈)return;
      const 칸=앞때?Math.min(50,t-앞때)/1000:0;결[0]=Date.now();결[1]+=칸;
      if(갈!=null){간+=칸;const u=Math.min(1,간*빠/(걸음*Math.abs(갈-앞)));v=앞+(갈-앞)*u;if(u==1)됨?.();}
      앞때=t;그림(v);requestAnimationFrame(돌);
    });
  } else c.style.cssText+=`;background:#eee;transition:opacity .7s ease;opacity:${+(앞>.5)}`;   // 그릴 수 없으면 「지도 펼치기」의 끝처럼 고르게 바뀐다
  document.documentElement.append(c);
  const 끝=()=>{멈=1;gl?.getExtension('WEBGL_lose_context')?.loseContext();c.remove();};
  addEventListener('pageshow',e=>{if(e.persisted)끝();},{once:true});
  return {c,끝,옮김:(뒤,몇=1)=>new Promise(f=>{갈=뒤;빠=몇;됨=f;if(!그림){c.getBoundingClientRect();c.style.opacity=+(뒤>.5);setTimeout(f,720);}})};
}
const 긷=u=>fetch(u).then(r=>r.ok?r.text():'').catch(()=>'');
async function 받기(주){                      // 구름 식도 여기서 한 번 지어 두면 「길」에서 다시 지을 때 바로 된다. 「길」의 글, 꾸밈, 움직임 파일과 그것이 부르는 파일까지 미리 받는다(그림은 들어가서 받는다)
  try{짓기(document.createElement('canvas'))[0]?.getExtension('WEBGL_lose_context')?.loseContext();}catch{}
  const 글=await 긷(주),첫=[...글.matchAll(/(?:href|src)="([^":]+\.(?:css|js))"/g)].map(m=>new URL(m[1],주).href);
  const 안=(await Promise.all(첫.map(async u=>[u,u.endsWith('.js')?await 긷(u):(긷(u),'')]))).flatMap(([u,t])=>[...t.matchAll(/^import .*?from '(\.\/[^']+)'/gm)].map(m=>new URL(m[1],u).href));
  await Promise.all(안.map(긷));
  const 큰=[...글.matchAll(/"((?:maplibre|data-1|rb-1|lines|app-1)\.js)":"(\w+)"/g)].map(m=>new URL(`app/${m[1]}?v=${m[2]}`,주).href);   // 지도로 돌아갈 때만 있다
  await Promise.all(큰.map(긷));
}
const 표시=(결,z)=>{try{sessionStorage.setItem('길구름',JSON.stringify([Date.now(),...결||[Date.now(),14],...z?[z.x,z.y,z.S]:[]]));}catch{}};   // z=첫 화면 사진의 자리
async function 덮고가기(주){const 결=[Date.now(),14,0,0,폭()],미리=받기(주);await 구름(.14,결).옮김(.91);await Promise.race([미리,new Promise(f=>setTimeout(f,주.includes('/way/')?4500:600))]);표시(결);location.href=주;}
if(window.구름때) {                           // 「길」에 막 들어온 때
  const H=document.documentElement,들=performance.timeOrigin+performance.getEntriesByType('navigation')[0].responseStart;
  구름때[1]+=Math.max(0,들-구름때[0])/1000;   // 앞 쪽이 마지막으로 그린 모양에서 이어 간다. 쪽이 바뀌느라 비는 짧은 때는 건너뛰지 않는다
  const g=구름(.9,구름때),막=e=>{if(H.classList.contains('구름중')&&(e.type!='keydown'||/^(Arrow|Page|Home|End| )/.test(e.key)))e.preventDefault()},벗=()=>H.classList.remove('구름중');
  H.classList.add('구름중');for(const n of ['wheel','touchmove','keydown'])addEventListener(n,막,{passive:false,capture:true});addEventListener('pageshow',e=>{if(e.persisted)벗()});
  const 처음=performance.now(),지난=()=>performance.now()-처음,비킴=()=>{벗();g.c.style.pointerEvents='none'};
  if(window.구름지도) {                      // 지도로 돌아온 때: 바탕과 표시가 한 번 그려지면 1.1초에 걷는다
    let 선,놓=0;const 못=()=>typeof map!='undefined'&&map===null||H.classList.contains('nx');
    const 그려짐=()=>{if(typeof map=='undefined'||!map?.__지도됨)return;선??=지난();try{if(map.queryRenderedFeatures({layers:['dot']}).length)return 1}catch{}return 지난()-선>500};
    (function 봄(){const t=지난();
      if(그려짐()||못()||t>12000)requestAnimationFrame(async()=>{비킴();await g.옮김(.02,2);g.끝()});
      else {if(!놓&&t>2200){놓=1;비킴();const r=document.querySelector('#map')?.getBoundingClientRect();   // 늦으면 손을 놓아 준다: 목록과 메뉴를 먼저 내주고, 구름은 빈 지도 위에만 남아 그려지는 대로 걷힌다
        if(r){g.c.style.clipPath='inset(0)';g.c.getBoundingClientRect();g.c.style.transition='clip-path .9s ease';g.c.style.clipPath=`inset(${r.top}px ${innerWidth-r.right}px ${Math.max(0,innerHeight-r.bottom)}px ${r.left}px)`}}
        setTimeout(봄,40)}})();
  } else window.길구름=new Promise(f=>{(function 봄(){
    if(document.readyState=='complete'&&window.길확인?.ready||지난()>6000)requestAnimationFrame(()=>requestAnimationFrame(async()=>{비킴();await g.옮김(.02);g.끝();f();}));
    else setTimeout(봄,50)})()});
  window.구름때=null;   // 지도에서 「길」로 다시 갈 때 이 파일을 또 불러도 막 들어온 때로 여기지 않는다
}
return {받기,표시,덮고가기};
})();
