(()=>{const $=s=>[...document.querySelectorAll(s)],절=$('.rg'),곳=$('.gr li'),단=$('.kind button'),길=$('.bar nav a'),고름=document.querySelector('.pick select'),말=document.querySelector('[role=status]'),띠=document.querySelector('.bar'),top=document.getElementById('top');
const 지금=id=>{고름.value=id;for(const a of 길)a.hash=='#'+id?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current')};
const 가려=(k,알림)=>{for(const b of 단)b.setAttribute('aria-pressed',b.dataset.k==k);for(const l of 곳)l.hidden=!l.dataset.k.includes(k);let n=0;
for(const s of 절){const c=s.querySelectorAll('.gr li:not([hidden])').length;s.hidden=!c;s.querySelector('.fine').textContent=c+'곳';if(c)s.classList.toggle('ev',n++%2==0)}
for(const a of 길)a.hidden=document.querySelector(a.hash).hidden;for(const o of 고름.options)o.hidden=o.disabled=document.getElementById(o.value).hidden;
if(알림)말.textContent=단.find(b=>b.dataset.k==k).firstChild.data.trim()+' '+곳.filter(l=>!l.hidden).length+'곳'};
for(const b of 단)b.onclick=()=>{const 붙음=띠.getBoundingClientRect().top<=top.offsetHeight+1;가려(b.dataset.k,1);const u=new URL(location);b.dataset.k?u.searchParams.set('k',b.dataset.k):u.searchParams.delete('k');u.hash='';history.replaceState(history.state,'',u);붙음&&절.find(s=>!s.hidden).scrollIntoView()};
고름.onchange=()=>{document.getElementById(고름.value).scrollIntoView();history.replaceState(history.state,'','#'+고름.value)};
const 봄=new Map,보=new IntersectionObserver(L=>{for(const x of L)봄.set(x.target,x.isIntersecting);const s=절.find(x=>봄.get(x));if(s)지금(s.id)},{rootMargin:'-30% 0px -69% 0px'});절.forEach(s=>보.observe(s));
const k=new URLSearchParams(location.search).get('k');가려(k=='t'||k=='s'?k:'');if(location.hash.length>1)document.getElementById(location.hash.slice(1))?.scrollIntoView()})();
