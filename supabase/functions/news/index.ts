// News du site : lit les flux publics quand quelqu'un ouvre la page, au plus une fois toutes les 10 minutes.
// Même format que journal.json. Gère aussi les notifs : un message prévient le propriétaire, une réponse prévient la personne qui a écrit.
const CORS = {'Access-Control-Allow-Origin':'*', 'Access-Control-Allow-Headers':'authorization, apikey, content-type', 'Access-Control-Allow-Methods':'GET, POST, OPTIONS'};
// Grandes news : la une des médias généralistes. Un sujet compte s'il est repris par plusieurs d'entre eux.
// L'ordre est celui de préférence pour l'article montré, en commençant par ceux en accès libre.
const UNE: [string, string][] = [['Franceinfo','https://www.francetvinfo.fr/titres.rss'],['France 24','https://www.france24.com/fr/rss'],['RFI','https://www.rfi.fr/fr/rss'],['20 Minutes','https://www.20minutes.fr/feeds/rss-une.xml'],['BFMTV','https://www.bfmtv.com/rss/news-24-7/'],['HuffPost','https://www.huffingtonpost.fr/rss/all_headline.xml'],['Ouest-France','https://www.ouest-france.fr/rss/une'],['Le Monde','https://www.lemonde.fr/rss/une.xml'],['Libération','https://www.liberation.fr/arc/outboundfeeds/rss-all/?outputType=xml'],['Le Figaro','https://www.lefigaro.fr/rss/figaro_actualites.xml']];
// Rubriques : des sources spécialisées, avec des articles plus pointus
const FEEDS: Record<string, [string, string][]> = {
  tech:[['Next','https://next.ink/feed/'],['Le Monde','https://www.lemonde.fr/pixels/rss_full.xml'],['Numerama','https://www.numerama.com/feed/'],['01net','https://www.01net.com/feed/'],['Usbek & Rica','https://usbeketrica.com/rss']],
  art:[['Beaux Arts','https://www.beauxarts.com/feed/'],['Le Journal des Arts','https://www.lejournaldesarts.fr/rss.xml'],['Connaissance des Arts','https://www.connaissancedesarts.com/feed/'],['The Art Newspaper','https://www.artnewspaper.fr/rss.xml'],['Fisheye','https://fisheyemagazine.fr/feed/'],['Le Monde','https://www.lemonde.fr/arts/rss_full.xml']],
  culture:[['Trois Couleurs','https://www.troiscouleurs.fr/feed/'],['Tsugi','https://www.tsugi.fr/feed/'],['Télérama','https://www.telerama.fr/rss/cinema.xml'],['Le Monde','https://www.lemonde.fr/cinema/rss_full.xml'],['Le Monde','https://www.lemonde.fr/livres/rss_full.xml']],
  sport:[['L’Équipe','https://dwh.lequipe.fr/api/edito/rss?path=/'],['RMC Sport','https://rmcsport.bfmtv.com/rss/fil-sport/'],['So Foot','https://www.sofoot.com/rss']]};
const DIRECT = /en direct|^direct\b/i;
const SKIP = /promo|bon plan|soldes|black friday|code réduction|\d\s?€|quelle heure et sur quelle cha[iî]ne|comment (voir|regarder)|où regarder|diffusion tv|^vid[ée]o\b|en images|horoscope|aspirateur|calendrier de l.avent|on regarde quoi|mots croisés|à gagner|quiz|anecdotes|faut acheter|moins ch[eè]re?\b|en baisse|meilleurs? prix|id[ée]es? cadeaux?|coups de cœur|brèves critiques|\(\d+\/\d+\)/i;
const NAMED: Record<string, string> = {amp:'&', lt:'<', gt:'>', quot:'"', apos:"'", nbsp:' ', laquo:'«', raquo:'»', rsquo:'’', lsquo:'‘', ldquo:'“', rdquo:'”', hellip:'…', ndash:'–', mdash:'—', eacute:'é', egrave:'è', agrave:'à', ccedil:'ç'};
const decode = (s: string) => s.replace(/&(#x[\da-f]+|#\d+|\w+);/gi, (m, e) => { if (e[0] !== '#') return NAMED[e] ?? m; const n = /^#x/i.test(e) ? parseInt(e.slice(2), 16) : +e.slice(1); return n > 0 && n < 0x110000 ? String.fromCodePoint(n) : m; });
const field = (item: string, name: string) => { const v = item.match(new RegExp(`<${name}(?:\\s[^>]*)?>([\\s\\S]*?)</${name}>`))?.[1] ?? '', c = v.match(/^\s*<!\[CDATA\[([\s\S]*?)\]\]>\s*$/); return c ? c[1] : decode(v); };

async function read([source, url]: [string, string]) {
  try {
    const r = await fetch(url, {headers:{'User-Agent':'Mozilla/5.0 (compatible; journal-rss/1.0)'}, signal:AbortSignal.timeout(8000)});
    if (!r.ok) throw new Error('HTTP ' + r.status);
    const xml = await r.text(), out: any[] = [];
    for (const [, item] of xml.matchAll(/<item[\s>]([\s\S]*?)<\/item>/g)) {
      const title = decode(field(item, 'title')).replace(/[\u{1F000}-\u{1FAFF}\u2600-\u27BF\u2300-\u23FF\uFE0F\u200D]/gu, '').replace(/\s+/g, ' ').trim().replace(/ (?=[?!:;»])|(?<=«) /g, '\u00a0');
      const link = field(item, 'link').trim(), at = Date.parse(field(item, 'pubDate'));
      if (title && link.startsWith('https://') && !SKIP.test(title) && !/\/video\//i.test(link) && Date.now() - at < 7 * 864e5) out.push({title, link, source, at:new Date(at).toISOString()});
    }
    return out.slice(0, 40);
  } catch (e) { console.error(source, String(e)); return []; }
}
let last: any = null, running: Promise<any> | null = null;
// Mots importants d'un titre, sans accents ni terminaisons, pour reconnaître un même sujet
const VIDES = new Set('avec avoir dans pour cette comme plus sans leur leurs elle elles nous vous sont etre fait faire apres avant entre depuis contre selon toute toutes tous tout quand quoi dont mais aussi encore moins tres deux trois quatre cinq annee annees jours jour heures mois semaine france francais francaise paris monde direct mort morts mortes decede ancien ancienne nouveau nouvelle nouveaux nouvelles premier premiere derniere dernier grand grande pourquoi comment faut peut veut va vont ses son sur une des les ces aux est pas que qui quel quelle video photos noel reveillon veille homme femme hommes femmes personnes enfants victimes pays ville president ministre gouvernement'.split(' '));
const mots = (s: string) => new Set(s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/œ/g, 'oe').toLowerCase().split(/[^a-z]+/).filter(m => m.length > 3 && !VIDES.has(m)).map(m => m.slice(0, 7)));
const communs = (a: Set<string>, b: Set<string>) => { let n = 0; for (const m of a) if (b.has(m)) n++; return n; };
// Regroupe les titres qui parlent du même sujet : au moins deux mots importants en commun avec le premier, ou trois avec un autre
function sujetsDe(L: any[]) {
  const G: any[][] = [];
  for (const x of L) { x.m = mots(x.title); const g = G.find(g => communs(g[0].m, x.m) > 1 || g.some(y => communs(y.m, x.m) > 2)); if (g) g.push(x); else G.push([x]); }
  return G;
}
const net = ({title, link, source, at}: any) => ({title, link, source, at});
function grandes(listes: any[][]) {
  const L = listes.flatMap(l => l.map((x, i) => ({...x, rang:i}))).filter(x => Date.now() - Date.parse(x.at) < 1296e5).sort((a, b) => a.rang - b.rang), ordre = UNE.map(u => u[0]);
  const T = sujetsDe(L).map(g => { const s = new Set(g.map(x => x.source)).size, tete = Math.min(...g.map(x => x.rang)), neuf = Math.max(...g.map(x => Date.parse(x.at)));
    // Le titre le plus représentatif : celui qui partage le plus de mots avec les autres
    const c = g.filter(x => !DIRECT.test(x.title)).map(x => ({x, n:g.reduce((n, y) => n + Math.min(3, communs(x.m, y.m)), 0) / g.length - (/^[«"“]/.test(x.title) ? 1 : 0) - (x.title.length > 130 ? .5 : 0) - ordre.indexOf(x.source) * .08})).sort((a, b) => b.n - a.n)[0]?.x;
    return {c, s, note:s * 3 - tete * .15 - (Date.now() - neuf) / 36e5 * .15}; })
    .filter(g => g.c && g.s > 1).sort((a, b) => b.note - a.note), forts = T.filter(g => g.s > 2);
  // Au moins trois médias, sauf les jours calmes
  return (forts.length > 8 ? forts : T).slice(0, 14).map(g => ({...net(g.c), medias:g.s}));
}
async function refresh() {
  const data: any = {at:new Date().toISOString()};
  await Promise.all([Promise.all(UNE.map(read)).then(l => { data.une = grandes(l); }), ...Object.entries(FEEDS).map(async ([k, feeds]) => {
    const l = (await Promise.all(feeds.map(read))).map(x => x.filter((y: any) => !DIRECT.test(y.title)).sort((a: any, b: any) => b.at.localeCompare(a.at)).slice(0, 14));
    // Une source après l'autre, et un seul article par sujet
    const L = Array.from({length:14}, (_, i) => i).flatMap(i => l.flatMap(x => x[i] ? [x[i]] : [])).filter((x: any, i: number, a: any[]) => a.findIndex(y => y.link === x.link) === i);
    data[k] = sujetsDe(L).map(g => net(g[0])).slice(0, 30); })]);
  if (Object.keys(FEEDS).some(k => data[k].length)) last = data;
  return last;
}
const KEY = 'sb_publishable_fylhiTNrsYp5whj8LDD3Sg_Q9lE_kII', UUID = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;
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
  if (r.status === 404 || r.status === 410) await base('appareils?endpoint=eq.' + encodeURIComponent(a.endpoint), 'DELETE', undefined, 'return=minimal');
  if (!r.ok) console.error('notif', r.status); return r.ok;
}
const court = (s: string, n: number) => s.length > n ? s.slice(0, n - 1).trimEnd() + '…' : s;
// Un nouveau message : prévient le propriétaire, ou la personne à qui il répond. Le texte n'est jamais dans la notif.
// Appelée par la base à chaque message. Un message n'est annoncé qu'une fois, même si l'appel est rejoué.
async function annonce(id: number) {
  const m = (await base(`messages?id=eq.${id}&notifie=is.false&select=me,thread_id`, 'PATCH', {notifie:true}))[0]; if (!m) return {envoye:0};
  const L = await base('appareils?select=*&limit=20&' + (m.me ? 'fil=eq.' + m.thread_id : 'proprio=is.true')); if (!L.length) return {envoye:0};
  const nom = m.me ? '' : (await base('threads?select=name&id=eq.' + m.thread_id))[0]?.name || 'Quelqu’un';
  const R = await Promise.all(L.map((a: any) => envoie(a, m.me ? {titre:'Tu as une réponse', texte:'Touche pour la lire.', page:a.page} : {titre:'Nouveau message', texte:court(nom, 60) + ' t’a écrit.', fil:m.thread_id}).catch(e => { console.error('notif', String(e)); return false; })));
  return {envoye:R.filter(Boolean).length};
}
// Vrai propriétaire : les règles de la base ne montrent cette table qu'à lui
async function proprietaire(req: Request) {
  const t = req.headers.get('authorization') || ''; if (!/^Bearer [\w-]+\.[\w-]+\.[\w-]+$/.test(t)) return false;
  const r = await fetch(API + '/rest/v1/stats?select=id', {headers:{apikey:KEY, Authorization:t}}); return r.ok && (await r.json()).length === 1;
}
async function journal() { if (!last || Date.now() - Date.parse(last.at) > 6e5) await (running ??= refresh().finally(() => { running = null; })); return last; }
const rend = (d: unknown, status = 200) => new Response(JSON.stringify(d), {status, headers:{...CORS, 'Content-Type':'application/json; charset=utf-8', 'Cache-Control':'no-store'}});
async function demande(b: any, req: Request) {
  if (b?.action === 'message') return Number.isSafeInteger(b.id) && b.id > 0 ? rend(await annonce(b.id)) : rend({erreur:'demande'}, 400);
  const e = String(b?.endpoint || ''); if (e.length > 1000 || !permis(e)) return rend({erreur:'appareil'}, 400);
  const ici = 'appareils?endpoint=eq.' + encodeURIComponent(e);
  if (b.action === 'retirer') { await base(ici, 'DELETE', undefined, 'return=minimal'); return rend({ok:true}); }
  if (b.action !== 'abonner') return rend({erreur:'action'}, 400);
  const p256dh = String(b.p256dh || ''), auth = String(b.auth || ''), proprio = b.proprio === true, fil = proprio ? null : String(b.fil || ''), page = ['journal','soiree'].includes(b.page) ? b.page : '';
  if (!/^[\w-]{80,120}$/.test(p256dh) || !/^[\w-]{16,60}$/.test(auth) || (!proprio && !UUID.test(fil!))) return rend({erreur:'demande'}, 400);
  if (proprio ? !(await proprietaire(req)) : !(await base('threads?select=id&id=eq.' + fil)).length) return rend({erreur:'refus'}, 403);
  const a = {endpoint:e, p256dh, auth, proprio, fil, page};
  if ((await base(ici + '&select=endpoint')).length) { await base(ici, 'PATCH', a, 'return=minimal'); return rend({ok:true}); }
  if (!proprio && ((await base('appareils?select=endpoint&limit=5&fil=eq.' + fil)).length >= 5 || (await base('appareils?select=endpoint&limit=30&at=gt.' + new Date(Date.now() - 6e4).toISOString())).length >= 30)) return rend({erreur:'trop'}, 429);
  await base('appareils', 'POST', a, 'return=minimal');
  const ok = await envoie(a, {titre:'C’est activé !', texte:proprio ? 'Tu recevras une notif à chaque message.' : 'Tu recevras une notif à chaque réponse.', page}).catch(() => false); if (!ok) await base(ici, 'DELETE', undefined, 'return=minimal');
  return ok ? rend({ok:true}) : rend({erreur:'envoi'}, 502);
}
// Fiche d'installation pour iPhone : l'appli y garde sa propre mémoire, sans celle de Safari. L'adresse de départ lui passe donc la conversation.
// Après le #, l'identifiant n'est jamais envoyé à l'hébergeur du site.
function fiche(q: string, fil: string) {
  const s = q === 'soiree', c = s ? '#0b0b0b' : '#ffffff';
  return {id:s ? 'soiree' : 'journal', name:s ? '! Soirée' : '!', short_name:s ? '! Soirée' : '!', lang:'fr', start_url:SITE + (s ? '?soiree' : '?journal') + (UUID.test(fil) ? '#fil=' + fil : ''), scope:SITE, display:'standalone', background_color:c, theme_color:'#0b0b0b', icons:[{src:SITE + (s ? 'appli/soiree.png' : 'appli/journal.png'), sizes:'512x512', type:'image/png'}]};
}
Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') return new Response('ok', {headers:CORS});
  try {
    if (req.method === 'POST') { const t = await req.text(); return t.length > 5000 ? rend({erreur:'demande'}, 413) : await demande(JSON.parse(t), req); }
    const q = new URL(req.url).searchParams; if (q.has('fiche')) return rend(fiche(q.get('fiche')!, q.get('fil') || ''));
    if (q.has('cle')) return rend({cle:(await mesCles()).publicKey});
  } catch (e) { console.error(String(e)); return rend({erreur:e instanceof SyntaxError ? 'demande' : 'serveur'}, e instanceof SyntaxError ? 400 : 500); }
  await journal();
  return new Response(JSON.stringify(last ?? {erreur:'flux'}), {status:last ? 200 : 502, headers:{...CORS, 'Content-Type':'application/json; charset=utf-8', 'Cache-Control':last ? 'public, max-age=120' : 'no-store'}});
});
