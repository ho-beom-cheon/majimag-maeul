/* 마지막 마을 PWA (그늘이 직접): index/version은 네트워크 우선이라
   새 배포가 즉시 반영되고, 자산은 캐시 우선으로 로딩을 줄인다.
   구버전 고착 방지: 캐시 이름에 빌드를 넣고 옛 캐시는 지운다 */
const CACHE='majimag-20261231-2040';
self.addEventListener('install',e=>{self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(
 caches.keys().then(ks=>Promise.all(
  ks.filter(k=>k!==CACHE).map(k=>caches.delete(k))))
 .then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);
 if(e.request.method!=='GET'||u.origin!==location.origin)return;
 const netFirst=u.pathname.endsWith('/')||
  u.pathname.endsWith('index.html')||u.pathname.endsWith('version.txt');
 if(netFirst){e.respondWith(fetch(e.request).catch(
  ()=>caches.match(e.request)));return}
 e.respondWith(caches.match(e.request).then(hit=>{
  const net=fetch(e.request).then(res=>{
   if(res.ok){const c=res.clone();
    caches.open(CACHE).then(k=>k.put(e.request,c))}
   return res}).catch(()=>hit);
  return hit||net}))});
