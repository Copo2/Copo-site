// Quizz du jour : 5 questions par jour, sans répétition pendant 30 jours.
// Une ligne = question | bonne réponse | mauvaise | mauvaise
const QUIZZ = `
Quelle forme a le caca du wombat ?|Un cube|Une spirale|Une étoile
Qu’est-ce qui est jaune et qui attend ?|Jonathan|Un taxi|Un citron timide
Combien de mois ont 28 jours ?|Les douze|Un seul|Aucun
Quel est l’animal national de l’Écosse ?|La licorne|Le mouton|Le monstre du Loch Ness
Tu doubles le deuxième d’une course. Tu es…|Deuxième|Premier|Essoufflé, mais premier
Combien de cœurs a une pieuvre ?|Trois|Un seul|Huit
Que dit une mère à son fils geek quand le repas est prêt ?|Alt Tab !|Ctrl Z !|Echap !
Contre quel animal l’armée australienne a-t-elle « fait la guerre » en 1932 ?|L’émeu|Le kangourou|Le koala
Un kilo de plumes ou un kilo de plomb, lequel est le plus lourd ?|Pareil|Le plomb|Les plumes, à cause du poids moral
Que font les loutres de mer pour ne pas se perdre en dormant ?|Elles se tiennent la patte|Elles ronflent|Elles s’attachent à un bateau
Quel est le comble pour un électricien ?|Ne pas être au courant|Avoir le fils d’une autre|Péter les plombs le dimanche
Botaniquement, laquelle est une baie ?|La banane|La fraise|La framboise
Le papa de Toto a trois fils : Riri, Fifi et… ?|Toto|Loulou|Donald
Combien de temps a duré la guerre la plus courte de l’histoire ?|Moins d’une heure|Trois jours|Une semaine
Quelle est la capitale de l’Australie ?|Canberra|Sydney|Melbourne
Où est enterré, en partie, l’inventeur du tube Pringles ?|Dans un tube Pringles|Sous l’usine|Dans l’espace
Que fait une fraise sur un cheval ?|Tagada tagada|Une chute|De la confiture
Qu’a fait promettre Caligula à son cheval, selon la légende ?|Le poste de consul|Un palais à Paris|La main de sa fille
De quelle couleur est la langue de la girafe, en gros ?|Violet foncé|Vert pomme|Orange fluo
Combien d’animaux Moïse a-t-il pris dans l’arche ?|Zéro, c’était Noé|Deux de chaque|Deux cents
Comment appelle-t-on un chien qui n’a pas de pattes ?|On ne l’appelle pas, on va le chercher|Saucisse|Un coussin
Combien de dents a un moustique ?|Aucune vraie dent|Deux|Une par victime
Quel légume Mark Twain qualifiait-il de chou allé à l’université ?|Le chou-fleur|Le brocoli|Le navet
Qu’est-ce qui monte et descend sans jamais bouger ?|Un escalier|Un ascenseur|La Bourse
Quel pays a le plus de fuseaux horaires, territoires compris ?|La France|La Russie|Les États-Unis
Comment dorment certains chevaux ?|Debout|Sur le dos|En galopant
Qu’est-ce qu’un canif ?|Un petit fien|Un chien nerveux|Un poisson
Que peut faire un cafard pendant plusieurs jours ?|Vivre sans tête|Voler sans ailes|Chanter
De quoi est fait le trou d’un donut ?|De rien|De sucre|De regrets
Quel oiseau peut voler en arrière ?|Le colibri|Le pigeon|L’aigle
Quel est le fruit préféré des profs d’histoire ?|Les dates|Les pêches|Les prunes
Où se trouve le cœur de la crevette ?|Dans la tête|Dans la queue|Dans la mayo
Qu’est-ce qui a des dents mais ne mord pas ?|Un peigne|Un requin poli|Ton banquier
Que veut dire « karaoké » en japonais ?|Orchestre vide|Voix cassée|Voisin en colère
Combien font 2 + 2 × 2 ?|6|8|22
Quel aliment a été vendu comme médicament dans les années 1830 ?|Le ketchup|La mayonnaise|Le Nutella
Pourquoi les plongeurs plongent-ils en arrière ?|Sinon ils tomberaient dans le bateau|Pour le style|Pour ne pas voir l’eau
Quel animal ne sait pas sauter ?|L’éléphant|Le lapin|La puce
Quel est le comble pour un jardinier ?|Raconter des salades|Manger une pizza|Porter des gants
Combien de temps un escargot peut-il dormir ?|Jusqu’à trois ans|Dix minutes|Une nuit, comme tout le monde
Un avion s’écrase pile sur une frontière. Où enterre-t-on les survivants ?|Nulle part, ils sont vivants|Des deux côtés|Dans le pays du pilote
Quelle partie de leur corps les papillons utilisent-ils pour goûter ?|Les pattes|Les ailes|Le ventre
Qu’est-ce qui est plus grand que la tour Eiffel mais ne pèse rien ?|Son ombre|Son ticket d’entrée|Sa réputation
Comment s’appelle la peur de ne pas avoir son téléphone ?|La nomophobie|La batteriphobie|La wifite
Quelle est la couleur du cheval blanc d’Henri IV ?|Blanc|Gris|Bai
Quel animal a des empreintes digitales presque comme les nôtres ?|Le koala|Le hamster|La vache
Que dit un escargot sur le dos d’une tortue ?|Youhouuu !|Doucement !|C’est encore loin ?
De quelle couleur est la peau de l’ours polaire ?|Noire|Blanche|Rose
Que trouve-t-on une fois dans une minute, deux fois dans un moment, jamais dans une heure ?|La lettre M|Une seconde|Le temps
Quel pays a inventé le croissant, ou au moins son ancêtre ?|L’Autriche|La France|La Belgique
Qu’est-ce qu’un chou au fond d’une baignoire ?|Un chou marin|Une soupe|Un accident
Quelle est la durée de vie du miel bien fermé ?|Presque infinie|Six mois|Deux ans pile
Tu entres dans une pièce noire avec une allumette, une bougie et une lampe. Tu allumes quoi en premier ?|L’allumette|La bougie|La lampe
Combien pèse à peu près un nuage de beau temps ?|Des centaines de tonnes|Dix kilos|Rien du tout
Pourquoi les flamants roses sont-ils roses ?|À cause de ce qu’ils mangent|À cause du soleil|Par timidité
Quel est le sport le plus silencieux ?|Le parachuuuut|Le tennis|La boxe
Combien de côtés a un cercle ?|Deux : l’intérieur et l’extérieur|Zéro et demi|Quatre, s’il est carré
Quel animal peut tourner la tête à 270 degrés ?|La chouette|Le chat|Un DJ
Où a été inventée la pizza hawaïenne ?|Au Canada|À Hawaï|En Italie
Qu’est-ce qui appartient à toi mais que les autres utilisent plus ?|Ton prénom|Ta voiture|Ton chargeur
Quelle ville a deux continents rien que pour elle ?|Istanbul|Marseille|Le Caire
Que se passe-t-il si on dit « Macarena » à un groupe de quarantenaires ?|Les bras partent tout seuls|Rien|Ils pleurent
Combien de bosses a un dromadaire ?|Une|Deux|Ça dépend du jour
Quel est le vrai nom du Père Noël en finnois, traduit mot à mot ?|Le bouc de Noël|Le renne chef|Le barbu rouge
Un coq pond un œuf sur le toit. De quel côté tombe-t-il ?|Aucun, un coq ne pond pas|À gauche|Du côté du vent
Quel animal a le sang bleu ?|La limule|Le hérisson|Le dauphin
Que mange un vampire au goûter ?|Une orange sanguine|Un croissant|De l’ail
Quel est l’os le plus petit du corps humain ?|L’étrier, dans l’oreille|Le petit orteil|Le coccyx
Comment appelle-t-on une chauve-souris avec une perruque ?|Une souris|Batman|Une chevelue-souris
Quel aliment fait rebondir s’il est bien frais, comme test de qualité ?|La canneberge|Le brie|La sardine
Qu’est-ce qu’on peut casser sans le toucher ?|Une promesse|Un vase|Une brique
Quelle est la capitale du Canada ?|Ottawa|Toronto|Montréal
Pourquoi Napoléon n’a-t-il pas acheté de maison ?|Il avait déjà un Bonaparte|Il n’aimait pas les travaux|La banque a dit non
Combien de muscles un chat a-t-il dans chaque oreille, environ ?|Une trentaine|Deux|Mille
Quel mot devient plus court quand on lui ajoute deux lettres ?|Court|Long|Raccourci
Quel animal se défend en éjectant du sang par les yeux ?|Un lézard à cornes|Le panda|L’autruche
Qu’est-ce qui fait « nioc nioc » ?|Un canard qui parle verlan|Un canard enrhumé|Une vieille porte
Combien de temps faut-il à la lumière du Soleil pour arriver ici ?|Environ huit minutes|Une seconde|Une journée
À quelle question ne peut-on jamais répondre « oui » sans mentir ?|Tu dors ?|Tu as faim ?|Tu m’aimes ?
Que fait une autruche face au danger, en vrai ?|Elle court ou se couche|Elle met la tête dans le sable|Elle s’envole
Quel est le comble pour un avion ?|Avoir un antivol|Rater le train|Avoir le vertige
Quel célèbre jouet a été inventé par accident avec un ressort ?|Le Slinky|Le yo-yo|Le Rubik’s Cube
Qu’est-ce qui est petit, rond et vert, qui monte et qui descend ?|Un petit pois dans un ascenseur|Une bille de jade|Un Martien
Quel est le plus grand désert du monde ?|L’Antarctique|Le Sahara|Ton frigo le dimanche
Un fermier a 17 moutons. Tous meurent sauf 9. Combien en reste-t-il ?|9|8|0
Que fait le mâle hippocampe que presque aucun autre mâle ne fait ?|Il porte les bébés|Il cuisine|Il dort debout
Que dit une imprimante dans l’eau ?|J’ai papier !|Glou|Bourrage en vue
De quoi était parfois faite la fausse neige des vieux films ?|D’amiante|De farine de pois chiche|De purée
Combien de fois peut-on soustraire 5 de 25 ?|Une fois, après c’est 20|Cinq|Vingt-cinq
Quel animal rit quand on le chatouille ?|Le rat|Le poisson rouge|La tortue
Quel pays a plus de moutons que d’habitants ?|La Nouvelle-Zélande|La Belgique|Le Japon
Quelle planète tourne presque couchée sur le côté ?|Uranus|Mars|Mercure
Quel animal a trois paupières par œil ?|Le chameau|Le lapin|Le pigeon
Quelle est la vitesse du paresseux au sol ?|Moins de 1 km/h|15 km/h|40 km/h en descente
Si un train électrique roule vers le nord, où va la fumée ?|Il n’y a pas de fumée|Vers le sud|Vers le haut
Quel bruit fait une girafe, la plupart du temps ?|Presque aucun|Un gros meuh|Un sifflement d’opéra
Quel est le comble pour un juge ?|Manger un avocat|Perdre son code|Arriver en retard
Combien de cerveaux compte-t-on souvent chez une sangsue ?|32|1|0
Qu’est-ce qui est invisible et qui sent la carotte ?|Un pet de lapin|Un fantôme bio|Une soupe ratée
Quel sport a déjà été pratiqué sur la Lune ?|Le golf|Le foot|La pétanque
Comment appelle-t-on un boomerang qui ne revient pas ?|Un bout de bois|Un traître|Un frisbee
Quel animal a inspiré le nom des îles Canaries ?|Le chien|Le canari|Le canard
Qu’est-ce qui commence par E, finit par E et ne contient qu’une lettre ?|Une enveloppe|Une étoile|Un éléphante
Quelle boisson les Vikings buvaient-ils à base de miel ?|L’hydromel|Le mojito|La grenadine
Que dit un citron qui braque une banque ?|Plus un zeste !|Pressez-vous !|Pas de pépin !
Quelle est la mer la plus salée où l’on flotte tout seul ?|La mer Morte|La mer du Nord|La Manche
Quel est le comble pour un peintre ?|Se faire encadrer|Voir rouge|Acheter une photo
Combien de temps vit à peu près un éphémère adulte ?|Une journée environ|Un an|Dix ans
Que faut-il faire à un œuf pour s’en servir ?|Le casser|Le vexer|Le peindre
Quel animal produit du lait et pond des œufs ?|L’ornithorynque|La chauve-souris|La poule laitière
Qu’est-ce qui est transparent et qui court dans un champ ?|Un troupeau de vitres|Le vent|Un épouvantail pressé
Quel pays n’a pas un drapeau à quatre côtés ?|Le Népal|La Suisse|Le Bhoutan
Combien de gouttes peut-on mettre dans un verre vide ?|Une, après il n’est plus vide|Cent|Mille
De quoi les diamants sont-ils faits, comme ta mine de crayon ?|De carbone|De verre|De prestige
Quel est le comble pour un dentiste ?|Habiter dans un palais|Aimer le sucre|Avoir une dent contre quelqu’un
Dans quel sens tourne la trotteuse d’une montre vue de l’intérieur ?|À l’envers|À l’endroit|Elle s’arrête
Quel animal dort jusqu’à vingt heures par jour ?|Le koala|La girafe|Le cheval
Que fait un geek quand il a peur ?|Il URL|Il plante|Il redémarre
Quel fruit sent si fort qu’il est interdit dans le métro de Singapour ?|Le durian|La mangue|Le litchi
Qu’est-ce qui se mouille en séchant ?|Une serviette|Un nageur|Une éponge triste
Combien de couleurs y a-t-il dans un Rubik’s Cube classique ?|Six|Quatre|Neuf
Que crie un oignon qui se cogne ?|Aïe !|Oh non !|Pelure !
Quel oiseau peut dormir en volant ?|La frégate|La poule|Le manchot
Quel est le comble pour un prof de géo ?|Perdre le nord|Aimer les cartes|Rater son bus
Quelle ville s’appelait autrefois La Nouvelle-Amsterdam ?|New York|Boston|Rotterdam
Quel mois les Français parlent-ils le moins ?|Février, il est plus court|Août|Décembre
Combien d’yeux ont la plupart des araignées ?|Huit|Deux|Quatre
Plus il y en a, moins on voit. C’est quoi ?|L’obscurité|Le brouhaha|Les vitres
Quel animal a la plus grosse langue du monde ?|La baleine bleue|Le caméléon|La girafe
Quelle est la différence entre un crocodile et un alligator ?|C’est caïman pareil|La couleur des yeux|L’accent
Qu’est-ce qui a quatre roues et des mouches ?|Un camion poubelle|Un skate|Un avion
Qu’est-ce qui a un cou mais pas de tête ?|Une bouteille|Une girafe timide|Un poulet
Où ont été inventées les frites, selon les Belges ?|En Belgique, évidemment|En France|Au McDo
Quel animal a un nez si sensible qu’il flaire l’eau de très loin ?|L’éléphant|Le perroquet|Le pingouin
Que dit un zéro à un huit ?|Jolie, ta ceinture !|T’as grossi !|On se connaît ?
Combien y a-t-il de touches sur un piano classique ?|88|52|100
Qu’est-ce qui se remplit même quand on le vide ?|Une boîte mail|Un verre|Une piscine
Quelle glace peut-on manger sans se refroidir la bouche ?|Aucune, bien essayé|Celle à la vanille|Celle de la salle de bain
Quel insecte produit la soie ?|Le bombyx du mûrier|La fourmi|Le moustique
Qu’est-ce qui traverse une vitre sans la casser ?|La lumière|Un pigeon|Une balle
Combien font la moitié de deux, plus deux ?|3|2|4
Quel légume fait pleurer sans être triste ?|L’oignon|La carotte|Le poireau
Combien de fois peut-on plier une feuille ordinaire en deux, à la main ?|Six ou sept fois|Vingt fois|Autant qu’on veut
Qu’est-ce qui est noir quand il est propre et blanc quand il est sale ?|Un tableau noir|Un zèbre|Un t-shirt
Quel pays a une loi qui protège les cochons d’Inde de la solitude ?|La Suisse|Le Pérou|L’Italie
Quel est le seul mammifère qui vole vraiment ?|La chauve-souris|L’écureuil volant|Dumbo
Que faut-il pour ouvrir une porte déjà ouverte ?|Rien|Une clé|Un serrurier
Combien de Mister Freeze faut-il pour avoir mal à la tête ?|Un seul, mangé trop vite|Dix|Cent
Quel animal marche de côté comme après une soirée ?|Le crabe|Le homard|Le pingouin
Quel animal n’a pas de cerveau mais s’en sort très bien ?|La méduse|Le dauphin|Le corbeau
`.trim().split('\n').map(l => l.split('|'));
// Questions du jour, les mêmes pour tout le monde, nouvelles à minuit
// Avec des questions ajoutées depuis l'appli (plus), deux d'entre elles remplacent deux questions du jour
const quizzDuJour = (plus = [], d = new Date()) => { const j = Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5), n = Math.floor(QUIZZ.length / 5);
  return {title:'Quizz du jour', questions:[...plus.slice(0, 2).map((_, i) => plus[(j * 2 + i) % plus.length]), ...QUIZZ.slice(j % n * 5, j % n * 5 + 5)].slice(0, 5).map(([q, ...a], i) => { const ok = (j + i * 2) % 3, w = a.slice(1); w.splice(ok, 0, a[0]); return {q, a:w, ok}; })}; };
