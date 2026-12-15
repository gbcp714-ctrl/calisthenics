const CACHE='calisthenics-v10';
const ASSETS=['./','./index.html','./style.css?v=10','./app.js?v=10','./workouts.js?v=10','./manifest.json','./icon-180.png','./icon-192.png','./icon-512.png','./img/abduzione-fianco.jpg','./img/affondo-box.jpg','./img/alzate-laterali.jpg','./img/barchetta.jpg','./img/box-squat.jpg','./img/bulgaro.jpg','./img/calf.jpg','./img/catcamel.jpg','./img/chintuck.jpg','./img/collo.jpg','./img/curl-martello.jpg','./img/dip.jpg','./img/facepull.jpg','./img/femorali.jpg','./img/figura4.jpg','./img/flessori.jpg','./img/frog.jpg','./img/glute-bridge.jpg','./img/hang.jpg','./img/hinge.jpg','./img/hip-thrust.jpg','./img/knee-raise.jpg','./img/kneewall.jpg','./img/leg-curl.jpg','./img/openbook.jpg','./img/petto.jpg','./img/pike-blocchi.jpg','./img/pike-terra.jpg','./img/plank-laterale.jpg','./img/plank.jpg','./img/polpacci-stretch.jpg','./img/pushup-parallettes.jpg','./img/pushup-terra.jpg','./img/rematore-trx.jpg','./img/respiro.jpg','./img/rotazioni-anca.jpg','./img/slanci-glutei.jpg','./img/squat-lenti.jpg','./img/squattrx.jpg','./img/stretch-avambraccio.jpg','./img/thread.jpg','./img/tirata-w.jpg','./img/toracica.jpg','./img/trazioni.jpg','./img/walkingpad.jpg','./img/wall-sit.jpg','./img/wallangel.jpg','./img/warm-alto.jpg'];
self.addEventListener('install',event=>{event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(ASSETS)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',event=>{event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('calisthenics-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET')return;
 const url=new URL(event.request.url);
 if(url.origin!==self.location.origin)return;
 event.respondWith(fetch(event.request).then(response=>{
   if(response.ok){const copy=response.clone();event.waitUntil(caches.open(CACHE).then(cache=>cache.put(event.request,copy)).catch(()=>{}))}
   return response;
 }).catch(async()=>{
   const cached=await caches.match(event.request);
   if(cached)return cached;
   if(event.request.mode==='navigate')return caches.match('./');
   return Response.error();
 }));
});