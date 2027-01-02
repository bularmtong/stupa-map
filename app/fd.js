{
const 말수={ko:0,en:1,ja:2}[document.documentElement.lang]??0,말=(...a)=>a[말수]??a[0],별=SUB;
const 글={
fk:{
't':['지금 탑 모양으로 서 있는 탑을 모두 모았습니다. 벽돌로 쌓은 탑과 몇 층만 남은 탑도 넣고, 돌만 남은 곳은 뺐습니다.','Every pagoda that still stands in the shape of a pagoda. Brick pagodas and partly surviving ones are included. Places with only loose stones are not.','いまも塔の形で立つ塔をすべて集めました。煉瓦の塔や数層だけ残る塔も含み、石材だけが残る場所は除きました。'],
'석탑':['우리나라에서 가장 흔한 모양의 석탑입니다. 벽돌탑을 닮은 탑, 벽돌탑, 검은 점판암 탑, 모양이 특이한 탑은 따로 나눴습니다.','Stone pagodas in the form most common in Korea. Brick-like, brick, dark slate and unusual pagodas are listed separately.','韓国でいちばん多い形の石塔です。塼塔風の石塔、煉瓦の塔、黒い粘板岩の塔、特異な形の塔は別に分けました。'],
'모전석탑':['돌을 벽돌처럼 깎아 쌓거나 벽돌탑을 본떠 만든 탑입니다. 진짜 벽돌로 쌓은 전탑은 뺐습니다.','Pagodas of stone cut like bricks, or modelled on brick pagodas. Those built of real bricks are not included.','石を煉瓦のように切って積んだ塔や、塼塔をまねた塔です。本物の煉瓦で積んだ塼塔は除きました。'],
'전탑':['흙을 구워 만든 벽돌로 쌓은 탑입니다. 돌을 벽돌처럼 깎아 쌓은 모전석탑은 뺐습니다.','Pagodas built of fired clay bricks. Those of stone cut like bricks are not included.','土を焼いた煉瓦で積んだ塔です。石を煉瓦のように切って積んだ模塼石塔は除きました。'],
'청석탑':['벼루를 만드는 검은 돌(점판암)로 만든 탑입니다. 대부분 작고 층이 많습니다.','Pagodas made of dark slate, the stone used for inkstones. Most are small and have many stories.','硯に使う黒い石(粘板岩)で造った塔です。多くは小さく、層が多い塔です。'],
'특이한 형식':['모양이 남다른 탑입니다. 사자가 받친 탑, 둥근 탑, 십층석탑, 돌을 계단처럼 쌓은 탑이 들어갑니다.','Pagodas of an unusual shape. They include pagodas carried by lions, round ones, ten-story ones and stepped stone ones.','形が変わった塔です。獅子が支える塔、丸い塔、十層石塔、石を階段状に積んだ塔が入ります。'],
'탑재만 남음':['탑이 무너져 돌만 흩어졌거나 모아 둔 곳입니다. 이 지도에는 일부만 넣고 나머지는 별책에 두었습니다.','The pagoda has fallen and only its stones remain, scattered or gathered. This map shows some of these places. The others are in a separate Korean volume.','塔が崩れ、石材だけが散らばるか集められた場所です。この地図には一部だけを載せ、残りは韓国語の別冊に置きました。'],
'절터':['절은 없어지고 터만 남은 곳입니다. 석탑이 선 터도 들어가고, 석탑 표시는 빠집니다.','The temple is gone and only its site remains. Sites with a pagoda are included, but the pagoda marks are not shown.','寺がなくなり、跡だけが残る場所です。石塔が立つ寺跡も含み、石塔の印は表示しません。'],
'절터(탑 있음)':['절은 없어지고 터에 석탑이 남은 곳입니다. 그 터의 석탑도 함께 보입니다.','The temple is gone but a stone pagoda remains on the site. Those pagodas are shown too.','寺はなくなり、跡に石塔が残る場所です。その石塔も一緒に表示します。'],
'절터(탑 돌 남음)':['절도 탑도 무너지고, 터에 탑의 돌만 일부 남은 곳입니다.','Both temple and pagoda have fallen, and only some of the pagoda stones remain on the site.','寺も塔も崩れ、跡に塔の石材だけが一部残る場所です。']},
fe:별?{
'삼국':['삼국 시대부터 절이 있던 터입니다. 여러 시대를 이어 온 터는 가장 이른 시대에 넣었습니다.'],
'통일신라':['통일신라 때부터 절이 있던 터입니다. 여러 시대를 이어 온 터는 가장 이른 시대에 넣었습니다.'],
'고려':['고려 때부터 절이 있던 터입니다. 여러 시대를 이어 온 터는 가장 이른 시대에 넣었습니다.'],
'조선':['조선 때부터 절이 있던 터입니다. 더 이른 시대의 흔적이 나온 터는 그 시대에 넣었습니다.'],
'미상':['절이 있던 때를 자료에서 확인하지 못한 곳입니다.']}:{
'삼국':['삼국 시대에 세운 탑과 그때부터 절이 있던 터입니다. 여러 시대를 이어 온 터는 가장 이른 시대에 넣었습니다.','Pagodas built in the Three Kingdoms period, and sites where a temple stood from that time. Sites used over several periods are listed under the earliest.','三国時代に建てた塔と、その時代から寺があった跡です。いくつもの時代に続いた寺跡は、いちばん早い時代に入れました。'],
'통일신라':['통일신라 때 세운 탑과 그때부터 절이 있던 터입니다. 여러 시대를 이어 온 터는 가장 이른 시대에 넣었습니다.','Pagodas built in the Unified Silla period, and sites where a temple stood from that time. Sites used over several periods are listed under the earliest.','統一新羅時代に建てた塔と、その時代から寺があった跡です。いくつもの時代に続いた寺跡は、いちばん早い時代に入れました。'],
'고려':['고려 때 세운 탑과 그때부터 절이 있던 터입니다. 여러 시대를 이어 온 터는 가장 이른 시대에 넣었습니다.','Pagodas built in the Goryeo period, and sites where a temple stood from that time. Sites used over several periods are listed under the earliest.','高麗時代に建てた塔と、その時代から寺があった跡です。いくつもの時代に続いた寺跡は、いちばん早い時代に入れました。'],
'조선':['조선 때 세운 탑과 그때부터 절이 있던 터입니다. 더 이른 시대의 흔적이 나온 터는 그 시대에 넣었습니다.','Pagodas built in the Joseon period, and sites where a temple stood from that time. Sites with earlier remains are listed under the earlier period.','朝鮮時代に建てた塔と、その時代から寺があった跡です。もっと早い時代の跡が見つかった場所は、その時代に入れました。'],
'미상':['탑을 세운 때나 절이 있던 때를 자료에서 확인하지 못한 곳입니다.','The records do not say when the pagoda was built or when the temple stood.','塔を建てた時期や寺があった時期を、資料で確かめられなかった場所です。']},
fn:{'사지':['절 이름을 아는 옛 절의 터입니다.'],'절터':['절 이름을 몰라 마을이나 골짜기 이름으로 부르는 옛 절의 터입니다.']},
fc:{
'v':별?['땅 위에 부처나 탑의 돌, 축대 같은 흔적이 남은 곳입니다. 찾기 어려운 곳, 건물이 들어선 곳, 지금도 절이 있는 곳은 뺐습니다.']:['잘 보존된 곳, 흔적 뚜렷한 곳, 흔적 조금 남은 곳을 모두 합친 것입니다. 땅 위에 볼 것이 없는 「찾기 어려운 곳」만 뺐습니다.','Well-preserved sites, sites with clear remains and sites with slight remains, all together. Only “Hard to find” sites, with nothing to see above ground, are left out.','「保存状態がよい」「痕跡がはっきり残る」「痕跡が少し残る」を合わせたものです。地上に見るものがない「見つけにくい」場所だけを除きました。'],
'1':['국가나 시도가 터를 지정해 지키거나, 발굴한 뒤 정비한 곳입니다. 땅 위에 남은 것이 거의 없는 곳도 있습니다.','Sites protected by the state or a province or city, or tidied up after excavation. Some have almost nothing left above ground.','国や道・市が跡を指定して守っている場所、または発掘のあと整備した場所です。地上にほとんど何も残らない場所もあります。'],
'2':['석탑, 돌부처, 당간지주 같은 큰 유물이 있거나, 축대와 건물 자리 같은 흔적이 두 가지 이상 남은 곳입니다.','Sites with a large relic such as a pagoda, a stone Buddha or flagpole supports, or with two or more traces such as terraces and building foundations.','石塔、石仏、幢竿支柱のような大きな遺物があるか、石垣や建物跡のような痕跡が二つ以上残る場所です。'],
'3':['축대 하나나 돌 몇 점처럼 흔적이 조금만 남은 곳입니다.','Sites with only slight traces, such as a single terrace or a few stones.','石垣ひとつや石数点のように、痕跡が少しだけ残る場所です。'],
'4':['논밭이나 숲이 되었거나 발굴 뒤 흙으로 덮어, 가도 절터인 줄 알아보기 어려운 곳입니다.','Sites now under fields or woods, or covered again after excavation, so hard to recognise even on the spot.','田畑や林になったり、発掘のあと土で覆われたりして、行っても寺跡とわかりにくい場所です。'],
'5':['옛 절 자리에 건물이 들어섰거나 물에 잠겨, 흔적이 보이지 않는 곳입니다.'],'6':['옛 절 자리에 지금도 절이 있는 곳입니다.'],'j':['탑의 제 모습은 없어지고 돌이나 자리만 남은 곳입니다.']},
fd:{
'국보':['나라가 국보로 지정한 석탑입니다. 탑이 아닌 돌부처나 비석이 국보인 절터는 넣지 않았습니다.','Pagodas the state has designated National Treasures. Temple sites where something else, such as a stone Buddha, is the National Treasure are not included.','国が国宝に指定した塔です。塔ではなく石仏や碑が国宝の寺跡は入れていません。'],
'보물':['나라가 보물로 지정한 석탑입니다. 탑이 아닌 돌부처나 비석이 보물인 절터는 넣지 않았습니다.','Pagodas the state has designated Treasures. Temple sites where something else, such as a stone Buddha, is the Treasure are not included.','国が宝物に指定した塔です。塔ではなく石仏や碑が宝物の寺跡は入れていません。'],
'사적':['나라가 터 전체를 사적으로 지정해 지키는 폐사지입니다.','Temple sites the state protects as Historic Sites.','国が史跡に指定して守っている廃寺址です。'],
'유형문화유산':['시나 도가 유형문화유산으로 지정한 석탑입니다.','Pagodas a province or city has designated Tangible Cultural Heritage.','道や市が有形文化遺産に指定した石塔です。'],
'기념물':별?['시나 도가 기념물로 지정한 곳입니다.']:['시나 도가 기념물로 지정한 곳입니다. 거의 모두 폐사지입니다.','Places a province or city has designated Monuments. Nearly all are temple sites.','道や市が記念物に指定した場所です。ほとんどが廃寺址です。'],
'문화유산자료':별?['시나 도가 문화유산자료로 지정한 곳입니다.']:['시나 도가 문화유산자료로 지정한 곳입니다. 대부분 석탑이고 폐사지가 조금 있습니다.','Places a province or city has designated Cultural Heritage Material. Most are pagodas, with a few temple sites.','道や市が文化遺産資料に指定した場所です。多くは石塔で、廃寺址が少しあります。'],
'비지정':별?['터가 따로 지정되지 않은 곳입니다. 그 안의 돌부처나 비석은 지정된 것이 있을 수 있습니다.']:['탑이나 터가 따로 지정되지 않은 곳입니다. 터 안의 석탑이나 비석은 지정된 것이 있을 수 있습니다.','The pagoda or site itself is not designated. A pagoda or stele standing on the site may be.','塔や寺跡そのものは指定されていない場所です。跡に立つ石塔や碑は指定されていることがあります。']},
fs:{
'3':['지금 세 층을 온전히 셀 수 있는 석탑입니다. 층이 없어진 탑은 「그 밖이거나 일부만 남음」에 있습니다.','Pagodas whose three stories can all be counted today. Those with missing stories are under “Other, or only partly standing”.','いま三つの層がそろっている石塔です。層が失われた塔は「その他、または一部だけ残る」にあります。'],
'5':['지금 다섯 층을 온전히 셀 수 있는 석탑입니다. 층이 없어진 탑은 「그 밖이거나 일부만 남음」에 있습니다.','Pagodas whose five stories can all be counted today. Those with missing stories are under “Other, or only partly standing”.','いま五つの層がそろっている石塔です。層が失われた塔は「その他、または一部だけ残る」にあります。'],
'7':['지금 일곱 층을 온전히 셀 수 있는 석탑입니다. 층이 없어진 탑은 「그 밖이거나 일부만 남음」에 있습니다.','Pagodas whose seven stories can all be counted today. Those with missing stories are under “Other, or only partly standing”.','いま七つの層がそろっている石塔です。層が失われた塔は「その他、または一部だけ残る」にあります。'],
'9':['지금 아홉 층을 온전히 셀 수 있는 석탑입니다. 층이 없어진 탑은 「그 밖이거나 일부만 남음」에 있습니다.','Pagodas whose nine stories can all be counted today. Those with missing stories are under “Other, or only partly standing”.','いま九つの層がそろっている石塔です。層が失われた塔は「その他、または一部だけ残る」にあります。'],
'10':['지금 열 층이 넘거나 꼭 열 층인 석탑입니다.','Pagodas with ten or more stories today.','いま十層以上ある石塔です。'],
'x':['층이 없어졌거나 세기 어려운 석탑과, 위에 없는 층수의 석탑입니다.','Pagodas with missing or hard-to-count stories, and those with a number of stories not listed above.','層が失われたか数えにくい石塔と、上にない層数の石塔です。'],
'n':['몇 층인지 자료에 적혀 있지 않은 석탑입니다.','Pagodas whose number of stories is not given in the records.','何層なのか資料に書かれていない石塔です。']}};
const 칸들=['fk','fe','fc','fn','fd','fs'].filter(i=>$('#'+i)),띠=document.createElement('section');띠.id='vwk';띠.className='vwd';띠.hidden=true;띠.setAttribute('role','status');$('#wrap').append(띠);
const 꾸밈=document.createElement('style');꾸밈.textContent='#vwk ul{margin:2px 0 0;padding:0;list-style:none}#vwk li,#wrap .vk2{font-size:var(--z5);line-height:var(--y5);letter-spacing:-.01em;color:#33322e}#vwk li b,.vk2 b{font-weight:700;color:var(--ink);margin-right:4px}#wrap .vk2{display:block;margin-top:5px;padding-top:5px;border-top:1px solid var(--line,#cecece)}#wrap .vk2 span{display:block;color:inherit}#wrap:has(#card:not([hidden])) :is(#vwk ul,.vk2),#wrap .vwd.sm :is(ul,.vk2){display:none}#fbar.vk1 #chips{display:none}';document.head.append(꾸밈);
const 고른항=()=>칸들.flatMap(i=>(고른(i)||[]).map(v=>{const o=[...$('#'+i).options].find(o=>o.value==v),t=글[i]?.[v]?.[말수]||'';return{i,v,이름:(i=='fk'?'':칸이름(i).replace(/\s*[(（].*$/,'')+': ')+고른글(o),글:t,첫:t.match(/^.+?[.。](?=\s|$|[^\d\s])/)?.[0]||t}}));
const 수글=()=>{const 터=shown.filter(r=>r.구분=='절터').length,돌=shown.filter(r=>r.구분!='절터'&&r.종류=='탑재만 남음').length,탑=shown.length-터-돌,곳=n=>말(n.toLocaleString()+'곳',n.toLocaleString()+(n==1?' place':' places'),n.toLocaleString()+'か所');
if(!shown.length||터==shown.length||돌==shown.length)return 곳(shown.length);if(탑==shown.length)return 말(탑.toLocaleString()+'기',탑.toLocaleString()+(탑==1?' pagoda':' pagodas'),탑.toLocaleString()+'基');
return[터&&말('폐사지 ','','廃寺址')+터.toLocaleString()+말('',터==1?' temple site':' temple sites',''),탑&&말('석탑 ','','石塔')+탑.toLocaleString()+말('',탑==1?' pagoda':' pagodas',''),돌&&말('탑 돌만 ','','塔の石材')+돌.toLocaleString()+말('',' with stones only','')].filter(Boolean).join(' · ')};
const 줄들=(a,n)=>a.slice(0,n).map(x=>[x.이름,x.첫]).concat(a.length>n?[[말(`그 밖에 ${a.length-n}가지`,`${a.length-n} more`,`ほか${a.length-n}件`),a.slice(n).map(x=>x.이름).join(', ')]]:[]);
let 앞글='';
window.필터설명=()=>{const a=폰폭()&&!shown.length?[]:고른항(),큰띠=['#thb','#vwf'].map(q=>$(q)).find(e=>e&&!e.hidden);
for(const e of document.querySelectorAll('#thb>.vk2,#vwf>.vk2'))if(e.parentNode!=큰띠||!a.length)e.remove();
if(큰띠&&a.length){let d=큰띠.querySelector('.vk2');const h=줄들(a,폰폭()?1:2).map(([b,t])=>`<span><b>${esc(b)}</b>${esc(t)}</span>`).join('');if(!d){d=document.createElement('div');d.className='vk2';큰띠.append(d)}if(d.dataset.g!=h){d.dataset.g=h;d.innerHTML=h}window.vw띠?.(큰띠)}
$('#fbar')?.classList.toggle('vk1',!큰띠&&a.length==1&&!고른('fa'));
if(큰띠||!a.length){띠.hidden=true;앞글='';return}
const 칸수=new Set(a.map(x=>x.i)).size,하나=a.length==1,이름=하나?a[0].이름:말(`고른 필터 ${a.length}가지`,`${a.length} filters`,`選んだ条件 ${a.length}件`),곁=하나?'':칸수==1?말(' · 하나라도 맞는 곳',' · match any',' · どれかに合う場所'):칸수==a.length?말(' · 모두 맞는 곳',' · match all',' · すべてに合う場所'):'';
const 새=`<div><h2>${esc(이름)}</h2><span>${esc(수글()+곁)}</span></div>${하나?(a[0].글?`<p>${a[0].첫==a[0].글?esc(a[0].글):`<span class="가">${esc(a[0].글)}</span><span class="짧">${esc(a[0].첫)}</span>`}</p>`:''):`<ul>${줄들(a,폰폭()?2:3).map(([b,t])=>`<li><b>${esc(b)}</b>${esc(t)}</li>`).join('')}</ul>`}<button type="button" aria-label="${esc(말('필터 지우기','Clear filters','条件を消す'))}">×</button>`;
if(새!=앞글)띠.innerHTML=앞글=새;띠.hidden=false;window.vw띠?.(띠)};
const 폰폭=()=>innerWidth<=820;
띠.addEventListener('click',e=>{if(!e.target.closest('button'))return;const i=고른항()[0]?.i;for(const k of 칸들)for(const o of $('#'+k).options)o.selected=false;draw();const b=[$('#fbar .sel[data-f="'+i+'"]'),$('#flt summary'),$('#t2')].find(x=>x?.offsetParent);b?.focus({preventScroll:true})});
addEventListener('resize',()=>필터설명());필터설명();
}
