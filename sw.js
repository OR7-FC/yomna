self.addEventListener("install",function(){self.skipWaiting()});
self.addEventListener("activate",function(e){e.waitUntil(self.clients.claim())});
self.addEventListener("fetch",function(e){
  var r=e.request;
  if(r.method!=="GET"||r.url.indexOf("firebaseio.com")>-1||r.url.indexOf("chrome-extension")===0)return;
  e.respondWith(fetch(r).then(function(res){
    if(res&&(res.ok||res.type==="opaque")){var cp=res.clone();caches.open("y1").then(function(c){c.put(r,cp)}).catch(function(){})}
    return res}).catch(function(){
    return caches.match(r,{ignoreSearch:true}).then(function(m){return m||caches.match("./index.html")})}))});
self.addEventListener("notificationclick",function(e){
  e.notification.close();
  var url=new URL("./#chat",self.registration.scope).href;
  e.waitUntil(self.clients.matchAll({type:"window",includeUncontrolled:true}).then(function(list){
    for(var i=0;i<list.length;i++){var c=list[i];if("focus" in c){if(c.navigate)c.navigate(url);return c.focus()}}
    return self.clients.openWindow(url)}))});
