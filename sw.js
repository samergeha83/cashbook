const ALARM_URL="https://jeha-alarm.samergeha83.workers.dev";
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("push",e=>e.waitUntil((async()=>{
  let items=[];
  try{const sub=await self.registration.pushManager.getSubscription();
    const r=await fetch(ALARM_URL+"/due",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({endpoint:sub&&sub.endpoint})});
    items=(await r.json()).items||[]}catch(err){}
  if(!items.length)items=[{id:"x",title:"JEHA reminder",body:"Open the agenda to see what's due."}];
  await Promise.all(items.slice(-4).map(it=>self.registration.showNotification(it.title,{body:it.body||"",tag:it.id,icon:"icon-192.png",badge:"icon-96.png",renotify:true})));
})()));
self.addEventListener("notificationclick",e=>{e.notification.close();e.waitUntil(self.clients.matchAll({type:"window"}).then(l=>l.length?l[0].focus():self.clients.openWindow("./")))});
