// Clé publique : prévue pour être visible. Les droits sont imposés par la base.
const API = 'https://wnuaudprxkdwylxpsxgw.supabase.co';
const KEY = 'sb_publishable_fylhiTNrsYp5whj8LDD3Sg_Q9lE_kII';
const uid = () => crypto.randomUUID();
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
// N'accepte que les liens sûrs (jamais javascript:)
const safeUrl = u => /^(https?:\/\/|mailto:|tel:)/i.test(String(u).trim()) ? String(u).trim() : '';
const when = t => new Date(t).toLocaleString('fr-FR', {day:'numeric', month:'short', hour:'2-digit', minute:'2-digit'});
async function api(path, {method = 'GET', body, token, prefer} = {}) {
  const r = await fetch(API + path, {method, cache:'no-store', body:body && JSON.stringify(body), headers:{apikey:KEY,
    ...(body && {'Content-Type':'application/json'}), ...(token && {Authorization:'Bearer ' + token}), ...(prefer && {Prefer:prefer})}});
  const text = await r.text(), data = text ? JSON.parse(text) : null;
  if (!r.ok) throw Object.assign(new Error(data?.message || data?.msg || 'Erreur ' + r.status), {status:r.status});
  return data;
}
const rpc = (name, body = {}) => api('/rest/v1/rpc/' + name, {method:'POST', body});
// Réglages du site : complète les anciens enregistrements
const MAIL = 'nils.vancaeneghem@losam.fr', LINKEDIN = 'https://www.linkedin.com/in/nils-van-caeneghem-347257198/';
const tidy = d => ({nightUntil:0, pin:null, hidden:[], posts:[], art:'', blocs:[], off:[], css:'', ...d, textes:d.textes || {}, buttons:d.buttons.map(b => b.url === 'mailto:nils.vancaeneghem@edu.em-lyon.com' ? {...b, url:'mailto:' + MAIL} : b)});
// News : d'abord la dernière copie connue, puis (live) la fonction Supabase qui lit les flux, à 10 minutes près
const ROOT = new URL('.', document.currentScript.src).href;
async function getNews(live) {
  const urls = [ROOT + 'journal.json']; if (location.hostname.endsWith('github.io')) urls.unshift('https://raw.githubusercontent.com/Copo2/Copo-site/actus/journal.json');
  if (live) urls.unshift(API + '/functions/v1/news');
  for (const u of urls) try { const r = await fetch(u, {cache:live ? 'default' : 'no-cache', signal:AbortSignal.timeout(15000)}); if (r.ok) { const d = await r.json(); if (d.tech.length + d.culture.length) return d; } } catch {}
  return null;
}
