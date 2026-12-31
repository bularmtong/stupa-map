{const 자름=[0.1474,0.416,0.6342,0.521],비=1.9*자름[2]/(2.62*자름[3]);
window.앉은인물=(칸,{그림='app/fig.js',처음='app/sit.webp',초당=20}={})=>{
const 장=new Image;장.src=처음;장.alt='';장.draggable=false;장.decoding='async';장.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none';if(getComputedStyle(칸).position=='static')칸.style.position='relative';칸.append(장);
let 판,gl,인,p,u,끝남=false,보임=true,돎=0,앞=0,잰=0;const 줄=matchMedia('(prefers-reduced-motion:reduce)'),볼까=()=>인&&보임&&!document.hidden&&!줄.matches;
const 치움=()=>{cancelAnimationFrame(돎);돎=0;인=null;판?.remove();판=null;장.style.visibility=''};
const 그리=t=>{돎=볼까()?requestAnimationFrame(그리):0;if(t-앞<500/초당-4)return;앞=t;const d=Math.min(devicePixelRatio||1,3),w=Math.round(칸.clientWidth*d),h=Math.round(칸.clientHeight*d);if(!w||!h)return;if(판.width!=w||판.height!=h){판.width=w;판.height=h}
try{if(!인.준비())return;const W=w/자름[2],z=인.장(t,W/(1.9*1.02*.04505),false);if(!z)return;
gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,w,h);gl.useProgram(p);gl.uniform4fv(u.c,자름);gl.uniform1f(u.l,z.l);gl.drawArrays(gl.TRIANGLES,0,3);if(++잰==2){판.style.visibility='';장.style.visibility='hidden'}}catch(e){console.info('앉은 인물은 멈춘 그림으로 둡니다',e);치움()}};
const 다시=()=>{if(볼까()){if(!돎)돎=requestAnimationFrame(그리)}else{cancelAnimationFrame(돎);돎=0}};
const 눈=new IntersectionObserver(e=>{보임=e.at(-1).isIntersecting;다시()});눈.observe(칸);document.addEventListener('visibilitychange',다시);
const 바뀜=()=>{if(줄.matches)치움();else 켜기()};줄.addEventListener('change',바뀜);
async function 켜기(){if(판||끝남||줄.matches)return;try{const 글=await(await fetch(그림)).text();if(끝남||판||줄.matches)return;판=document.createElement('canvas');판.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none;visibility:hidden';gl=판.getContext('webgl2',{alpha:true,premultipliedAlpha:true,antialias:false,depth:false,powerPreference:'low-power'});if(!gl)throw Error('webgl2 없음');칸.append(판);판.addEventListener('webglcontextlost',치움);
const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
p=gl.createProgram();for(const[k,s]of[[gl.VERTEX_SHADER,'#version 300 es\nin vec2 a;out vec2 v;void main(){v=vec2(a.x,-a.y)*.5+.5;gl_Position=vec4(a,0.,1.);}'],[gl.FRAGMENT_SHADER,'#version 300 es\nprecision highp float;in vec2 v;out vec4 o;uniform sampler2D F;uniform vec4 c;uniform float l;void main(){vec4 w=textureLod(F,c.xy+v*c.zw,l);o=vec4(vec3(w.r+.03*w.a),w.a);}']]){const x=gl.createShader(k);gl.shaderSource(x,s);gl.compileShader(x);gl.attachShader(p,x)}gl.bindAttribLocation(p,0,'a');gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));gl.useProgram(p);gl.uniform1i(gl.getUniformLocation(p,'F'),5);u={c:gl.getUniformLocation(p,'c'),l:gl.getUniformLocation(p,'l')};
인=new Function('gl','옵',글+';return 연출(gl,옵)')(gl,{키:.8,자리:{앉:[.14032,.0877],섬:[.3,.0877],고정:true},앉각:.33,선각:-.34,멈춤:false,곱:1.15,흐림:0,결:[0,0,.45,-2],물결:[0.058, 0.125, 0.957, 0.5]});다시()}catch(e){console.info('앉은 인물은 멈춘 그림으로 둡니다',e);치움()}}
const 부름=()=>끝남||켜기();if('requestIdleCallback'in window)requestIdleCallback(부름,{timeout:4000});else setTimeout(부름,1500);
return{끝(){끝남=true;눈.disconnect();document.removeEventListener('visibilitychange',다시);줄.removeEventListener('change',바뀜);치움();장.remove()},상태:()=>({장:잰,움직임:!!돎})}};
앉은인물.비=비}
