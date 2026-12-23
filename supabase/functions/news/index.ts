// News du site : lit les flux publics quand quelqu'un ouvre la page, au plus une fois toutes les 10 minutes.
// Même format que journal.json. Gère aussi les notifs : inscription d'un visiteur et envoi du jour, une seule fois, à 18 h.
const CORS = {'Access-Control-Allow-Origin':'*', 'Access-Control-Allow-Headers':'authorization, apikey, content-type', 'Access-Control-Allow-Methods':'GET, POST, OPTIONS'};
const FEEDS: Record<string, [string, string][]> = {
  tech:[['Next','https://next.ink/feed/'],['Le Monde','https://www.lemonde.fr/pixels/rss_full.xml'],['Numerama','https://www.numerama.com/feed/']],
  culture:[['Le Monde','https://www.lemonde.fr/culture/rss_full.xml'],['Beaux Arts','https://www.beauxarts.com/feed/'],['Connaissance des Arts','https://www.connaissancedesarts.com/feed/']],
  sport:[['L’Équipe','https://dwh.lequipe.fr/api/edito/rss?path=/'],['RMC Sport','https://rmcsport.bfmtv.com/rss/fil-sport/'],['20 Minutes','https://www.20minutes.fr/feeds/rss-sport.xml']]};
const SKIP = /promo|bon plan|soldes|black friday|code réduction|\d\s?€|en direct/i;
const NAMED: Record<string, string> = {amp:'&', lt:'<', gt:'>', quot:'"', apos:"'", nbsp:' ', laquo:'«', raquo:'»', rsquo:'’', lsquo:'‘', ldquo:'“', rdquo:'”', hellip:'…', ndash:'–', mdash:'—', eacute:'é', egrave:'è', agrave:'à', ccedil:'ç'};
const decode = (s: string) => s.replace(/&(#x[\da-f]+|#\d+|\w+);/gi, (m, e) => { if (e[0] !== '#') return NAMED[e] ?? m; const n = /^#x/i.test(e) ? parseInt(e.slice(2), 16) : +e.slice(1); return n > 0 && n < 0x110000 ? String.fromCodePoint(n) : m; });
const field = (item: string, name: string) => { const v = item.match(new RegExp(`<${name}(?:\\s[^>]*)?>([\\s\\S]*?)</${name}>`))?.[1] ?? '', c = v.match(/^\s*<!\[CDATA\[([\s\S]*?)\]\]>\s*$/); return c ? c[1] : decode(v); };

async function read([source, url]: [string, string]) {
  try {
    const r = await fetch(url, {headers:{'User-Agent':'Mozilla/5.0 (compatible; journal-rss/1.0)'}, signal:AbortSignal.timeout(8000)});
    if (!r.ok) throw new Error('HTTP ' + r.status);
    const xml = await r.text(), out = [];
    for (const [, item] of xml.matchAll(/<item[\s>]([\s\S]*?)<\/item>/g)) {
      const title = decode(field(item, 'title')).replace(/[\u{1F000}-\u{1FAFF}\u2600-\u27BF\u2300-\u23FF\uFE0F\u200D]/gu, '').replace(/\s+/g, ' ').trim().replace(/ (?=[?!:;»])|(?<=«) /g, '\u00a0');
      const link = field(item, 'link').trim(), at = Date.parse(field(item, 'pubDate'));
      if (title && link.startsWith('https://') && !SKIP.test(title) && Date.now() - at < 7 * 864e5) out.push({title, link, source, at:new Date(at).toISOString()});
    }
    return out.sort((a, b) => b.at.localeCompare(a.at)).slice(0, 5);
  } catch (e) { console.error(source, String(e)); return []; }
}
let last: any = null, running: Promise<any> | null = null;
async function refresh() {
  const data: any = {at:new Date().toISOString()};
  await Promise.all(Object.entries(FEEDS).map(async ([k, feeds]) => { const L = await Promise.all(feeds.map(read)); data[k] = [0,1,2,3,4].flatMap(i => L.flatMap(l => l[i] ? [l[i]] : [])).slice(0, 12); }));
  if (data.tech.length + data.culture.length + data.sport.length) last = data;
  return last;
}
const SUJETS: [string, string, string, string[], RegExp | null][] = [
  ['tech','Toute la tech','Tech',['tech'],null],
  ['ia','IA','Tech',['tech'],/\bia\b|openai|chatgpt|\bgpt\b|\bclaude\b|anthropic|gemini|mistral|\bllm\b|intelligence artificielle/i],
  ['cyber','Cybersécurité','Tech',['tech'],/cyber|pirat|\bhack|faille|fuite de donn|surveillance|mots? de passe|vie priv[ée]e|adresses? ip\b/i],
  ['jeux','Jeux vidéo','Tech',['tech','culture'],/jeux?[ -]vid|gaming|playstation|\bps[56]\b|xbox|nintendo|\bsteam\b|\bgta\b/i],
  ['mobile','Smartphones','Tech',['tech'],/iphone|android|smartphone|samsung|\bapple\b|whatsapp|instagram|tiktok/i],
  ['espace','Espace','Tech',['tech','culture'],/\bespace\b|spatial|fus[ée]e|spacex|\bnasa\b|satellite|\blune\b|plan[èe]te|ariane|astro/i],
  ['auto','Voitures','Tech',['tech'],/tesla|voiture|\bautomobile|v[ée]hicule|\bborne/i],
  ['culture','Toute la culture','Culture',['culture'],null],
  ['cinema','Cinéma et séries','Culture',['tech','culture'],/\bfilm|cin[ée]ma|\bs[ée]ries?\b|netflix|hollywood|\bacteur|\bactrice|r[ée]alisat|tournage/i],
  ['musique','Musique','Culture',['culture'],/musique|musical|concert|\balbum|chant(eur|euse|son)|\brap\b|op[ée]ra/i],
  ['expo','Expos et musées','Culture',['culture'],/\bexpo|mus[ée]e|louvre|galerie|peint(re|ure)|sculpt|ench[èe]re/i],
  ['livre','Livres et BD','Culture',['culture'],/\blivre|\broman\b|litt[ée]ra|[ée]crivain|\bbd\b|manga|goncourt/i],
  ['sport','Tout le sport','Sport',['sport'],null],
  ['foot','Foot','Sport',['sport'],/foot|ligue [12]\b|mercato|\bpsg\b|premier league|mbapp/i],
  ['rugby','Rugby','Sport',['sport'],/rugby|top[ -]14|xv de france/i],
  ['basket','Basket','Sport',['sport'],/basket|\bnba\b|wembanyama|euroligue/i],
  ['tennis','Tennis','Sport',['sport'],/tennis|roland[ -]garros|wimbledon/i],
  ['velo','Vélo','Sport',['sport'],/cyclis|\bv[ée]lo\b|tour de france|pogacar|vingegaard/i],
  ['f1','F1 et moto','Sport',['sport'],/\bf1\b|formule[ -]1|motogp|verstappen/i],
  ['combat','Boxe et MMA','Sport',['sport'],/\bboxe|\bufc\b|\bmma\b|judo/i],
];
const API = Deno.env.get('SUPABASE_URL')!, SITE = 'https://copo2.github.io/Copo-site/';
const secret = () => Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') || String(Object.values(JSON.parse(Deno.env.get('SUPABASE_SECRET_KEYS') || '{}'))[0] || '');
async function base(path: string, method = 'GET', body?: unknown, prefer = 'return=representation') {
  const k = secret(), r = await fetch(API + '/rest/v1/' + path, {method, body:body === undefined ? undefined : JSON.stringify(body), headers:{apikey:k, ...(k.startsWith('eyJ') ? {Authorization:'Bearer ' + k} : {}), 'Content-Type':'application/json', Prefer:prefer}});
  const t = await r.text(); if (!r.ok) throw new Error('base ' + r.status + ' ' + t.slice(0, 200)); return t ? JSON.parse(t) : null;
}
const push = async () => { const m: any = await import('npm:web-push@3.6.7'); return m.default ?? m; };
// Clés d'envoi : créées ici au premier appel, la clé privée ne quitte jamais la base
let cles: any = null;
async function mesCles() {
  if (cles) return cles;
  const lit = async () => (await base('notif_etat?id=eq.1&select=cles'))[0]?.cles;
  cles = await lit(); if (cles) return cles;
  await base('notif_etat?id=eq.1&cles=is.null', 'PATCH', {cles:(await push()).generateVAPIDKeys()}); return cles = await lit();
}
// Uniquement les vrais services de notifs des navigateurs
const permis = (u: string) => { try { const x = new URL(u); return x.protocol === 'https:' && !x.port && /^(fcm\.googleapis\.com|updates\.push\.services\.mozilla\.com|([\w-]+\.)*push\.apple\.com|([\w-]+\.)*notify\.windows\.com)$/.test(x.hostname); } catch { return false; } };
async function envoie(a: any, message: unknown) {
  const c = await mesCles(), d = (await push()).generateRequestDetails({endpoint:a.endpoint, keys:{p256dh:a.p256dh, auth:a.auth}}, JSON.stringify(message), {TTL:43200, vapidDetails:{subject:SITE, publicKey:c.publicKey, privateKey:c.privateKey}});
  const r = await fetch(d.endpoint, {method:'POST', headers:d.headers, body:d.body, redirect:'error', signal:AbortSignal.timeout(10000)}); await r.body?.cancel();
  if (r.status === 404 || r.status === 410) await base('abonnes?endpoint=eq.' + encodeURIComponent(a.endpoint), 'DELETE', undefined, 'return=minimal');
  if (!r.ok) console.error('notif', r.status); return r.ok;
}
const court = (s: string, n: number) => s.length > n ? s.slice(0, n - 1).trimEnd() + '…' : s;
// L'article du jour pour quelqu'un : le plus récent de ses sujets, jamais le même deux fois
function choisit(d: any, sujets: string[], dernier: string, reglages: any) {
  const S = SUJETS.filter(s => sujets.includes(s[0]));
  return ['tech','culture','sport'].filter(k => !(reglages.off || []).includes(k)).flatMap(k => (d[k] || []).map((x: any) => ({x, s:S.filter(s => s[3].includes(k) && (!s[4] || s[4].test(x.title + ' ' + x.link))).sort((a, b) => +!a[4] - +!b[4])[0]})))
    .filter(({x, s}) => s && x.link !== dernier && !(reglages.hidden || []).includes(x.link) && Date.now() - Date.parse(x.at) < 864e5).sort((a, b) => b.x.at.localeCompare(a.x.at))[0];
}
async function envoyer() {
  if (+new Date().toLocaleString('en-GB', {hour:'2-digit', hour12:false, timeZone:'Europe/Paris'}) !== 18) return {envoye:0};
  const pris = await base('notif_etat?id=eq.1&envoye=lt.' + new Date(Date.now() - 72e6).toISOString(), 'PATCH', {envoye:new Date().toISOString()}); if (!pris.length) return {envoye:0};
  const d = await journal(), reglages = (await base('config?id=eq.1&select=data'))[0]?.data || {}; let n = 0, apres = '';
  while (d) {
    const L = await base('abonnes?select=*&order=endpoint&limit=100' + (apres ? '&endpoint=gt.' + encodeURIComponent(apres) : '')); if (!L.length) break; apres = L.at(-1).endpoint;
    await Promise.all(L.map(async (a: any) => { try { const c = choisit(d, a.sujets, a.dernier, reglages); if (!c) return;
      if (await envoie(a, {titre:court(c.x.title, 140), texte:`${c.s![1]}, ${c.x.source}`, url:c.x.link})) { n++; await base('abonnes?endpoint=eq.' + encodeURIComponent(a.endpoint), 'PATCH', {dernier:c.x.link}, 'return=minimal'); } } catch (e) { console.error('notif', String(e)); } }));
  }
  return {envoye:n};
}
async function journal() { if (!last || Date.now() - Date.parse(last.at) > 6e5) await (running ??= refresh().finally(() => { running = null; })); return last; }
const rend = (d: unknown, status = 200) => new Response(JSON.stringify(d), {status, headers:{...CORS, 'Content-Type':'application/json; charset=utf-8', 'Cache-Control':'no-store'}});
async function demande(b: any) {
  if (b?.action === 'envoyer') return rend(await envoyer());
  const e = String(b?.endpoint || ''); if (e.length > 1000 || !permis(e)) return rend({erreur:'appareil'}, 400);
  const ici = 'abonnes?endpoint=eq.' + encodeURIComponent(e);
  if (b.action === 'retirer') { await base(ici, 'DELETE', undefined, 'return=minimal'); return rend({ok:true}); }
  if (b.action !== 'abonner') return rend({erreur:'action'}, 400);
  const sujets = SUJETS.map(s => s[0]).filter(s => Array.isArray(b.sujets) && b.sujets.includes(s)), p256dh = String(b.p256dh || ''), auth = String(b.auth || '');
  if (!sujets.length || !/^[\w-]{80,120}$/.test(p256dh) || !/^[\w-]{16,60}$/.test(auth)) return rend({erreur:'demande'}, 400);
  if ((await base(ici + '&select=endpoint')).length) { await base(ici, 'PATCH', {sujets, p256dh, auth}, 'return=minimal'); return rend({ok:true}); }
  if ((await base('abonnes?select=endpoint&limit=30&at=gt.' + new Date(Date.now() - 6e4).toISOString())).length >= 30) return rend({erreur:'trop'}, 429);
  const a = {endpoint:e, p256dh, auth, sujets}; await base('abonnes', 'POST', a, 'return=minimal');
  const ok = await envoie(a, {titre:'C’est activé !', texte:'Une notif par jour au maximum, sur un article de tes sujets.', url:''}); if (!ok) await base(ici, 'DELETE', undefined, 'return=minimal');
  return ok ? rend({ok:true}) : rend({erreur:'envoi'}, 502);
}
Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') return new Response('ok', {headers:CORS});
  try {
    if (req.method === 'POST') { const t = await req.text(); return t.length > 5000 ? rend({erreur:'demande'}, 413) : await demande(JSON.parse(t)); }
    if (new URL(req.url).searchParams.has('cle')) return rend({cle:(await mesCles()).publicKey});
  } catch (e) { console.error(String(e)); return rend({erreur:e instanceof SyntaxError ? 'demande' : 'serveur'}, e instanceof SyntaxError ? 400 : 500); }
  await journal();
  return new Response(JSON.stringify(last ?? {erreur:'flux'}), {status:last ? 200 : 502, headers:{...CORS, 'Content-Type':'application/json; charset=utf-8', 'Cache-Control':last ? 'public, max-age=120' : 'no-store'}});
});
