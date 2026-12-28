window.큐알=글=>{
const B=[...new TextEncoder().encode(글)],판=[17,32,53,78,106].findIndex(n=>B.length<=n)+1;if(!판)return'';
const 담=[19,34,55,80,108][판-1],검=[7,10,15,20,26][판-1],N=17+4*판,비=[];const 넣=(v,n)=>{for(let i=n-1;i>=0;i--)비.push(v>>i&1)};
넣(4,4);넣(B.length,8);for(const b of B)넣(b,8);넣(0,Math.min(4,담*8-비.length));while(비.length%8)비.push(0);
const d=[];for(let i=0;i<비.length;i+=8)d.push(parseInt(비.slice(i,i+8).join(''),2));for(let k=0;d.length<담;k^=1)d.push(k?17:236);
const E=[],G=[];for(let i=0,x=1;i<255;i++){E[i]=x;G[x]=i;x<<=1;if(x&256)x^=285}const 곱=(a,b)=>a&&b?E[(G[a]+G[b])%255]:0;
let g=[1];for(let i=0;i<검;i++){const h=[...g,0];for(let j=0;j<g.length;j++)h[j+1]^=곱(g[j],E[i]);g=h}
const r=[...d,...Array(검).fill(0)];for(let i=0;i<담;i++){const c=r[i];if(c)for(let j=0;j<g.length;j++)r[i+j]^=곱(g[j],c)}
const 줄=[...d,...r.slice(담)].flatMap(b=>[7,6,5,4,3,2,1,0].map(i=>b>>i&1));
const M=Array.from({length:N},()=>Array(N).fill(null)),둠=(y,x,v)=>{if(y>=0&&x>=0&&y<N&&x<N)M[y][x]=v?1:0};
for(const[a,b]of[[0,0],[0,N-7],[N-7,0]])for(let y=-1;y<8;y++)for(let x=-1;x<8;x++)둠(a+y,b+x,x>=0&&x<7&&y>=0&&y<7&&(x%6==0||y%6==0||x>1&&x<5&&y>1&&y<5));
for(let i=8;i<N-8;i++){둠(6,i,i%2==0);둠(i,6,i%2==0)}
if(판>1){const c=4*판+10;for(let y=-2;y<3;y++)for(let x=-2;x<3;x++)둠(c+y,c+x,Math.max(Math.abs(x),Math.abs(y))!=1)}
const 꼴=(m,놓)=>{let v=(1<<3|m)<<10,s=v;for(let i=14;i>9;i--)if(s>>i&1)s^=1335<<i-10;v=(v|s)^21522;for(let i=0;i<15;i++){const b=v>>i&1;놓(i<6?i:i<8?i+1:N-15+i,8,b);놓(8,i<8?N-1-i:i<9?7:14-i,b)}놓(N-8,8,1)};
꼴(0,둠);const 자=[];for(let x=N-1,위=1;x>0;x-=2,위^=1){if(x==6)x--;for(let k=0;k<N;k++)for(const c of[x,x-1]){const y=위?N-1-k:k;if(M[y][c]===null)자.push([y,c])}}
const 가림=[(y,x)=>(y+x)%2,y=>y%2,(y,x)=>x%3,(y,x)=>(y+x)%3,(y,x)=>((y>>1)+(x/3|0))%2,(y,x)=>y*x%2+y*x%3,(y,x)=>(y*x%2+y*x%3)%2,(y,x)=>((y+x)%2+y*x%3)%2];
let 답,낮=1e9;가림.forEach((f,m)=>{const Q=M.map(a=>[...a]);자.forEach(([y,x],i)=>Q[y][x]=(줄[i]||0)^(f(y,x)?0:1));꼴(m,(y,x,v)=>Q[y][x]=v);
 let 점=0;for(const t of[Q,Q.map((_,i)=>Q.map(a=>a[i]))])for(const a of t){const s=a.join('');for(const u of s.match(/0{5,}|1{5,}/g)||[])점+=u.length-2;점+=40*(s.split('10111010000').length+s.split('00001011101').length-2)}
 for(let y=1;y<N;y++)for(let x=1;x<N;x++)if(Q[y][x]==Q[y-1][x]&&Q[y][x]==Q[y][x-1]&&Q[y][x]==Q[y-1][x-1])점+=3;점+=10*Math.floor(Math.abs(Q.flat().reduce((a,b)=>a+b)/N/N*20-10));if(점<낮){낮=점;답=Q}});
return`<svg viewBox="-4 -4 ${N+8} ${N+8}" shape-rendering="crispEdges" aria-hidden="true"><path fill="#fff" d="M-4-4h${N+8}v${N+8}h-${N+8}z"/><path d="${답.map((a,y)=>a.map((v,x)=>v?`M${x} ${y}h1v1h-1z`:'').join('')).join('')}"/></svg>`};
