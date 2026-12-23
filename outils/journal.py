"""Prépare l'édition du jour : titres, sources et liens des flux publics, dans le fichier donné.

Usage : python outils/journal.py chemin/journal.json"""
import concurrent.futures as cf, datetime as dt, email.utils, html, json, pathlib, re, sys, urllib.request
import xml.etree.ElementTree as ET
FEEDS = {
    'tech': [('Next', 'https://next.ink/feed/'), ('Le Monde', 'https://www.lemonde.fr/pixels/rss_full.xml'), ('Numerama', 'https://www.numerama.com/feed/')],
    'culture': [('Le Monde', 'https://www.lemonde.fr/culture/rss_full.xml'), ('Beaux Arts', 'https://www.beauxarts.com/feed/'), ('Connaissance des Arts', 'https://www.connaissancedesarts.com/feed/')],
    'sport': [('L’Équipe', 'https://dwh.lequipe.fr/api/edito/rss?path=/'), ('RMC Sport', 'https://rmcsport.bfmtv.com/rss/fil-sport/'), ('20 Minutes', 'https://www.20minutes.fr/feeds/rss-sport.xml')]}
SKIP = re.compile(r'promo|bon plan|soldes|black friday|code réduction|\d\s?€|en direct', re.I)
NOW = dt.datetime.now(dt.timezone.utc)

def read(feed):
    name, url = feed
    try:
        req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0 (compatible; journal-rss/1.0)'})
        root = ET.fromstring(urllib.request.urlopen(req, timeout=12).read(5_000_000))
    except Exception as e:
        print(f'{name} : flux ignoré ({type(e).__name__})'); return []
    out = []
    for it in root.iter('item'):
        title = re.sub(r'\s+', ' ', html.unescape(it.findtext('title') or '')).strip()
        title = re.sub(r'[\U0001F000-\U0001FAFF\u2600-\u27BF\u2300-\u23FF\uFE0F\u200D]', '', title).strip()
        title = re.sub(r' (?=[?!:;»])|(?<=«) ', '\u00a0', title)
        link = (it.findtext('link') or '').strip()
        try: when = email.utils.parsedate_to_datetime(it.findtext('pubDate'))
        except Exception: continue
        if when.tzinfo is None: when = when.replace(tzinfo=dt.timezone.utc)
        if title and link.startswith('https://') and not SKIP.search(title) and NOW - when < dt.timedelta(days=7):
            out.append({'title': title, 'link': link, 'source': name, 'at': when.isoformat()})
    return sorted(out, key=lambda a: a['at'], reverse=True)[:5]

data = {'at': NOW.isoformat()}
with cf.ThreadPoolExecutor(6) as ex:
    for section, feeds in FEEDS.items():
        lists = list(ex.map(read, feeds))
        # Une source après l'autre, pour varier
        data[section] = [l[i] for i in range(5) for l in lists if i < len(l)][:12]
if not data['tech'] and not data['culture'] and not data['sport']: raise SystemExit('Aucun flux disponible : édition précédente conservée.')
out = pathlib.Path(sys.argv[1]); tmp = out.with_suffix('.tmp')
tmp.write_text(json.dumps(data, ensure_ascii=False, indent=1), encoding='utf-8'); tmp.replace(out)
print({k: len(v) for k, v in data.items() if k != 'at'})
