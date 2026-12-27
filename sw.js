var CN="y10";
self.addEventListener("install",function(){self.skipWaiting()});
self.addEventListener("activate",function(e){
  e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==CN}).map(function(k){return caches.delete(k)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener("fetch",function(e){
  var r=e.request;
  if(r.method!=="GET"||r.url.indexOf("firebaseio.com")>-1||r.url.indexOf("chrome-extension")===0)return;
  function store(res){if(res&&(res.ok||res.type==="opaque")){var cp=res.clone();caches.open(CN).then(function(c){c.put(r,cp)}).catch(function(){})}}
  if(r.url.indexOf("/media/")>-1){
    e.respondWith(caches.match(r).then(function(m){return m||fetch(r).then(function(res){store(res);return res})}));
    return}
  e.respondWith(new Promise(function(resolve){
    var done=false;
    var tm=setTimeout(function(){caches.match(r,{ignoreSearch:true}).then(function(m){if(m&&!done){done=true;resolve(m)}})},3000);
    fetch(r).then(function(res){store(res);clearTimeout(tm);if(!done){done=true;resolve(res)}}).catch(function(){
      clearTimeout(tm);
      if(!done)caches.match(r,{ignoreSearch:true}).then(function(m){return m||caches.match("./index.html")}).then(function(m){done=true;resolve(m||Response.error())})})}))});
self.addEventListener("notificationclick",function(e){
  e.notification.close();
  var url=new URL("./#chat",self.registration.scope).href;
  e.waitUntil(self.clients.matchAll({type:"window",includeUncontrolled:true}).then(function(list){
    for(var i=0;i<list.length;i++){var c=list[i];if("focus" in c){if(c.navigate)c.navigate(url);return c.focus()}}
    return self.clients.openWindow(url)}))});
