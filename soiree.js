// Cartes du Quizz en mode soirée. Une ligne = une carte. Pour en ajouter : une ligne de plus à la fin d'une liste.
const lignes = t => t.trim().split('\n');
const SOIREE = {
jamais: lignes(`
couché avec quelqu’un dont j’ai oublié le prénom
embrassé quelqu’un présent dans cette pièce
envoyé un message chaud à la mauvaise personne
envoyé un nude
couché avec un ou une collègue
fantasmé sur quelqu’un ici
fait semblant d’avoir un orgasme
recouché avec mon ex en jurant que c’était fini
trompé quelqu’un
été la personne avec qui on trompe
couché le premier soir
quitté quelqu’un par message
fouillé le téléphone de la personne avec qui je sortais
fait l’amour dans une voiture
fait l’amour dehors
été surpris en pleine action
eu un plan à trois
eu envie d’un plan à trois avec des gens d’ici
embrassé deux personnes différentes le même soir
embrassé le ou la meilleure amie de mon ex
couché avec quelqu’un pour me venger
menti sur mon nombre de conquêtes
compté mes conquêtes dans une note de téléphone
utilisé un sextoy
eu un sexfriend qui voulait plus
voulu plus avec un sexfriend
fait l’amour chez mes parents pendant qu’ils étaient là
fait l’amour au bureau
matché avec quelqu’un de ma famille, même éloignée
matché avec un ou une collègue
ghosté quelqu’un après avoir couché avec
simulé une urgence pour quitter un date
fait un date uniquement pour le repas
eu deux dates le même jour
stalké l’ex de mon ex
liké par erreur une photo vieille de trois ans
pleuré pendant ou juste après l’amour
rigolé au pire moment au lit
crié le mauvais prénom
pensé à quelqu’un d’autre pendant l’amour
regardé un porno au travail
fait un strip-tease
été menotté ou attaché
filmé ou été filmé dans l’intimité
joué au strip-poker
dormi à côté de quelqu’un en regrettant tout
fait la marche de la honte
menti pour éviter de coucher
eu un crush sur le ou la partenaire d’un ami
avoué des sentiments ivre et tout nié le lendemain
été amoureux de quelqu’un d’ici
vomi chez quelqu’un sans le dire
vomi dans un taxi ou un VTC
vomi sur quelqu’un
eu un trou noir complet
appelé mon ex ivre
appelé mon boss ivre
été viré d’un bar ou d’une boîte
dormi dans un lieu public après une soirée
perdu mes chaussures en soirée
raconté le secret de quelqu’un d’ici
menti à quelqu’un d’ici cette semaine
critiqué quelqu’un d’ici dans son dos
fait une capture d’écran d’une conversation pour me moquer
revendu un cadeau offert par quelqu’un d’ici
volé quelque chose dans un bar
volé quelque chose en soirée chez quelqu’un
fait pipi dans une piscine
fait pipi dans une douche qui n’était pas la mienne
fait pipi dans un lavabo
pété en accusant quelqu’un d’autre
porté le même sous-vêtement trois jours de suite
été au travail sans avoir dormi
été au travail encore ivre
simulé une maladie pour ne pas aller bosser
postulé ailleurs depuis mon bureau
pleuré aux toilettes du travail
menti sur mon CV
triché à un examen
couché avec quelqu’un de dix ans de plus ou de moins que moi, adulte bien sûr
embrassé quelqu’un du même sexe
embrassé quelqu’un pour gagner un pari
eu un crush sur un ou une prof
flirté pour ne pas payer mon verre
donné un faux numéro
donné un faux prénom toute une soirée
fait croire que j’étais célibataire
fait croire que j’étais en couple
mis un râteau et regretté
pris un râteau devant tout le monde
bloqué puis débloqué quelqu’un dix fois
créé un faux compte pour espionner quelqu’un
lu un message sans répondre à quelqu’un d’ici, exprès
menti à mes parents sur l’endroit où j’étais ce mois-ci
été surpris nu par mes parents
surpris mes parents
googlé un symptôme gênant
oublié l’anniversaire de la personne avec qui j’étais
rompu juste avant un anniversaire ou Noël
gardé un vêtement d’un ex, et je le porte encore
relu de vieilles conversations avec un ex ce mois-ci
dit « je t’aime » sans le penser
dit « je t’aime » au bout d’une semaine
eu envie de partir de cette soirée
fait un rêve chaud sur quelqu’un d’ici
noté le physique de quelqu’un d’ici avec un ami
été jaloux du couple de quelqu’un d’ici
couché avec quelqu’un que mes amis détestent
caché une relation à mes amis
`),
qui: lignes(`
a le plus de secrets
a envoyé le message le plus gênant de sa vie cette année
finirait dans une téléréalité
coucherait avec son ex ce soir
a le nombre de conquêtes le plus surprenant
est le plus chaud au lit, à votre avis
ment le mieux
finira la soirée dans les bras de quelqu’un
finira la soirée la tête dans les toilettes
a l’historique de recherche le plus inquiétant
tromperait sans jamais se faire prendre
est secrètement amoureux de quelqu’un ici
survivrait le moins longtemps en prison
ferait un compte coquin pour l’argent
est le plus radin
a le pire goût en matière d’ex
va se marier en premier
va divorcer en premier
pourrait rejoindre une secte
pourrait créer une secte
drague le plus mal
drague sans s’en rendre compte
a le plus gros ego
répond le plus mal aux messages
se fait le plus de films après un premier date
dirait oui à un plan à trois
serait le pire coloc
stalke le plus sur Instagram
a déjà parlé dans le dos de quelqu’un ici
vendrait un ami pour un million
pleure le plus facilement une fois ivre
devient le plus tactile après deux verres
est capable de coucher avec son boss
a le jardin secret le plus sombre
oublierait son enfant au supermarché
ferait la pire célébrité
finira riche et insupportable
a la pire haleine le matin, au hasard
se vante le plus pour rien
ferait le meilleur gigolo ou la meilleure escort
serait le premier mort dans un film d’horreur
trahirait le groupe en premier
a le plus besoin d’un date
a mis le plus de râteaux
a pris le plus de râteaux
garde des photos de ses ex
fait semblant d’aller bien ce soir
a le rire le plus gênant
passera une nuit au poste
est le meilleur coup, d’après sa réputation
`),
prefere: lignes(`
que tes parents lisent tous tes messages|que ton boss voie toutes tes photos
ne plus jamais embrasser|ne plus jamais faire l’amour
recoucher avec ton pire ex|coucher avec l’ex de ton meilleur ami
que ton ex épouse ton pote|que ton ex devienne ton boss
savoir quand tu vas mourir|savoir comment
faire l’amour lumière allumée devant un miroir|dans le noir complet sans un mot
être trompé et ne jamais le savoir|tromper et devoir l’avouer
un an sans sexe|un an sans téléphone
que ton historique soit public|que tes notes vocales soient publiques
crier le mauvais prénom|entendre un mauvais prénom
sortir avec quelqu’un de très beau et ennuyeux|quelqu’un de moche et hilarant
embrasser la personne à ta gauche|la personne à ta droite
coucher avec quelqu’un d’ici|ne plus jamais coucher avec personne
tout savoir de ce qu’on dit de toi|ne jamais rien savoir
avoir le hoquet à chaque date|roter à chaque premier baiser
faire l’amour comme un lapin|comme un paresseux
sentir l’ail à vie|sentir la bière à vie
que tes amis notent tes performances|que tes ex les notent
vivre avec ta belle-famille|vivre avec ton ex
lire les pensées de tout le monde|que tout le monde lise les tiennes
être célèbre pour une sextape|être célèbre pour un énorme bide à la télé
un plan à trois avec deux inconnus|avec deux amis
ne jamais trouver l’amour|le trouver et le perdre
avouer ton plus gros mensonge ici|appeler ton ex maintenant
passer une nuit en cellule|passer une nuit avec ton boss dans un ascenseur
être toujours en avance d’une heure|toujours en retard d’une heure
avoir une excellente vie sexuelle et zéro amour|un grand amour et zéro sexe
finir la soirée nu dans la rue|finir la soirée en pleurs au téléphone avec ta mère
porter les sous-vêtements de ton voisin|manger ce qu’il a dans sa poche
ne plus boire une goutte|ne plus jamais manger de fromage
`),
defi: lignes(`
Montre la dernière photo de ta galerie.
Lis à voix haute ton dernier message envoyé.
Laisse la personne à ta droite écrire ta prochaine story. Tu valides avant de publier.
Raconte ton pire date en 30 secondes.
Raconte ta pire honte au lit, sans donner de nom.
Dis à chaque personne ici ce que tu as pensé d’elle la première fois.
Imite quelqu’un d’ici jusqu’à ce qu’on trouve qui.
Fais ton meilleur gémissement. Le groupe note sur 10.
Drague la personne en face de toi pendant 30 secondes, sans rire.
Fais une déclaration d’amour à un objet de la pièce.
Montre ton temps d’écran d’hier.
Donne ton nombre de conquêtes, ou invente-le. Le groupe vote : vrai ou faux.
Fais un défilé jusqu’à la porte et reviens.
Raconte un fantasme avouable. Le groupe décide s’il l’est vraiment.
Lis ta dernière recherche Google.
Envoie « tu me manques » à un ami. Explique-lui demain.
Échange un vêtement avec quelqu’un qui est d’accord.
Donne trois qualités et un défaut à la personne à ta gauche.
Chante le refrain de la dernière chanson que tu as écoutée.
Parle avec un accent jusqu’à ton prochain tour.
Dis qui, ici, tu emmènerais sur une île déserte, et qui tu laisserais sur le quai.
Raconte la chose la plus bête que tu aies faite par amour.
Tiens la planche pendant que le groupe te pose trois questions gênantes.
Fais un compliment très chaud à quelqu’un. Interdit de rire.
Montre ta photo la plus moche. Le groupe élit la pire de la soirée.
Dis deux vérités et un mensonge sur ta vie amoureuse.
Laisse le groupe choisir ta photo de profil pendant une heure.
Raconte ton premier baiser, avec les détails ridicules.
Danse 20 secondes sans musique.
Appelle quelqu’un et chante-lui joyeux anniversaire, même si ce n’est pas le jour.
Avoue la dernière fois que tu as menti à quelqu’un d’ici.
Fais un massage des épaules de 30 secondes à quelqu’un qui en veut un.
Le groupe te pose une question. Interdit de mentir.
Présente la personne à ta droite comme sur une appli de rencontre.
Lis ton dernier échange avec ta mère comme une scène de film érotique.
Désigne la personne avec la vie amoureuse la plus chaotique, et justifie.
Mime ta dernière nuit. Le groupe doit deviner.
Donne ton pire surnom d’amoureux, reçu ou donné.
Tais-toi jusqu’à ton prochain tour. Chaque mot te coûte une gorgée.
Invente une règle qui vaut pour tout le monde pendant dix minutes.
`),
niche: lignes(`
Comment s’appelle le petit bout rigide d’un lacet ?|Un ferret|Un œillet|Un rivet
Comment s’appelle l’odeur de la pluie sur la terre sèche ?|Le pétrichor|L’humus|Le géosmos
Comment appelle-t-on l’espace entre les deux sourcils ?|La glabelle|Le philtrum|La lunule
Comment appelle-t-on le petit creux entre le nez et la bouche ?|Le philtrum|La glabelle|Le tragus
Quel est le nom savant du signe # ?|Octothorpe|Esperluette|Obèle
Quel est le nom français du signe & ?|L’esperluette|Le tilde|La perluche
Comment s’appelle, en anglais, le point sur le i ?|Tittle|Dottle|Pinhead
Quel est le nom du cri réutilisé dans des centaines de films ?|Le cri Wilhelm|Le cri Howard|Le cri Munch
Quel groupe a joué l’« Amen break », l’un des samples les plus utilisés au monde ?|The Winstons|The Meters|The JB’s
Quel artiste se cache derrière Aphex Twin ?|Richard D. James|Kieran Hebden|Thom Yorke
Quel est le vrai nom du rappeur MF DOOM ?|Daniel Dumile|Nasir Jones|Dennis Coles
Qui a chanté le titre samplé dans « One More Time » de Daft Punk ?|Eddie Johns|Edwin Birdsong|Cerrone
Qui a créé la police Comic Sans ?|Vincent Connare|Max Miedinger|Adrian Frutiger
Dans quel pays la police Helvetica est-elle née ?|La Suisse|L’Allemagne|La Suède
Comment s’appelait Google à ses tout débuts ?|BackRub|PageOne|Googlr
Quel était le premier nom de Pepsi ?|Brad’s Drink|Peps-Up|Carolina Cola
Quel était le premier nom de Nike ?|Blue Ribbon Sports|Swoosh Inc.|Oregon Runners
Que vendait Nintendo à sa création en 1889 ?|Des cartes à jouer|Du thé|Des jouets en bois
Que fabriquait Ferruccio Lamborghini avant les voitures ?|Des tracteurs|Des réfrigérateurs|Des avions
Comment appelle-t-on le fait de rendre célèbre ce qu’on veut cacher ?|L’effet Streisand|L’effet Barnum|L’effet Mandela
Quel effet fait croire qu’un horoscope parle vraiment de nous ?|L’effet Barnum|L’effet Zeigarnik|L’effet Veblen
Quel effet nous fait mieux retenir une tâche inachevée ?|L’effet Zeigarnik|L’effet Barnum|L’effet Dunning-Kruger
Comment appelle-t-on un bien plus désiré quand son prix monte ?|Un bien Veblen|Un bien Giffard|Un bien Pareto
Quel fromage sarde est servi avec des asticots vivants ?|Le casu marzu|Le pecorino nero|Le caciocavallo
Quel est l’ingrédient du hákarl islandais ?|Du requin fermenté|Du phoque fumé|Du macareux séché
De quel pays vient le surströmming, le hareng qui pue ?|La Suède|La Norvège|La Finlande
Quelle sauce de poisson les Romains mettaient-ils partout ?|Le garum|Le defrutum|Le posca
Quel animal « produit » le café kopi luwak ?|La civette|Le singe|La chèvre
Quel chimiste japonais a identifié l’umami ?|Kikunae Ikeda|Hideki Yukawa|Momofuku Ando
Qui a inventé les nouilles instantanées ?|Momofuku Ando|Kikunae Ikeda|Jiro Ono
Quel trio compose un Negroni ?|Gin, vermouth rouge, Campari|Vodka, vermouth, Aperol|Gin, tonic, Campari
Comment s’appelle la cage de métal d’un bouchon de champagne ?|Le muselet|Le collier|La capsuline
Combien de bouteilles contient un nabuchodonosor ?|20|12|8
Quelle est la capitale du Bhoutan ?|Thimphou|Katmandou|Paro
Quelle est la capitale du Kirghizistan ?|Bichkek|Douchanbé|Tachkent
Quelle est la capitale du Suriname ?|Paramaribo|Georgetown|Cayenne
Quelle est la capitale du Vanuatu ?|Port-Vila|Suva|Honiara
Quelle est la capitale de l’Érythrée ?|Asmara|Djibouti|Addis-Abeba
Quelle est la capitale du Turkménistan ?|Achgabat|Bakou|Samarcande
Quel pays s’appelait la Haute-Volta ?|Le Burkina Faso|Le Mali|Le Niger
Quel pays s’appelait le Dahomey ?|Le Bénin|Le Togo|Le Ghana
Quelle ville s’appelait Batavia ?|Jakarta|Manille|Singapour
Quel est le nom du village français d’une seule lettre ?|Y|O|A
Comment s’appellent les habitants de Fontainebleau ?|Les Bellifontains|Les Fontainebleaudiens|Les Fontenois
Comment s’appellent les habitants de Pont-à-Mousson ?|Les Mussipontains|Les Moussons|Les Pontamoussois
Comment s’appellent les habitants de Saint-Dié-des-Vosges ?|Les Déodatiens|Les Dyonisiens|Les Vosgéens
Comment s’appellent les habitants d’Évreux ?|Les Ébroïciens|Les Évroviens|Les Eurois
Comment s’appellent les habitants de Cahors ?|Les Cadurciens|Les Cahorsins du Lot|Les Quercynois
Quel est le vrai nom de Stendhal ?|Henri Beyle|Julien Sorel|François Arouet
Sous quel nom Romain Gary a-t-il gagné un second Goncourt ?|Émile Ajar|Fosco Sinibaldi|Paul Pavlowitch
Qui se cachait derrière George Sand ?|Aurore Dupin|Colette Willy|Marie d’Agoult
Qui a écrit un roman entier sans la lettre E ?|Georges Perec|Raymond Queneau|Boris Vian
Qui a peint « Le Jardin des délices » ?|Jérôme Bosch|Pieter Bruegel|Jan van Eyck
Qui a peint « L’Origine du monde » ?|Gustave Courbet|Édouard Manet|Jean-Auguste Ingres
Qui a peint « Christina’s World » ?|Andrew Wyeth|Edward Hopper|Grant Wood
Quelle peintre baroque est célèbre pour sa Judith décapitant Holopherne ?|Artemisia Gentileschi|Sofonisba Anguissola|Judith Leyster
Qui a réalisé « Stalker » en 1979 ?|Andreï Tarkovski|Sergueï Eisenstein|Alexandre Sokourov
Qui a réalisé « Jeanne Dielman » ?|Chantal Akerman|Agnès Varda|Marguerite Duras
Qui a réalisé « Voyage à Tokyo » ?|Yasujirō Ozu|Akira Kurosawa|Kenji Mizoguchi
Quel réalisateur a popularisé le terme « MacGuffin » ?|Alfred Hitchcock|Orson Welles|Billy Wilder
Quels deux pays se partagent le monde au traité de Tordesillas ?|L’Espagne et le Portugal|La France et l’Angleterre|L’Espagne et les Pays-Bas
Quelle partie du corps a donné son nom à une guerre entre Anglais et Espagnols ?|Une oreille|Un nez|Un doigt
Dans quelle ville jetait-on les gens par la fenêtre, historiquement ?|Prague|Vienne|Budapest
Dans quelle ville une « épidémie de danse » a-t-elle éclaté en 1518 ?|Strasbourg|Venise|Cologne
Quel pape mort a été déterré pour être jugé ?|Formose|Pie II|Innocent III
Quel astronome portait une prothèse de nez en métal ?|Tycho Brahe|Johannes Kepler|Galilée
De quelle fleur les Néerlandais ont-ils fait une bulle financière en 1637 ?|La tulipe|La rose|L’orchidée
De quelle langue vient le mot « robot » ?|Le tchèque|Le russe|L’allemand
De qui vient le mot « algorithme » ?|Al-Khwarizmi|Avicenne|Archimède
Qui a inventé l’espéranto ?|Zamenhof|Tolkien|Saussure
Quelle langue d’Europe n’a aucune parente connue ?|Le basque|Le breton|Le maltais
Quel élément chimique a pour symbole W ?|Le tungstène|Le wolfstène|Le vanadium
Quel élément chimique a pour symbole Sb ?|L’antimoine|L’étain|Le scandium
Quel animal peut, en théorie, rajeunir à l’infini ?|Une petite méduse|Le homard|La tortue
Quel animal microscopique a survécu au vide spatial ?|Le tardigrade|L’amibe|Le krill
Quel animal blatère ?|Le chameau|Le bouc|Le phoque
Quel animal cacarde ?|L’oie|La pintade|Le dindon
Quelle espèce d’arbre a donné les plus vieux individus connus ?|Le pin de Bristlecone|Le chêne|Le baobab
De quelle île écossaise vient le granit des pierres de curling ?|Ailsa Craig|Skye|Islay
Au golf, comment appelle-t-on un trou joué trois coups sous le par ?|Un albatros|Un aigle|Un condor
Comment s’appelle l’arbitre au sumo ?|Le gyōji|Le rikishi|Le sensei
Quel échec et mat se joue en deux coups ?|Le mat du lion|Le mat du berger|Le mat de l’escalier
Comment s’appelle la peur des trous rapprochés ?|La trypophobie|La spéluncaphobie|La porophobie
Comment appelle-t-on une phrase qui contient toutes les lettres de l’alphabet ?|Un pangramme|Un palindrome|Un lipogramme
Quel mot désigne la peur du nombre 13 ?|Triskaïdékaphobie|Tredecaphobie|Tridentophobie
Comment appelle-t-on le fait d’entendre des couleurs ou de voir des sons ?|La synesthésie|La paréidolie|L’anosmie
Comment appelle-t-on le fait de voir des visages dans les objets ?|La paréidolie|La synesthésie|La prosopagnosie
Comment appelle-t-on l’incapacité à reconnaître les visages ?|La prosopagnosie|L’aphasie|La paréidolie
Quel est le nom du point le plus isolé des océans ?|Le point Nemo|Le point Zéro|La fosse Ahab
`)};
SOIREE.niche = SOIREE.niche.map(l => l.split('|')); SOIREE.prefere = SOIREE.prefere.map(l => l.split('|'));
// Tirage au hasard sans revoir une carte sur ce téléphone tant que la liste n'est pas finie
const tirer = (cle, liste) => {
  let vus = {}; try { vus = JSON.parse(localStorage.getItem('copo-cartes')) || {}; } catch {}
  let deja = Array.isArray(vus[cle]) ? vus[cle] : [], reste = liste.map((_, i) => i).filter(i => !deja.includes(i));
  if (!reste.length) { reste = liste.map((_, i) => i); deja = []; }
  const i = reste[Math.floor(Math.random() * reste.length)]; vus[cle] = [...deja, i];
  try { localStorage.setItem('copo-cartes', JSON.stringify(vus)); } catch {}
  return liste[i];
};
// Les cartes ajoutées depuis l'appli (plus) sortent une fois sur deux
const pioche = (k, plus = []) => plus.length && Math.random() < .5 ? tirer(k + '+', plus) : tirer(k, SOIREE[k]);
