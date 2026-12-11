const C='vm-v40',F=['./','index.html','manifest.webmanifest','icon.svg'];

self.addEventListener('install',e=>{
  // একটি ফাইল না পেলেও পুরো ইনস্টল যেন ভেঙে না যায়
  e.waitUntil(caches.open(C).then(c=>Promise.all(F.map(u=>c.add(u).catch(()=>{})))));
  self.skipWaiting();
});

self.addEventListener('activate',e=>{
  e.waitUntil(
    caches.keys()
      .then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x))))
      .then(()=>self.clients.claim())
  );
});

self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin)return;
  e.respondWith((async()=>{
    const ctl=new AbortController(),t=setTimeout(()=>ctl.abort(),6000); // ধীর নেটে ৬ সেকেন্ড পর ক্যাশে ফিরবে
    try{
      const r=await fetch(e.request,{signal:ctl.signal});
      clearTimeout(t);
      if(r.status===200){ // শুধু সফল রেসপন্স ক্যাশ হবে (404/500/206 নয়)
        const c=r.clone();
        e.waitUntil(caches.open(C).then(x=>x.put(e.request,c)).catch(()=>{}));
      }
      return r;
    }catch(_){
      clearTimeout(t);
      const m=await caches.match(e.request,{ignoreSearch:true});
      if(m)return m;
      if(e.request.mode==='navigate')return caches.match('index.html');
      return Response.error();
    }
  })());
});
