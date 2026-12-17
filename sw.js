const C="icn-v2";
const SHELL=["./","./index.html","./manifest.json","https://unpkg.com/maplibre-gl@4.7.1/dist/maplibre-gl.js","https://unpkg.com/maplibre-gl@4.7.1/dist/maplibre-gl.css"];
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>Promise.all(SHELL.map(u=>c.add(u).catch(()=>{})))))});
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
const isTile=u=>/arcgisonline\.com|api\.mapbox\.com|\/tile\/|\/\d+\/\d+\/\d+\.(png|jpe?g|webp)/.test(u);
self.addEventListener("fetch",e=>{
  const r=e.request;if(r.method!=="GET"||!r.url.startsWith("http"))return;
  const put=res=>{if(res&&(res.ok||res.type==="opaque")){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp))}return res};
  if(isTile(r.url))e.respondWith(caches.match(r).then(h=>h||fetch(r).then(put)));
  else e.respondWith(fetch(r).then(put).catch(()=>caches.match(r,{ignoreSearch:true})));
});
