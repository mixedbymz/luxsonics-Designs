// The planner moved to app/. This retires the old offline helper at the site root
// so installed copies stop caching the old page. The planner's own helper is app/sw.js.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('lux-') && k !== 'lux-0.9.0').map(k => caches.delete(k))))
    .then(() => self.registration.unregister()));
});
