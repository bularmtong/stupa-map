window.물결인물=(칸,장,{이름,지문={},장수=144,줄칸=18,한바퀴=12,초당=24})=>{
const 꼴=장.style.cssText,길=k=>이름+k+'?'+지문[k],그림=k=>{const e=new Image;e.src=길(k);e.alt='';e.draggable=false;e.decoding='async';e.style.cssText=꼴;return e};
let 판,펜,띠,겹=[],끝남=false,보임=true,때=0,본=-1,처음=0,받는중=false,막힘=false;const 뿌리=document.documentElement.classList,줄=matchMedia('(prefers-reduced-motion:reduce)'),볼까=()=>띠&&보임&&!document.hidden&&!줄.matches;
const 그리=()=>{때=0;if(줄.matches)return 치움();if(!볼까())return;const 틈=1000/초당,t=performance.now();처음=처음||t;때=setTimeout(그리,틈-(t-처음)%틈+1);if(뿌리.contains('s'))return;const x=Math.floor((t-처음)/틈)/초당%한바퀴/한바퀴*장수;
const d=Math.min(devicePixelRatio||1,3),w=Math.round(칸.clientWidth*d),h=Math.round(칸.clientHeight*d);if(!w||!h)return;if(판.width!=w||판.height!=h){판.width=w;판.height=h;펜.imageSmoothingQuality='high'}
const n=Math.floor(x+1e-6),섞=x-n,W=띠.width/줄칸,H=띠.height/Math.ceil(장수/줄칸),놓=(k,a)=>{k%=장수;펜.globalAlpha=a;펜.drawImage(띠,k%줄칸*W,Math.floor(k/줄칸)*H,W,H,0,0,w,h)};
펜.globalCompositeOperation='copy';놓(n,섞>.01?1-섞:1);if(섞>.01){펜.globalCompositeOperation='lighter';놓(n+1,섞)}본=n;
if(장.style.visibility!='hidden'){for(const e of 겹)e.style.visibility='';장.style.visibility='hidden'}};
const 치움=()=>{clearTimeout(때);때=0;띠?.close?.();띠=null;for(const e of 겹)e.remove();겹=[];판=null;본=-1;처음=0;장.style.visibility=''};
const 다시=()=>{if(줄.matches)치움();else if(!판)켜기();if(볼까()){if(!때)그리()}else{clearTimeout(때);때=0}};
const 받=async k=>{const r=await fetch(길(k));if(!r.ok)throw Error(r.status);return r};
async function 영상(){const C={codec:'vp09.00.10.08',codedWidth:82,codedHeight:216};if(!window.VideoDecoder||!window.OffscreenCanvas||!(await VideoDecoder.isConfigSupported(C)).supported)return;
const b=await(await 받('-m.ivf')).arrayBuffer(),v=new DataView(b),W=v.getUint16(12,true),H=v.getUint16(14,true),모음=new OffscreenCanvas(W*줄칸,H*Math.ceil(장수/줄칸)),g=모음.getContext('2d'),점=g.createImageData(W,H),u=점.data;for(let i=0;i<u.length;i+=4)u[i]=u[i+1]=u[i+2]=14;
let n=0,차례=Promise.resolve();const 꺼냄=async(f,i)=>{try{if(!/^(I420|NV12)/.test(f.format))throw Error('모르는 꼴 '+f.format);const y=new Uint8Array(f.allocationSize()),[a]=await f.copyTo(y);for(let r=0,q=3;r<H;r++)for(let c=0,o=a.offset+r*a.stride;c<W;c++,q+=4)u[q]=y[o+c];g.putImageData(점,i%줄칸*W,Math.floor(i/줄칸)*H)}finally{f.close()}};
await new Promise((됨,안됨)=>{const d=new VideoDecoder({error:안됨,output:f=>{const i=n++;차례=차례.then(()=>꺼냄(f,i))}});d.configure(C);for(let p=32,k=0;p<b.byteLength;){const l=v.getUint32(p,true);d.decode(new EncodedVideoChunk({type:k?'delta':'key',timestamp:k++*83333,data:new Uint8Array(b,p+12,l)}));p+=12+l}d.flush().then(()=>차례).then(()=>{d.close();됨()},안됨)});
if(n!=장수)throw Error('장 수가 다름 '+n);return 모음.transferToImageBitmap()}
async function 켜기(){if(판||받는중||끝남||막힘||줄.matches)return;받는중=true;try{const 빛=그림('-l.webp'),몸=그림('-b.avif'),[그]=await Promise.all([영상().catch(e=>{console.info('물결 영상을 풀지 못해 띠 그림을 씁니다',e)}).then(async x=>x||createImageBitmap(await(await 받('-m.avif')).blob())),빛.decode(),몸.decode()]);if(끝남||줄.matches){그.close();return}띠=그;판=document.createElement('canvas');판.style.cssText=꼴;펜=판.getContext('2d');겹=[빛,판,몸];for(const e of 겹){e.style.visibility='hidden';칸.append(e)}다시()}catch(e){console.info('인물은 멈춘 그림으로 둡니다',e);막힘=true;치움()}finally{받는중=false}}
const 눈=new IntersectionObserver(e=>{보임=e.at(-1).isIntersecting;다시()});눈.observe(칸);document.addEventListener('visibilitychange',다시);
const 바뀜=()=>줄.matches?치움():켜기();줄.addEventListener('change',바뀜);켜기();
return{끝(){끝남=true;눈.disconnect();document.removeEventListener('visibilitychange',다시);줄.removeEventListener('change',바뀜);치움()},상태:()=>({장:본,움직임:!!때})}};
