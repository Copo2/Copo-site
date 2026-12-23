// Notifs du journal. Ne met rien en cache : le site reste toujours à jour.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('push', e => {
  let d = {}; try { d = e.data.json(); } catch {}
  e.waitUntil(self.registration.showNotification(d.titre || 'Du nouveau dans le journal', {body:d.texte || '', icon:'appli/journal.png', lang:'fr', tag:'journal', data:{url:d.url || ''}}));
});
self.addEventListener('notificationclick', e => {
  e.notification.close(); const u = e.notification.data?.url || '';
  e.waitUntil(self.clients.openWindow(/^https:\/\//.test(u) ? u : self.registration.scope + '?journal'));
});
