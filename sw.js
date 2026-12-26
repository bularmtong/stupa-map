// 예전에 「담아 두기」를 쓴 사람의 휴대폰에 붙어 있던 일꾼을 거두는 판. 우리가 저장해 둔 것만 비우고 스스로 물러난다. 아무 요청도 건드리지 않는다
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k === 'stupa-saved' || k.startsWith('stupa-shell-')) await caches.delete(k);
  await self.clients.claim(); await self.registration.unregister();
})()));
