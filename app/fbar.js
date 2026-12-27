// 넓은 화면에서 필터를 지도 왼쪽 위에 놓는다. 칸은 머리의 짧은 글이 옮겨 두고(휴대폰은 왼쪽 메뉴 그대로), 여기서는 자리와 꼴만 정한다.
// 꼴: w1 한 줄 / w2 두 줄 / w3 세 줄 / mini 「필터」 단추 하나. 오른쪽에 열린 카드까지 남은 폭을 그때그때 재어 고른다
{
const F=window.필터통,B=F.querySelector('.fb'),Q=$('#flt'),작=document.createElement('button');작.type='button';작.id='fmini';작.hidden=true;작.innerHTML=`<span>${{en:'Filters',ja:'フィルター'}[document.documentElement.lang]||'필터'}</span><i></i>`;F.append(작);
작.onclick=()=>{$('#x')?.click();B.querySelector('button,input')?.focus({preventScroll:true})};
const 셈=()=>{const n=고름칸.reduce((n,i)=>n+(고른(i)?.length||0),0)+($('#fv')?.checked?1:0)+($('#ds')?.checked?1:0);작.lastChild.textContent=n||''};
function 자리(){if(innerWidth<=820)return;const W=$('#wrap'),줄=W.querySelector('.maplibregl-ctrl-top-left .maplibregl-ctrl-group'),카=$('#card'),w=W.getBoundingClientRect(),z=줄?.getBoundingClientRect(),왼=z?.width?z.right-w.left+14:41,위=z?.width?z.top-w.top:42,폭=(카.hidden?W.clientWidth-41:카.offsetLeft-14)-왼;
 F.style.width='';F.style.left=왼+'px';F.style.top=위+'px';for(const k of['w0','w1','w2','w3','mini']){F.className=k;작.hidden=k!='mini';if(F.offsetWidth<=폭)break;if(k=='mini')F.className='mini off'}
 if(!F.classList.contains('mini')){F.classList.add('full');F.style.width=폭+'px'} // 꼴을 고른 다음 남는 폭을 칸에 나눠, 오른쪽 끝을 지도 도구 묶음(카드가 열리면 카드 앞)에 맞춘다
 F.style.setProperty('--pn',(Q.open?Q.querySelector('.f').offsetHeight-1:0)+'px');
 const 판=Q.open&&!F.classList.contains('mini')?Q.querySelector('.f').getBoundingClientRect():null,끝=Math.max(F.getBoundingClientRect().bottom,판?.height?판.bottom:0)-w.top;W.style.setProperty('--ft',Math.round(끝+8)+'px')}
const 본draw=draw;draw=k=>{본draw(k);셈();자리()};
if(window.ResizeObserver){const o=new ResizeObserver(자리);for(const e of[$('#wrap'),$('#card'),B,$('#chips')])o.observe(e)}new MutationObserver(자리).observe($('#card'),{attributes:true,attributeFilter:['hidden']});Q.addEventListener('toggle',자리);
// 펼친 필터는 Esc 로 접는다
F.addEventListener('keydown',e=>{if(e.key=='Escape'&&Q.open&&!판){e.stopPropagation();e.preventDefault();Q.open=false;Q.querySelector('summary').focus({preventScroll:true})}});
matchMedia('(min-width:821px)').addEventListener('change',()=>{판접기();필터옮김();자리()});셈();자리();document.fonts?.ready.then(자리)}
