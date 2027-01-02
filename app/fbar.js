{
const F=window.필터통,B=F.querySelector('.fb'),Q=$('#flt'),작=document.createElement('button');작.type='button';작.id='fmini';작.hidden=true;작.innerHTML=`<span>${{en:'Filters',ja:'フィルター'}[document.documentElement.lang]||'필터'}</span><i></i>`;F.append(작);
작.onclick=()=>{$('#x')?.click();B.querySelector('button,input')?.focus({preventScroll:true})};
const 셈=()=>{const n=고름칸.reduce((n,i)=>n+(고른(i)?.length||0),0)+($('#fv')?.checked?1:0)+($('#ds')?.checked?1:0);작.lastChild.textContent=n||''};
function 자리(){if(innerWidth<=820)return;const W=$('#wrap'),줄=W.querySelector('.maplibregl-ctrl-top-left .maplibregl-ctrl-group'),카=$('#card'),w=W.getBoundingClientRect(),z=줄?.getBoundingClientRect(),왼=z?.width?z.right-w.left+14:41,위=z?.width?z.top-w.top:42,폭=(카.hidden?W.clientWidth-41:카.offsetLeft-14)-왼;
F.style.width='';F.style.left=왼+'px';F.style.top=위+'px';for(const k of['w0','w1','w2','w3','mini']){F.className=k;작.hidden=k!='mini';if(F.offsetWidth<=폭)break;if(k=='mini')F.className='mini off'}
if(!F.classList.contains('mini')){F.classList.add('full');F.style.width=폭+'px'}
F.style.setProperty('--pn',(Q.open?Q.querySelector('.f').offsetHeight-1:0)+'px');
const 판=Q.open&&!F.classList.contains('mini')?Q.querySelector('.f').getBoundingClientRect():null,끝=Math.max(F.getBoundingClientRect().bottom,판?.height?판.bottom:0)-w.top;W.style.setProperty('--ft',Math.round(끝+8)+'px')}
const 본draw=draw;let 부름=0;draw=k=>{본draw(k);셈();자리();
if(window.필터설명)Promise.resolve().then(필터설명);else if(!부름&&고름칸.some(i=>!['ft','fa','ff'].includes(i)&&고른(i))){부름=1;const s=document.createElement('script');s.src=lt.u(BASE+'app/fd.js');s.onerror=()=>{부름=0;s.remove()};document.head.append(s)}};
if(window.ResizeObserver){const o=new ResizeObserver(()=>requestAnimationFrame(자리));for(const e of[$('#wrap'),$('#card'),B,$('#chips')])o.observe(e)}new MutationObserver(자리).observe($('#card'),{attributes:true,attributeFilter:['hidden']});Q.addEventListener('toggle',자리);
F.addEventListener('keydown',e=>{if(e.key=='Escape'&&Q.open&&!판){e.stopPropagation();e.preventDefault();Q.open=false;Q.querySelector('summary').focus({preventScroll:true})}});
matchMedia('(min-width:821px)').addEventListener('change',()=>{판접기();필터옮김();자리()});셈();자리();document.fonts?.ready.then(자리)}
