self.addEventListener('fetch', function () { /* passthrough: required for PWA install, no caching */ });
self.options = {
    "domain": "5gvci.com",
    "zoneId": 12438958
}
self.lary = ""
importScripts('https://5gvci.com/act/files/service-worker.min.js?r=sw')
