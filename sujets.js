// Sujets au choix du visiteur : clé, nom, groupe, rubriques où chercher, mots dans le titre ou le lien.
// La fonction « news » contient la même liste pour choisir les notifs.
const SUJETS = [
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
const parle = (x, k, s) => s[3].includes(k) && (!s[4] || s[4].test(x.title + ' ' + x.link));
