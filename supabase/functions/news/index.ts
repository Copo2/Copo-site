// News du site : lit les flux publics quand quelqu'un ouvre la page, au plus une fois toutes les 10 minutes.
// Aucune donnée de visiteur, aucune clé. Même format que journal.json.
const CORS = {'Access-Control-Allow-Origin':'*', 'Access-Control-Allow-Headers':'authorization, apikey, content-type', 'Access-Control-Allow-Methods':'GET, OPTIONS'};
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
Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') return new Response('ok', {headers:CORS});
  if (!last || Date.now() - Date.parse(last.at) > 6e5) await (running ??= refresh().finally(() => { running = null; }));
  return new Response(JSON.stringify(last ?? {erreur:'flux'}), {status:last ? 200 : 502, headers:{...CORS, 'Content-Type':'application/json; charset=utf-8', 'Cache-Control':last ? 'public, max-age=120' : 'no-store'}});
});
