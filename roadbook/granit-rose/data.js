/* © 2026 Léon se balade (leonsebalade.com) – tous droits réservés. Reproduction ou revente interdites. */
/* Contenu du roadbook. Champs facultatifs par jour : photos [{ src, legende, credit }], adresses [{ type, nom, txt, pos }], teste (vécu « Testé par Léon »), leon (clin d'œil).
   Les nuits marquées "verif:true" sont à revérifier (tarifs, horaires, accès) avant publication.
   Brouillon : le circuit (4 ou 5 jours) se construit jour par jour, au fil du voyage. */
window.ROADBOOK = {
  id: "rb22",
  court: "Côte de Granit rose",
  titre: "La Côte de Granit rose",
  sousTitre: "De Perros-Guirec à Locquirec",
  gabarit: "Pensé pour les vans et les camping-cars jusqu'à 7,50 m",
  totalKm: 58,
  intro: "Les rochers roses de Ploumanac'h et de Trégastel, le sentier des douaniers, Lannion et le Trégor, jusqu'à la presqu'île de Locquirec. (Texte provisoire, à reprendre une fois le circuit bouclé.)",
  jours: [
    {
      j: 1, ville: "Perros-Guirec", theme: "Ploumanac'h et le sentier des douaniers", km: 0,
      pos: [48.8147, -3.4432],
      trace: [[48.8171, -3.4553], [48.8250, -3.4794], [48.8276, -3.4780], [48.8323, -3.4872], [48.8375, -3.4833]],
      photos: [
        { src: "photos/12-baie-perros-guirec.jpg", legende: "La baie de Perros-Guirec, un après-midi de décembre" },
        { src: "photos/01-phare-mean-ruz.jpg", legende: "Le phare de Mean Ruz, sur son socle de granit rose" },
        { src: "photos/02-phare-mean-ruz-mer.jpg", legende: "Le phare et les chaos de granit, depuis le sentier des douaniers" },
        { src: "photos/11-chapelle-du-diable.jpg", legende: "La chapelle du Diable et ses gargouilles cornues, dans la lande" },
        { src: "photos/03-rocher-sentier-douaniers.jpg", legende: "Un rocher posé en équilibre, sur le sentier des douaniers" },
        { src: "photos/04-rocher-visage-sentier.jpg", legende: "Le granit a parfois une drôle de tête…" },
        { src: "photos/05-plaque-chapeau-napoleon.jpg", legende: "La plaque du Chapeau de Napoléon et son message de 1944" },
        { src: "photos/06-oratoire-saint-guirec.jpg", legende: "L'oratoire de Saint-Guirec à marée basse" },
        { src: "photos/07-plage-saint-guirec.jpg", legende: "La plage de Saint-Guirec à marée basse" },
        { src: "photos/08-chateau-costaeres.jpg", legende: "Le château de Costaérès, sur son île, entre les pins" },
        { src: "photos/09-port-ploumanach.jpg", legende: "Le port de Ploumanac'h" },
        { src: "photos/10-parc-des-sculptures.jpg", legende: "Le parc des sculptures, à quelques minutes à pied de l'aire" }
      ],
      voir: [
        { nom: "Le sentier des douaniers", txt: "Le GR 34 relie la plage de Trestraou à Ploumanac'h au milieu des chaos de granit rose. Le chemin est accessible à tout le monde. Même un 29 décembre, on n'y était pas seuls à se promener : on imagine qu'en été, c'est noir de monde. Pour en profiter au calme, viens plutôt hors saison.", pos: [48.8171, -3.4553] },
        { nom: "Le parc des sculptures Christian Gad et Daniel Chhé", txt: "À quelques minutes à pied de l'aire, un parc en accès libre peuplé de statues géantes taillées dans le granit. Il porte le nom des deux carriers à l'origine du projet. Les œuvres sont nées de symposiums de sculpteurs, en 1998 puis en 2007, et le parc a été entièrement réaménagé en 2017. Parmi les artistes : François Breton, Patrice Le Guern et David Puech.", pos: [48.8250, -3.4794] },
        { nom: "Le Chapeau de Napoléon", txt: "Sur le sentier des douaniers, les rochers de granit rose ont des formes qui font travailler l'imagination : la Bouteille renversée, le Lapin, le Château du Diable… et ce rocher qui a la silhouette du célèbre bicorne. L'anecdote : en 1944, la BBC lance depuis Londres un message codé aux équipes Jedburgh, des commandos parachutés pour épauler la Résistance. Il doit déclencher le soulèvement général des maquis bretons. Le voici : « Le chapeau de Napoléon est-il toujours à Perros-Guirec ? » Une plaque le rappelle au bord du sentier. Le rocher se trouve à une centaine de mètres de la plaque, sur les rochers côté mer. ⚠️ Ne t'attends pas à t'en approcher : un poteau indique le Chapeau de Napoléon, mais le sentier en fait le tour sans jamais accéder au rocher." },
        { nom: "Le phare de Mean Ruz", txt: "Le phare posé au milieu des rochers de Ploumanac'h. Détruit pendant la Seconde Guerre mondiale, il a été entièrement reconstruit… en granit rose, bien sûr.", pos: [48.8375, -3.4833] },
        { nom: "La chapelle du Diable", txt: "Dans la lande, entre le village et le phare, un petit bâtiment aux portes bleues gardé par des gargouilles cornues : on l'appelle la chapelle du Diable. Malgré son clocheton, ce ne serait pas une chapelle mais un ancien hangar à bateaux (à vérifier).", pos: [48.8360, -3.4842] },
        { nom: "L'oratoire de Saint-Guirec", txt: "Sur son rocher au fond de l'anse Saint-Guirec, face au château de Costaérès, ce petit oratoire de la fin du XIᵉ ou du début du XIIᵉ siècle est classé monument historique depuis 1903. À marée basse, on s'en approche à pied ; à marée haute, la mer l'entoure. La tradition veut que saint Guirec ait débarqué sur cette grève au VIIᵉ siècle. L'anecdote croustillante : les jeunes filles en quête d'un mari venaient piquer une épingle dans le nez du saint. Si l'épingle tenait encore après la marée haute, le mariage était pour l'année ! À force, la statue en bois du XIVᵉ siècle a fini le nez en piteux état et a été remplacée en 1904 par l'actuelle statue en granit. Aujourd'hui, on se contente d'y planter des aiguilles de pin.", pos: [48.8323, -3.4872] },
        { nom: "À voir aussi : la plage de Trestraou et les Sept-Îles", txt: "La grande plage de Perros-Guirec, d'où partent les bateaux pour faire le tour des Sept-Îles. L'archipel est au cœur d'une réserve ornithologique créée en 1912 pour protéger les macareux, l'une des plus anciennes de France. On y trouve une douzaine d'espèces d'oiseaux marins, dont les fous de Bassan. Le savais-tu ? Malgré son nom, l'archipel ne compte que cinq îles principales !", pos: [48.8171, -3.4553] }
      ],
      pepite: "Notre coup de cœur du jour : la plage de Saint-Guirec, avec son oratoire posé sur son rocher et le château de Costaérès en face. À marée basse, on s'approche de l'oratoire à pied.",
      route: "Une fois à l'aire, laisse le camping-car garé et fais tout à pied ou à vélo. À Ploumanac'h comme à Perros-Guirec, les rues sont petites et il y a du monde : en camping-car, c'est vite compliqué. ⚠️ Le port de Ploumanac'h est interdit aux camping-cars : on y va en voiture, à pied ou à vélo.",
      adresses: [
        { type: "Crêperie", nom: "Le Cabestan", txt: "Rue Saint-Guirec, à deux pas de la plage et de l'oratoire : notre pause crêpe après le sentier des douaniers, ouverte même fin décembre. Notre choix : la crêpe gourmande pommes, caramel au beurre salé, chantilly, amandes et glace vanille. Verdict : carrément excellente !", pos: [48.8320, -3.4850] }
      ],
      leon: "Fin décembre, la nuit tombe tôt : arrivés à Ploumanac'h en fin d'après-midi, on n'a vu ni le coucher de soleil ni le soleil d'ailleurs. En hiver, arrive en début d'après-midi et prévois bonnet, écharpe et bottes. Le granit rose, lui, ne craint pas le froid !",
      nuits: [
        { type: "Aire", nom: "Aire Camping-Car Park de Ploumanac'h", txt: "Notre nuit sur place, au Ranolien, à deux pas de la plage de Saint-Guirec et du sentier des douaniers. D'après OpenStreetMap : aire du réseau Camping-Car Park, ouverte 24 h/24 avec réservation possible, eau, vidange et électricité, wifi gratuit, pas de toilettes ni de douche, camping-cars jusqu'à 9 m, environ 19 € la nuit. Infos et réservation : www.campingcarpark.com.", pos: [48.8276, -3.4780], verif: true }
      ]
    },
    {
      j: 2, ville: "Trégastel", theme: "Le sentier des douaniers et ses plages", km: 3,
      pos: [48.8239, -3.4999],
      trace: [[48.8276, -3.4780], [48.8239, -3.4999], [48.8289, -3.4958], [48.8276, -3.5032], [48.8329, -3.5139]],
      photos: [
        { src: "photos/20-tregastel-sentier-bord-de-mer.jpg", legende: "Le sentier des douaniers de Trégastel, au ras de l'eau" },
        { src: "photos/21-tregastel-plage-costaeres.jpg", legende: "Le château de Costaérès, vu depuis la plage" },
        { src: "photos/22-tregastel-costaeres-mean-ruz.jpg", legende: "Au loin, le château de Costaérès et le phare de Mean Ruz" },
        { src: "photos/23-tregastel-sentier-pins.jpg", legende: "Pins et granit rose le long du sentier" },
        { src: "photos/24-tregastel-rocher-profil.jpg", legende: "Un rocher au drôle de profil, sous les pins" },
        { src: "photos/25-tregastel-chaos-lande.jpg", legende: "Le chaos de Ty Néouis" },
        { src: "photos/26-tregastel-aquarium-pere-eternel.jpg", legende: "L'aquarium marin sous les rochers, et le Père Éternel tout en haut" },
        { src: "photos/27-tregastel-plage-coz-pors.jpg", legende: "La plage de Coz-Pors et ses chaos de granit" },
        { src: "photos/28-tregastel-coz-pors-cale.jpg", legende: "La cale de Coz-Pors et, au loin à droite, le Dé en équilibre sur son îlot" },
        { src: "photos/29-tregastel-coz-pors-rochers.jpg", legende: "Des blocs de granit posés sur le sable, à Coz-Pors" },
        { src: "photos/30-tregastel-coz-pors-ilot.jpg", legende: "Un îlot de granit, face à la plage de Coz-Pors" },
        { src: "photos/31-tregastel-tas-de-crepes.jpg", legende: "Le Tas de crêpes, à Coz-Pors" }
      ],
      voir: [
        { nom: "Le sentier des douaniers de Trégastel", txt: "On laisse le camping-car sur l'aire en face du Super U et on part à pied le long de la mer, entre rochers de granit rose et petites plages. Notre balade a duré 45 minutes, sous un petit crachin breton. Malgré la météo, beaucoup de monde sur le chemin en cette fin décembre ! Le chemin est facile. ⚠️ Une partie passe par la plage : à marée haute, impossible d'y passer, mais une déviation est prévue.", pos: [48.8289, -3.4958] },
        { nom: "La plage et le chaos de Ty Néouis", txt: "Une petite plage tout près de l'aire, sur le sentier des douaniers, juste en face de l'île Renote. Juste à côté, le chaos de Ty Néouis : un coin couvert de rochers de granit rose, sous les pins.", pos: [48.8276, -3.5032] },
        { nom: "Le roi Gradlon et les rochers aux drôles de noms", txt: "À Trégastel, les chaos de granit ont tous un surnom : le Dé, les Tortues, le Tas de crêpes, la Tête de mort, la Sorcière, le Tire-bouchon… et le Roi Gradlon, vers la Grève Blanche. Le savais-tu ? Gradlon est le roi de la légende d'Ys, la cité engloutie par la mer. Un rocher de Trégastel porte encore sa couronne !", pos: [48.8306, -3.5230] },
        { nom: "L'aquarium marin, sous les rochers", txt: "À Coz-Pors, l'aquarium se niche sous un amas de plusieurs milliers de tonnes de granit rose, surmonté de la statue du Père Éternel. L'anecdote : avant les poissons, ce trou dans les rochers a tout connu ! Une chapelle, celle de Coz Ilis, jusque vers 1877, puis la maison troglodyte de familles de marins-pêcheurs, un dépôt de munitions pendant la guerre et un musée préhistorique. L'aquarium y est installé depuis 1967. On ne l'a pas visité. Infos et horaires : www.aquarium-tregastel.com ou 02 96 23 48 58 (d'après OpenStreetMap).", pos: [48.8329, -3.5139] },
        { nom: "La plage de Coz-Pors", txt: "La grande plage de Trégastel, juste au pied de l'aquarium, encadrée de chaos de granit rose. Une très belle plage et, fin décembre, peu de monde.", pos: [48.8338, -3.5159] },
        { nom: "À voir aussi : la vallée des Traouïero", txt: "Entre Perros-Guirec et Trégastel, deux vallées encaissées pleines de chaos de granit couverts de mousse, sous les chênes et les châtaigniers. Elles aboutissent aux moulins à marée de Ploumanac'h et de Trégastel.", pos: [48.8153, -3.4908] },
        { nom: "À voir aussi : la presqu'île Renote", txt: "Juste après l'aquarium, une presqu'île de granit rose face aux Sept-Îles et ses rochers.", pos: [48.8362, -3.5043] }
      ],
      pepite: "Notre coup de cœur du jour : la plage de Coz-Pors. Une très belle plage encadrée de chaos de granit rose, avec le Dé et le Tas de crêpes tout près, et peu de monde en hiver.",
      route: "Accès très simple : l'aire de Trégastel est à 2 ou 3 km de celle de Ploumanac'h. En venant de Ploumanac'h, elle est sur la route principale, sur la droite, juste en face du Super U et de Jardiland, le long des tennis et au bord de la mer.",
      adresses: [
        { type: "Aire de jour", nom: "Aire de camping-car de Trégastel", txt: "Juste en face du Super U et de Jardiland, avec la mer juste derrière : le parking idéal pour la balade sur les rochers et pour faire les courses. Fin décembre, on a payé 10 € les 24 h avec la vidange et l'eau, ou 4,50 € pour une simple halte de 2 h avec vidange et eau. ⚠️ Pas d'électricité : en hiver, on n'y a pas dormi. D'après OpenStreetMap : environ 40 places, pas de toilettes.", pos: [48.8239, -3.4999] }
      ],
      teste: "Arrivés à l'aire de Trégastel, on a fait marche arrière : pas d'électricité et, fin décembre, la nuit aurait été fraîche. Retour à l'aire de Ploumanac'h pour dormir, puis Trégastel le lendemain matin pour la balade, le parking étant déjà payé pour 24 h. En hiver, choisis une aire avec électricité.",
      nuits: [
        { type: "Aire", nom: "Aire Camping-Car Park de Ploumanac'h", txt: "À environ 3 km de Trégastel, l'aire de la veille, avec l'électricité. Voir le jour 1 pour les détails.", pos: [48.8276, -3.4780], verif: true }
      ]
    },
    {
      j: 3, ville: "Lannion", theme: "La vieille ville, le marché et le Léguer", km: 22,
      pos: [48.7322, -3.4588],
      trace: [[48.8329, -3.5139], [48.8134, -3.5397], [48.8011, -3.5755], [48.7695, -3.5627], [48.7314, -3.4663]],
      photos: [
        { src: "photos/41-lannion-place-leclerc.jpg", legende: "Façades d'ardoise et pans de bois, place du Général-Leclerc" },
        { src: "photos/42-lannion-rue-pans-de-bois.jpg", legende: "Les maisons à pans de bois du vieux Lannion, avec le pub Le Barn's au pied" },
        { src: "photos/48-lannion-maison-pans-de-bois.jpg", legende: "Une maison à pans de bois rouges, dans une ruelle du vieux Lannion, avec sa grande photo de fête bretonne en vitrine" },
        { src: "photos/43-lannion-rue-pluie.jpg", legende: "Les pavés luisants sous la pluie et les décorations de fin d'année" },
        { src: "photos/40-lannion-leguer.jpg", legende: "Le Léguer à marée basse, au cœur de Lannion" },
        { src: "photos/45-lannion-monastere-sainte-anne.jpg", legende: "Au bord du Léguer, l'ancien monastère Sainte-Anne, aujourd'hui la médiathèque" },
        { src: "photos/46-lannion-leguer-soleil.jpg", legende: "Balade le long du Léguer, quand le soleil revient" },
        { src: "photos/47-lannion-vallee-leguer.jpg", legende: "La vallée boisée du Léguer, à marée basse" },
        { src: "photos/44-lannion-lettres.jpg", legende: "Lannion, sous un ciel bien breton" }
      ],
      voir: [
        { nom: "La vieille ville et la place du Général-Leclerc", txt: "À 10 minutes à pied du parking, le cœur historique de Lannion : rues pavées, maisons à pans de bois et façades couvertes d'ardoise. Sur la place du Général-Leclerc, plusieurs maisons anciennes sont inscrites aux monuments historiques depuis les années 1920.", pos: [48.7321, -3.4585] },
        { nom: "Le marché et les halles", txt: "Le marché de Lannion a lieu le jeudi et le dimanche, avec la même ampleur les deux jours. À la belle saison, on y compte entre 400 et 700 exposants. Le 31 décembre, jour de notre passage, il y en avait encore au moins 150 ! Des étals dans les rues et, à l'abri de la pluie, les halles avec leurs primeurs et un comptoir de thés et cafés. (Horaires à vérifier.)" },
        { nom: "La balade le long du Léguer", txt: "Après le marché, on a suivi le Léguer à pied, au fil des quais puis dans sa vallée boisée. À marée basse, la rivière laisse voir ses bancs de vase et ses petites cascades. On s'est contentés d'une petite promenade d'une heure, mais on peut aller bien plus loin : le chemin de halage suit l'estuaire du Léguer vers la mer sur plusieurs kilomètres (environ 5 à 10 km selon les tracés, à vérifier). ⚠️ Le chemin est interdit aux vélos : on le fait à pied.", pos: [48.7280, -3.4560] },
        { nom: "À voir aussi : l'église de Brélévenez et ses 140 marches", txt: "En haut de la colline, une église du XIIe siècle en granit rose, classée monument historique, entre art roman et gothique. On y monte depuis le centre par un escalier de 140 marches bordé de maisons,.", pos: [48.736, -3.4586] },
        { nom: "À voir aussi : la distillerie Warenghem", txt: "À la sortie de Lannion, route de Guingamp, une distillerie familiale fondée en 1900 et connue pour son whisky breton Armorik. Une bonne idée de visite un jour de pluie. Infos : distillerie-warenghem.bzh", pos: [48.7244, -3.4333] },
        { nom: "À voir aussi : la vallée de Goas Lagorn", txt: "En prolongeant le chemin de halage du Léguer vers Beg Léguer, une petite vallée sauvage entre mer et forêt.", pos: [48.7436, -3.5491] },
        { nom: "À voir aussi : le Radôme de Pleumeur-Bodou", txt: "Sur la route côtière, la grosse boule blanche du Radôme protège l'antenne qui a capté en 1962 la première transmission télévisée en mondovision, grâce au satellite Telstar. Autour : la Cité des Télécoms et le Planétarium.", pos: [48.7847, -3.5167] },
        { nom: "À voir aussi : le tour de l'Île-Grande", txt: "Reliée au continent par un petit pont depuis 1891, l'Île-Grande se parcourt à pied par un sentier balisé, entre anciennes carrières de granit et station de la LPO (comptez environ 2 h 30).", pos: [48.8011, -3.5755] }
      ],
      pepite: "Notre coup de cœur du jour : le grand marché, le jeudi et le dimanche. Même un 31 décembre, sous la pluie, plus de 150 exposants dans les rues et les halles. Organise ton étape pour être à Lannion un jeudi ou un dimanche matin !",
      route: "De Trégastel à Lannion, on a pris le chemin des écoliers : la route qui longe la côte par l'Île-Grande et Trébeurden, avant de redescendre vers Lannion. On ne s'y est pas arrêtés cette fois.",
      adresses: [
        { type: "Crêperie", nom: "Crêperie de la Place", txt: "Sur la place du Général-Leclerc, au cœur du vieux Lannion. Notre dîner du soir : une galette aux Saint-Jacques, fondue de poireaux, crème et salade, puis une gourmande aux pommes caramel en dessert. Franchement très bon. Le cadre est très agréable, avec ses murs en vieilles pierres, et le personnel très accueillant et drôle : super ! Réservation : 02 96 45 88 20 (d'après OpenStreetMap).", pos: [48.7321, -3.4583] },
        { type: "Bar", nom: "Le Barn's", txt: "Un pub installé dans les maisons à pans de bois, entre la place du Général-Leclerc et la rue des Chapeliers, avec sa terrasse. Notre pause pendant le marché : un très bon vin chaud, dans une ambiance sympa et chaleureuse. Tél. : 02 96 38 37 68.", pos: [48.7320, -3.4581] }
      ],
      leon: "Première tentative pour rejoindre la vieille ville de Lannion : à mi-chemin, il s'est mis à tomber des cordes. Demi-tour ! En Bretagne, garde toujours un ciré à portée de main… et un plan B au chaud dans le camping-car.",
      nuits: [
        { type: "Aire (en saison)", nom: "Aire Onlypark de Lannion (Roud ar Roc'h)", txt: "Pour dormir en saison : au bord du Léguer, juste à côté du camping Les Deux Rives. Ouverte du printemps à l'automne : fin décembre, son site annonçait une réouverture le 5 mai 2027 (dates à vérifier chaque année). D'après le site officiel : 9 € les 24 h (de midi à midi), 13 € en juillet-août, hors électricité et taxe de séjour (0,66 € par personne et par nuit). Vidange et remplissage par jeton à 2,50 € les 20 minutes, réservés aux campeurs de l'aire. Bornes électriques 10 A, jeton à 2,50 € les 4 h. Pas de sanitaires. Animaux admis, tenus en laisse. Infos : www.onlypark.fr/aire-camping-car-lannion/", pos: [48.7239, -3.4493], verif: true },
        { type: "Parking (en hiver)", nom: "Parking camping-cars le long du Léguer", txt: "Notre nuit fin décembre, quand l'aire est fermée. Sur la rive gauche du Léguer, à Lannion. Franchement, pas super : s'il n'y avait pas eu d'autres camping-cars, on n'y serait pas restés. Mais il a le mérite d'exister ! Adresse d'après OpenStreetMap : 11 rue des Acacias, au niveau du magasin France Pare-Brise. Gratuit, mais aucun service : ni eau, ni vidange, ni électricité. Fais le plein d'eau et les vidanges avant d'arriver.", pos: [48.7314, -3.4663], verif: true }
      ]
    },
    {
      j: 4, ville: "Trévou-Tréguignec", theme: "La plage de Trestel, sous la tempête", km: 21,
      pos: [48.8187, -3.3553],
      trace: [[48.7314, -3.4663], [48.8187, -3.3553]],
      photos: [
        { src: "photos/50-trestel-plage-tempete.jpg", legende: "La plage de Trestel un jour de tempête, à marée basse" },
        { src: "photos/51-trestel-pins-falaise.jpg", legende: "Les pins sur la falaise, au bout de la plage de Trestel" },
        { src: "photos/52-trestel-maree-basse.jpg", legende: "Le sable mouillé reflète le ciel, et la mer au loin s'agite" },
        { src: "photos/53-trestel-vers-le-bourg.jpg", legende: "La plage de Trestel, côté village" },
        { src: "photos/57-trestel-digue-soleil.jpg", legende: "Le lendemain, le soleil revient sur la plage de Trestel" },
        { src: "photos/58-trestel-contre-jour.jpg", legende: "La plage de Trestel à contre-jour, entre deux nuages" },
        { src: "photos/54-trevou-rochers-vagues.jpg", legende: "Sur le sentier après la plage, les vagues sur les rochers" },
        { src: "photos/55-trevou-rochers-eclaircie.jpg", legende: "Rochers, mer agitée et belle éclaircie" },
        { src: "photos/56-trevou-crique-galets.jpg", legende: "Une petite crique de galets, au bout du sentier" }
      ],
      voir: [
        { nom: "La plage de Trestel", txt: "La grande plage de sable au bord de laquelle se trouve l'aire de camping-cars. L'anecdote : c'est une ancienne forêt engloutie par la mer ! Au XIXe siècle, des habitants fouillaient la plage à la pioche pour en sortir des troncs d'aulnes et de chênes enfouis à 60 ou 80 cm sous le sable, puis les revendaient. Les prairies voisines portent d'ailleurs le nom breton de Pen-ar-Guern, « le commencement de l'aulnaie ». Notre balade ? Un vent de folie avec la tempête, on tenait à peine debout ! Mais quelle plage : très grande, magnifique, encadrée de rochers et de falaises de chaque côté. On l'imagine sublime en été. Le lendemain, toujours avec pas mal de vent, une grande balade d'environ 45 minutes sur le chemin qui longe la plage puis continue après les rochers, avec de belles éclaircies.", pos: [48.8180, -3.3560] }
      ],
      pepite: "Notre coup de cœur du jour : la plage de Trestel. Immense, encadrée de rochers et de falaises, magnifique sous la tempête comme sous les éclaircies du lendemain.",
      route: "Aucun problème pour rejoindre Trévou-Tréguignec depuis Lannion : les camping-cars passent très bien, pas de souci sur la route.",
      adresses: [
        { type: "Restaurant", nom: "Maison Mouette", txt: "Rue de Trestel, à une centaine de mètres de l'aire de camping-cars : restaurant, café et bar. Recommandé par nos voisins d'aire, qui y ont dîné et l'ont trouvé très bon.", pos: [48.8194, -3.3551] }
      ],
      nuits: [
        { type: "Aire", nom: "Aire Camping-Car Park de Trévou-Tréguignec", txt: "Notre refuge un soir de grosse tempête, près de la plage de Trestel. Bon à savoir : l'aire est de l'autre côté de la route, derrière les maisons, et donc relativement bien abritée du vent de mer. Sur place, on a bien eau, vidange et électricité. On a payé environ 13,62 € la nuit début janvier (montant à confirmer). D'après OpenStreetMap : aire du réseau Camping-Car Park, ouverte toute l'année, 24 places, eau, vidange, électricité, toilettes et wifi, camping-cars jusqu'à 9 m, environ 12,70 € la nuit d'octobre à avril et 14,30 € le reste de l'année. Infos et réservation : www.campingcarpark.com. (À compléter avec notre vécu.)", pos: [48.8187, -3.3553], verif: true }
      ]
    },
    {
      j: 5, ville: "Tréguier", theme: "La cathédrale et la vieille ville", km: 12,
      pos: [48.7878, -3.2307],
      trace: [[48.8187, -3.3553], [48.7886, -3.2250], [48.7878, -3.2307]],
      photos: [
        { src: "photos/60-treguier-cathedrale-fleche.jpg", legende: "La cathédrale Saint-Tugdual et sa haute flèche de granit" },
        { src: "photos/61-treguier-porche-sculpte.jpg", legende: "Un porche sculpté de la cathédrale" },
        { src: "photos/63-treguier-maisons-tours.jpg", legende: "Maisons anciennes à tourelles, au pied de la vieille ville" },
        { src: "photos/64-treguier-pans-de-bois.jpg", legende: "Pans de bois en croisillons, dans une rue du centre" },
        { src: "photos/66-treguier-vieilles-poutres.jpg", legende: "Façades colorées autour d'une place du centre" },
        { src: "photos/67-treguier-maison-rouge.jpg", legende: "Une grande maison à pans de bois rouges" },
        { src: "photos/65-treguier-ruelle-pavee.jpg", legende: "Une ruelle pavée entre les murs de pierre" },
        { src: "photos/62-treguier-port.jpg", legende: "Le port de Tréguier, sur la rivière, un jour de grand ciel bleu" }
      ],
      voir: [
        { nom: "La cathédrale Saint-Tugdual", txt: "Sur la grande place, l'ancienne cathédrale de l'évêché de Tréguier, l'un des neuf évêchés de la Bretagne historique. Elle abrite le tombeau de saint Yves, patron des avocats et de la Bretagne : chaque année, vers le 19 mai, un grand pardon y attire des pèlerins. C'est aussi l'une des sept cathédrales étapes du Tro Breiz, le grand pèlerinage autour de la Bretagne. Sa silhouette est étonnante : pas de tour sur la façade, mais trois tours au-dessus du transept, dont la tour de Hastings, un reste roman de la cathédrale précédente. On y trouve aussi le tombeau du duc Jean V de Bretagne.", pos: [48.7878, -3.2307] },
        { nom: "La vieille ville", txt: "Autour de la cathédrale, des rues pavées, des ruelles entre les murs de pierre et de belles maisons à pans de bois, rouges, bleues ou en croisillons.", pos: [48.7870, -3.2320] }
      ],
      pepite: "Notre coup de cœur du jour : la cathédrale Saint-Tugdual, qui domine la grande place avec sa haute flèche de granit et ses porches sculptés.",
      route: "On s'est arrêtés à Tréguier pour faire le plein de gasoil, puis on s'est posés sur le port, sur le parking réservé aux camping-cars. De là, on monte à pied jusqu'à la grande place de la cathédrale.",
      adresses: [
        { type: "Parking", nom: "Parking camping-cars du port", txt: "Sur le port de Tréguier, un parking réservé aux camping-cars, pratique pour visiter la ville à pied. Gratuit, mais aucun service : ni eau, ni vidange, ni électricité.", pos: [48.7886, -3.2250] },
        { type: "Boulangerie", nom: "Boulangerie Patrick Dussurgey", txt: "13 place du Martray, la grande place au pied de la cathédrale : c'est là qu'on a trouvé notre pain et des kouign-amann. Verdict : des kouign-amann délicieux ! Ouverte du mardi au samedi de 7 h à 19 h et le dimanche de 7 h à 13 h, fermée le lundi (horaires à vérifier). Tél. : 02 96 92 20 67.", pos: [48.7871, -3.2306] },
        { type: "Crêperie", nom: "Ker Lipous", txt: "10 place du Martray, sur la grande place au pied de la cathédrale : c'est là qu'on a acheté nos crêpes. Bon à savoir : c'était bien ouvert un samedi de janvier, alors que les horaires affichés en ligne l'annonçaient fermé. Verdict : des crêpes délicieuses ! Tél. : 07 81 79 30 06.", pos: [48.7871, -3.2303] }
      ],
      nuits: []
    }
  ],
  avantDepart: [
    "Prévois de bonnes chaussures : le GR 34, le sentier des douaniers, longe toute la côte."
  ]
};
