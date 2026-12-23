// Notifs de messages, pour le site et pour l'appli de gestion. Ne met rien en cache : tout reste toujours à jour.
const GESTION = self.registration.scope.endsWith('/appli/');
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('push', e => {
  let d = {}; try { d = e.data.json(); } catch {}
  e.waitUntil(self.registration.showNotification(d.titre || 'Nouveau message', {body:d.texte || '', icon:new URL(GESTION ? 'icon.png' : d.page === 'soiree' ? 'appli/soiree.png' : 'appli/journal.png', self.registration.scope).href, lang:'fr', tag:d.fil ? 'fil-' + d.fil : 'notifs', renotify:true, data:{fil:d.fil || '', page:d.page || ''}}));
});
self.addEventListener('notificationclick', e => {
  e.notification.close(); const {fil = '', page = ''} = e.notification.data || {}, base = self.registration.scope;
  e.waitUntil((async () => {
    // Déjà ouvert : on y va, sinon on ouvre au bon endroit
    const L = (await self.clients.matchAll({type:'window', includeUncontrolled:true})).filter(c => c.url.startsWith(base) && (GESTION || !c.url.startsWith(base + 'appli/')));
    if (L[0]) { L[0].postMessage({fil:fil || 'site'}); try { return await L[0].focus(); } catch {} }
    return self.clients.openWindow(GESTION ? base + (fil ? '?fil=' + fil : '') : base + (page ? '?' + page : '') + '#contact');
  })());
});
