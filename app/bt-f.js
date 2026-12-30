// 빈터 지키기의 들 풍경. 만드는 곳=방문인증/빈터/들.js
(function(){
const V='attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
const F=`precision highp float;
uniform vec2 R;uniform float t,B,AS,SW,PF,DW,DT,WB;uniform vec3 VW;uniform float CL,SX,HF,GF,GA;uniform vec4 TW;uniform vec4 T0,T1;uniform vec4 YM;uniform vec4 CM,ST;uniform vec3 PU,JJ;uniform float CK,TT,NW;uniform sampler2D s0,s1,s2,s3,tw,nz,dt;
const vec3 P=vec3(.970,.961,.937),K=vec3(.115,.115,.110);
float n(vec2 p){return texture2D(nz,p).r;}
float f(vec2 p){return n(p)*.6+texture2D(nz,p*2.3+.37).g*.28+texture2D(nz,p*5.1+.11).r*.12;}
vec2 cam(vec2 p,float d){return CK<.5?p:TW.xy+(p-CM.xy)/pow(CM.z,d);}
vec3 L(sampler2D s,vec2 p){vec2 u=vec2(p.x/AS+.5,(p.y-.5)/1.06+.5);if(u.x<0.||u.x>1.||u.y<0.)return vec3(0.);u.y=min(u.y,.997);vec2 h=vec2(clamp(u.x,.003,.997)*.5,(2.+clamp(u.y,.003,.997))/3.);return vec3(texture2D(s,vec2(u.x,u.y*2./3.)).r,texture2D(s,h).r,texture2D(s,h+vec2(.5,0.)).r);}
// 획: 그은 자리부터 젖은 먹이 진하게 닿고, 마르며 옅어진다
void ink(inout vec3 c,vec3 g,vec2 p,vec2 w,float o){float q=(t-w.x)/w.y;float e=q-g.y*.94+(f(p*2.7)-.5)*.07;float r=smoothstep(0.,.055,e);float wet=1.+.35*(1.-smoothstep(.05,.45,e));c=mix(c,P,g.z*smoothstep(0.,.12,e)*.95);c=mix(c,K,clamp(g.x*r*o*wet,0.,.95));}
void mist(inout vec3 c,vec2 p,float y,float h,float s,float v,float a){float m=f(vec2(p.x*.20*s-B*v,p.y*.62*s+B*v*.15))*.62+f(vec2(p.x*.44*s-B*v*1.8+.3,p.y*1.2*s))*.38;m=smoothstep(.34,.72,m)*exp(-pow((p.y-y)/h,2.));c=mix(c,P,clamp(m*a,0.,1.));}
const vec3 FG=vec3(.852,.850,.832);
float fog(vec2 p){float x=p.x/AS+.5,m=f(vec2(p.x*.30-B*.004,p.y*.85))*.6+f(vec2(p.x*.75-B*.007+.3,p.y*1.9))*.4;float o=x*.62+smoothstep(.25,.75,m)*.38;float q=.07+CL*.87;return (1.-smoothstep(.92,1.,CL))*smoothstep(q-.05,q+.05,o)*smoothstep(.0,.40,p.y+(m-.5)*.62)*(1.-smoothstep(.90,1.12,p.y))*(.82+.18*smoothstep(.3,.7,m));}
float veil(vec2 p){float x=p.x/AS+.5,m=f(vec2(p.x*.5-SX*.35,p.y*1.5+.2));float d=(x-SX+(m-.5)*.30)/.13;return exp(-d*d)*smoothstep(.24,.50,p.y+(m-.5)*.2)*(1.-smoothstep(.82,1.02,p.y))*.80;}
vec3 TX(vec2 v){vec2 h=vec2(clamp(v.x,.004,.996)*.5,(2.+clamp(v.y,.004,.996))/3.);return vec3(texture2D(tw,vec2(clamp(v.x,0.,1.),clamp(v.y,0.,.992)*2./3.)).r,texture2D(tw,h).r,texture2D(tw,h+vec2(.5,0.)).r);}
void main(){vec2 u=gl_FragCoord.xy/R;vec2 p=vec2((u.x-.5)*AS,.5+(.5-u.y)*1.06);vec3 c=P;
 float dawn=DW;vec2 sun=vec2(TW.x+.06,YM.x-.02);if(CK>.5)sun=CM.xy+(sun-TW.xy)*pow(CM.z,.36);float sd=length((p-sun)*vec2(.75,1.2));c=mix(c,vec3(.950,.868,.725),dawn*.50*exp(-sd*sd*10.));
 vec2 q=cam(p,.36);ink(c,L(s0,q),q,T0.xy,1.);mist(c,q,YM.x,.05,1.,.010,.75);
 q=cam(p,.62);ink(c,L(s1,q),q,T0.zw,1.);mist(c,q,YM.y,.055,1.4,.016,.85);
 float fg=fog(p),vl=veil(p);vec2 qt=cam(p,1.);ink(c,L(s2,q),q,T1.xy,1.);c=mix(c,FG,fg*.90);c=mix(c,mix(FG,P,fg),vl);
 vec2 v=vec2((qt.x-TW.x)/TW.z+.5,(qt.y-(TW.y-TW.w))/TW.w);
 if(CK>.5){
  // 놓인 층은 온전한 돌로, 내려오는 층(ST: 위, 아래, 뜬 높이, 짙기)은 제 무게로. 아직인 층은 점선
  vec4 k=texture2D(dt,v,-.8);float in1=step(0.,v.x)*step(v.x,1.)*step(0.,v.y)*step(v.y,1.);vec3 g=TX(v);float grain=f(v*vec2(.9,1.6)+.2);
  float r=step(TT,v.y)*in1,nw=r*step(v.y,NW)*WB;if(CK>1.5){float e=PF*1.035-g.y;r=smoothstep(0.,.05,e)*in1;nw=r*(1.-smoothstep(.03,.26,e))*WB*1.5;}
  c=mix(c,vec3(.905,.900,.880)-.050*grain,g.z*r*.96*(1.-.8*HF));c=mix(c,K,clamp(g.x*r*(1.10+.45*nw)*(1.-.84*HF)*(1.-.10*fg),0.,.98));c=mix(c,K,g.z*nw*.20*grain);
  c=mix(c,vec3(.95,.80,.56),g.z*r*dawn*.14*(1.-g.x)*(1.-HF));
  float up=in1*(CK>1.5?max(1.-r,HF):(1.-r)*step(v.y,TT))*(1.-ST.w*step(ST.x,v.y));c=mix(c,K,(k.a-k.r)*(CK>1.5?max(DT,HF):DT)*up*.62*(1.-.3*fg));if(CK>1.5)c=mix(c,K,k.r*.80*in1);
  if(JJ.z>0.){float l=JJ.x+(f(vec2(v.x*1.3,B*.05))-.5)*.030,e=v.y-l,m=in1*step(v.y,JJ.y)*smoothstep(-.004,.012,e);c=mix(c,vec3(.905,.900,.880),g.z*m*.80);c=mix(c,K,clamp(g.x*m*.62+g.z*m*(.20+.16*grain)+g.z*m*.22*JJ.z*(1.-smoothstep(.0,.05,e)),0.,.9));}
  vec2 w=vec2(v.x,v.y+ST.z);if(ST.w>0.&&w.x>0.&&w.x<1.&&w.y>ST.x&&w.y<ST.y){vec3 m=TX(w);c=mix(c,vec3(.905,.900,.880)-.050*grain,m.z*ST.w*.96);c=mix(c,K,clamp(m.x*1.10*ST.w,0.,.98));}
  // 돌이 닿은 자리에서 옆으로 번지는 먼지
  float dx=abs(v.x-.5),dm=f(vec2(v.x*.9+PU.y*.10*sign(v.x-.5),v.y*1.5-PU.y*.12));float rg=(dx-.20-PU.y*.24)/(.09+.13*PU.y);
  c=mix(c,vec3(.70,.695,.675),PU.z*exp(-rg*rg)*exp(-pow((v.y-PU.x+PU.y*.035)/(.022+.05*PU.y),2.))*smoothstep(.30,.62,dm)*.85);
 }else{vec4 k=texture2D(dt,v,-.8);if(v.x>0.&&v.x<1.&&v.y>0.&&v.y<1.){vec2 h=vec2(clamp(v.x,.004,.996)*.5,(2.+clamp(v.y,.004,.996))/3.);vec3 g=vec3(texture2D(tw,vec2(v.x,v.y*2./3.)).r,texture2D(tw,h).r,texture2D(tw,h+vec2(.5,0.)).r);
  // 공양한 만큼(PF) 아래 단부터 획이 채워진다. 아직인 자리는 점선으로만
  float e=PF*1.035-g.y;float r=max(smoothstep(0.,.03,e),smoothstep(0.,.03,GF*1.035-g.y)*GA),wet=1.+.30*WB*(1.-smoothstep(.02,.20,e))+.22*WB;c=mix(c,P,g.z*smoothstep(0.,.05,e)*.93*(1.-.8*HF));c=mix(c,K,clamp(g.x*1.08*r*wet*(1.-.84*HF)*(1.-.34*fg-.30*vl),0.,.97));
  c=mix(c,vec3(.95,.80,.56),g.z*r*dawn*.12*(1.-g.x)*(1.-HF));c=mix(c,K,(k.a-k.r)*DT*max(1.-r,HF)*.62*(1.-.3*fg));c=mix(c,K,k.r*.88*(1.-.3*fg));}}
 q=cam(p,.62);mist(c,q,YM.z,.040,2.0,.030,.55);
 mist(c,q,YM.w,.07,1.2,.030,.7);
 q=cam(p,.72);float up=max(0.,1.03-q.y);q.x+=SW*up*up*(sin(B*1.15+q.x*3.2)*.55+sin(B*2.3+q.x*7.)*.16+.25*sin(B*.43));ink(c,L(s3,q),q,T1.zw,1.);
 float g=texture2D(nz,gl_FragCoord.xy/vec2(173.,211.)).g*.6+texture2D(nz,gl_FragCoord.xy/vec2(61.,53.)).r*.4;c*=1.+(g-.5)*.016;gl_FragColor=vec4(c,1.);}`;
const 그림=u=>new Promise((o,x)=>{const i=new Image;i.onload=()=>o(i);i.onerror=()=>x(Error('그림 못 받음 '+u));i.src=u;});
function 결(){const N=256,d=new Uint8Array(N*N*4);let s=7;const r=()=>(s=(s*16807)%2147483647)/2147483647;const ch=k=>{const o=new Float32Array(N*N);let A=1;for(const c of k){const g=[...Array(c*c)].map(r);for(let y=0;y<N;y++)for(let x=0;x<N;x++){const X=x/N*c,Y=y/N*c,i=X|0,j=Y|0;let a=X-i,b=Y-j;a=a*a*(3-2*a);b=b*b*(3-2*b);const q=(m,n)=>g[(n%c)*c+m%c];o[y*N+x]+=A*((q(i,j)*(1-a)+q(i+1,j)*a)*(1-b)+(q(i,j+1)*(1-a)+q(i+1,j+1)*a)*b);}A*=.55;}let l=9,h=-9;for(const v of o){l=Math.min(l,v);h=Math.max(h,v);}return o.map(v=>(v-l)/(h-l));};
 const a=ch([4,8,16,32,64]),b=ch([8,16,32,64,128]);for(let i=0;i<N*N;i++){d[i*4]=a[i]*255;d[i*4+1]=b[i]*255;d[i*4+3]=255;}return d;}
const 선={탑:{w:360,h:520,cx:180,y:496,u:158,반:[[1.02,0],[.90,.42],[.56,.50],[.56,.93],[.72,1.06],[.35,1.16],[.35,1.58],[.66,1.76],[.31,1.88],[.31,2.04],[.57,2.22],[.26,2.33],[.27,2.42],[.49,2.60],[.15,2.72],[0,3.02]]},
 절집:{w:640,h:280,y:262,집:[[245,340,205],[520,170,112]],반:[[.60,0],[.47,.12],[.47,.46],[.72,.60],[.50,.80],[.40,1.05],[0,1.04]]}};
const 윤곽=[[[0,16],[3,24],[5,41],[12,46],[13,53]],[[49,58],[46,67],[36,74],[25,78],[25,93]],[[56,97],[52,106],[40,113],[29,117],[29,138]],[[64,145],[60,155],[48,162],[34,166],[34,212]],[[62,218],[52,223],[52,276],[66,278],[83,284],[83,310],[97,314],[97,329]]];
function 점선(이름,잘){if(잘&&이름==='탑'){const c=document.createElement('canvas');c.width=c.height=512;const g=c.getContext('2d');g.setTransform(512/238,0,0,512/344,0,0);g.lineCap='round';g.lineJoin='round';g.lineWidth=2.2;g.strokeStyle='#000';g.setLineDash([5.6,4.8]);윤곽.forEach((P,i)=>{const[w,y]=P[0];for(const m of[-1,1]){g.beginPath();g.moveTo(119.5,y+(i?4:0));i&&g.quadraticCurveTo(119.5+m*w*.6,y+4,119.5+m*w,y);for(const[x,z]of P.slice(1))g.lineTo(119.5+m*x,z);g.stroke();}});return c;}const s=선[이름],c=document.createElement('canvas'),N=512;c.width=N;c.height=N;const g=c.getContext('2d');g.setTransform(N/s.w,0,0,N/s.h,0,0);g.lineCap='round';g.strokeStyle='#000';const k=이름==='탑'?1:.98;
 const 긋=(P)=>{let 남=0;const L=(이름==='탑'?17:12)*(잘?.52:1),G=(이름==='탑'?20:14)*(잘?.48:1);g.lineWidth=잘?3.4:이름==='탑'?8.5:6;for(let i=0;i+1<P.length;i++){const[a,b]=P[i],[d,e]=P[i+1],l=Math.hypot(d-a,e-b);let o=남;for(;o<l;o+=L+G){const p=Math.min(l,o+L);g.beginPath();g.moveTo(a+(d-a)*o/l,b+(e-b)*o/l);g.lineTo(a+(d-a)*p/l,b+(e-b)*p/l);g.stroke();}남=o-l;}};
 for(const[cx,X,Y]of s.집||[[s.cx,s.u,s.u]])for(const m of[-1,1])긋(s.반.map(([x,z])=>[cx+m*x*X*k,s.y-z*Y]));
 if(s.집){g.fillStyle='#f00';[[88,17],[166,14],[245,16],[324,14],[402,17],[462,11],[520,12],[580,12]].forEach(([x,w],i)=>{g.beginPath();g.moveTo(x-w,267+i%2);g.quadraticCurveTo(x-w*.7,259,x-w*.1,259.5+i%3*.6);g.quadraticCurveTo(x+w*.8,259,x+w,267);g.quadraticCurveTo(x+w*.6,276,x-w*.2,275);g.quadraticCurveTo(x-w*.9,275,x-w,267+i%2);g.fill();});}return c;}
const 자리={탑:['tower',.26,.654,.0485,.0700],절집:['hall',.26,.656,.1190,.0520]},세로={탑:.055,절집:.040};
const 들풍경=async function(cv,o){const S=자리[o.무엇],gl=cv.getContext('webgl',{alpha:false,antialias:false,preserveDrawingBuffer:!!o.찍기});if(!gl)throw Error('webgl 없음');
 const im=await Promise.all([0,1,2,3].map(n=>그림(o.길+o.벌+n+'.webp')).concat(그림(o.길+S[0]+'.webp')));
 const sh=(k,s)=>{const x=gl.createShader(k);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(x));return x;},p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,V));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,F));gl.linkProgram(p);gl.useProgram(p);
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const l=gl.getAttribLocation(p,'a');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);
 let 맞=1,수=0,느=0,옛=0;const U={},u=n=>U[n]||(U[n]=gl.getUniformLocation(p,n));gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);[...im,null,점선(o.무엇,o.가까이)].forEach((s,i)=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());i===5?gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,256,256,0,gl.RGBA,gl.UNSIGNED_BYTE,결()):i===6?gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,s):gl.texImage2D(gl.TEXTURE_2D,0,gl.LUMINANCE,gl.LUMINANCE,gl.UNSIGNED_BYTE,s);const w=i===5?gl.REPEAT:gl.CLAMP_TO_EDGE;for(const[k,v]of[[gl.TEXTURE_WRAP_S,w],[gl.TEXTURE_WRAP_T,w],[gl.TEXTURE_MIN_FILTER,i===6?gl.LINEAR_MIPMAP_LINEAR:gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,k,v);i===6&&gl.generateMipmap(gl.TEXTURE_2D);gl.uniform1i(u(['s0','s1','s2','s3','tw','nz','dt'][i]),i);});
 const 가=o.벌==='s'?세로[o.무엇]:S[1];gl.uniform4f(u('TW'),가,S[2],S[3]*o.배,S[4]*o.배);gl.uniform4f(u('T0'),.2,1.8,1.4,1.5);gl.uniform4f(u('T1'),2.2,1.,2.3,2.);gl.uniform4f(u('YM'),.545,.6,.7,.8);gl.uniform1f(u('SW'),.055);gl.uniform1f(u('AS'),im[0].width/(im[0].height*2/3)*1.06);gl.uniform1f(u('t'),60);
 // b=바람, p=먹이 든 만큼, 걷=안개가 걷힌 만큼, 띠=지나가는 안개의 자리(0~1), 빛=새벽빛, 젖=물기, 옅=절집이 옅어진 만큼
 // 느린 기기: 서른 장 가운데 여덟 장 넘게 늦으면 그림을 덜 촘촘하게(두 번까지)
 const 살핌=()=>{const n=performance.now(),d=n-옛;옛=n;if(d>400)return;수++;if(d>25)느++;if(수>=30){if(느>8&&맞>.5&&!o.찍기)맞*=.55;수=느=0;}};
 return{get 맞(){return 맞;},그림({b=0,p=0,걷=0,띠=-1,빛=0,젖=0,옅=0,층=0,먹=0,점=1,눈=null,위=1,새층=1,돌=null,먼지=null,물=null}){살핌();const W=cv.clientWidth,H=cv.clientHeight;if(!W)return;const d=Math.min(devicePixelRatio||1,3,Math.sqrt((1.4e6)*맞/(W*H))),w=Math.round(W*d),h=Math.round(H*d);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h;}gl.viewport(0,0,w,h);gl.uniform2f(u('R'),w,h);for(const[k,v]of[['B',b],['PF',p],['CL',걷],['SX',띠],['DW',빛],['WB',젖],['HF',옅],['GF',층],['GA',먹],['DT',점],['CK',눈?(o.무엇==='절집'?2:1):0],['TT',위],['NW',새층]])gl.uniform1f(u(k),v);gl.uniform4f(u('CM'),...(눈||[0,0,1]),0);gl.uniform4f(u('ST'),...(돌||[0,0,0,0]));gl.uniform3f(u('PU'),...(먼지||[0,0,0]));gl.uniform3f(u('JJ'),...(물||[0,0,0]));gl.drawArrays(gl.TRIANGLES,0,3);},
  치움(){const e=gl.getExtension('WEBGL_lose_context');e&&e.loseContext();}};};
const 새떼=function(cv,k,t,x0){const d=Math.min(devicePixelRatio||1,2),W=cv.clientWidth,H=cv.clientHeight,w=Math.round(W*d),h=Math.round(H*d);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h;}const g=cv.getContext('2d');g.setTransform(d,0,0,d,0,0);g.clearRect(0,0,W,H);if(k<=0||k>=1)return;
 const s=H*.0088,a=Math.min(1,k*8,(1-k)*4),X=W*(x0-.36*k),Y=H*(.47-.13*k);g.fillStyle='#22221f';[[0,0],[4.2,2.0],[8.4,.6],[6.3,5.4],[12.6,4.4]].forEach(([x,y],i)=>{const f=Math.sin(t*7+i*1.7)*.6+.25,q=X+x*s,r=Y+y*s*.8+Math.cos(t*.9+i*2)*s*.4,z=s*(1.2-i*.09);g.globalAlpha=a*(.8-.08*i);g.beginPath();g.moveTo(q-z*1.6,r-z*f);g.quadraticCurveTo(q-z*.7,r-z*(.4+f*.5),q,r);g.quadraticCurveTo(q+z*.6,r-z*(.4+f*.5),q+z*1.5,r-z*f*.85);g.quadraticCurveTo(q+z*.6,r-z*(f*.4),q,r+z*.34);g.quadraticCurveTo(q-z*.6,r-z*(f*.4),q-z*1.6,r-z*f);g.fill();});};
const ss=(a,b,x)=>(x=Math.min(1,Math.max(0,(x-a)/(b-a))),x*x*(3-2*x)),마디=[.15,.314,.439,.571,.654,.721,.86],걷힘=p=>{const x=p*6,i=Math.min(5,x|0);return 마디[i]+(마디[i+1]-마디[i])*(x-i);};
const 층자리=[1,.622,.408,.272,.156,.0],절채움=[0,.2,.4,.6,.8,1],가까운=(칸,s,c,새,{절,덜,찍기,그만})=>{
 const 내림=.46,한층=절?1.5:1.35,물러=절?1.15:.6,끝길=8;let 수=0,때=9,끝=-1,걷=0,걷앞=0,바=0,옛=0,raf=0,치=false,끝남=[],되=9,되수=0;
 const 다=5,완=()=>수>=다,삼=(x)=>1-(1-x)**3;
 // 눈: 탑 밑동이 놓일 화면 자리와 배율. 끝나면 k 가 1 에서 끝k 로
 const 눈=k=>{const Z=절?2.55:3.45,z=Math.exp(Math.log(Z)*k),h=.0;return[.26+(절?-.26:-.0)*k+h,.654+(절?.196:.226)*k,z];};
 const 그리기=()=>{if(치)return;const e=Math.max(0,끝-물러),물=끝>=0?ss(0,2.9,e):0,k=1-.80*물,떨=!절&&때<내림+.5&&때>내림?Math.exp(-(때-내림)*11)*Math.sin((때-내림)*46):0,E=눈(k);E[1]+=떨*.007;
  const n=수,떠=!절&&n>0&&때<내림,h=떠?1-(때/내림)**2:0,놓인=떠?n-1:n,닿=때-내림;
  const g=걷앞+(걷-걷앞)*ss(.1,1.3,때),돌아=되<.7?1-ss(0,.7,되):0;
  s.그림({b:바,걷:끝>=0?g+(1-g)*ss(0,1.7,e):g,띠:끝>=0&&e>0&&e<2.4?-.25+1.5*e/2.4:-1,빛:.10*n/다+(끝>=0?.9*ss(.5,3.4,e):0),
   젖:!절&&닿>=0?(1-ss(.15,1.1,닿)):절&&때<한층?ss(0,.2,때)*(1-ss(.9,한층,때)):0,점:끝>=0?0:1,p:절?절채움[n-1]+(절채움[n]-절채움[n-1])*ss(.05,1.15,때):0,옅:절&&끝>=0?ss(3.2,5.4,e):0,먹:0,
   눈:E,위:층자리[놓인],새층:놓인?층자리[놓인-1]:1,돌:떠?[층자리[n],층자리[n-1]-.006,h*.42,ss(0,.16,때)]:null,먼지:!절&&닿>=0&&닿<1.1?[층자리[n-1],삼(닿/1.1),(1-ss(.1,1.1,닿))*(n===다?.6:1)]:null});
  새떼(새,끝>=0?(e-1.3)/4.2:0,e,.60);};
 const 돎=n=>{const d=Math.min(50,n-옛)/1000;옛=n;때+=d;되+=d;if(끝>=0)끝+=d;if(때>=한층)for(const f of 끝남.splice(0))f();
  const 쉼=끝>=0?끝-끝길:Math.min(때-한층,되)-3;바+=d*(1-ss(0,2,쉼));그리기();raf=쉼<2&&!치?requestAnimationFrame(돎):0;},깨움=()=>{if(!raf&&!치){옛=performance.now();raf=requestAnimationFrame(돎);}};
 const 봄=new ResizeObserver(()=>{if(!raf)그리기();});봄.observe(칸);const 다시=()=>{옛=performance.now();};document.addEventListener('visibilitychange',다시);
 const 걷힘2=n=>.10+.62*Math.max(0,n-1)/4;
 return{놓(n){수=n;때=9;끝=n>=다?99:-1;걷=걷앞=걷힘2(n);for(const f of 끝남.splice(0))f();그리기();if(!덜&&!찍기){되=0;깨움();}},
  가(n){if(덜||찍기){this.놓(n);return Promise.resolve();}for(const f of 끝남.splice(0))f();걷앞=걷;걷=걷힘2(n);수=n;때=0;끝=n>=다?-0:-1;if(n>=다)끝=0;깨움();return new Promise(f=>끝남.push(f));},
  때놓(n,t){수=n;때=t;걷앞=걷힘2(n-1);걷=걷힘2(n);끝=n>=다?t:-1;바=n*3+t;그리기();},
  치움(){if(치)return;치=true;cancelAnimationFrame(raf);봄.disconnect();document.removeEventListener('visibilitychange',다시);for(const f of 끝남.splice(0))f();그만();}};};
const 채우는=(칸,s,c,새,{절,덜,찍기,그만})=>{
 const 층=p=>Math.min(5,Math.max(0,p*5+1e-6)),먹=r=>r>1e-3?.16+.84*r:0,몫=p=>p>0?.11+.89*p:0;
 let 앞=0,뒤=0,때=99,길이=1,되=9,바=0,옛=0,raf=0,치=false,끝남=[],차례=0;
 const 눈=절?[0,.85,2.55]:[.26,.88,3.45],안개=x=>.10+.62*x/5;
 // 시간표: 앞 층의 남은 먹(차오름) → 층마다 내려앉음 → 마지막 층의 먹
 const 표=()=>{const n=Math.floor(뒤)-Math.floor(앞);return{n,간:n?Math.min(.46,(뒤>=5?1.25:1.5)/n):0,먼:n?.12:0};};
 const 그리기=()=>{if(치)return;const{n,간,먼}=표(),a=Math.floor(앞),z=Math.floor(뒤),t=때,움=t<길이;let 놓인=z,돌=null,먼지=null,닿=9,칠=z,차=먹(뒤-z),떨=0;
  if(움&&!절&&n){const k=Math.floor((t-먼)/간);if(t<먼+n*간){const j=Math.max(0,k),f=Math.max(0,(t-먼-j*간)/간);놓인=a+j;돌=[층자리[놓인+1],층자리[놓인]-.006,(1-f*f)*.42,ss(0,.35,f)];칠=놓인;차=j?0:먹(앞-a)*(1-.6*f);닿=j?t-먼-j*간:9;}
    else{닿=t-먼-n*간;차=먹(뒤-z)*ss(.10,.95,닿);}
    if(닿<1.1&&놓인>0){먼지=[층자리[놓인-1],1-(1-닿/1.1)**3,(1-ss(.1,1.1,닿))*(n>2?.7:1)];떨=Math.exp(-닿*11)*Math.sin(닿*46);}
  }else if(움&&!절){const u=먹(앞-a),w=먹(뒤-z);차=u+(w-u)*ss(.05,1.25,t);}
  const k=움?ss(.05,절?1.7:Math.max(.9,길이-.3),t):1,x=앞+(뒤-앞)*k,솟=움?ss(0,.4,t)*(1-ss(길이*.55,길이,t)):0,E=[눈[0],눈[1]+떨*.007,눈[2]];
  const y=칠<5&&차>0?층자리[칠]-(층자리[칠]-층자리[칠+1])*차:1;
  s.그림({b:바,걷:안개(x)+.10*솟,빛:.10*x/5,젖:절?솟:닿<1.1?1-ss(.15,1.1,닿):0,점:1+.5*솟*(n?0:1),p:절?몫(x/5):0,눈:E,위:절?0:층자리[놓인],새층:놓인?층자리[놓인-1]:1,돌,먼지,물:절||y>=1?null:[y,층자리[칠],1+.5*솟]});
  새떼(새,0,0,.6);};
 const 돎=n=>{const d=Math.min(50,n-옛)/1000;옛=n;때+=d;되+=d;if(때>=길이)for(const f of 끝남.splice(0))f();const 쉼=Math.min(때-길이,되)-3;바+=d*(1-ss(0,2,쉼));그리기();raf=쉼<2&&!치?requestAnimationFrame(돎):0;},깨움=()=>{if(!raf&&!치){옛=performance.now();raf=requestAnimationFrame(돎);}};
 const 봄=new ResizeObserver(()=>{if(!raf)그리기();});봄.observe(칸);const 다시=()=>{옛=performance.now();};document.addEventListener('visibilitychange',다시);
 const 박=p=>{앞=뒤=층(p);때=99;for(const f of 끝남.splice(0))f();그리기();if(!덜&&!찍기){되=0;깨움();}};let 처음=true;
 return{놓(p){const n=++차례;if(처음||덜||찍기||층(p)===뒤){처음=false;return 박(p);}c.style.transition='opacity .28s';c.style.opacity=0;setTimeout(()=>{if(n===차례&&!치){박(p);c.style.opacity=1;}},290);},
  가(p){if(덜||찍기||층(p)<=뒤){this.놓(p);return Promise.resolve();}++차례;c.style.opacity=1;for(const f of 끝남.splice(0))f();앞=뒤;뒤=층(p);처음=false;const{n,간,먼}=표();때=0;길이=절?1.9:n?먼+n*간+(뒤<5&&뒤-Math.floor(뒤)>1e-3?.95:뒤>=5?.24:.5):1.35;깨움();return new Promise(f=>끝남.push(f));},
  때놓(a,b,t){앞=층(a);뒤=층(b);const{n,간,먼}=표();길이=절?1.9:n?먼+n*간+.95:1.35;때=t;바=t;그리기();},
  치움(){if(치)return;치=true;cancelAnimationFrame(raf);봄.disconnect();document.removeEventListener('visibilitychange',다시);for(const f of 끝남.splice(0))f();그만();}};};
window.빈터들=async function(칸,{무엇='탑',벌='m',길='',찍기=false,이름='',가까이=false,채움=false}={}){
 const 덜=matchMedia('(prefers-reduced-motion:reduce)').matches,c=document.createElement('canvas'),새=document.createElement('canvas');c.setAttribute('role','img');c.setAttribute('aria-label',이름);새.setAttribute('aria-hidden','true');칸.replaceChildren(c,새);
 const s=await 들풍경(c,{무엇,배:3,길,벌,찍기,가까이:가까이||채움}),길이=2.4,절=무엇==='절집';let 앞=0,뒤=0,때=1e9,끝=-1,바=0,옛=0,raf=0,끝남=[],치=false,층=0,층앞=0;
 const 그리기=()=>{if(치)return;const n=Math.min(1,때/길이),e=Math.max(0,끝),p=앞+(뒤-앞)*ss(.12,.92,n),솟=n<1?ss(0,.35,n)*(1-ss(.6,1,n)):0,g=걷힘(p),비침=층앞+(층-층앞)*ss(.1,.5,n);
  s.그림({b:바,p,걷:g+(.92-g)*.34*솟+.14*ss(0,1.6,e),띠:n<1?-.25+1.5*n:-1,빛:Math.min(1,.55*p+.10*솟+.45*ss(.6,4,e)),젖:n<1?ss(0,.2,n)*(1-ss(.7,1,n)):0,옅:절?ss(2,4.6,e):0,층:비침,먹:p>=1?0:.26+.30*솟,점:1+.8*솟});
  새떼(새,끝>0?(끝-.5)/3.9:0,끝,벌==='s'?.57:.63);};
 const 돌=n=>{const d=Math.min(100,n-옛)/1000;옛=n;때+=d;if(끝>=0)끝+=d;if(때>=길이){앞=뒤;for(const f of 끝남.splice(0))f();}
  const 쉼=끝>=0?끝-7:때-길이-1;바+=d*(1-ss(0,3,쉼));그리기();raf=쉼<3&&!치?requestAnimationFrame(돌):0;},깨움=()=>{if(!raf&&!치){옛=performance.now();raf=requestAnimationFrame(돌);}};
 const 봄=new ResizeObserver(()=>{if(!raf)그리기();});봄.observe(칸);const 다시=()=>{옛=performance.now();};document.addEventListener('visibilitychange',다시);
 const 칸끝=x=>x<=0?0:Math.min(1,(Math.floor(x*5-1e-6)+1)/5);
 if(채움)return 채우는(칸,s,c,새,{절,덜,찍기,그만:()=>s.치움()});
 if(가까이)return 가까운(칸,s,c,새,{절,덜,찍기,그만:()=>s.치움()});
 return{놓(p){앞=뒤=p;때=1e9;끝=-1;층=층앞=칸끝(p);그리기();if(!덜&&!찍기){때=길이;깨움();}},
  가(p){if(덜||찍기){this.놓(p);return Promise.resolve();}앞=때<길이?뒤:앞;층앞=층;층=칸끝(p);뒤=p;때=0;깨움();return new Promise(f=>끝남.push(f));},
  지기(바로){앞=뒤=1;층=층앞=1;때=1e9;끝=0;if(덜||찍기||바로){끝=99;그리기();return;}때=길이;깨움();},
  때놓(p0,p1,n,e){앞=p0;뒤=p1;층앞=칸끝(p0);층=칸끝(p1);때=n*길이;끝=e;그리기();if(n>=1)앞=뒤;},
  치움(){if(치)return;치=true;cancelAnimationFrame(raf);봄.disconnect();document.removeEventListener('visibilitychange',다시);for(const f of 끝남.splice(0))f();s.치움();}};};
})();
