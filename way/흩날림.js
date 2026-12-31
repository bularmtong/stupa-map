export const GONE=2.2;
const SLOW=1.15;
const shared=`#version 300 es
  precision highp float;
  uniform vec2 area, from, size;      // the canvas; where the verse lies on it; how large it is (all in canvas pixels)
  uniform float ratio, now, seed;
  uniform sampler2D grain;            // smooth random numbers, repeating
  vec4 cloud(vec2 p){ vec2 i=floor(p),f=fract(p); return textureLod(grain,(i+f*f*(3.-2.*f)+.5)/64.,0.); }
  float reach(vec2 q){
    vec4 n=cloud(q/76.+seed), row=cloud(vec2(seed*3.+q.x/420.,q.y/21.));
    return .74*(1.-q.x*ratio/size.x)+.16*n.x+.34*row.y-.27;
  }
  vec2 drift(vec2 q,float a,float m){
    vec4 n=cloud(q/92.+seed*1.7), k=cloud(q/54.+seed*4.3), row=cloud(vec2(seed*5.,q.y/23.));
    float far=(105.*a+88.*a*a)*(.66+.44*n.x+.40*row.x);
    return vec2(m*far,-far*(.12+.36*n.y*n.y)*m*m+(k.z-.5)*(46.*a+58.*a*a)*m+(k.w-.5)*62.*a*(m-.8));
  }`;
const dustV=shared+`
  uniform sampler2D ink;
  uniform int cols;
  uniform float cell;
  out float amount;
  float hash(vec2 p){p=fract(p*vec2(.1031,.1137));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*7.13);}
  void main(){
    vec2 at=vec2(float(gl_VertexID%cols),float(gl_VertexID/cols)), mid=(at+.5)*cell, q=mid/ratio;
    float own=hash(at+seed*7.), other=hash(at.yx+seed*13.+5.);
    float some=own<.42?textureLod(ink,mid/size,1.).a:0.;
    if(some<.02){gl_Position=vec4(2.,2.,0.,1.);gl_PointSize=1.;return;}
    float a=now-reach(q)-.05*own, life=.75+.65*other;
    amount=some*(.07+.22*other*other)*smoothstep(0.,.22,a)*pow(clamp(1.-a/life,0.,1.),1.2);
    if(amount<.006){gl_Position=vec4(2.,2.,0.,1.);gl_PointSize=1.;return;}
    vec2 p=from+mid+ratio*drift(q,a,.5+.7*fract(own*9.7));
    gl_PointSize=ratio*(1.+1.5*fract(other*7.3));
    gl_Position=vec4(p/area*vec2(2.,-2.)+vec2(-1.,1.),0.,1.);
  }`;
const dustF=`#version 300 es
  precision highp float;
  in float amount; out vec4 color;
  void main(){ float round=1.-smoothstep(.12,.5,length(gl_PointCoord-.5)); color=vec4(vec3(.13),1.)*amount*round; }`;
const washV=`#version 300 es
  void main(){ gl_Position=vec4(vec2(float((gl_VertexID<<1)&2),float(gl_VertexID&2))*2.-1.,0.,1.); }`;
const washF=shared+`
  uniform sampler2D ink, ground;
  out vec4 color;
  vec4 at(sampler2D t,vec2 q,float soft){ vec2 k=q*ratio, e=min(k,size-k); return e.x<=0.||e.y<=0.?vec4(0.):textureLod(t,k/size,soft); }
  void main(){
    vec2 p=(vec2(gl_FragCoord.x,area.y-gl_FragCoord.y)-from)/ratio;
    float a=now-.32-reach(p);
    a=max(0.,now-.32-reach(p-.8*drift(p,max(a,0.),.5)));
    vec2 q=p-.8*drift(p,a,.5);
    float thin=.7*cloud(q/70.+seed*4.).w+.3*cloud(q/27.+seed).w;
    color=at(ground,q,min(3.,2.2*a))*(1.-smoothstep(.18*thin,.42+.34*thin,a));
    float r=now-reach(p);
    vec4 word=at(ink,p,0.)*(1.-smoothstep(-.01,.09,r));
    if(now-reach(p-vec2(230.,0.))>0.||r>0.) {
      vec4 smoke=vec4(0.);
      float b=max(0.,r);
      for(int i=0;i<14;i++) {
        float m=.46+float(i)*.066;
        for(int k=i>0?2:0;k<3;k++) b=max(0.,now-reach(p-drift(p-vec2(m*90.*b,0.),b,m)));
        if(b<=0.) continue;
        vec2 from=p-drift(p-vec2(m*90.*b,0.),b,m);
        vec2 e=min(from*ratio,size-from*ratio); if(e.x<=0.||e.y<=0.||from.y-p.y>72.) continue;
        b=now-reach(from); if(b<=0.) continue;
        float gap=.066*(105.*b+88.*b*b)*ratio, thread=cloud(vec2(from.x/46.+float(i)*3.7,from.y/3.4)).x;
        smoke+=at(ink,from,clamp(log2(1.+gap*.9+2.4*b),0.,5.))*mix(1.,2.1*thread*thread,smoothstep(0.,.35,b))*smoothstep(-.01,.05,b)*exp(-1.25*b)*(1.-smoothstep(.55,1.45,b))*(1.-smoothstep(38.,72.,from.y-p.y));
      }
      word+=min(smoke*.105,vec4(.9))*(1.-word.a);
    }
    color=word+color*(1.-word.a);
  }`;

export function scatter(canvas) {
  const gl=canvas.getContext('webgl2',{alpha:true,antialias:false,premultipliedAlpha:true});
  if(!gl) return null;
  const beside=gl.getExtension('KHR_parallel_shader_compile');
  const build=(v,f)=>{
    const p=gl.createProgram();
    for(const [type,body] of [[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]) {
      const s=gl.createShader(type); gl.shaderSource(s,body); gl.compileShader(s); gl.attachShader(p,s);
    }
    gl.linkProgram(p);
    return {p,u:new Proxy({},{get:(bag,k)=>k in bag?bag[k]:bag[k]=gl.getUniformLocation(p,k)})};
  };
  const dust=build(dustV,dustF), wash=build(washV,washF);
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
    const sheets=[0,1].map(i=>{
    const t=gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D,t);
    for(const k of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D,k,k===gl.TEXTURE_MIN_FILTER&&!i?gl.LINEAR_MIPMAP_LINEAR:gl.LINEAR);
    for(const k of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D,k,gl.CLAMP_TO_EDGE);
    return t;
  });
  gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());
  let n=20261231; const any=()=>(n=(n*1103515245+12345)&0x7fffffff)>>>16&255;
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,64,64,0,gl.RGBA,gl.UNSIGNED_BYTE,Uint8Array.from({length:16384},any));
  for(const k of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D,k,gl.LINEAR);
  let look=null, built=0;
  return {
    built() {
      const all=[wash.p,dust.p];
      if(!built&&(!beside||all.every(p=>gl.getProgramParameter(p,beside.COMPLETION_STATUS_KHR)))) {
        built=all.every(p=>gl.getProgramParameter(p,gl.LINK_STATUS))?1:-1;
        if(built<0) console.warn(all.map(p=>gl.getProgramInfoLog(p)).join('\n'));
      }
      return built;
    },
    take(words,ground,x,y,ratio,seed,viewW) {
      const left=Math.max(0,Math.floor(x)), top=Math.floor(y-78), W=Math.round((viewW-left)*ratio), H=Math.round((ground.height/ratio+128)*ratio);
      if(canvas.width!==W) canvas.width=W;
      if(canvas.height!==H) canvas.height=H;
      Object.assign(canvas.style,{left:left+'px',top:top+'px',width:W/ratio+'px',height:H/ratio+'px'});
      for(const [i,sheet] of [words,ground].entries()) { gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true); gl.activeTexture(gl.TEXTURE0+i); gl.bindTexture(gl.TEXTURE_2D,sheets[i]); gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,sheet); if(!i) gl.generateMipmap(gl.TEXTURE_2D); }
      look={W,H,w:ground.width,h:ground.height,x:Math.round((x-left)*ratio),y:Math.round((y-top)*ratio),ratio,seed:(seed%13)*.71+.3,cell:ratio>1?2:1.5};
    },
    draw(now) {
      const l=look; if(!l) return;
      gl.viewport(0,0,l.W,l.H); gl.clearColor(0,0,0,0); gl.clear(gl.COLOR_BUFFER_BIT);
      for(const {p,u} of [wash,dust]) {
        gl.useProgram(p);
        gl.uniform2f(u.area,l.W,l.H); gl.uniform2f(u.from,l.x,l.y); gl.uniform2f(u.size,l.w,l.h);
        gl.uniform1f(u.ratio,l.ratio); gl.uniform1f(u.now,now/SLOW); gl.uniform1f(u.seed,l.seed); gl.uniform1i(u.grain,2);
        if(p===wash.p) { gl.uniform1i(u.ground,1); gl.uniform1i(u.ink,0); gl.drawArrays(gl.TRIANGLES,0,3); continue; }
        const cols=Math.ceil(l.w/l.cell);
        gl.uniform1i(u.ink,0); gl.uniform1i(u.cols,cols); gl.uniform1f(u.cell,l.cell);
        gl.drawArrays(gl.POINTS,0,cols*Math.ceil(l.h/l.cell));
      }
    },
    ready() { canvas.style.opacity=.01; canvas.hidden=false; },
    show() { canvas.style.opacity=''; canvas.hidden=false; },
    clear() { look=null; canvas.hidden=true; }
  };
}
