/* © 2026 Léon se balade (leonsebalade.com) – tous droits réservés. Reproduction ou revente interdites. */
/* Contenu du roadbook. Champs facultatifs par jour : photo { src, legende }, teste (vécu « Testé par Léon »), leon (clin d'œil).
   Les nuits marquées "verif:true" sont à revérifier (tarifs, horaires, accès) avant publication. */
window.ROADBOOK = {
  id: "rb35",
  court: "Saint-Malo & le Mont",
  titre: "Côte d'Émeraude & Mont-Saint-Michel en 7 jours",
  sousTitre: "De la cité corsaire au Mont, par la baie",
  gabarit: "Pensé pour les camping-cars jusqu'à 7,50 m",
  totalKm: 230,
  intro: "Saint-Malo vécue à pied depuis le plus beau camping de la ville, les huîtres de Cancale, le Mont-Saint-Michel au calme du soir et au petit matin, puis Dinan, Dinard et les falaises du cap Fréhel. Des étapes courtes, des marées à surveiller, et des pépites de gens du coin.",
  jours: [
    {
      j: 1, ville: "Saint-Malo", theme: "La cité corsaire, à pied", km: 0,
      pos: [48.6490, -2.0245],
      trace: [[48.6365, -2.0335], [48.6490, -2.0245]],
      photo: { src: "photos/24-tour-solidor-nuit.jpg", legende: "La tour Solidor, la nuit, à deux pas du camping de la Cité d'Aleth" },
      voir: [
        { nom: "Le tour des remparts", txt: "Près de 2 km de chemin de ronde autour de la ville close, avec la mer d'un côté et les toits de granit de l'autre. Gratuit, et la plus belle façon de découvrir Saint-Malo.", pos: [48.6490, -2.0245] },
        { nom: "Le Grand Bé", txt: "L'îlot où repose Chateaubriand, face au large. ⚠️ On n'y va qu'à marée basse : vérifie l'horaire, la mer remonte vite et coupe le passage.", pos: [48.6510, -2.0310] },
        { nom: "Le Fort National", txt: "Le fort de Vauban posé sur un rocher, accessible lui aussi à marée basse seulement.", pos: [48.6525, -2.0210] },
        { nom: "La tour Solidor et la Cité d'Aleth", txt: "Juste au pied du camping : le donjon du XIVᵉ siècle qui garde l'embouchure de la Rance, puis le tour de la presqu'île à pied, avec vue sur la ville close, Dinard et la Rance. Les anciennes fortifications de la Seconde Guerre mondiale y abritent un mémorial.", pos: [48.6340, -2.0262] },
        { nom: "La piscine de Bon-Secours", txt: "Un bassin d'eau de mer au pied des remparts, avec son plongeoir : la baignade la plus photogénique de la ville, remplie à chaque marée.", pos: [48.6497, -2.0290] }
      ],
      pepite: "Le coucher de soleil depuis les remparts, côté Grand Bé. Et pour rentrer, la balade du bord de mer par Saint-Servan jusqu'à la Cité d'Aleth.",
      route: "Oublie la ville close en camping-car : rues étroites, stationnement quasi impossible. Pose-le au camping de la Cité d'Aleth et fais tout à pied.",
      nuits: [
        { type: "Camping", nom: "Camping de la Cité d'Aleth", txt: "Tout en haut de la presqu'île d'Aleth, à côté de la tour Solidor, avec la mer tout autour. On rejoint l'intra-muros à pied. Notre coup de cœur absolu. Réserve tôt en été.", pos: [48.6365, -2.0335], verif: true },
        { type: "Aire", nom: "Aire de Rothéneuf", txt: "Ancien camping municipal, à l'est de la ville : très agréable. On y dort demain soir.", verif: true },
        { type: "Aire", nom: "Aire « pratique » de Saint-Malo", txt: "Elle dépanne, mais on la trouve souvent peu propre. À garder en plan B.", verif: true }
      ],
      teste: "Notre spot préféré, sans hésiter : le camping de la Cité d'Aleth. On y revient à chaque départ de la Route du Rhum. On laisse le camping-car, et Saint-Malo se fait entièrement à pied. C'est un peu magique.",
      leon: "À Saint-Malo, la marée décide de tout, même de l'heure de ta balade. Ici, on ne regarde pas sa montre, on regarde l'annuaire des marées."
    },
    {
      j: 2, ville: "Rothéneuf", theme: "Par la côte, jusqu'aux rochers de l'abbé", km: 10,
      pos: [48.6830, -1.9700],
      trace: [[48.6365, -2.0335], [48.6560, -2.0060], [48.6830, -1.9700]],
      voir: [
        { nom: "La plage du Sillon", txt: "La grande plage de Saint-Malo et ses brise-lames en bois, ces milliers de troncs plantés dans le sable pour casser les vagues.", pos: [48.6560, -2.0060] },
        { nom: "La pointe de la Varde", txt: "En longeant la côte vers l'est, une pointe sauvage avec vue sur toute la baie de Saint-Malo.", pos: [48.6740, -1.9850] },
        { nom: "Les rochers sculptés de Rothéneuf", txt: "À la fin du XIXᵉ siècle, l'abbé Fouré a taillé dans la falaise environ 300 personnages : la légende d'une famille de corsaires, face à la mer. Une curiosité unique que beaucoup de visiteurs ratent.", pos: [48.6830, -1.9700] },
        { nom: "Le havre de Rothéneuf", txt: "Une petite baie presque fermée : à marée basse, balade pieds nus garantie.", pos: [48.6790, -1.9620] }
      ],
      pepite: "Rothéneuf, c'est l'étape où l'on pose le camping-car sans se poser de questions : on s'arrête, on se balade, et on y dort facilement.",
      route: "Le front de mer du Sillon est vite saturé en été : longe-le plutôt à pied. Pour rejoindre Rothéneuf, prends la route côtière tranquillement, elle est jolie mais pas pressée.",
      nuits: [
        { type: "Aire", nom: "Aire de Rothéneuf", txt: "Un ancien camping municipal transformé en aire : vraiment chouette, facile pour dormir, avec la mer et la plage à moins de 200 mètres, et les rochers sculptés à deux pas.", verif: true },
        { type: "Camping", nom: "Camping de la Cité d'Aleth", txt: "Rester une nuit de plus dans le plus beau camping de Saint-Malo, c'est aussi une option.", pos: [48.6365, -2.0335], verif: true }
      ],
      teste: "Rothéneuf, c'est un spot où l'on aime s'arrêter : l'aire est un ancien camping municipal, vraiment chouette, y dormir est facile, et la plage est à moins de 200 mètres. Les rochers sculptés sont juste à côté.",
      leon: "300 personnages sculptés par un seul homme dans la falaise… et toi, tu te plains de devoir vider la cassette ?"
    },
    {
      j: 3, ville: "Cancale & la pointe du Grouin", theme: "Huîtres et grand large", km: 15,
      pos: [48.6735, -1.8530],
      trace: [[48.6830, -1.9700], [48.7095, -1.8425], [48.6735, -1.8530]],
      voir: [
        { nom: "Les huîtres du port de la Houle", txt: "Au bout du port, les étals des ostréiculteurs : on achète sa douzaine, on la mange assis sur les marches face à la baie, et on jette les coquilles sur la grève, comme tout le monde ici.", pos: [48.6735, -1.8530] },
        { nom: "La pointe du Grouin", txt: "Le bout de la Côte d'Émeraude : falaises, île des Landes juste en face, et par temps clair, le Mont-Saint-Michel au loin.", pos: [48.7095, -1.8425] },
        { nom: "Le sentier des douaniers (GR 34)", txt: "Entre Cancale et le Grouin, un des plus beaux tronçons du GR 34, avec des criques à chaque virage." }
      ],
      pepite: "Les parcs à huîtres à marée basse, vus d'en haut depuis le sentier : un damier qui s'étend jusqu'au Mont.",
      route: "La descente vers le port de la Houle est étroite et le stationnement y est rare : gare-toi dans la ville haute et descends à pied.",
      nuits: [
        { type: "Aire", nom: "Aire de Cancale", txt: "Pratique pour profiter du port le soir.", verif: true },
        { type: "Camping", nom: "Camping près de la pointe du Grouin", txt: "Pour se réveiller face au large.", verif: true }
      ],
      leon: "La douzaine d'huîtres sur les marches, c'est le seul endroit où l'on a le droit de jeter ses déchets par terre. Profites-en, ça ne durera pas."
    },
    {
      j: 4, ville: "Le Mont-Saint-Michel", theme: "Arriver quand les autres repartent", km: 50,
      pos: [48.6361, -1.5115],
      trace: [[48.6735, -1.8530], [48.6050, -1.7050], [48.6146, -1.5100], [48.6361, -1.5115]],
      photo: { src: "photos/05-grande-rue-soir.jpg", legende: "La Grande Rue, le soir, quand la foule est repartie" },
      voir: [
        { nom: "La route de la baie", txt: "De Cancale au Mont par la côte : Saint-Benoît-des-Ondes, les moulins et les chars à voile de Cherrueix, avec le Mont qui grossit à l'horizon.", pos: [48.6050, -1.7050] },
        { nom: "Le Mont au calme du soir", txt: "Arrive en fin de journée, quand les cars repartent. La Grande Rue se vide, les remparts sont à toi, et le Mont s'illumine.", pos: [48.6361, -1.5115] },
        { nom: "Dîner sur le Mont", txt: "La Mère Poulard est mythique : omelette battue et cuite au feu de bois depuis 1888. Prix relevés sur place : de 39 à 46 € l'omelette, et 99 € à la truffe. Pour l'expérience, oui ; pour le budget, accroche-toi ! Les crêperies de la Grande Rue sont une alternative plus douce." }
      ],
      pepite: "Réserve dès ce soir, en ligne, le premier créneau de visite de l'abbaye pour demain matin. C'est LE secret pour la visiter sans la foule.",
      route: "Les véhicules s'arrêtent au grand parking du continent. Ensuite, navette gratuite « Le Passeur » ou environ 45 minutes à pied. ⚠️ Vérifie l'heure de la dernière navette du soir. Et ne t'aventure jamais seul dans la baie : marées très rapides et sables mouvants, uniquement avec un guide.",
      nuits: [
        { type: "Aire", nom: "Aire camping-car du grand parking", txt: "Une partie du parking du Mont est réservée aux camping-cars. Aucun service : ni eau, ni électricité, ni vidange. Arrive avec les réservoirs pleins et les cassettes vides !", pos: [48.6146, -1.5100] },
        { type: "Camping", nom: "Campings de Beauvoir et des environs", txt: "Plusieurs campings à quelques kilomètres, reliés au Mont à vélo.", verif: true }
      ],
      teste: "On arrive toujours en fin de journée, au moment où tout le monde repart. On monte presque seuls, on dîne sur place, et la Grande Rue déserte à la tombée de la nuit, c'est magique.",
      leon: "Une omelette à 46 €, il vaut mieux la photographier avant de la manger. Au moins, la photo, elle, est gratuite."
    },
    {
      j: 5, ville: "L'abbaye, puis Dol-de-Bretagne", theme: "Le Mont au petit matin", km: 30,
      pos: [48.5505, -1.7585],
      trace: [[48.6146, -1.5100], [48.5700, -1.7620], [48.5505, -1.7585]],
      photo: { src: "photos/11-vue-terrasse-passerelle.jpg", legende: "Depuis la terrasse de l'abbaye, au petit matin" },
      voir: [
        { nom: "L'abbaye à l'ouverture", txt: "Avec ton créneau réservé la veille, tu entres parmi les premiers : l'abbatiale, le cloître suspendu entre ciel et mer, le réfectoire et ses salles voûtées, presque pour toi seul.", pos: [48.6361, -1.5115] },
        { nom: "La terrasse de l'Ouest", txt: "La vue sur la baie et la passerelle au soleil du matin : la photo du voyage." },
        { nom: "Le Mont-Dol", txt: "Une butte de granit isolée au milieu des marais : vue à 360° sur la baie et le Mont que tu viens de quitter.", pos: [48.5700, -1.7620] },
        { nom: "Dol-de-Bretagne", txt: "La cathédrale Saint-Samson et la Grande Rue aux maisons à piliers.", pos: [48.5505, -1.7585] }
      ],
      pepite: "Redescends du Mont par le chemin des remparts plutôt que par la Grande Rue : moins de monde, et des points de vue à chaque tour.",
      route: "En repartant, évite la route de la baie en milieu de journée l'été : ça roule au pas. Les routes intérieures vers Dol sont plus fluides.",
      nuits: [
        { type: "Aire", nom: "Aire de Dol-de-Bretagne", txt: "Pratique pour la cathédrale et la vieille ville.", verif: true },
        { type: "Aire", nom: "Aire du Mont-Dol", txt: "Pour un coucher de soleil sur la baie.", verif: true }
      ],
      teste: "On avait réservé la veille le premier créneau, vers 8 h 30 : on était les premiers dans l'abbaye. Le cloître sans personne, ça n'a pas de prix.",
      leon: "Au XIXᵉ siècle, quand l'abbaye était une prison, les détenus montaient les vivres en marchant dans une grande roue. Toi, tu as la navette : aucune excuse pour rater l'ouverture."
    },
    {
      j: 6, ville: "Dinan & Dinard", theme: "Ville médiévale et Belle Époque", km: 50,
      pos: [48.4545, -2.0470],
      trace: [[48.5505, -1.7585], [48.4545, -2.0470], [48.6180, -2.0230], [48.6320, -2.0560]],
      voir: [
        { nom: "La vieille ville de Dinan", txt: "Maisons à colombages, remparts et la place des Merciers : une des cités médiévales les mieux conservées de Bretagne.", pos: [48.4545, -2.0470] },
        { nom: "La rue du Jerzual", txt: "La rue pavée qui dégringole jusqu'au port, bordée d'ateliers d'artisans. Ça descend tout seul… c'est la remontée qui se mérite !", pos: [48.4560, -2.0450] },
        { nom: "Le barrage de la Rance", txt: "La route passe sur l'usine marémotrice entre Dinard et Saint-Malo : une première mondiale en 1966.", pos: [48.6180, -2.0230] },
        { nom: "La promenade du Clair de Lune", txt: "Le bord de mer de Dinard, entre villas Belle Époque et jardins, face à Saint-Malo. À faire au coucher du soleil.", pos: [48.6320, -2.0560] }
      ],
      pepite: "Depuis Dinard, regarde Saint-Malo de l'autre côté de l'eau : c'est le point de vue qu'on n'a pas quand on y est.",
      route: "À Dinan, ne descends pas vers le port par les ruelles : gare-toi en haut ou sur les parkings du port, et finis à pied. À Dinard, les rues du centre sont étroites et le stationnement saturé en été.",
      nuits: [
        { type: "Aire", nom: "Aire de Dinan", txt: "Pour visiter la vieille ville tôt le matin.", verif: true },
        { type: "Aire", nom: "Aires de Dinard et de Saint-Lunaire", txt: "Pour profiter du coucher de soleil sur la côte.", verif: true }
      ],
      leon: "La rue du Jerzual, c'est le meilleur cardio de Bretagne. Et en plus, c'est gratuit."
    },
    {
      j: 7, ville: "Cap Fréhel & Fort La Latte", theme: "Les falaises pour finir en beauté", km: 45,
      pos: [48.6840, -2.3170],
      trace: [[48.6320, -2.0560], [48.6395, -2.1205], [48.6255, -2.1335], [48.6705, -2.2860], [48.6840, -2.3170]],
      voir: [
        { nom: "La pointe du Décollé", txt: "À Saint-Lunaire, une pointe rocheuse reliée par un petit pont : vue sur toute la Côte d'Émeraude.", pos: [48.6395, -2.1205] },
        { nom: "Saint-Briac-sur-Mer", txt: "Un village de peintres, ses plages et son port : le charme sans la foule.", pos: [48.6255, -2.1335] },
        { nom: "Fort La Latte", txt: "Un vrai château fort médiéval perché sur la falaise, avec son pont-levis. Visite payante.", pos: [48.6705, -2.2860] },
        { nom: "Le cap Fréhel", txt: "Des falaises de grès rose, la lande violette en fin d'été, le phare et les oiseaux marins. Le sentier entre le cap et le fort est inoubliable.", pos: [48.6840, -2.3170] }
      ],
      pepite: "Fais le sentier du cap au fort à pied, environ 1 h 30 aller : le fort qui apparaît au détour de la falaise, c'est une image de film.",
      route: "La route du cap est étroite par endroits. Les parkings du cap Fréhel sont payants en saison (à vérifier). Pour rentrer à Saint-Malo, compte environ 45 km par le barrage de la Rance.",
      nuits: [
        { type: "Camping", nom: "Campings de Fréhel et Plévenon", txt: "Pour une dernière nuit au bout du monde.", verif: true },
        { type: "Camping", nom: "Retour à la Cité d'Aleth", txt: "Pour boucler la boucle là où tout a commencé.", pos: [48.6365, -2.0335], verif: true }
      ],
      leon: "Sept jours, des marées, une omelette hors de prix et des milliers de photos. Le plus dur, maintenant, c'est de choisir laquelle mettre en fond d'écran."
    }
  ],
  avantDepart: [
    "Télécharge l'annuaire des marées : le Grand Bé, le Fort National, le havre de Rothéneuf et la baie en dépendent.",
    "Réserve le camping de la Cité d'Aleth tôt en été. Et si ton voyage tombe pendant la Route du Rhum (tous les quatre ans, en novembre ; prochaine édition en 2030), réserve des mois à l'avance.",
    "Mont-Saint-Michel : l'aire du parking est sans aucun service, fais le plein d'eau et les vidanges la veille. Réserve l'abbaye la veille, en ligne, pour le premier créneau, et vérifie les horaires des navettes.",
    "Les nuits marquées « à vérifier » : contrôle tarifs et ouvertures sur Park4Night ou CamperContact avant de partir."
  ]
};
