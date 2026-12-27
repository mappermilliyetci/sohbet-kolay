self.addEventListener('install', () => self.skipWaiting())
self.addEventListener('activate', e => e.waitUntil(clients.claim()))
self.addEventListener('push', e => {
  const d = e.data ? e.data.json() : {}
  e.waitUntil(clients.matchAll({ type: 'window' }).then(list => {
    if (list.some(c => c.focused)) return
    return self.registration.showNotification(d.title || 'Sohbet', { body: d.body, tag: d.tag, renotify: !!d.tag, icon: 'icon-192.png' })
  }))
})
self.addEventListener('notificationclick', e => {
  e.notification.close()
  e.waitUntil(clients.matchAll({ type: 'window' }).then(list => list[0] ? list[0].focus() : clients.openWindow('./')))
})
