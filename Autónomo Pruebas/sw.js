const key="gp-review-1797757023519",files=["./","1024.png","180.png","192.png","512.png","Carlito-LICENSE","icon.svg","index.html","manifest.json","modelo.xlsx","spa.traineddata.gz","tesseract-core-lstm.wasm.js","worker.min.js","assets/carlito-latin-400-normal-jEGHVXAP.woff","assets/carlito-latin-700-normal-CjG3MLqY.woff","assets/es-C9tgM_hv.js","assets/exceljs.min-9ISJiIlM.js","assets/index-B6fGQ61g.css","assets/index-DiBvHgFY.js","assets/pdf-CRQ37Y2C.js","assets/pdf.worker.min-CIqJB0yW.mjs","assets/pdf.worker.min-DGWZ1-Jd.js","assets/src-DYoNgeVm.js","assets/templates-Dxe5AQyq.js"]
self.oninstall=e=>e.waitUntil(caches.open(key).then(c=>c.addAll(files.map(f=>new Request(new URL(f,self.registration.scope),{cache:"reload"})))).then(()=>self.skipWaiting()))
self.onactivate=e=>e.waitUntil(self.clients.claim().then(()=>caches.keys()).then(keys=>Promise.all(keys.filter(k=>k.startsWith('gp-review-')&&k!==key).map(k=>caches.delete(k)))))
self.onfetch=e=>{
 const req=e.request
 if(req.method!=="GET")return
 const url=new URL(req.url)
 url.search=""
 if(!files.some(f=>new URL(f,self.registration.scope).href===url.href))return
 e.respondWith((async()=>{
 const cache=await caches.open(key)
 if(req.mode==="navigate"){
 try{const res=await fetch(req,{cache:"no-cache"});if(res.ok)return res}catch{}
 }
 return await cache.match(url.href,{ignoreVary:true})||fetch(req)
 })())
}
