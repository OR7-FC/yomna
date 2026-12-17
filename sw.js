self.addEventListener("install",function(){self.skipWaiting()});
self.addEventListener("activate",function(e){e.waitUntil(self.clients.claim())});
self.addEventListener("fetch",function(){});
self.addEventListener("notificationclick",function(e){
  e.notification.close();
  var url=new URL("./#chat",self.registration.scope).href;
  e.waitUntil(self.clients.matchAll({type:"window",includeUncontrolled:true}).then(function(list){
    for(var i=0;i<list.length;i++){var c=list[i];if("focus" in c){if(c.navigate)c.navigate(url);return c.focus()}}
    return self.clients.openWindow(url)}))});
