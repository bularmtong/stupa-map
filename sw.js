// 답사 전에 유적을 담아 둔 사람에게만 붙는다(화면/담기.js). 하는 일은 넷뿐이다.
// 1. 쪽을 열 때 언제나 웹에 먼저 묻는다. 연결되지 않거나 10초 안에 답이 없을 때만 담아 둔 유적 화면(saved.html)을 대신 연다. 지도 화면은 담아 두지 않으므로 옛 지도가 남을 수 없다
// 2. saved.html 이 쓰는 파일(지문이 붙은 주소)을 준다   3. 담아 둔 유적의 사진을 준다   4. 우리 프로그램과 꾸밈 파일이 새 판인지 묻는다. 그 밖의 요청은 건드리지 않는다
const 껍질 = [["saved.html","cdb4c868e5386635"],["app/maplibre.js","e9981d3455ab05bc"],["app/names.woff2","cafeb928f567f48b"],["app/visit.woff2","d68e6716ebfae768"]], 판 = 'c35e66df03373ca7';
const 뿌리 = new URL('./', self.location).href, 앞 = 'stupa-shell-', 칸 = 앞 + 판, 담은칸 = 'stupa-saved', 주소 = ([p, h]) => `${뿌리}${p}?v=${h}`, 첫쪽 = 주소(껍질[0]), 껍질주소 = new Set(껍질.map(주소));
const 지문 = async b => [...new Uint8Array(await crypto.subtle.digest('SHA-256', b))].map(x => x.toString(16).padStart(2, '0')).join('').slice(0, 16);
// 파일마다 지문이 맞을 때만 받는다. 새 판이 웹에 퍼지는 동안 앞뒤 판이 섞이면 그만두고, 옛것을 그대로 두었다가 다음에 다시 한다
self.addEventListener('install', e => e.waitUntil((async () => {
  const c = await caches.open(칸);
  try {
    await Promise.all(껍질.map(async x => {
      const u = 주소(x), 있던 = await caches.match(u); if (있던) return c.put(u, 있던);
      const r = await fetch(u, { cache: 'reload' }); if (!r.ok) throw new Error(x[0]); const b = await r.arrayBuffer(); if (await 지문(b) !== x[1]) throw new Error('지문 ' + x[0]);
      await c.put(u, new Response(b, { headers: { 'Content-Type': r.headers.get('Content-Type') || 'application/octet-stream' } }));
    }));
  } catch (x) { await caches.delete(칸); throw x; }
  await self.skipWaiting();
})()));
self.addEventListener('activate', e => e.waitUntil((async () => { for (const k of await caches.keys()) if (k.startsWith(앞) && k !== 칸) await caches.delete(k); await self.clients.claim(); })()));
// 요청(q)을 그대로 넘기지 않고 주소로 새로 묻는다. 크롬은 일꾼을 깨우는 동안 쪽을 미리 받아 두었다가 fetch(q) 에 그것을 주는데, 그때는 no-cache 를 지키지 않아 10분 안의 옛 화면이 나온다
async function 쪽열기(q) {
  const 멈춤 = new AbortController; let 까닭 = '끊김', 시계;
  try { return await Promise.race([fetch(q.url, { cache: 'no-cache', credentials: 'same-origin', redirect: 'manual', signal: 멈춤.signal }), new Promise((_, x) => { 시계 = setTimeout(() => { 까닭 = '느림'; x(); }, 10000); })]); }
  catch (e) {
    const r = await caches.open(칸).then(c => c.match(첫쪽)); if (!r) throw e; 멈춤.abort();
    return new Response((await r.text()).replace('data-why=""', `data-why="${까닭}"`), { headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' } });
  } finally { clearTimeout(시계); }
}
self.addEventListener('fetch', e => {
  const q = e.request, u = q.url; if (q.method !== 'GET') return;
  if (q.mode === 'navigate') return e.respondWith(쪽열기(q));
  if (껍질주소.has(u)) return e.respondWith(caches.open(칸).then(c => c.match(u)).then(r => r || fetch(q)));
  // 첫 쪽만 새것이고 프로그램은 10분 저장본이면 앞뒤 판이 섞이므로, 우리 프로그램과 꾸밈 파일도 바뀌었는지 묻고 쓴다(안 바뀌었으면 304 라 다시 받지 않는다)
  if (u.startsWith(뿌리) && (q.destination === 'script' || q.destination === 'style')) return e.respondWith(fetch(u, { cache: 'no-cache', credentials: 'same-origin' }).catch(() => fetch(q)));
  if (q.destination === 'image' && /^https:\/\/(www\.khs\.go\.kr|thumb\.wikimedia\.org|upload\.wikimedia\.org)\//.test(u)) e.respondWith(caches.open(담은칸).then(c => c.match(u)).then(r => r || fetch(q)));
});
