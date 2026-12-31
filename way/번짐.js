const mix=(a,b,k)=>a+(b-a)*k, clamp=v=>v<0?0:v>1?1:v, bell=v=>Math.exp(-v*v);
const step=(a,b,v)=>{v=clamp((v-a)/(b-a));return v*v*(3-2*v);};
const table=(()=>{let n=20270101;const T=new Float32Array(65536);for(let i=0;i<65536;i++){n=(n*1103515245+12345)&0x7fffffff;T[i]=(n>>>8&0xffff)/65535;}return T;})();
function noise(x,y){
  const i=Math.floor(x),j=Math.floor(y);let f=x-i,g=y-j;f=f*f*(3-2*f);g=g*g*(3-2*g);
  const a=(j&255)<<8,b=(j+1&255)<<8,c=i&255,d=i+1&255;
  return (table[a|c]*(1-f)+table[a|d]*f)*(1-g)+(table[b|c]*(1-f)+table[b|d]*f)*g;
}
const cloud=(x,y)=>{ const e=noise(x*.9+31,y*.9+17)-.5, u=x+e*.9, v=y-e*.9; return noise(u,v)*.5+noise(u*1.68+v*1.26+7.3,v*1.68-u*1.26+3.1)*.31+noise(u*1.3-v*4.1+1.7,v*1.3+u*4.1+9.2)*.19; };
const fibre=(x,y)=>Math.max(noise(x*.62+y*.06,y*.13-x*.02),noise(y*.58-x*.1+40,x*.12+y*.03),noise((x+y)*.42+80,(x-y)*.10));

function soak({w,h,lines,mx,my,seed,mean,most}) {
  const W=Math.round(w+mx*2),H=Math.round(h+my*2),n=W*H,D=new Float32Array(n),A=new Float32Array(n),T=new Uint8Array(n);
  let r=(seed+3)*7919%233280; const any=()=>(r=(r*9301+49297)%233280)/233280, about=(v,k)=>v*(1+(any()-.5)*2*k);
  any();any();
  const left=Math.min(...lines.map(l=>l[0])),right=Math.max(...lines.map(l=>l[2])),out=Math.min(24,mx*.30);
  const wide=right-left+out*2, many=Math.max(3,Math.round(wide/62)), rx=Math.max(62,wide/many*1.12), drops=[], k=any()*200;
  for(let j=0;j<many;j++) {
    const x=mix(left-out+rx*.80,right+out-rx*.80,j/(many-1)); let a=1e9,b=-1e9;
    for(const l of lines) if(l[2]>x-rx*1.05&&l[0]<x+rx*1.05) { a=Math.min(a,l[1]);b=Math.max(b,l[3]); }
    if(b<a) { a=h*.3;b=h*.7; }
    drops.push({x:x+mx,y:(a+b)/2+my+(any()-.5)*8,rx:about(rx,.10),ry:Math.min(my*.55+(b-a)/2,about((b-a)/2*1.08+14,.07)),t:.30*((j*5+seed)%many)/many});
  }
  const G=6,gw=Math.ceil(W/G)+2,gh=Math.ceil(H/G)+2,Q=new Float32Array(gw*gh),L=new Float32Array(gw*gh);
  for(let j=0;j<gh;j++)for(let i=0;i<gw;i++){ let sum=1e-9,when=0; for(const d of drops){ const a=Math.abs(i*G-d.x)/d.rx,b=Math.abs(j*G-d.y)/d.ry,e=Math.exp(-7*(Math.cbrt(a*a*a+b*b*b)-1)); sum+=e;when+=e*d.t; } Q[j*gw+i]=1-Math.log(sum)/7;L[j*gw+i]=when/sum; }
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){
    const i=x/G|0,j=y/G|0,f=x/G-i,g=y/G-j,o=j*gw+i,at=A=>(A[o]*(1-f)+A[o+1]*f)*(1-g)+(A[o+gw]*(1-f)+A[o+gw+1]*f)*g;
    const q=at(Q)+(cloud(x/52+k,y/52)-.5)*.26+(cloud(x/11+k,y/11)-.5)*.08; if(q>1.7) continue;
    const f0=fibre(x,y),e=q-1+.07*(f0-.5), p=y*W+x;
    const body=(.56*(1-step(-.20,.07,e+.24*(f0-.5)))+.44*Math.exp(-Math.max(0,e+.04)*(8.2-6.6*f0))*(1-step(.08+.34*f0,.16+.42*f0,e))*(.30+1.4*f0))**.72;
    D[p]=Math.min(1,body)*step(0,12,Math.min(x,y,W-1-x,H-1-y));
    A[p]=noise(x/128+k*2,y/74+3)*.70+cloud(x/84+k,y/72)*.30;   // where the ink lay thickest before the water took it
    T[p]=255*clamp(.80*Math.max(0,q)/1.7+at(L)*1.15+.02);
  }
  let lo=1,hi=0,c=0; const seen=new Uint32Array(512);
  for(let i=0;i<n;i++) if(D[i]>.75) { seen[A[i]*511|0]++; c++; }
  for(let v=0,s=0;v<512;v++) { s+=seen[v]; if(s>c*.02&&lo===1) lo=v/511; if(s<c*.975) hi=v/511; }
  const tone=new Float32Array(513),BARE=.29; let g=1,from=.2,to=9; const under=[];
  for(let y=my;y<H-my;y+=2)for(let x=mx|0;x<W-mx;x+=2) under.push(y*W+x);
  const shade=g=>{ for(let v=0;v<513;v++) tone[v]=(BARE+(1-BARE)*clamp((v/512-lo)/(hi-lo))**g)*most; };
  for(let j=0;j<16;j++) { shade(g=(from+to)/2); let s=0; for(const i of under) s+=D[i]*tone[A[i]*512|0]; if(s/under.length>mean) from=g; else to=g; }
  const d=new Uint8Array(n); for(let i=0;i<n;i++) if(D[i]>.002) d[i]=Math.min(255,D[i]*tone[A[i]*512|0]*510+.5);   // half steps, for the ink is thin
  return {W,H,d,t:T};
}
onmessage=({data})=>{ const g=soak(data); postMessage({key:data.key,...g},[g.d.buffer,g.t.buffer]); };
