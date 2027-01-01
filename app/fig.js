const 앉은뼈대=[-0.128,0.043,-0.3737,-0.1426,0.118,-0.4163,-0.1172,0.4884,-0.3503,-0.0762,0.6784,-0.2349,-0.0733,0.7191,-0.2116,-0.0612,1.0268,-0.2632,-0.2564,0.5999,-0.2168,-0.3245,0.4389,-0.0176,-0.0811,0.3929,0.0164,0.0801,0.5999,-0.3201,0.2574,0.4496,-0.1927,0.0799,0.4171,-0.0196,-0.2296,0.108,-0.3864,-0.3478,0.3608,-0.017,0.0048,0.08,-0.0866,0.1475,0.035,0.0388,-0.0555,0.108,-0.4461,0.2626,0.3418,-0.2041,-0.0212,0.08,0.0386,-0.0571,0.035,0.2252,0.9667,-0.1186,-0.2267,0.229,0.7963,0.5599,-0.9027,-0.1186,0.4136,0.1624,0.7963,0.5827,0.7513,0,0.66,0,1,0,-0.1889,0,0.982,0,1,0,0.0407,0,0.9992,0.2934,0.956,1,0,0,0.33,1,0,0,0,0,0,1,-0.0993,0.034,0.0993,-0.034];
const 인물그림=gl=>{
const HEAD=`#version 300 es
precision highp float;precision highp sampler3D;
uniform vec3 eye,right,up,forward;uniform vec4 rect;uniform vec2 view,cen;uniform float foc,time,sit;uniform vec3 J[20];uniform vec3 K[9];uniform vec3 ball;const vec3 hair=vec3(0.);uniform vec2 face;uniform vec3 drift;uniform sampler3D puff;uniform vec4 sty;uniform vec3 wave;out vec4 o;const float grip=0.;
float smin(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;}
float smax(float a,float b,float k){return -smin(-a,-b,k);}
float cone(vec3 p,vec3 a,vec3 b,float r1,float r2){vec3 ba=b-a,pa=p-a;float l=dot(ba,ba),h=clamp(dot(pa,ba)/l,0.,1.);return length(pa-ba*h)-mix(r1,r2,h);}
float egg(vec3 p,vec3 r){float a=length(p/r),b=length(p/(r*r));return a*(a-1.)/max(b,1e-4);}
`;
const BODY=`
vec3 cA,cX,cF,cS,hC,hX,hF,hS,hL;float cL;
void frames(){
cA=J[3]+(J[3]-J[2])*.10;cX=J[0]-cA;cL=length(cX);cX/=cL;vec3 f=vec3(face.x,0,face.y);cF=normalize(f-cX*dot(f,cX));cS=cross(cX,cF);
hC=mix(J[4],J[5],.52);hX=normalize(J[5]-J[4]);hF=normalize(K[8]-hX*dot(K[8],hX));hS=cross(hX,hF);hL=vec3(dot(hair,hS),dot(hair,hX),dot(hair,hF));}
float mat,crease; 
void put(inout float d,float x,float m){if(x<d){crease=d-x;d=x;mat=m;}else crease=min(crease,x-d);}
float coat(vec3 p){
vec3 q=p-cA;float y=dot(q,cX),h=clamp(y/cL,0.,1.);vec3 r=q-cX*y;float x=dot(r,cS),z=dot(r,cF),an=atan(z,x);
float R=.070+.112*pow(smoothstep(.0,mix(.40,.30,sit),h),mix(.60,.50,sit))+.012*sit*smoothstep(.02,.25,h);R-=.010*smoothstep(.30,.52,h)*smoothstep(.80,.55,h);R=mix(R,.226,smoothstep(.45,1.,h)*mix(1.,.75,sit));
float f=sin(an*3.+.9+1.1*sin(an*2.+.6)+h*1.2),g=sin(an*7.+2.+h*2.6);
R+=(.017*f+.006*g)*h*h*mix(1.,.6,sit)+.004*sin(y*34.+an*2.+sin(an*3.)*2.)*smoothstep(.22,.40,h)*smoothstep(.75,.5,h);
float d=(length(vec2(x,z*1.22))-R)*.78;
float e=max(y-cL-.016*f-.010*sin(an*2.+2.2),-y);return smax(d,e,.012);}
vec3 hoodQ(vec3 p){vec3 q=p-J[3]+cF*.060;q=vec3(dot(q,cS),dot(q,cX)-.050,dot(q,cF));q.z-=q.y*.30;return q;}
float hood(vec3 p){vec3 q=hoodQ(p);q.x*=1.+2.2*max(q.y,0.);return egg(q,vec3(.128,.100,.050))*.85;}
float hoodE;
float lockA(float a,float y){return a*4.+1.3*sin(a*2.+.7)+.6*sin(a*5.)+y*6.;}
void head(vec3 p,float neck,inout float d){
vec3 q=p-hC;float hb=length(q+hX*.03)-.235;if(hb>.10){put(d,min(neck,hb),2.);return;}
q=vec3(dot(q,hS),dot(q,hX),dot(q,hF));
float sk=egg(q-vec3(0,.012,-.008),vec3(.124,.150,.140));
sk=smin(sk,egg(q-vec3(0,-.062,.022),vec3(.094,.108,.104)),.05);
vec3 e=vec3(abs(q.x)-.124,q.y+.040,q.z+.012);sk=smin(sk,egg(e,vec3(.014,.032,.021)),.012);sk=smin(sk,neck,.045);
q-=hL*smoothstep(.10,-.10,q.y);
float a=atan(q.x,q.z),cz=cos(a),ph=lockA(a,q.y),lk=abs(cos(ph)),pt=1.-abs(sin(ph));pt=pow(pt,.75);
float tip=smoothstep(.14,-.05,q.y);
float hr=egg(q-vec3(0,.024,-.012),vec3(.145,.166,.160))-(.015*lk-.006)*tip-.0035*sin(a*13.+q.y*18.)*tip;
float ye=cz>0.?mix(-.030,.046,smoothstep(.30,.85,cz)):mix(-.030,-.108,smoothstep(.0,.55,-cz));
hr=smax(hr,ye-.058*pt*(1.-.30*max(cz,0.))+.014*sin(a*3.+1.)-.010*abs(sin(a*11.))-q.y,.010);
hr=smin(hr,min(min(cone(q,vec3(.01,.150,mix(-.065,-.01,sit)),vec3(.066,mix(.200,.214,sit),mix(-.108,-.03,sit)),.026,.005),cone(q,vec3(-.03,.150,-.075),vec3(-.066,.172,-.114),.018,.004)),cone(q,vec3(.0,-.075,-.120),vec3(.018,-.135,-.142),.050,.012)),.034);
put(d,sk,2.);put(d,hr,1.);}
void hand(vec3 p,vec3 h,vec3 a,vec3 n,inout float d){
float hb=length(p-h-a*.075)-.125;if(hb>.07){d=min(d,hb);return;}
vec3 f=cross(a,n);f*=sign(dot(f,sit>.5?hF:cF)+1e-3);vec3 q=p-h;q=vec3(dot(q,a),dot(q,f),dot(q,n));
float x=egg(q-vec3(.046,0,0),vec3(.058,.036,.022));
float g=cone(q,vec3(.078,.020,0),mix(vec3(.142,.018,-.022),vec3(.092,.017,-.052),grip),.0135,.0095);
g=min(g,cone(q,vec3(.082,.001,.001),mix(vec3(.154,.002,-.020),vec3(.098,.001,-.054),grip),.0140,.0098));
g=min(g,cone(q,vec3(.074,-.018,0),mix(vec3(.134,-.014,-.024),vec3(.088,-.017,-.050),grip),.0128,.0090));
x=smin(x,g,.012);x=smin(x,cone(q,vec3(.030,.026,-.002),mix(vec3(.088,.050,-.018),vec3(.082,.034,-.034),grip),.0145,.0100),.014);
x=smin(x,cone(q,vec3(-.04,0,0),vec3(.02,0,0),.030,.028),.02);put(d,x,4.);}
void shoe(vec3 p,vec3 toe,vec3 f,vec3 u,inout float d){
vec3 c=toe-f*.055,q=p-c;float hb=length(q+f*.03)-.175;if(hb>.08){d=min(d,hb);return;}
q=vec3(dot(q,f),dot(q,u),dot(q,cross(u,f)));
float x=cone(q,vec3(-.112,.016,0),vec3(.040,-.002,0),.047,.046);
x=smin(x,cone(q,vec3(-.105,.03,0),vec3(-.112,.085,0),.045,.042),.03);
x=smax(x,-.033-q.y,.010);x-=.004*smoothstep(-.012,-.018,q.y);
put(d,x,6.);}
float arms1;
float map(vec3 p){
{vec3 a=J[0],u=hC-a;float far=length(p-a-u*clamp(dot(p-a,u)/dot(u,u),0.,1.));if(far>1.25){mat=0.;crease=1.;arms1=1.;return far-.95;}}
mat=0.;crease=1.;float c=coat(p),hd=hood(p);
{float cut=dot(p-cA,cX)-cL-.012*sin(atan(dot(p-cA,cF),dot(p-cA,cS))*3.);
for(int i=0;i<2;i++){int k=12+i*4;c=smin(c,smax(cone(p,J[k],mix(J[k],J[k+1],mix(.60,.55,sit)),mix(.112,.128,sit),mix(.104,.122,sit)),cut-mix(.0,.10,sit),.014),mix(.055,.085,sit));}}
hoodE=abs(hd-c);c=smin(c,hd,.040);
float arm=1e3;vec3 A=J[6];
for(int i=0;i<2;i++){int k=6+i*3;vec3 a=K[i*2],wr=J[k+2],el=J[k+1];
float s=dot(p-el,normalize(wr-el));float wr1=.0045*sin(s*62.+dot(p,cF)*30.)*exp(-s*s*90.);
float l=cone(p,J[k],el,mix(.063,.086,sit),mix(.060,.070,sit));l=smin(l,cone(p,el,wr+(wr-el)*.10,mix(.060,.070,sit),.066),.035)-wr1;
l=smax(l,dot(p-wr,a)-.012-.006*sin(dot(p,cF)*50.),.010);
if(l<arm){arm=l;A=J[k];}}
float near=smoothstep(.02,mix(.30,.42,sit),length(p-A));
arms1=abs(c-arm)+.08*(1.-near);
float d=smin(c,arm,mix(.13,.012,near));mat=arm<c?3.:0.;
float leg=1e3;
for(int i=0;i<2;i++){int k=12+i*4;vec3 kn=J[k+1],an=J[k+2],u=normalize(an-kn);
float s=dot(p-kn,u),l0=length(an-kn);
float l=cone(p,J[k],kn,mix(.098,.112,sit),mix(.078,.058,sit));
float wrn=.0045*sin(s*58.+dot(p,cS)*24.)*(exp(-s*s*120.)+smoothstep(.62,1.,s/l0));
float b=cone(p,kn,an+u*.04,mix(.078,.058,sit),.066)-wrn-.016*sit*sin(3.14*clamp(s/l0,0.,1.));b=smax(b,s-l0-.004-.008*sin(dot(p,cF)*40.),.012);
l=smin(l,b,.035);leg=smin(leg,l,mix(.008,.02,sit));}
put(d,leg,7.);
shoe(p,J[15],K[4],K[5],d);shoe(p,J[19],K[6],K[7],d);
hand(p,J[8],K[0],K[1],d);hand(p,J[11],K[2],K[3],d);
head(p,cone(p,J[3]-cX*.01,mix(J[3],J[4],.9),mix(.060,.082,sit),mix(.056,.072,sit)),d);
return d;}
float raySeg(vec3 ro,vec3 rd,vec3 a,vec3 b){vec3 u=b-a,r=a-ro;float uu=dot(u,u),ud=dot(u,rd);float s=clamp((ud*dot(rd,r)-dot(u,r))/max(uu-ud*ud,1e-5),0.,1.);vec3 q=r+u*s;return length(q-rd*dot(q,rd));}
`;
const FLAME=`const vec2 slip=vec2(0.);
vec2 wake;float lag,tilt,lean,side,rush,go,lg; 
float seg(vec3 p,vec3 a,vec3 b,float r,float up){vec3 ba=b-a,pa=p-a;vec3 q=pa-ba*clamp(dot(pa,ba)/dot(ba,ba),0.,1.);
q.xz+=wake*max(q.y,0.)*tilt;float bk=-dot(q.xz,wake);q.xz+=wake*bk*(bk>0.?lag*lg:-lag*1.6);q.y*=q.y>0.?up+.40*tilt*side:1.25+.9*go;return length(q)-r;}
float veil(vec3 p){float aw=rush*(1.-side);
lg=1.;float d=min(seg(p,hC-hX*.04,hC+hX*.03,.172-.030*go,.84+.55*rush*(1.-side)),seg(p,mix(J[3],J[0],.06),J[0],.172-(.050+.020*(1.-side))*go,.62));
for(int i=0;i<2;i++){int k=6+i*3,l=12+i*4;float s=1.-.50*go;lg=mix(1.,.80,go);d=min(d,min(seg(p,mix(J[k],J[k+1],.25),J[k+1],.085-.045*aw,.62+1.3*aw),seg(p,J[k+1],J[k+2]+K[i*2]*.10,.090*s-.025*aw,.66+1.3*aw)));lg=mix(1.,.62,go);
d=min(d,min(seg(p,J[l],J[l+1],.112*s,.62),min(seg(p,J[l+1],J[l+2],.092*s,.66),seg(p,J[l+3]-K[4+i*2]*.18,J[l+3],.050*s-.03*go,.42))));}
return d;}
float T,L,dz,halo;vec3 fh;
vec3 wisp(vec3 p){vec3 q=p-ball;float u=dot(q,right)+slip.x+lean*q.y,w=(dot(q,fh)+slip.y)*.30,y=q.y;
float c=texture(puff,vec3(u*.80,y*.60-time*.10,w*.8+.2)).r-.5;u+=c*(.09+.10*max(y+.2,0.)+.30*abs(lean)); 
float a=texture(puff,vec3(u*3.4,y*.80-time*.26,w)).r,b=texture(puff,vec3(u*7.6+.3+c*.5,y*1.15-time*.375,w*1.7+.4)).r;
return vec3(a,b,texture(puff,vec3(u*1.25+.6,y*.30-time*.06,w+.7)).r);}
float stroke(vec3 p){vec3 q=p-ball;vec2 P=vec2(dot(q,right),q.y),d=normalize(vec2(-dot(wake,normalize(right.xz)),.46+.9*(1.-rush)));float c=P.x*d.y-P.y*d.x,l=dot(P,d);
return texture(puff,vec3(c*1.9+l*.10,l*.24-time*.16,.31+time*.03)).r*.60+texture(puff,vec3(c*4.6+.4,l*.42-time*.30,.77)).r*.40;}
void flame(vec3 rd,float b,float t0,float lim,float dens){
T=1.;L=0.;dz=0.;halo=0.;float dt,jit=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))),st=.026,t=max(t0,b-.95)+st*jit;lim=min(lim,b+.95);float RR=.235+.065*go;fh=normalize(vec3(forward.x,0,forward.z));
for(int i=0;i<64;i++){if(t>lim||T<.02)break;vec3 p=eye+rd*t;
float e=veil(p);halo=max(halo,exp(-max(e-.03,0.)*6.));
if(e>RR){t+=max(st,(e-RR)*mix(.9,.5,go));continue;}
dt=e>RR*.5?st*mix(1.,.5,go):st;vec3 k=wisp(p),hp=p-hC;hp.xz+=right.xz*(texture(puff,vec3(p.y*.55-time*.13,.3,time*.04)).r-.5)*.55*smoothstep(.08,.5,hp.y);float hl=length(hp.xz),on=0.; 
float cr=smoothstep(.04,.20,hp.y),q=max(e,0.)/(RR*mix(1.,.80,cr)*mix(.80,1.,smoothstep(.15,.75,p.y))*mix(mix(mix(clamp(.12+1.95*(k.y*.60+k.z*.40-.26),.14,1.),.34+.5*k.z,cr),.10+.95*smoothstep(.42,.66,go>.01?stroke(p):.5),go),.22+.85*k.y+.75*(k.z-.5),on))+on*.05*smoothstep(.16,.30,hl)*smoothstep(.10,.30,hp.y),n=mix(k.x*.58+k.y*.42,k.x*.34+k.y*.66,min(q*1.6,1.));
if(on>.01){vec3 g=vec3((dot(hp,right)+slip.x+lean*hp.y)*7.0+(k.x-.5)*1.5+(k.y-.5)*.5,hp.y*1.7-time*.36,dot(hp,fh)*1.1);float up=smoothstep(.13,.42,hp.y);n=mix(n,texture(puff,g).r*.60+k.y*.40-up*.34*smoothstep(.62,.36,k.x*.5+k.z*.5),on);} 
if(q<1.){float thr=mix(.10,.88,pow(q,.66)),den=smoothstep(thr,thr+mix(mix(.18,.13+.16*go,q),.34,on),n)*mix(1.,.12-.07*go,smoothstep(.25-.10*go,1.,q))*mix(1.,.45,on*smoothstep(.22,.55,hp.y))*smoothstep(1.,.62,q)*smoothstep(-.01,.06,p.y);
if(den>.003){float o1=1.-exp(-den*dt*dens);
L+=T*o1*clamp(.22+.50*q+1.15*(n-.45),0.,1.);dz+=T*o1*t;T*=1.-o1;}}
t+=dt;}}
void windUp(){float sp=length(drift);wake=sp>.01?drift.xz/sp:vec2(1,0);sp*=.8;lag=.46*smoothstep(.1,1.7,sp)+.10*smoothstep(1.7,3.8,sp);tilt=.12*smoothstep(.1,1.7,sp)+.58*smoothstep(1.7,3.8,sp);rush=smoothstep(1.6,3.0,sp);go=max(rush,.62*smoothstep(.2,1.3,sp));
side=abs(dot(wake,normalize(right.xz)));
lag*=mix(1.,mix(.35,1.,side),go);lean=dot(wake,normalize(right.xz))*(.30*smoothstep(.1,1.7,sp)+1.00*smoothstep(1.7,3.8,sp));}
`;
const MAIN=`
float h1(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
float grass(vec3 p){vec2 q=vec2(p.x*46.,floor(p.z*7.));float i=floor(q.x),f=q.x-i,a=h1(vec2(i,q.y)),b=h1(vec2(i+1.,q.y));return (.018+.060*mix(a*a,b*b,smoothstep(.15,.85,f)))*sty.w;}
float blob(vec2 p,vec3 c,float r,float s){vec2 d=(p-c.xz)*vec2(1.,.62);float h=max(c.y-.05,0.);r+=h*.55;return s*exp(-dot(d,d)/(r*r))/(1.+h*h*9.);}
void main(){
 vec2 e=rect.xy+gl_FragCoord.xy/view*rect.zw;vec3 rd=normalize(forward+(right*(e.x-cen.x)-up*(e.y-cen.y))/foc);
 float shade=0.;if(rd.y<0.){vec3 g=eye-rd*(eye.y/rd.y);vec2 p=g.xz+vec2(.05,-.03);
  shade=blob(p,J[15],.13,.55)+blob(p,J[19],.13,.55)+blob(p,J[14],.12,.40)+blob(p,J[18],.12,.40)+blob(p,J[1],.30,.85)+blob(p+vec2(.10,-.05),mix(J[1],J[3],.5),.50,.42);
  shade=1.-exp(-shade*1.15);}
 frames();windUp();float b=dot(ball-eye,rd),h2=1.55*1.55-(dot(ball-eye,ball-eye)-b*b);if(h2<0.){o=vec4(0.,shade,0.,0.);return;}
 float h=sqrt(h2),t=b-h,end=b+h,px=rect.z/view.x/foc;
 float gb=min(raySeg(eye,rd,hC-hX*.05,hC+hX*.05)-.21,raySeg(eye,rd,J[3],J[0])-.33);
 for(int i=0;i<2;i++){int k=6+i*3,l=12+i*4;gb=min(gb,min(raySeg(eye,rd,J[k],J[k+1])-.14,raySeg(eye,rd,J[k+1],J[k+2]+K[i*2]*.17)-.14));gb=min(gb,min(raySeg(eye,rd,J[l],J[l+1])-.21,min(raySeg(eye,rd,J[l+1],J[l+2])-.17,raySeg(eye,rd,J[l+3]-K[4+i*2]*.22,J[l+3])-.16)));}
 bool hit=false;float bt=end,best=1e3,tb=b;
 if(gb<.02){float tt=max(t,b-.95);for(int i=0;i<60;i++){vec3 p=eye+rd*tt;float d=map(p);if(d<.05)d-=(texture(puff,(p-ball)*2.2-vec3(0,time*.15,0)).r-.45)*.012;
  if(d<best){best=d;tb=tt;}if(d<.003){hit=true;bt=tt;break;}
  tt+=max(d*.82,.006);if(tt>b+.95)break;}}
 float cover=hit?1.:1.-smoothstep(0.,1.5,best/(px*tb));if(!hit&&cover>0.)bt=tb;
 float gc=1.;{vec3 G=eye+rd*(cover>0.?bt:b);float gh=grass(G);gc=smoothstep(gh-.016,gh+.020,G.y);}
 if(cover<.999){flame(rd,b,t,end,120.);T=mix(T,1.,cover);L*=1.-cover;}else{T=1.;L=0.;}
 float sm=1.-T,v=.05;vec3 P=eye+rd*bt;
 if(cover>0.){map(P);float cr=crease,ar=arms1,m=mat;vec2 q=vec2(.010,-.010);vec3 n=normalize(q.xyy*map(P+q.xyy)+q.yyx*map(P+q.yyx)+q.yxy*map(P+q.yxy)+q.xxx*map(P+q.xxx));
  float lit=dot(n,normalize(vec3(.62,.62,-.48)))*.5+.5;
  v=.012+.022*smoothstep(.50,1.,lit)+.012*smoothstep(.55,1.,n.y)+(m==1.?-.006:0.);
  float ln=exp(-cr/.0085)*.9;if(m==0.||m==3.)ln=max(ln,exp(-max(ar-.004,0.)/.010)*.8);v=mix(v,.10,clamp(ln,0.,1.)*sty.z);
  }
 cover*=gc;sm*=gc;
 float tn=0.;if(sm>.003){vec3 k=wisp(eye+rd*b);float l=L/max(1.-T,1e-3),s=k.y*.6+k.x*.4;tn=clamp(.08+.62*smoothstep(1.,.45,halo)+(s-.5)*1.1,0.,1.);sm*=wave.z*(1.-.30*smoothstep(.55,1.05,l+(s-.5)*.8));}
 o=vec4(sm*mix(wave.x,wave.y,tn)+cover*v,shade,0.,min(sm+cover,1.));}`;
const p=gl.createProgram(),셰=[[gl.VERTEX_SHADER,'#version 300 es\nin vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'],[gl.FRAGMENT_SHADER,HEAD+BODY+FLAME+MAIN]].map(([k,s])=>{const x=gl.createShader(k);gl.shaderSource(x,s);gl.compileShader(x);gl.attachShader(p,x);return x});gl.bindAttribLocation(p,0,'a');gl.linkProgram(p);
const 짝=gl.getExtension('KHR_parallel_shader_compile');let U,칸,틀,크=[0,0],결;
const N=48,덩=new Uint8Array(N**3);let q=9,z0=0;const G=[4,8,16].map(n=>Float32Array.from({length:n**3},()=>{q=(q*1103515245+12345)&0x7fffffff;return q/0x7fffffff}));
const 축=[4,8,16].map(n=>Array.from({length:N},(_,i)=>{const x=i/N*n,X=Math.floor(x),f=x-X;return[X,(X+1)%n,f*f*(3-2*f)]}));
const 한켜=z=>{let k=z*N*N;for(let y=0;y<N;y++)for(let x=0;x<N;x++){let v=0;for(let i=0;i<3;i++){const n=4<<i,g=G[i],[a,b,c]=축[i][x],[d,e,f]=축[i][y],[h,j,l]=축[i][z],s=(u,w)=>{const m=(w*n+u)*n;return g[m+a]*(1-c)+g[m+b]*c};v+=[.54,.30,.16][i]*((s(d,h)*(1-f)+s(e,h)*f)*(1-l)+(s(d,j)*(1-f)+s(e,j)*f)*l)}덩[k++]=Math.max(0,Math.min(255,((v-.5)*1.75+.5)*255))}};
return{
준비(ms=3){const t=performance.now();while(z0<N){한켜(z0++);if(performance.now()-t>ms)return false}
if(!결){결=gl.createTexture();gl.activeTexture(gl.TEXTURE6);gl.bindTexture(gl.TEXTURE_3D,결);gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);gl.texImage3D(gl.TEXTURE_3D,0,gl.R8,N,N,N,0,gl.RED,gl.UNSIGNED_BYTE,덩);gl.pixelStorei(gl.UNPACK_ALIGNMENT,4);for(const k of[gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_3D,k,gl.LINEAR);return false}
if(!U){if(짝&&!gl.getProgramParameter(p,짝.COMPLETION_STATUS_KHR))return false;if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(셰.map(x=>gl.getShaderInfoLog(x)).join()||gl.getProgramInfoLog(p));
U={};for(let i=0;i<gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i++){const n=gl.getActiveUniform(p,i).name;U[n.replace('[0]','')]=gl.getUniformLocation(p,n)}
칸=gl.createTexture();틀=gl.createFramebuffer();return false}
return true},
그리기(s,눈,rect,w,h,time,sty,물결=[.05,.13,.94,.7]){gl.useProgram(p);gl.activeTexture(gl.TEXTURE5);gl.bindTexture(gl.TEXTURE_2D,칸);
if(크[0]!=w||크[1]!=h){크=[w,h];gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,null);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);for(const k of[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,k,gl.CLAMP_TO_EDGE)}
gl.bindFramebuffer(gl.FRAMEBUFFER,틀);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,칸,0);gl.viewport(0,0,w,h);
for(const k of['eye','right','up','forward'])gl.uniform3fv(U[k],눈[k]);gl.uniform1f(U.foc,눈.foc);gl.uniform2fv(U.cen,눈.cen);gl.uniform4fv(U.rect,rect);gl.uniform2f(U.view,w,h);gl.uniform1f(U.time,time*물결[3]);
gl.uniform3fv(U.J,s.subarray(0,60));gl.uniform3fv(U.K,s.subarray(60,87));gl.uniform2f(U.face,s[87],s[88]);gl.uniform1f(U.sit,s[89]);
gl.uniform3f(U.ball,s[3]*.6+s[15]*.4,1.20-.52*s[89],s[5]*.6+s[17]*.4);gl.uniform1i(U.puff,6);gl.uniform4fv(U.sty,sty);gl.uniform3f(U.wave,물결[0],물결[1],물결[2]);gl.uniform3f(U.drift,(s[95]||0)*.45,0,(s[96]||0)*.45);
gl.drawArrays(gl.TRIANGLES,0,3);gl.generateMipmap(gl.TEXTURE_2D);gl.bindFramebuffer(gl.FRAMEBUFFER,null)}}};
const 연출=(gl,옵)=>{
const 그=인물그림(gl);
const 눈높이=1.55,지평=.4335,렌즈=.7284,가운데=.4993,한칸=.803*(옵.키||1),탑=[.4652,.4545];
const 땅=(x,y)=>{const Z=렌즈*눈높이/(y-지평);return[(x-가운데)*Z/렌즈/한칸,Z/한칸]};
const 눈={right:[1,0,0],up:[0,1,0],forward:[0,0,1],foc:렌즈,cen:[가운데,지평]};let 앉자리,끝,기준,고정;
const 놓기=z=>{앉자리=땅(탑[0]-z.앉[0],탑[1]+z.앉[1]);const g=땅(탑[0]+z.섬[0],탑[1]+z.섬[1]);끝=[g[0]-앉자리[0],g[1]-앉자리[1]];기준=렌즈/앉자리[1];고정=z.고정;눈.eye=[-앉자리[0],눈높이/한칸,-앉자리[1]];if(고정)s=Float32Array.from(앉은뼈대);나=0};
const 탑앞=땅(탑[0],탑[1]),향=(x,z)=>Math.atan2(탑앞[0]-앉자리[0]-x,탑앞[1]-앉자리[1]-z);
const 앉각=옵.앉각,선각=옵.선각;
let s=Float32Array.from(앉은뼈대),E=null,셈=null,t=0,앞=0,때=0,차례='앉',남=5+Math.random()*2,길=[],쉼=0,볼=0,보임=0,나=0,찬=0;
놓기(옵.자리);const 기록=[];const 걸음=(dt,pace,aim,앉,look,up,ease)=>{const p=E.step(dt,pace,aim,앉,look,up,ease);s=new Float32Array(E.memory.buffer,p,104)};
const 넘=(c)=>{기록.push([차례,+때.toFixed(2)]);if(기록.length>40)기록.shift();차례=c;때=0};
const 흔=v=>(Math.random()*2-1)*v,사=(a,b)=>a+(b-a)*Math.random();
let 눈짓=[2,0,.1];const 새눈짓=(a,b)=>눈짓=[사(a,b),흔(.16),사(-.03,.13)],봄=()=>{const u=(때-눈짓[0])/2.6;return u>0&&u<1?Math.sin(Math.PI*u)**2:0};
let 산책=1.12;
const 감=v=>Math.atan2(Math.sin(v),Math.cos(v)),탑쪽=(가장=.9)=>Math.max(-가장,Math.min(가장,감(향(s[90],s[91])-s[92]))),걸탑=()=>{const r=감(향(s[90],s[91])-s[92]),m=Math.abs(r);return Math.sign(r)*Math.min(m,.49-.13*Math.min(1,Math.max(0,(m-1.6)/1)))*(.90+.10*Math.sin(때*.6+산책*40))};
function 두뇌(dt){때+=dt;let pace=0,aim=앉각,앉=0,look=향(s[90],s[91])-s[92],up=.06,ease=0;
const 가기=()=>{
if(쉼>0){쉼-=dt;aim=s[92];look=볼;up=.08;return true}
const q=길[0];if(!q)return false;
const X=q[0]-s[90],Z=q[1]-s[91],D=Math.hypot(X,Z),섬=q[2]||길.length==1;aim=Math.atan2(X,Z);
const v=산책*(1+.05*Math.sin(때*.7+산책*40));pace=섬?Math.min(v,.20+D*.95):v;look=걸탑();up=.07+.03*Math.sin(때*.31);
if(D<(섬?.07:.5)||섬&&D<.42&&X*Math.sin(s[92])+Z*Math.cos(s[92])<0){길.shift();if(q[2]){쉼=q[2];볼=탑쪽(.62)}}
return true};
const 새길=(가,b)=>{산책=사(1.07,1.16);const u=가?사(.36,.6):사(.4,.64),멈=Math.random()<.3?0:사(.9,1.7),점=f=>[끝[0]*f,끝[1]*f+흔(.22)-.12];길=가?[점(u*.5),[...점(u),멈],점((1+u)/2),b]:[점(1-(1-u)*.5),[...점(u),멈],점(u*.5),b]};
if(차례=='앉'){앉=1;look=향(0,0)-앉각+.05*Math.sin(t*.31)+눈짓[1]*봄();up=.10+.03*Math.sin(t*.23)+눈짓[2]*봄();if(때>=남){넘('가');새길(1,[끝[0]+흔(.10),끝[1]+흔(.08)])}}
else if(차례=='가'){if(s[93]>.10){aim=앉각;look=(향(0,0)-앉각)*.6}else if(!가기()){넘('서');새눈짓(3.4,6.2)}}
else if(차례=='서'){aim=선각;ease=때<8.6?1:0;look=탑쪽()+.07*Math.sin(t*.37)+눈짓[1]*봄();up=.12+.03*Math.sin(t*.29)+눈짓[2]*봄();if(때>=10){넘('와');새길(0,[.02,-.02])}}
else{if(!가기()){앉=1;aim=앉각;look=s[93]>0?향(0,0)-앉각:탑쪽();if(s[93]>=1){넘('앉');남=5+Math.random()*2;새눈짓(.8,2.6)}}}
걸음(dt,pace,aim,앉,look,up,ease)}
return{놓기,
준비:()=>그.준비(3),
걷기(e){E=e;E.place(0,0,앉각,1);for(let i=0;i<240;i++)걸음(1/60,0,앉각,1,향(0,0)-앉각,.10,0)},
go(){if(차례=='앉')남=0},
뼈:()=>s.slice(),
상태:()=>({차례,때,기록,s:[...s.slice(90,96)],장:그렸음}),시간(v){보임=1;for(let k=0;k<v*60;k++){t+=1/60;if(E)두뇌(1/60)}},
장(now,배,바빠){const dt=앞?Math.min(.05,Math.max(0,(now-앞)/1000)):0;앞=now;t+=dt;보임=Math.min(1,보임+dt/1.4);if(E&&!옵.멈춤&&!고정)두뇌(dt);
const 움직=E&&(차례=='가'||차례=='와');if(옵.멈춤&&나)return 자리;if(나++%(바빠?3:움직?1:2)&&자리){자리.a=보임;return 자리}
const x=s[90]+앉자리[0],Z=s[91]+앉자리[1],k=렌즈/Z,X=가운데+k*x,Y=지평+k*눈높이/한칸,W=1.9*k,H=2.62*k,P=Math.min(200,Math.max(64,배*1.02*기준*옵.곱));if(!크||Math.abs(P-크)>크*.08)크=P;
const w=Math.round(1.9*크),h=Math.round(2.62*크),r=[X-W/2,Y-2.36*k,W,H];그.그리기(s,눈,r,w,h,t+20,옵.결,옵.물결);그렸음++;
자리={r,칸:[X,Y,k,s[93]],a:옵.멈춤?1:보임,l:Math.max(0,Math.log2(w/(W*배*1.02)))+옵.흐림};return 자리},
};};
let 자리=null,크=0,그렸음=0;
export{연출};
