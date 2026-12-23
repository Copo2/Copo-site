// News du site : lit les flux publics quand quelqu'un ouvre la page, au plus une fois toutes les 10 minutes.
// Même format que journal.json. Gère aussi les notifs : inscription d'un visiteur et envoi du jour, une seule fois, à 18 h.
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
const SUJETS: [string, string, string, string[], RegExp | null][] = [
  ['une','Les grandes news','À la une',['une'],null],
  ['tech','Toute la tech','Tech',['tech'],null],
  ['ia','IA','Tech',['tech'],/\bia\b|openai|chatgpt|\bgpt\b|\bclaude\b|anthropic|gemini|mistral|\bllm\b|intelligence artificielle/i],
  ['cyber','Cybersécurité','Tech',['tech'],/cyber|pirat|\bhack|faille|fuite de donn|surveillance|mots? de passe|vie priv[ée]e|adresses? ip\b/i],
  ['jeux','Jeux vidéo','Tech',['tech','culture'],/jeux?[ -]vid|gaming|playstation|\bps[56]\b|xbox|nintendo|\bsteam\b|\bgta\b/i],
  ['mobile','Smartphones','Tech',['tech'],/iphone|android|smartphone|samsung|\bapple\b|whatsapp|instagram|tiktok/i],
  ['espace','Espace','Tech',['tech','culture'],/\bespace\b|spatial|fus[ée]e|spacex|\bnasa\b|satellite|\blune\b|plan[èe]te|ariane|astro/i],
  ['auto','Voitures','Tech',['tech'],/tesla|voiture|\bautomobile|v[ée]hicule|\bborne/i],
  ['culture','Toute la culture','Culture',['culture','art'],null],
  ['art','Tout l’art','Culture',['art'],null],
  ['cinema','Cinéma et séries','Culture',['tech','culture','art'],/\bfilm|cin[ée]ma|\bs[ée]ries?\b|netflix|hollywood|\bacteur|\bactrice|r[ée]alisat|tournage/i],
  ['musique','Musique','Culture',['culture'],/musique|musical|concert|\balbum|chant(eur|euse|son)|\brap\b|op[ée]ra/i],
  ['expo','Expos et musées','Culture',['culture','art'],/\bexpo|mus[ée]e|louvre|galerie|peint(re|ure)|sculpt|ench[èe]re/i],
  ['livre','Livres et BD','Culture',['culture','art'],/\blivre|\broman\b|litt[ée]ra|[ée]crivain|\bbd\b|manga|goncourt/i],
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
// L'article du jour pour quelqu'un, jamais le même deux fois
function choisit(d: any, sujets: string[], dernier: string, reglages: any) {
  const S = SUJETS.filter(s => sujets.includes(s[0]));
  const L = ['une','tech','art','culture','sport'].filter(k => !(reglages.off || []).includes(k)).flatMap(k => (d[k] || []).map((x: any) => ({x, s:S.filter(s => s[3].includes(k) && (!s[4] || s[4].test(x.title + ' ' + x.link))).sort((a, b) => +!a[4] - +!b[4])[0]})))
    .filter(({x, s}) => s && x.link !== dernier && !(reglages.hidden || []).includes(x.link) && Date.now() - Date.parse(x.at) < 864e5).sort((a, b) => b.x.at.localeCompare(a.x.at));
  // Un jour sur deux la plus grande news du moment, l'autre jour ses autres sujets
  const une = d.une?.map((x: any) => L.find(l => l.s![0] === 'une' && l.x.link === x.link)).find(Boolean), reste = L.find(l => l.s![0] !== 'une');
  return Math.floor(Date.now() / 864e5) % 2 ? une ?? reste : reste ?? une;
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
