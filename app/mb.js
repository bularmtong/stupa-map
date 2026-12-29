// 휴대폰 화면 새 짜임(12-28). 맨 끝에 읽힌다. 짝=mb.css. 폭 820 아래에서만 움직이고, 넓어지면 옮긴 것을 모두 제자리로 돌린다
// 지도 위에는 도구 넷만 두고 나머지는 위 줄의 돋보기(찾기 창)와 아래 메뉴로 보낸다. 값과 하는 일은 원래 단추와 칸의 것을 그대로 부른다
(()=>{
const 말=(...a)=>a[{ko:0,en:1,ja:2}[document.documentElement.lang]??0]??a[0],폭=matchMedia('(max-width:820px)'),폰=()=>폭.matches,몸=document.body,틀=$('#wrap'),카=$('#card'),지도=$('#map'),곁=$('#side');
const 만=(꼴,o={},html='')=>{const e=document.createElement(꼴);for(const k in o)k in e&&k!='role'?e[k]=o[k]:e.setAttribute(k,o[k]);if(꼴=='button')e.type='button';if(html)e.innerHTML=html;return e};
const 선=(d,n=18)=>`<svg viewBox="0 0 24 24" width="${n}" height="${n}" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const 엑스=선('<path d="M5 5l14 14M19 5L5 19"/>',16);
const 곳글=n=>말(`${n.toLocaleString()}곳`,`${n.toLocaleString()} ${n==1?'place':'places'}`,`${n.toLocaleString()}か所`);

// ── 창 ── 아래에서 올라오는 창 하나씩. 뒤로 가기를 누르면 닫힌다. 기록의 {답사}는 다른 코드가 「남의 창」으로 알아보고 건드리지 않게 하는 표다
let 연=null,주소='';
function 창(id,제목,머리=true){const d=만('section',{id,className:'mb-s',role:'dialog','aria-modal':'true','aria-label':제목,hidden:true},`<div class="${머리?'mb-h':'mbs-h'}">${머리?`<h2 tabindex="-1">${제목}</h2>`:'<div id="mbs-s"></div>'}<button type="button" class="mb-x" aria-label="${말('닫기','Close','閉じる')}">${엑스}</button></div><div class="mb-b"></div>`);d.tabIndex=-1;몸.append(d);d.querySelector('.mb-x').onclick=()=>닫기();return d}
const 막=만('div',{id:'mb-k',hidden:true});몸.append(막);막.onclick=()=>닫기();
const 숨은=v=>{for(const q of['#top','#side','#wrap','#tab'])$(q).inert=v};
function 열기(d,단){if(연==d)return;주소=location.href;const 앞=연;if(앞)접기();연=d;d.단=단;d.hidden=막.hidden=false;숨은(true);if(!history.state?.시트)history.pushState({답사:1,시트:1},'',location.href);(d.querySelector('h2')||d).focus({preventScroll:true});d.querySelector('.mb-b').scrollTop=0}
function 접기(){const d=연;if(!d)return;연=null;d.hidden=막.hidden=true;숨은(false);d.단?.offsetParent&&d.단.focus({preventScroll:true})}
// 닫은 다음에 할 일은 기록이 한 칸 물러난 뒤에 한다. 먼저 하면 늦게 온 뒤로 가기가 새로 연 창을 닫는다
function 닫기(뒤){주소=location.href;접기();if(!history.state?.시트){뒤?.();return}물림=true;let 됨=false;const 끝=()=>{if(됨)return;됨=true;removeEventListener('popstate',온);뒤?.()},온=()=>setTimeout(끝,30);addEventListener('popstate',온);setTimeout(끝,700);history.back()}
// 창에서 테마를 고르거나 풀면 주소도 바뀐다. 한 칸 물러나면 주소가 창을 열기 전 것으로 돌아가 테마가 되살아나므로, 다른 코드가 읽기 전에 지금 주소로 바로 적는다
let 물림=false;addEventListener('popstate',()=>{if(!history.state?.시트&&(연||물림)){물림=false;if(주소&&location.href!=주소)history.replaceState(history.state,'',주소);접기()}},true);
addEventListener('keydown',e=>{if(e.key=='Escape'&&연&&!document.querySelector('.pick')){e.preventDefault();닫기()}});

// ── 자리 옮기기 ── 원래 있던 곳에 표를 남기고 옮긴다. 넓어지면 표 자리로 돌아간다
const 옮긴=new Map,옮김=(e,곳)=>{if(!e)return;if(!옮긴.has(e)){const 표=document.createComment('mb');e.before(표);옮긴.set(e,표)}if(e.parentNode!=곳)곳.append(e)},제자리=()=>{for(const[e,표]of 옮긴)if(표.isConnected)표.replaceWith(e);옮긴.clear()};

// ── 찾기 창 ── 위 줄의 돋보기가 연다. 이름 글자 없이 맨 위에 찾기 칸과 닫기, 그 아래 즐겨찾기와 답사 지역, 빠른 찾기 넷, 고르는 칸 여덟. 모두 똑같은 4칸 격자(.mb-o)에 놓여 칸막이가 위아래로 맞는다. 찾는 말은 목록의 찾기 칸(#q)과 값이 하나라 고른 조건과 함께 지도와 목록에 듣는다. 고르기 칸은 원래 것을 옮겨 온 것이다
const 필창=창('mbs',말('찾기','Search','検索'),false),필속=필창.querySelector('.mb-b'),찾자=필창.querySelector('#mbs-s'),별답=만('div',{id:'mbs-f',className:'mb-o',role:'group','aria-label':말('즐겨찾기와 답사 지역','Favorites and reviews','お気に入りと感想')}),빠른=만('div',{id:'mbs-q'}),고름=만('div',{id:'mbs-r',className:'mb-o',role:'group','aria-label':말('고르는 칸','Filters','絞り込み')}),덧말=만('p',{id:'mbs-n'}),숨칸=만('div',{hidden:true}),발=만('div',{className:'mb-f'},`<button type="button" class="b" id="mbz">${말('초기화','Reset','リセット')}</button><button type="button" class="b p" id="mbv"></button>`);
필속.append(별답,빠른,고름,덧말);필창.append(발,숨칸);
const 찾=$('#q'),목머=만('p',{id:'mbq',role:'status'});
const 고름들=['ft','fa','fe','fk','fd','fs','fn','fc'].map(i=>$('#'+i)?.closest('label')).filter(e=>e&&!e.hidden);
{const n={};for(const r of L)n[r.시대]=(n[r.시대]||0)+1;for(const o of $('#fe')?.options||[])if(n[o.value]&&!/\d/.test(o.textContent))o.textContent+=` (${n[o.value].toLocaleString()})`}
덧말.textContent=$('#fs')?말('층수를 고르면 폐사지가, 폐사지 상태를 고르면 석탑이 빠집니다.','Choosing storeys hides temple sites. Choosing a site condition hides pagodas.','層数を選ぶと廃寺址が、状態を選ぶと石塔が除かれます。'):'';덧말.hidden=!덧말.textContent;
const 필단=$('#mbf'),메단=$('#mbm'),록단=$('#mbl');
const 보는중=()=>$('#vs-only')?.hidden===false;
const 셈=()=>고름칸.reduce((n,i)=>n+(고른(i)?.length||0),0)+($('#fv')?.checked?1:0)+($('#ds')?.checked?1:0)+(보는중()?1:0)+(찾.value.trim()?1:0);
// ── 목록은 늘 지금 지도에 보이는 유적만 ── 지도의 표시가 찍히는 자리(흐린 절터는 흐린 자리)로 센다. 지도에 자리가 없는 유적은 이름으로 찾았거나 즐겨찾기만 볼 때 전처럼 함께 나온다
let 범=0;if(map)map.on('move',()=>범=0);const 목=()=>폰()&&몸.classList.contains('listing'),안=r=>{if(!범){const b=map?.getBounds();범=b?[b.getWest(),b.getEast(),b.getSouth(),b.getNorth()]:[];queueMicrotask(()=>범=0)}return!범.length||r.지도표시&&r.경도>=범[0]&&r.경도<=범[1]&&r._y>=범[2]&&r._y<=범[3]};
// 「내 주변」이 켜져 있으면 지도 범위로 자르지 않고 가까운 차례 그대로 모두 보인다(경주처럼 화면 안에 유적이 없어도 목록이 비지 않게)
const 잘=()=>목()&&$('#nearbar')?.hidden!==false;
const 전체=()=>잘()?L.filter(hit).filter(r=>r.지도표시||별만(r)||q&&q.every(w=>r._nm.includes(w))):shown;
const 맞보기=a=>{a=a.filter(r=>r.지도표시);if(!map||!a.length)return;const x=a.map(r=>r.경도),y=a.map(r=>r._y);map.fitBounds([[Math.min(...x),Math.min(...y)],[Math.max(...x),Math.max(...y)]],{padding:{top:40,bottom:40,left:40,right:60},maxZoom:12,duration:0})};
let 볼것=[],다맞=false,거름=false;
function 표(){const n=셈(),m=전체(),글있=!!찾.value.trim();필단.lastChild.textContent=n||'';필단.classList.toggle('on',n>0);필단.setAttribute('aria-label',말(n?`찾기, ${n}개 걸림`:'찾기',n?`Search, ${n} on`:'Search',n?`検索、${n}件選択中`:'検索'));
 // 목록에서 열었으면 단추의 수도 목록에 나올 수다. 지도에 보이는 것이 없거나 이름으로 찾았으면 모두 보이게 지도를 맞춘다
 볼것=m;다맞=글있;if(잘()&&!글있){const v=m.filter(r=>!r.지도표시||안(r));v.length?볼것=v:다맞=true}
 $('#mbz').disabled=!n;$('#mbv').textContent=(v=>말(`${v} 보기`,`Show ${v}`,`${v}を見る`))(window.나뉜수?.(볼것)||곳글(볼것.length));
 if(목()){const c=shown.filter(r=>r.지도표시).length;목머.innerHTML=!잘()?말(`가까운 차례로 <b>${곳글(c)}</b>`,`<b>${곳글(c)}</b>, nearest first`,`近い順に<b>${곳글(c)}</b>`):말(`지금 지도에 보이는 <b>${곳글(c)}</b>`,`<b>${곳글(c)}</b> on the map`,`地図に見える<b>${곳글(c)}</b>`)}}
const 풀기=()=>{if(보는중())$('#vs-only .txt')?.click();$('#reset').click();찾.value='';draw();표()};
$('#mbz').onclick=풀기;$('#mbv').onclick=()=>{const a=볼것,맞=다맞;닫기(()=>{if(맞&&(목()||카.hidden))맞보기(a)})};
필단.onclick=()=>{$('#flt').open=true;필창.classList.remove('up');표();맞글();열기(필창,필단)};
const 본draw=draw;draw=k=>{if(잘()){window.plArea=r=>!r.지도표시||안(r);거름=true}else if(거름){window.plArea=null;거름=false}본draw(k);
 if(잘()&&!shown.length&&window.__shown.length){const li=$('#list li.none');if(li){$('#list').replaceChildren(li);li.innerHTML=`<p>${말('지금 지도에 보이는 유적이 없습니다. 지도를 조금 줄여 보세요.','Nothing in this part of the map. Zoom out to see more.','いまの地図に見える遺跡はありません。地図を少し縮小してみてください。')}</p>`}const z=$('#no0');if(z)z.hidden=true}
 표();맞글();if(연)setTimeout(()=>{if(연)주소=location.href})};
// 목록을 열고 닫을 때와 목록이 열린 채 지도가 옮겨 갈 때 다시 그린다. 지도가 그대로면 굴려 둔 자리도 그대로 둔다
let 앞목=목(),굴=[0,60,''];const 자리글=()=>map?[...map.getCenter().toArray(),map.getZoom()].join():'';
곁.addEventListener('scroll',()=>{if(목())굴=[곁.scrollTop,window.__draw?.()||60,자리글()]},{passive:true});
const 본tabs=tabs;tabs=()=>{본tabs();const m=목();if(m==앞목)return;앞목=m;if(!폰())return;draw(true);if(m){const 같=굴[2]==자리글();if(같&&굴[1]>60)more(굴[1]-60);곁.scrollTop=같?굴[0]:0}};
map?.on('moveend',()=>{if(잘())draw(true)});
new MutationObserver(표).observe(틀,{subtree:true,attributes:true,attributeFilter:['hidden']});

// ── 메뉴 ── 지도를 가리던 단추들이 모이는 곳. 누르면 원래 단추를 누른 것과 같다
const 메창=창('mbn',말('메뉴','Menu','メニュー')),메속=메창.querySelector('.mb-b'),바=()=>[...document.querySelectorAll('#vs-bar button:not(#ctb,#hgb)')],그=e=>e?.querySelector('svg')?.outerHTML||'';
const 머그림=선('<path d="M12 21s6.500-6 6.500-11A6.500 6.500 0 0 0 5.500 10c0 5 6.500 11 6.500 11z"/><path d="M9.200 10.200l2 2 3.600-3.800"/>');
function 메뉴(){const [머,순]=바(),고리=q=>{const a=$(q);return a?.getAttribute('href')?a:null},한=document.documentElement.lang=='ko',별=고리('#other'),첫=고리('#places'),안=고리('#gd0');
 const 권글=e=>{const t=e.textContent.replace(/\s*[→>]\s*$/,'').trim(),m=t.match(/^(별책|본편).*?([\d,]+곳)$/);return m?m[1]+' '+m[2]:t};const 칸=(글,그림,하,o={})=>({글,그림,하,...o}),누=q=>()=>(typeof q=='string'?$(q):q)?.click();
 const 묶=[
  [말('함께','Together','みんなで'),[$('#ctb')&&칸(말('채팅','Chat','チャット'),그($('#ctb')),누('#ctb'),{k:'ctb',새:$('#ctb').classList.contains('new')}),$('#hgb')&&칸($('#hgb').title,그($('#hgb')),누('#hgb'),{k:'hgb'}),머&&칸(머.textContent.trim(),머그림,()=>바()[0].click(),{k:'vs0'}),순&&칸(순.getAttribute('aria-label')||순.title,그(순),()=>바()[1].click(),{k:'vs1'})]],
  [말('읽을거리','Reading','読みもの'),[한&&안&&칸('도움말',선('<path d="M12 6.500C10 5 7 4.500 3.500 5v13.500c3.500-.5 6.500 0 8.500 1.500 2-1.500 5-2 8.500-1.500V5C17 4.500 14 5 12 6.500zM12 6.500V20"/>'),안,{k:'gd0'}),첫&&칸(첫.textContent.trim(),선('<path d="M12 21s6.500-6 6.500-11A6.500 6.500 0 0 0 5.500 10c0 5 6.500 11 6.500 11z"/><circle cx="12" cy="10" r="2.300"/>'),첫,{k:'places'}),별&&칸(권글(별),선('<path d="M6 4h12v16H6zM9 8h6M9 11.500h6"/>'),별,{k:'other'}),$('#bg0')&&칸(말('남기는 말','Leave a note','ひとこと'),선('<path d="M4 5h16v11.500H10L6 20v-3.500H4z"/>'),누('#bg0'),{k:'bg0'})]],
  [말('지도와 안내','Map and info','地図と案内'),[칸(말('표시 설명','Map key','記号の説明'),선('<circle cx="6" cy="7" r="2"/><circle cx="6" cy="17" r="2"/><path d="M11.500 7H20M11.500 17H20"/>'),()=>{$('#t1').click();$('#leg').classList.contains('shut')&&$('#lb').click()},{k:'lb'}),칸(말('안내/출처','About/Sources','案内/出典'),선('<circle cx="12" cy="12" r="8.500"/><path d="M12 11v5.500M12 7.500v.1"/>'),누('#bn1'),{k:'bn1'}),window.첫장면&&칸(말('메인 화면 가기','Opening screen','メイン画面へ'),선('<path d="M4 11l8-6.500 8 6.500M6.500 9.500V19.500h11V9.500"/>'),()=>첫장면.열기(),{k:'home'})]]];
 메속.replaceChildren(...묶.flatMap(([제,들])=>{들=들.filter(Boolean);if(!들.length)return[];const g=만('div',{className:'mb-g mb-o',role:'group','aria-label':제});for(const x of 들){const 고=x.하 instanceof Element,e=만(고?'a':'button',{},`${x.그림}<span></span>`);e.children[1].textContent=x.글;e.dataset.k=x.k;if(고)e.href=x.하.href;else e.onclick=()=>닫기(x.하);if(x.새)e.insertAdjacentHTML('beforeend','<b class="mb-n">!</b>');g.append(e)}return[만('h3',{textContent:제}),g]}),...설정칸())}
// ── 설정 ── 배경 소리는 「항시 켜기」와 「항시 끄기」 가운데 하나를 고른다. 고른 것은 이 기기에 남아 다음에 와도 그대로다. 지도 위 소리 아이콘은 지금만 켜고 끈다(sound.js 의 정함, 정하기)
function 설정칸(){const g=만('div',{className:'mb-g mb-o mb-c'}),음=window.배경음악,나팔='<path d="M4 9.500v5h3.500l4.500 4v-13l-4.500 4z"/><path d="M15.500 9.200a4 4 0 0 1 0 5.600M18 6.800a7.400 7.400 0 0 1 0 10.400"/>';
 if(음?.정하기){const 묶=만('div',{className:'mb-r',role:'radiogroup','aria-label':말('배경 소리','Background sound','背景音')}),칠=()=>{for(const b of 묶.querySelectorAll('button'))b.setAttribute('aria-checked',b.dataset.k=='bgm-'+음.정함())};묶.innerHTML=`<p>${선(나팔)}<span>${말('배경 소리','Sound','背景音')}</span></p>`;for(const[v,글]of[['on',말('항시 켜기','Always on','常にオン')],['off',말('항시 끄기','Always off','常にオフ')]]){const b=만('button',{role:'radio',textContent:글});b.dataset.k='bgm-'+v;b.onclick=()=>{음.정하기(v);칠()};묶.append(b)}칠();g.append(묶)}
 const 언=[...document.querySelectorAll('#lang div a')];if(언.length){const 묶=만('div',{className:'mb-r mb-l',role:'group','aria-label':말('언어','Language','言語')},`<p><span>${말('언어','Language','言語')}</span></p>`);for(const a of 언){const b=a.cloneNode(true);b.removeAttribute('id');b.removeAttribute('class');b.dataset.k='lang-'+a.lang;묶.append(b);b.addEventListener('click',e=>{e.preventDefault();a.getAttribute('aria-current')?닫기():a.click()})}g.append(묶)}
 return g.firstChild?[만('h3',{textContent:말('설정','Settings','設定')}),g]:[]}
메단.onclick=()=>{메뉴();열기(메창,메단)};록단.onclick=()=>바()[2]?.click();
// ── 지도 위 아이콘 셋 ── 채팅, 머문 자리, 답사 순위. 지도 도구와 한 줄로 붙어 위성과 배경 소리 사이에 선다(자리는 mb.css, 개수는 --mn). 누르면 원래 단추(#vs-bar 안)를 누른 것과 같고, 새 채팅 표시도 원래 단추의 new 를 그대로 읽어 서버를 더 부르지 않는다
const 셋=만('div',{id:'mbt',role:'group','aria-label':말('채팅, 머문 자리, 답사 순위','Chat, visits and rankings','チャット、足あと、ランキング')});
const 알표=()=>{const c=$('#ctb'),[머,순,록]=바();for(const[k,e,그림]of[['ctb',c,그(c)],['vs0',머,머그림],['vs1',순,그(순)]]){let b=셋.querySelector(`[data-k=${k}]`);if(!e){b?.remove();continue}
  if(!b){b=만('button',{},그림+(k=='ctb'?'<i aria-hidden="true">!</i>':''));b.dataset.k=k;b.onclick=()=>(k=='ctb'?$('#ctb'):바()[k=='vs0'?0:1])?.click();k=='ctb'?셋.prepend(b):셋.append(b)}
  if(k=='ctb')b.classList.toggle('new',c.classList.contains('new'));const 이름=k=='vs0'?e.textContent.trim():e.getAttribute('aria-label')||e.title;if(b.getAttribute('aria-label')!=이름){b.setAttribute('aria-label',이름);b.title=이름}}
 const 수=String(셋.children.length),묶음=셋.parentNode;if(묶음&&묶음.style.getPropertyValue('--mn')!=수)묶음.style.setProperty('--mn',수);
 const i=록?.querySelector('i:not([hidden])')?.textContent||'';if(록단.dataset.n!=i)i?록단.dataset.n=i:delete 록단.dataset.n};  // 아직 올리지 못한 인증은 아래 줄에서 보인다
{const b=$('#vwr')||틀;b.append(셋);new MutationObserver(알표).observe(b,{subtree:true,childList:true,attributes:true,attributeFilter:['class','hidden','aria-label']})}

// ── 찾기 창의 찾기 칸 ── 지도 위에 있던 찾기 칸(#mi)과 결과 칸(#ml)을 그대로 옮겨 쓰고 하는 일만 바꾼다. 글자를 치면 고른 조건 안에서 맞는 곳이 바로 밑에 나오고, 누르면 그 유적으로 간다. 글자판은 칸을 눌렀을 때만 올라온다
const 글=$('#mi')||만('input',{type:'search'}),지움=$('#mx')||만('button',{type:'button'}),답=$('#ml')||만('div',{role:'listbox'}),첫줄=5;/* 기획안 파일(plan.js)을 못 받은 때에도 메뉴와 나머지는 선다 */let 짚=-1,답열쇠='';
const 말들=()=>찾.value.toLowerCase().trim().split(/\s+/).filter(Boolean),차례=w=>{const 붙=w.join('');return r=>r._nm.startsWith(붙)?0:r._nm.includes(붙)?1:w.every(x=>r._nm.includes(x))?2:3};
const 조건없이=f=>{const 값=찾.value;$('#reset').click();찾.value=값;if($('#fv')?.checked)$('#fv').click();if($('#ds')?.checked)$('#ds').click();draw();f?.()};
function 맞글(){if(document.activeElement!=글&&글.value!=찾.value)글.value=찾.value;답그림()}
function 답그림(){if(!폰())return;const w=말들();지움.hidden=!글.value;if(!w.length){답.hidden=true;답.replaceChildren();답열쇠='';글.setAttribute('aria-expanded','false');글.removeAttribute('aria-activedescendant');return}
 const 등=차례(w),a=전체().map(r=>[등(r),r]).sort((x,y)=>x[0]-y[0]||x[1]._o-y[1]._o).map(x=>x[1]),밖=a.length?0:L.filter(r=>w.every(x=>맞(r,x))&&(r.지도표시||w.every(x=>r._nm.includes(x)))).length,열=a.slice(0,첫줄).map(r=>r.id).join()+a.length+'/'+밖+찾.value;if(열==답열쇠&&!답.hidden)return;답열쇠=열;짚=-1;글.removeAttribute('aria-activedescendant');
 답.innerHTML=a.length?a.slice(0,첫줄).map((r,n)=>`<div role="option" id="mo${n}" data-id="${esc(r.id)}" aria-selected="false">${ico(cls(r),22)}<b>${esc(r.이름)}</b><small>${typeof 곳말=='function'?곳말(r).split(', ')[0]:esc(r.시도)+시군(r)}</small>${r.지도표시?'':`<span class="mb-v">${말('위치 미확인','location unknown','位置不明')}</span>`}</div>`).join('')+(a.length>첫줄?`<div role="option" id="mo${첫줄}" class="al" data-al="1" aria-selected="false">${말(`목록에서 모두 보기 · ${곳글(a.length)}`,`See all ${곳글(a.length)} in the list`,`一覧ですべて見る · ${곳글(a.length)}`)}</div>`:''):밖?`<p>${말('고른 조건 안에는 없습니다.','No matches with the current choices.','選んだ条件の中にはありません。')}</p><div role="option" id="mo0" class="al" data-al="2" aria-selected="false">${말(`조건을 풀고 ${곳글(밖)} 보기`,`Clear the choices and show ${곳글(밖)}`,`条件を外して${곳글(밖)}を見る`)}</div>`:`<p>${말('찾는 유적이 없습니다. 이름의 일부만 적어 보세요.','No places found. Try part of a name.','見つかりません。名前の一部で試してください。')}</p>`;
 답.hidden=false;답.scrollTop=0;글.setAttribute('aria-expanded','true')}
// 고르면 찾는 말은 지우고(고른 조건은 남는다) 그 유적의 카드를 연다
const 답고름=e=>{if(!e)return;if(e.dataset.al=='2')return 조건없이();글.blur();if(e.dataset.al){const a=전체();return 닫기(()=>{맞보기(a);$('#t2').click();곁.scrollTop=0;$('#list').scrollTop=0})}const id=e.dataset.id;글.value=찾.value='';draw();닫기(()=>show(id,true))};
const 친=()=>{clearTimeout(친.t);if(찾.value!=글.value){찾.value=글.value;draw()}else 답그림();필속.scrollTop=0};
글.oninput=()=>{지움.hidden=!글.value;clearTimeout(친.t);친.t=setTimeout(친,120)};지움.onclick=()=>{글.value='';친();글.focus()};
// 칸을 누르면 창이 화면 위까지 올라와, 글자판이 올라와도 칸과 결과가 그 위에 남는다. 닫을 때까지 그 높이라 다른 칸을 누를 때 자리가 튀지 않는다
const 자판=()=>{const v=window.visualViewport,b=v&&v.scale<1.05?Math.max(0,innerHeight-v.offsetTop-v.height):0,s=필창.style;s.setProperty('--kb',b+'px');s.setProperty('--vt',(v?.offsetTop||0)+'px');필창.classList.toggle('kb',b>120)};
글.onfocus=()=>{필창.classList.add('up');자판();답그림()};for(const k of['resize','scroll'])window.visualViewport?.addEventListener(k,()=>연==필창&&자판());
글.onkeydown=e=>{if(e.isComposing)return;const 줄=[...답.querySelectorAll('[role=option]')];if(e.key=='Escape'&&글.value){e.preventDefault();e.stopPropagation();글.value='';친();return}if(e.key=='Enter'){e.preventDefault();친();const z=[...답.querySelectorAll('[role=option]')];짚>=0?답고름(z[짚]):글.blur();return}
 if(e.key!='ArrowDown'&&e.key!='ArrowUp'||!줄.length)return;e.preventDefault();짚=Math.max(0,Math.min(줄.length-1,짚+(e.key=='ArrowDown'?1:-1)));줄.forEach((o,n)=>o.setAttribute('aria-selected',n==짚));글.setAttribute('aria-activedescendant',줄[짚].id);줄[짚].scrollIntoView({block:'nearest'})};
답.addEventListener('click',e=>{const o=e.target.closest('[role=option]');if(!o||!폰())return;e.stopPropagation();답고름(o)},true);
필속.addEventListener('touchmove',()=>document.activeElement==글&&글.blur(),{passive:true});

// ── 가장 가까운 곳 ── 이름을 누르면 바로 그 유적의 카드가 열린다(정보, 길찾기, 답사 인증). 「가까운 차례로 보기」는 전처럼 목록
틀.addEventListener('click',e=>{if(!폰()||!e.target.closest('#nearhint')||e.target.closest('u'))return;const r=shown.find(r=>r.지도표시);if(!r)return;e.stopPropagation();show(r.id,true)},true);

// ── 카드 ── 이름 바로 밑에 길찾기와 답사 인증. 나머지 단추는 그 아랫줄
function 카드(){const 줄=카.querySelector(':scope>.btns');if(!줄||카.hidden)return;let g=줄.querySelector('#mbgo');if(!폰()){g?.remove();카.querySelector('#mb-at')?.replaceWith(줄);return}
 if(!카.querySelector('#mb-at')){const 표=만('i',{id:'mb-at',hidden:true});줄.before(표);const 앞=카.querySelector(':scope>.meta')||카.querySelector(':scope>h2');앞.after(줄)}
 {const 재=카.querySelector(':scope>.재건'),앞=카.querySelector(':scope>.meta');if(재&&앞.nextElementSibling!=재)앞.after(재)}
 const 원=카.querySelector('#vs-card .vs-go');if(!원){g?.remove();return}if(!g){g=만('button',{id:'mbgo',className:'b'});g.onclick=()=>카.querySelector('#vs-card .vs-go')?.click();줄.prepend(g)}if(g.textContent!=원.textContent)g.textContent=원.textContent}
const 본show=show;show=(...a)=>{본show(...a);카드()};new MutationObserver(카드).observe(카,{childList:true});
// 절반 높이로 열린 카드의 아래 끝에 「답사 후기」 제목 줄이 반만 걸치면, 다 보이게 조금 늘리거나 아예 안 보이게 조금 줄인다(최대 56px). 손으로 굴리거나 끌면 그대로 둔다
function 끝맞춤(){if(!폰()||카.hidden||카.dataset.h!='2'||카.scrollTop||카.classList.contains('drag'))return;const 윗=카.getBoundingClientRect().top,속=Math.max(0,...[...카.children].filter(e=>e.offsetHeight&&e.id!='cdt'&&e.id!='sh').map(e=>e.offsetTop+e.offsetHeight))+카.clientTop+16,절=Math.min(틀.clientHeight,Math.round(innerHeight*.5),Math.ceil(속)),줄=[...카.querySelectorAll(':scope>.btns,.vs-go,#vs-card>h3,#jg-card summary,#cm>h3,.cm-g')].find(e=>{const b=e.getBoundingClientRect();return b.height&&b.top-윗<절&&b.bottom-윗+4>절});let 높=절;if(줄?.checkVisibility()){const c=카.getBoundingClientRect().top,b=줄.getBoundingClientRect(),위=b.top-c,밑=b.bottom-c;if(위<절&&밑+4>절)높=밑+8-절<=16?Math.ceil(밑+8):Math.max(절-56,Math.floor(위-2))}
 const v=높+'px';if(카.style.getPropertyValue('--ch')!=v){카.style.setProperty('--ch',v);틀.style.setProperty('--ch',v)}}
{let 예=0;const 곧=()=>{cancelAnimationFrame(예);예=requestAnimationFrame(끝맞춤)};new MutationObserver(곧).observe(카,{childList:true,subtree:true,attributes:true,attributeFilter:['style','data-h','hidden']})}

// ── 지도 출처 ── 일반 지도는 처음 한 번 작은 한 줄로 보였다가 5초 뒤나 지도를 움직이면 접히고 ⓘ만 남는다. 위성 사진은 켜 둔 동안 EOX가 정한 이름이 늘 보인다
const 길=(h,t)=>`<a href="${h}" target="_blank" rel="noopener">${t}</a>`,바탕=`${길('https://openfreemap.org','OpenFreeMap')} ${길('https://www.openmaptiles.org/','© OpenMapTiles')} Data from ${길('https://www.openstreetmap.org/copyright','OpenStreetMap')}`,이오엑스=`${길('https://cloudless.eox.at','EOxCloudless')} by EOX IT Services GmbH (Contains modified Copernicus Sentinel data 2024)`,조건=길('https://creativecommons.org/licenses/by-nc-sa/4.0/','CC BY-NC-SA 4.0');
const 출=만('div',{id:'mba'},`<button type="button" aria-label="${말('지도 출처','Map credits','地図の出典')}"><i>i</i></button><p></p>`),출글=출.lastChild;틀.append(출);let 접힘=false;
const 맞=()=>{if(!폰()||출글.hidden)return;출글.className='';let n=9.5;출글.style.fontSize=n+'px';while(출글.scrollWidth>출글.clientWidth&&n>9){n-=.25;출글.style.fontSize=n+'px'}for(const c of['좁','더','둘'])if(출글.scrollWidth>출글.clientWidth)출글.className=c};  // 9px 로도 넘치면 자간을 조이고, 그래도 넘치면(폭 340 아래) 두 줄
function 출처(){const 위=지도.classList.contains('sat'),꼴=위?이오엑스:바탕;if(출.dataset.k!=(위?'s':'n')){출.dataset.k=위?'s':'n';출글.innerHTML=꼴}출글.hidden=!위&&접힘;맞()}
출처();new MutationObserver(출처).observe(지도,{attributes:true,attributeFilter:['class']});new ResizeObserver(맞).observe(출);document.fonts?.ready.then(맞);
const 접=()=>{접힘=true;출처()};if(map){map.on('movestart',e=>{if(e.originalEvent)접()});const 재=()=>document.documentElement.classList.contains('s')||!ready?setTimeout(재,400):setTimeout(접,5000);재()}else 접();
출.firstChild.onclick=()=>$('#bn1').click();
// 안내 창의 소개 글 바로 밑에 지도 출처의 전문을 넣는다. 소개 글의 자리(「첫걸음」 다음)는 휴대폰붙임.py 가 정한다
new MutationObserver(()=>{const d=$('#dlg'),p=d.querySelector('#dhp');if(!폰()||!p||d.querySelector('#mbo'))return;p.after(만('p',{id:'mbo'},`<b>${말('지도','Map','地図')}</b> ${바탕}<br><b>${말('위성 사진','Satellite','衛星写真')}</b> ${이오엑스} ${조건}`))}).observe($('#dlg'),{childList:true});

// ── 넓고 좁음 ──
function 짜기(){if(폰()){옮김($('#mq .mr'),찾자);옮김($('#ml'),필속);필속.prepend(답);for(const x of['#fvl','#dsl'])옮김($(x),별답);옮김(찾,숨칸);옮김($('#mq .mc'),빠른);빠른.firstChild?.classList.toggle('셋',빠른.querySelectorAll('button:not(.th)').length==3);빠른.firstChild?.setAttribute('aria-label',말('빠른 찾기','Quick search','クイック検索'));$('#lg').setAttribute('aria-label',말('지도 표시로 찾기','Search by map symbol','地図の記号で探す'));for(const e of 고름들)옮김(e,고름);if(!목머.isConnected)곁.prepend(목머);if(목())draw(true)}else{if(연)닫기();답.hidden=true;목머.remove();if(옮긴.has(찾)&&!필창.contains(찾)){옮긴.get(찾).remove();옮긴.delete(찾)}제자리();draw()}앞목=목();카드();표();출처();map?.resize()}
짜기();폭.addEventListener('change',()=>setTimeout(짜기));알표();
// 전국을 보는 첫 자리 그대로인데 화면 높이가 바뀌면(주소창이 접히거나 돌려 들면) 전국이 잘리지 않게 다시 맞춘다. 한 번이라도 움직인 지도는 두고 본다
const 첫자리=()=>{if(폰()&&map&&카.hidden&&window.vw집&&map.getCenter().toArray().join()==vw집)home()};첫자리();
let 앞높=지도.clientHeight;map?.on('resize',()=>{const h=지도.clientHeight;if(h==앞높)return;앞높=h;첫자리()});
// PC: 첫 화면이 자리 잡는 동안 필터와 표시 설명의 크기가 바뀌면 전국을 다시 가운데로. 누르거나 굴린 뒤에는 창 크기가 바뀔 때만, 그것도 지도를 움직인 적이 없을 때만 다시 맞춘다
{let 손=false;for(const k of['pointerdown','wheel','keydown','touchstart'])addEventListener(k,()=>{손=true;눈.disconnect()},{capture:true,once:true,passive:true});const 다시=()=>{if(!폰()&&map&&카.hidden&&window.vw집&&map.getCenter().toArray().join()==vw집)home()},눈=new ResizeObserver(()=>손||다시());for(const x of['#leg','#vwr','#fbar'])$(x)&&눈.observe($(x));map?.on('resize',다시)}
})();
