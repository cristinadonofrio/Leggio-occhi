// © 2026 Cristina Donofrio. Tutti i diritti riservati.
// Salva l'app sull'iPad perché funzioni anche senza linea.
const C="leggio-occhi-v12";
const FILES=["./","index.html","manifest.json","icon.png","logo.svg",
"lib/pdfjs/pdf.min.js","lib/pdfjs/pdf.worker.min.js","lib/mediapipe/vision_bundle.mjs",
"lib/mediapipe/wasm/vision_wasm_internal.js","lib/mediapipe/wasm/vision_wasm_internal.wasm",
"lib/mediapipe/wasm/vision_wasm_nosimd_internal.js","lib/mediapipe/wasm/vision_wasm_nosimd_internal.wasm",
"https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>Promise.all(FILES.map(f=>c.add(f).catch(()=>{})))).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  const r=e.request;if(r.method!=="GET")return;
  const u=new URL(r.url);
  const page=r.mode==="navigate"||u.pathname.endsWith("/")||u.pathname.endsWith("index.html");
  if(page){ // pagina: prima la rete (per gli aggiornamenti), senza linea la copia salvata
    e.respondWith(fetch(r).then(res=>{const cp=res.clone();caches.open(C).then(c=>c.put("index.html",cp));return res}).catch(()=>caches.match("index.html")));
    return;
  }
  e.respondWith(caches.match(r,{ignoreSearch:true}).then(hit=>hit||fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp))}return res})));
});
