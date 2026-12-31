/* © 2026 Léon se balade (leonsebalade.com) – tous droits réservés. Reproduction ou revente interdites. */
/* Contenu du roadbook. Photo facultative par jour : photo: { src: "photos/j3.jpg", legende: "..." }. Les nuits marquées "verif:true" sont à revérifier (tarifs, horaires, accès) avant publication. */
window.ROADBOOK = {
  id: "rb44",
  court: "Loire-Atlantique",
  titre: "De Nantes à l'océan en 7 jours",
  sousTitre: "Une boucle en Loire-Atlantique, par Clisson, la Côte de Jade, La Baule, Guérande et la Brière",
  gabarit: "Pensé pour les camping-cars jusqu'à 7,50 m",
  totalKm: 315,
  langues: ["fr", "en", "es", "de", "nl"],
  intro: "Une boucle au départ de Nantes : le vignoble du Muscadet, la Côte de Jade, l'estuaire et ses géants d'acier, les marais salants de Guérande et le silence de la Brière. Des étapes courtes (jamais plus de 80 km), pour avoir le temps de vivre plutôt que de rouler.",
  jours: [
    {
      j: 1, ville: "Nantes", theme: "Éléphant, château et guinguettes", km: 0,
      pos: [47.2160, -1.5497],
      trace: [[47.2436, -1.5601], [47.2160, -1.5497], [47.2066, -1.5641]],
      photos: [
        { src: "photos/100-nantes-chateau-ducs.jpg", legende: "Le château des ducs de Bretagne, à Nantes" },
        { src: "photos/101-nantes-passage-pommeraye.jpg", legende: "Le passage Pommeraye et ses escaliers sculptés", credit: { auteur: "Velvet", licence: "CC BY-SA 3.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/3.0/deed.fr", source: "https://commons.wikimedia.org/wiki/File:Nantes_passage_pommeraye.JPG" } },
        { src: "photos/102-nantes-grand-elephant.jpg", legende: "Le Grand Éléphant des Machines de l'île", credit: { auteur: "Guilhem Vellut", licence: "CC BY 2.0", licenceUrl: "https://creativecommons.org/licenses/by/2.0/deed.fr", source: "https://commons.wikimedia.org/wiki/File:Les_Machines_de_l%27Ile_@_Nantes_(7936101566).jpg" } },
        { src: "photos/103-nantes-carrousel-mondes-marins.jpg", legende: "Le Carrousel des Mondes Marins, sur l'île de Nantes", credit: { auteur: "Fab5669", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/deed.fr", source: "https://commons.wikimedia.org/wiki/File:Nantes_-_carrousel_des_mondes_marins_(03).JPG" } },
        { src: "photos/71-trentemoult-maisons.jpg", legende: "Les maisons colorées de Trentemoult", credit: { auteur: "Eagertourist", licence: "CC0", licenceUrl: "https://creativecommons.org/publicdomain/zero/1.0/deed.fr", source: "https://commons.wikimedia.org/wiki/File:Trentemoult_(Rez%C3%A9).jpg" } }
      ],
      voir: [
        { nom: "Les Machines de l'île", txt: "Sur l'île de Nantes, à la place des anciens chantiers navals. Le Grand Éléphant, en bois et en acier, mesure 12 m de haut, pèse plus de 48 tonnes et emmène jusqu'à 52 passagers sur son dos. À côté, la Galerie des Machines et le Carrousel des Mondes Marins, un manège géant de 25 m de haut sur trois étages, peuplé de créatures marines. Pour la balade à dos d'éléphant (environ 30 minutes à bord, autour de 12 € par adulte), le mieux est de réserver à l'avance, surtout en été. Mais pas de panique : on trouve aussi des billets sur place, le jour même, selon les places restantes. Il y a trois points d'embarquement, à 5 à 10 minutes à pied les uns des autres : regarde bien lequel est indiqué sur ton billet et arrive en avance (infos à vérifier sur le site des Machines). Le tour de Carrousel est aussi autour de 12 € par adulte. Les tarifs changent selon les saisons : vérifie-les avant d'y aller.", pos: [47.2066, -1.5641] },
        { nom: "Château des ducs de Bretagne", txt: "La cour et les remparts sont en accès libre : un tour de chemin de ronde suffit déjà à ton bonheur. Le musée d'histoire est payant. C'était la résidence du duc François II, le père d'Anne de Bretagne, née à Nantes en 1477. En 1440, Gilles de Rais, souvent associé à la légende de Barbe-Bleue, y a été enfermé. En 1598, Henri IV s'y serait exclamé : « Ventre Saint-Gris, les ducs de Bretagne n'étaient pas de petits compagnons ! » C'est sans doute ici qu'il a signé l'édit de Nantes. Et le 25 mai 1800, la tour des Espagnols, qui servait de poudrière, a explosé.", pos: [47.2160, -1.5497] },
        { nom: "Passage Pommeraye", txt: "Une galerie marchande construite de 1840 à 1843, sur trois niveaux, tout en escaliers sculptés. 10 minutes, mais quel décor ! Adolescent, le cinéaste Jacques Demy y fréquentait un ciné-club et y a échangé son Meccano contre sa première petite caméra. Il en a fait plus tard le décor de son film Lola (1961).", pos: [47.2128, -1.5594] },
        { nom: "Trentemoult en Navibus", txt: "Le petit bateau-bus traverse la Loire avec un simple ticket de tram. De l'autre côté, l'ancien village de pêcheurs est devenu un quartier d'artistes aux maisons très colorées. Au XIXᵉ siècle, des capitaines au long cours, dont des cap-horniers, s'y sont fait construire de belles maisons, avec des jardins plantés de végétaux rapportés de leurs voyages.", pos: [47.1955, -1.5767] }
      ],
      pepite: "Le soir, file au bout de l'île de Nantes, sur le quai des Antilles : les anneaux de Buren s'illuminent au-dessus de la Loire. Coucher de soleil gratuit garanti.",
      route: "Ne cherche pas à te garer dans le centre : rues étroites, parkings souterrains limités à 1,90 m. Laisse ton camping-car au camping et prends le tram (ligne 2, arrêt à deux pas).",
      nuits: [
        { type: "Camping", nom: "Nantes Camping (Petit Port)", txt: "On habite à côté, alors on dort chez nous, mais c'est le camping qu'on recommande : un bar-restaurant avec une super terrasse, la patinoire et la piscine du Petit Port presque en face, le quartier des facs tout autour et le tram juste à côté pour rejoindre le centre-ville en peu de temps. Téléphone : 02 40 74 47 94 (d'après OpenStreetMap).", pos: [47.2436, -1.5601] }
      ],
      adresses: [
        { type: "Quartier", nom: "Le Bouffay", txt: "Le vieux Nantes, à deux pas du château : on peut s'y perdre ! Des crêperies et plein de petits restaurants très sympas.", pos: [47.2149, -1.5535] },
        { type: "Bar-restaurant", nom: "Le Lieu unique", txt: "Dans l'ancienne biscuiterie LU, celle du Petit Beurre, devenue un lieu de culture : un bar, un restaurant, des concerts et des expositions. Téléphone : 02 40 12 14 34 (d'après OpenStreetMap).", pos: [47.2153, -1.5456] },
        { type: "Restaurant", nom: "La Civelle", txt: "Au bord de la Loire, à Trentemoult : une adresse très chouette. Téléphone : 02 40 75 46 60 (d'après OpenStreetMap).", pos: [47.1949, -1.5830] },
        { type: "Guinguette", nom: "La Cantine du Voyage", txt: "Un restaurant éphémère : l'été, une grande cantine en plein air s'installe à côté du Hangar à Bananes, au bout de l'île de Nantes, tout près des anneaux de Buren. Ouverte seulement à la belle saison : horaires à vérifier.", pos: [47.2018, -1.5724] },
        { type: "Bar-restaurant", nom: "Le Berlin 1989", txt: "Un bar-restaurant très sympa, tout près du camping du Petit Port. Téléphone : 02 28 30 95 20 (d'après OpenStreetMap).", pos: [47.2411, -1.5574] },
        { type: "Bar", nom: "La Maison", txt: "Un bar sympa en centre-ville, rue Lebrun. Téléphone : 02 40 37 04 12 (d'après OpenStreetMap).", pos: [47.2203, -1.5496] },
        { type: "Bar", nom: "Le Bateau-Lavoir", txt: "Un bar sympa sur un ancien bateau-lavoir, amarré au bord de l'Erdre.", pos: [47.2313, -1.5495] }
      ],
      teste: "Le Grand Éléphant est incroyable, on adore ! Et le Carrousel des Mondes Marins est fou, tellement grand. C'est assez cher, mais fabuleux.",
      leon: "Un éléphant de 12 mètres qui se promène dans la rue… Pour une fois, ton camping-car ne sera pas le plus gros du quartier !"
    },
    {
      j: 2, ville: "Clisson", theme: "Un air d'Italie au pays du Muscadet", km: 35,
      pos: [47.0868, -1.2817],
      trace: [[47.2436, -1.5601], [47.17, -1.40], [47.0868, -1.2817]],
      photos: [
        { src: "photos/72-clisson-chateau-pont.jpg", legende: "Le château de Clisson et le pont de la Vallée, sur la Sèvre nantaise", credit: { auteur: "MOSSOT", licence: "CC BY 3.0", licenceUrl: "https://creativecommons.org/licenses/by/3.0/deed.fr", source: "https://commons.wikimedia.org/wiki/File:Clisson_-_Ch%C3%A2teau_et_pont_de_la_Vall%C3%A9e.JPG" } },
        { src: "photos/73-clisson-pont-vallee.jpg", legende: "Le pont de la Vallée, à Clisson", credit: { auteur: "Duch", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/deed.fr", source: "https://commons.wikimedia.org/wiki/File:Pont_de_la_Vall%C3%A9e,_Clisson.jpg" } }
      ],
      voir: [
        { nom: "La cité de Clisson", txt: "Le 24 janvier 1794, pendant les guerres de Vendée, les colonnes infernales détruisent complètement la ville, qui reste déserte pendant deux ans. En 1798, deux frères nantais revenus d'Italie, Pierre et François Cacault, tombent sous le charme de la vallée ; avec le sculpteur Lemot, ils la font renaître à l'italienne : toits de tuiles, campaniles, ponts sur la Sèvre et la Moine. On se croirait en Toscane.", pos: [47.0868, -1.2817] },
        { nom: "Le château de Clisson", txt: "Une forteresse médiévale en ruines spectaculaires, perchée sur la rivière. C'est là qu'est né en 1336 Olivier de Clisson, connétable de France, surnommé « le Boucher » pour sa cruauté au combat et « l'Éborgné d'Auray ». Sa mère, Jeanne de Belleville, serait devenue pirate pour venger son mari, décapité sur ordre du roi : la légende l'a surnommée la « Lionne sanglante ».", pos: [47.0876, -1.2795] },
        { nom: "Le domaine de la Garenne Lemot", txt: "Un parc romantique avec villa et temple antique, gratuit, idéal pour la balade de l'après-midi. Il a été aménagé par François-Frédéric Lemot, le sculpteur de la statue équestre d'Henri IV du Pont-Neuf, à Paris. Le temple de Vesta, la plus grande fabrique du parc, a été construit de 1819 à 1822.", pos: [47.0835, -1.2760] },
        { nom: "Le site du Hellfest", txt: "Le Champ-Louet, où se tient chaque année en juin le Hellfest, le plus grand festival de musique metal de France et un rendez-vous incontournable (450 000 festivaliers sur 7 jours en 2022). Le site se visite toute l'année, sauf pendant le montage, le festival et le démontage : un très grand parc, très sympa pour les enfants comme pour les adultes. On y voit la statue géante de Lemmy Kilmister, le chanteur de Motörhead : 12 m de métal, qui renferme une partie de ses cendres. Envie d'aller au festival ? Les billets partent très vite, souvent un an à l'avance : sois rapide !", pos: [47.0968, -1.2676] },
        { nom: "Une cave du Muscadet", txt: "Le vignoble commence aux portes de Clisson : dégustation chez un vigneron (le « Clisson », cru communal du Muscadet, vaut le détour). Avec modération : il faut un conducteur pour la suite !" }
      ],
      pepite: "Le pont de la Vallée et les halles en bois du XIVᵉ siècle, parmi les plus vieilles de France (marché le vendredi) : passe-y tôt le matin, quand la lumière glisse sur la Sèvre.",
      route: "Le centre historique est pentu et très étroit : on n'y entre pas en camping-car. Gare-toi en périphérie et termine à pied.",
      nuits: [
        { type: "Accueil", nom: "Domaine de l'Aiguillette", txt: "Chez un vigneron, pas loin de Clisson, à Mouzillon. L'accueil est super agréable et sympathique. Un espace en cailloux est aménagé pour les camping-cars, avec vue sur les vignes, et il y aurait même une douche et des WC pendant les horaires d'ouverture (ça, on ne l'a pas testé). Le petit plus : on peut y faire des dégustations et acheter son vin.", pos: [47.1257, -1.2945] },
        { type: "Camping", nom: "Camping du Moulin", txt: "On ne l'a pas testé, mais il paraît qu'il est très chouette et vraiment sympa : une super base pour visiter Clisson à pied, au nord de la ville. D'après OpenStreetMap : 3 étoiles, eau potable et électricité. Ouvert en gros des vacances de printemps à fin septembre (dates exactes à vérifier chaque année). Téléphone : 02 40 54 44 48.", pos: [47.0958, -1.2839], verif: true },
        { type: "Aire", nom: "Aire de service du Leclerc de Clisson", txt: "Sur le parking de la station Leclerc, 9 bis rue des Malifestes, à environ 600 m du site du Hellfest. Pratique pour faire le plein, les vidanges et les courses. Elle est bien adaptée aux camping-cars : on y est passés faire nos courses. Pour y dormir, vérifie que la nuit y est autorisée. Stationnement gratuit, vidange gratuite et plein d'eau pour 2 € (prévois deux pièces de 1 €). Pas d'électricité. Infos à vérifier sur place.", pos: [47.0991, -1.2797], verif: true }
      ],
      adresses: [
        { type: "Bar-restaurant", nom: "Hell City", txt: "Un endroit unique, sur le site mythique du Hellfest : un brewpub (il brasse sa propre bière) et restaurant à l'esprit rock, à l'entrée du site du Hellfest, 1 rue du Champ-Louet. Ouvert 7 jours sur 7 à partir de midi, avec une terrasse. Depuis juillet 2025, il y a aussi une aire de jeux pour les enfants et un petit bar à churros, gaufres et crêpes. Téléphone : 02 21 81 21 70. Horaires à vérifier avant d'y aller (d'après l'office de tourisme du vignoble nantais).", pos: [47.0968, -1.2676] }
      ],
      teste: "On a visité Clisson et c'est charmant : le centre historique, les ponts, les petites ruelles et la halle en bois. Franchement, c'est une très jolie ville, avec aussi des artistes peintres : on a jeté un œil à plusieurs ateliers, mais on ne se souvient plus de leurs noms ! On peut aussi y faire du canoë sur la Sèvre (loueurs et horaires à vérifier). Et pour les courses, le plein d'eau et la vidange, l'aire du Leclerc est bien pratique.",
      leon: "Une soute de camping-car, c'est parfait pour ramener quelques bouteilles. Enfin… quelques. Pense quand même à garder de la place pour les courses."
    },
    {
      j: 3, ville: "Pornic", theme: "La Côte de Jade", km: 75,
      pos: [47.1155, -2.1030],
      trace: [[47.0868, -1.2817], [47.10, -1.65], [47.1155, -2.1030], [47.1330, -2.2440]],
      photos: [
        { src: "photos/74-pornic-port-chateau.jpg", legende: "Le vieux port de Pornic et son château", credit: { auteur: "Chin844", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/deed.fr", source: "https://commons.wikimedia.org/wiki/File:Vue_Pornic.jpg" } },
        { src: "photos/75-prefailles-pointe-saint-gildas.jpg", legende: "La pointe Saint-Gildas, à Préfailles", credit: { auteur: "Kev22", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/deed.fr", source: "https://commons.wikimedia.org/wiki/File:Pr%C3%A9failles_-_Pointe_Saint-Gildas_01.jpg" } }
      ],
      voir: [
        { nom: "Le vieux port de Pornic", txt: "Le château, les maisons de pêcheurs et le Curé nantais à goûter : un fromage à croûte lavée né en 1880 à Saint-Julien-de-Concelles, d'une recette transmise, dit-on, par un curé de passage, et fabriqué à Pornic depuis 1987. Le château, bâti en bois au Xᵉ siècle par le duc Alain Barbetorte puis en pierre par les seigneurs de Rais, a appartenu au XVᵉ siècle à Gilles de Rais, notre « Barbe-Bleue » du jour 1 : il lui a été confisqué au moment de son procès. Au XIXᵉ siècle, Flaubert et Renoir sont venus chercher l'inspiration à Pornic.", pos: [47.1155, -2.1030] },
        { nom: "Le sentier des douaniers", txt: "Le GR 8 longe les criques entre Pornic et Préfailles : quelques kilomètres de falaises et de petites plages cachées.", pos: [47.1210, -2.1450] },
        { nom: "La pointe Saint-Gildas", txt: "Le bout du monde de la Loire-Atlantique : vue sur l'estuaire, Noirmoutier par temps clair et le passage des cargos. On y trouve aussi les blockhaus du mur de l'Atlantique, un phare et un sémaphore transformé en musée. Fin 1999, la pointe a été touchée par la marée noire de l'Erika. Et le quartier voisin de Port-aux-Goths doit son nom, dit la tradition, aux pirates goths qui auraient sévi dans la région.", pos: [47.1330, -2.2440] }
      ],
      pepite: "Les pêcheries sur pilotis : ces cabanes perchées au-dessus de l'eau, avec leur grand carrelet, sont le symbole de la côte. Au coucher du soleil, c'est carte postale assurée.",
      route: "En juillet-août, le centre de Pornic et le port sont saturés : arrive avant 10 h ou après 17 h. Évite la corniche de la Noëveillard avec un grand gabarit.",
      nuits: [
        { type: "Aire", nom: "Aire Camping-Car Park de Préfailles-Pinettes", txt: "Notre aire préférée sur la Côte de Jade, très très bien : le long du GR 8, à 100 m de la plage, et elle a tout (d'après OpenStreetMap : eau, vidange et électricité). Compte entre 15 et 18 € la nuit selon la saison. L'été, elle est souvent complète : mieux vaut réserver à l'avance.", pos: [47.1369, -2.2384] }
      ],
      adresses: [
        { type: "Glacier", nom: "La Fraiseraie", txt: "LE glacier de Pornic, avec une très grosse renommée dans le coin : un incontournable ! Place du Petit-Nice, près du vieux port. Téléphone : 02 40 82 41 61 (d'après OpenStreetMap). Il y a aussi une boutique rue de Strasbourg.", pos: [47.1146, -2.1048] },
        { type: "Crêperie", nom: "Crêperie Bleue", txt: "Dans le petit bourg de Préfailles, rue Joseph-Laraison, une crêperie plutôt sympa.", pos: [47.1278, -2.2201] },
        { type: "Boulangerie", nom: "Boulangerie de la Pointe", txt: "Dans le petit bourg de Préfailles, près de la plage. Téléphone : 02 40 21 60 66 (d'après OpenStreetMap).", pos: [47.1280, -2.2196] },
        { type: "Bar", nom: "Un bar avec une belle terrasse", txt: "Dans le petit bourg de Préfailles, un bar plutôt sympa avec une belle terrasse. On ne se souvient plus de son nom !" }
      ],
      teste: "Sur la Côte de Jade, on dort quasiment tout le temps à l'aire des Pinettes, à Préfailles. On y est franchement très bien, le long du sentier côtier et à deux pas de la plage.",
      leon: "Une pêcherie, c'est une cabane avec un grand filet. Un camping-car, c'est une cabane avec quatre roues. Chacun son truc."
    },
    {
      j: 4, ville: "Saint-Nazaire", theme: "Le serpent, le pont et les paquebots", km: 35,
      pos: [47.2783, -2.2018],
      trace: [[47.1330, -2.2440], [47.2336, -2.1683], [47.2850, -2.1700], [47.2783, -2.2018], [47.2836, -2.3920]],
      photos: [
        { src: "photos/94-pont-saint-nazaire.jpg", legende: "Sur le pont de Saint-Nazaire" },
        { src: "photos/80-saint-nazaire-base-sous-marine.jpg", legende: "La base sous-marine de Saint-Nazaire, vue de l'autre côté du bassin", credit: { auteur: "Seb35", licence: "CC0", licenceUrl: "https://creativecommons.org/publicdomain/zero/1.0/deed.fr", source: "https://commons.wikimedia.org/wiki/File:Base_sous-marine_de_Saint-Nazaire_vue_d%E2%80%99en_face.jpg" } }
      ],
      voir: [
        { nom: "Le Serpent d'océan", txt: "À Saint-Brevin, un squelette de serpent géant de 130 m qui sort de la mer (œuvre de Huang Yong Ping). À marée basse, on peut marcher le long de ses vertèbres.", pos: [47.2336, -2.1683] },
        { nom: "Le pont de Saint-Nazaire", txt: "3,3 km au-dessus de l'estuaire, gratuit : la traversée la plus spectaculaire du voyage. Inauguré le 18 octobre 1975, il a été pendant près de 50 ans le plus long pont de France : 3 356 m en tout, et 61 m de tirant d'air pour laisser passer les navires.", pos: [47.2850, -2.1700] },
        { nom: "La base sous-marine", txt: "Le toit-terrasse est en accès libre : vue sur le port et les chantiers. À l'intérieur, Escal'Atlantic raconte les grands paquebots (payant). Construite par les Allemands à partir de 1941 pour abriter leurs sous-marins des bombardements, elle mesure 300 m de long et 18 m de haut, avec un toit épais d'environ 8 m : un bloc de 460 000 m³ de béton, pratiquement indestructible. Dans la nuit du 28 mars 1942, lors de l'opération Chariot, des commandos britanniques ont lancé un vieux destroyer bourré d'explosifs, le HMS Campbeltown, contre la porte de la forme Joubert, la seule cale de la façade atlantique capable d'accueillir le grand cuirassé allemand Tirpitz. Le bateau a explosé quelques heures plus tard : la cale est restée hors d'usage jusqu'à la fin de la guerre.", pos: [47.2783, -2.2018] },
        { nom: "Les chantiers navals", txt: "On voit souvent un paquebot géant en construction depuis la ville. Des visites guidées des chantiers existent : réserve à l'avance. C'est ici que sont nés les paquebots Normandie et France, le Queen Mary 2, le plus grand paquebot du monde à sa livraison en 2003, et le Wonder of the Seas." },
        { nom: "La Baule", txt: "Une immense plage : une baie de sable de 9 km, de Pornichet au Pouliguen. Balade-toi sur toute la promenade de la plage Benoît (l'esplanade Benoît), au bout de la baie, du côté du Pouliguen : là, il n'y a plus de voitures, rien que la mer. Puis perds-toi dans les allées ombragées du Bois d'Amour, avec ses villas Belle Époque. Pour le shopping, l'avenue du Général-de-Gaulle est remplie de boutiques : attention à la carte bleue, ça chauffe ! En été, il y a beaucoup de monde : viens plutôt en fin de journée.", pos: [47.2836, -2.3920] }
      ],
      pepite: "À Saint-Nazaire, l'avenue de la Havane et le jardin des plantes, côte à côte : d'après les Nazairiens, c'est la seule rue restée debout après les bombardements de la Seconde Guerre mondiale, qui ont détruit la ville à plus de 80 %. Le soir, profite du front de mer de Saint-Nazaire, très sympa. Ensuite, soit tu dors à Saint-Nazaire, soit tu files le lendemain à La Baule pour sa baie de 9 km, « la plus belle d'Europe » selon les Baulois (ils sont un peu chauvins).",
      route: "⚠️ Par grand vent, le pont de Saint-Nazaire peut être difficile, voire restreint, pour les véhicules hauts : consulte la météo et l'info trafic avant de traverser. Les deux mains sur le volant !",
      nuits: [
        { type: "Parking", nom: "Parking du quai du Commerce, à Saint-Nazaire", txt: "9, quai du Commerce. On y a dormi plusieurs fois, aucun souci : on a le droit de s'y garer le jour et d'y dormir la nuit. Ce n'est pas très bucolique, on est vraiment sur les quais du port, avec les hangars et les grues un peu plus loin, mais c'est idéal pour visiter la base sous-marine et le Petit Maroc à pied. Pas de services.", pos: [47.2744, -2.2042] },
        { type: "Parking", nom: "Parking de l'Étier, entre La Baule et Le Pouliguen", txt: "Au bord du port de plaisance, côté La Baule, le long du chemin de l'Étier. Un simple parking, sans aucun service, mais on est proche de tout. On en a profité pour faire pas mal de vélo et de balades tout autour : vraiment nickel.", pos: [47.2814, -2.4256] }
      ],
      adresses: [
        { type: "Restaurant", nom: "Le 16", txt: "À Saint-Nazaire, boulevard de Verdun : un très bon restaurant, de la cuisine traditionnelle revisitée face à la mer. Le chef, Jean-Daniel Houssais, y travaille surtout les produits de la mer, et la terrasse offre une belle vue sur l'estuaire. Téléphone : 02 40 15 41 89 (d'après OpenStreetMap).", pos: [47.2714, -2.2065] },
        { type: "Restaurant", nom: "Gamin", txt: "Au port, 1, avenue René-Coty, à Saint-Nazaire. Excellent ! Téléphone : 02 40 22 20 03 (d'après OpenStreetMap).", pos: [47.2726, -2.2026] },
        { type: "Brasserie", nom: "Le Petit Goinfre", txt: "Une brasserie, 3, passage Henri-Gautier, à Saint-Nazaire. Téléphone : 02 40 22 09 91 (d'après OpenStreetMap).", pos: [47.2743, -2.2068] },
        { type: "Bar", nom: "Le Levrette Café", txt: "10, place du Commando, à Saint-Nazaire, à deux pas du front de mer. Téléphone : 02 40 66 01 10 (d'après OpenStreetMap).", pos: [47.2716, -2.2050] },
        { type: "Hôtel-restaurant", nom: "L'Hermitage Barrière", txt: "À La Baule, esplanade Lucien-Barrière, face à la baie : le grand hôtel de luxe de la station, avec ses restaurants et son bar. Même sans y dormir, on peut s'y offrir un verre ou un repas pour l'ambiance. Téléphone : 02 40 11 46 46 (d'après OpenStreetMap).", pos: [47.2802, -2.4102] },
        { type: "Thalasso", nom: "La thalasso Barrière", txt: "À La Baule, avenue Pierre-Loti, à l'hôtel Le Royal : le centre de thalassothérapie du groupe Barrière, avec soins, spa et restaurant. On peut y aller même sans dormir à l'hôtel (tarifs à vérifier). Le restaurant est de standing : on n'y va pas en short et en claquettes ! Mais si tu as envie de te faire un bon restaurant, c'est une belle adresse. Téléphone : 02 40 11 48 48 (d'après OpenStreetMap).", pos: [47.2818, -2.4050] },
        { type: "Hôtel-restaurant", nom: "Le Castel Marie-Louise", txt: "À La Baule, avenue Heurteau : un manoir Belle Époque au milieu d'un parc, devenu un hôtel de luxe avec un restaurant gastronomique. Une adresse pour une grande occasion !", pos: [47.2810, -2.4079] }
      ],
      teste: "Le Serpent d'océan, on l'a fait : c'est sympa et assez original. Avec un petit rayon de soleil, c'est encore plus chouette. La base sous-marine, c'est vraiment à faire : elle a été très bien rénovée et c'est très instructif. Et aux chantiers, on aperçoit parfois des paquebots immenses, d'une hauteur incroyable. On n'est pas fans de ce genre de bateau, mais c'est un spectacle exceptionnel. Le Petit Maroc, on y retourne à chaque fois : on y flâne entre les bateaux de pêche et les petites maisons, le nez au vent, et on ne s'en lasse pas. Quant à La Baule, c'est un peu BCBG, mais ses plages sont magnifiques et on adore s'y promener. On y est venus pendant de nombreuses années, alors on connaît très bien le coin… même si on lui préfère Le Pouliguen, juste après, de l'autre côté du port : un vrai coup de cœur, avec sa belle jetée et ses magnifiques plages.",
      leon: "3,3 km de pont avec du vent de travers : c'est le moment idéal pour chanter à tue-tête. Ça rassure et personne ne t'entend."
    },
    {
      j: 5, ville: "Guérande", theme: "L'or blanc des marais salants", km: 45,
      pos: [47.3283, -2.4294],
      trace: [[47.2836, -2.3920], [47.3283, -2.4294], [47.3050, -2.4730], [47.2780, -2.4800], [47.2930, -2.5110], [47.3472, -2.5136]],
      photos: [
        { src: "photos/84-le-croisic-place.jpg", legende: "Une place du centre du Croisic" },
        { src: "photos/85-le-croisic-snsm.jpg", legende: "L'abri du canot de la SNSM, au Croisic" },
        { src: "photos/86-le-croisic-port.jpg", legende: "Le port du Croisic" },
        { src: "photos/87-le-croisic-bassin.jpg", legende: "Notre ancien camping-car, au bord d'un bassin du port du Croisic" },
        { src: "photos/88-la-turballe-plage.jpg", legende: "Rochers et plage à marée basse, à La Turballe" },
        { src: "photos/89-la-turballe-port.jpg", legende: "Le port de plaisance de La Turballe" },
        { src: "photos/90-saille-marais-salants.jpg", legende: "Les marais salants, près de Saillé (septembre 2025)" },
        { src: "photos/91-saille-oeillets.jpg", legende: "Les œillets des marais salants, à Saillé" },
        { src: "photos/92-saille-maison.jpg", legende: "Une maison en pierre du village de Saillé" },
        { src: "photos/93-saille-porte-rouge.jpg", legende: "Une porte rouge à Saillé" },
        { src: "photos/76-guerande-remparts.jpg", legende: "Les remparts de Guérande", credit: { auteur: "Adam Bishop", licence: "CC BY-SA 3.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/3.0/deed.fr", source: "https://commons.wikimedia.org/wiki/File:Gu%C3%A9rande_city_walls.JPG" } }
      ],
      voir: [
        { nom: "La cité médiévale de Guérande", txt: "1,4 km de remparts complets, quatre portes fortifiées et la collégiale Saint-Aubin. On en fait le tour à pied par les douves. C'est ici, le 12 avril 1365, qu'a été signé le traité de Guérande, qui a mis fin à la guerre de Succession de Bretagne entre Jean de Montfort et Charles de Blois. À la fin du XVᵉ siècle, Anne de Bretagne et sa cour s'y sont réfugiées près d'un mois pour fuir la peste qui frappait Nantes.", pos: [47.3283, -2.4294] },
        { nom: "Les marais salants", txt: "Visite avec un paludier ou à Terre de Sel : tu comprendras pourquoi la fleur de sel se récolte à la main, l'été, en fin de journée. Un paludier exploite en moyenne 50 à 60 œillets, soit 3 ou 4 hectares, et circule pieds nus sur les levées d'argile qui les séparent. Il en tire chaque année 60 à 90 tonnes de gros sel et seulement 2 à 3 tonnes de fleur de sel. Approche ton nez : la fleur de sel a une odeur de violette.", pos: [47.3050, -2.4730] },
        { nom: "La côte sauvage de Batz-sur-Mer", txt: "Des rochers, des criques et le sentier côtier jusqu'au Croisic. Monte au clocher de Batz pour la vue (payant).", pos: [47.2780, -2.4800] },
        { nom: "Le Croisic", txt: "Le port, ses maisons d'armateurs et les mont-Esprit et mont-Lénigo, deux buttes faites du lest des navires. Les navires se délestaient ici des pierres qui les stabilisaient : à force, ce lest a formé des collines et même les petits îlots du port, les jonchères.", pos: [47.2930, -2.5110] },
        { nom: "La Turballe", txt: "Un vrai port de pêche, toujours bien vivant, réputé pour ses sardines et ses anchois : va voir les bateaux à quai et flâne le long du port. De part et d'autre, de belles plages de sable.", pos: [47.3472, -2.5136] }
      ],
      pepite: "Achète ton sel directement au bord du marais, dans les petites cabanes des paludiers : c'est moins cher qu'en boutique et c'est le producteur qui te le vend.",
      route: "On n'entre pas dans la cité intra-muros en camping-car : gare-toi sur les parkings à l'extérieur des remparts. Les petites routes entre les œillets sont étroites et sans accotement : prudence aux croisements.",
      nuits: [
        { type: "Aire", nom: "Aire Camping-Car Park de Guérande", txt: "Avenue Gustave-Flaubert, à environ 1 km du centre (d'après OpenStreetMap : eau et électricité). On y a passé de très bons moments : elle est parfaite pour visiter la cité à pied et partir en balade à vélo. Seul conseil : elle longe une route, alors gare-toi bien dans l'aire et pas le long de la route.", pos: [47.3339, -2.4209] },
        { type: "Parking", nom: "Parking du port, au Croisic", txt: "On y a dormi, au bord d'un bassin du port, avec notre ancien camping-car (c'est lui sur la photo !) : idéal pour flâner sur les quais et dans les ruelles à pied. Vérifie que le stationnement de nuit y est toujours autorisé.", verif: true, pos: [47.2921, -2.5073] },
        { type: "Aire", nom: "Aire de camping-car du Croisic", txt: "Rue de Kerdavid, au Croisic. Services, tarifs et emplacement exact à vérifier.", pos: [47.2971, -2.5196], verif: true }
      ],
      adresses: [
        { type: "Restaurant", nom: "Entre Nous", txt: "À Guérande, boulevard de Dinkelsbühl. Une excellente table et un service parfait. Téléphone : 02 40 11 76 12 (d'après OpenStreetMap).", pos: [47.3275, -2.4280] }
      ],
      teste: "Notre sel et notre fleur de sel, on les achète directement dans les marais : on se balade, on voit une cabane de paludier et hop, on s'arrête. On n'a jamais été déçus ! Et pense aux sachets de sel parfumé, parfaits pour assaisonner la viande, le poisson, le barbecue et bien plus encore.",
      leon: "Paludier, c'est un métier qui se fait au râteau et au soleil. Ton camping-car, lui, ramènera aussi du sel… sur ses bas de caisse. Un petit rinçage au retour !"
    },
    {
      j: 6, ville: "La Brière", theme: "Chaumières et marais secret", km: 30,
      pos: [47.3700, -2.3280],
      trace: [[47.3472, -2.5136], [47.3283, -2.4294], [47.3700, -2.3280], [47.3980, -2.3080]],
      photos: [
        { src: "photos/82-fedrun-parasol-chalands.jpg", legende: "Face aux chalands, sur l'île de Fédrun (juillet 2019)" },
        { src: "photos/83-fedrun-canal.jpg", legende: "Un canal de l'île de Fédrun, vu du chaland" },
        { src: "photos/95-kerhinet-volets-rouges.jpg", legende: "Une chaumière aux volets rouges, à Kerhinet (septembre 2025)" },
        { src: "photos/96-kerhinet-volets-bleus.jpg", legende: "Une chaumière aux volets bleus, à Kerhinet" },
        { src: "photos/97-kerhinet-ruelle.jpg", legende: "Une ruelle du village de Kerhinet" },
        { src: "photos/98-kerhinet-prairie.jpg", legende: "Les chaumières de Kerhinet, vues de la prairie" },
        { src: "photos/99-kerhinet-chemin-bocage.jpg", legende: "Le chemin du bocage, à Kerhinet" },
        { src: "photos/79-briere-marais.jpg", legende: "Le marais de Brière au début du printemps", credit: { auteur: "Marguerite.malicka", licence: "CC BY-SA 3.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/3.0/deed.fr", source: "https://commons.wikimedia.org/wiki/File:Marais_de_la_Bri%C3%A8re_au_d%C3%A9but_de_printemps.jpg" } }
      ],
      voir: [
        { nom: "Le village de Kerhinet", txt: "Un hameau de chaumières restauré, au cœur du Parc naturel régional de Brière. On s'y promène librement. Avec ses quelque 3 000 toits de chaume, la Brière est la région de France où les chaumières sont les plus nombreuses au kilomètre carré. Kerhinet compte une vingtaine de chaumières, restaurées par le Parc dans les années 1970 pour préserver et transmettre le patrimoine rural. Suis la visite par le chemin du bocage : des panneaux d'information un peu partout la rendent ludique et instructive.", pos: [47.3700, -2.3280] },
        { nom: "Une balade en chaland", txt: "Le chaland, c'est la barque traditionnelle des Briérons. Un batelier t'emmène sur les canaux, au milieu des roseaux et des oiseaux. Le moment le plus doux du voyage. Le grand marais, la Grande Brière mottière, n'appartient à personne en particulier : depuis une lettre du duc de Bretagne François II du 8 août 1461, ses 6 700 hectares sont la propriété commune, « indivise », des habitants de 21 communes. En échange de l'entretien des canaux, ils y ont gagné le droit de chasser, de pêcher et d'exploiter la tourbe.", pos: [47.3850, -2.3000] },
        { nom: "Le clocher de Saint-Lyphard", txt: "Le belvédère au sommet du clocher offre une vue sur tout le marais : on comprend enfin à quoi ressemble la Brière.", pos: [47.3980, -2.3080] },
        { nom: "L'île de Fédrun", txt: "Une île au milieu du marais, ceinturée par une seule route, avec ses chaumières et ses canaux.", pos: [47.3540, -2.2250] }
      ],
      pepite: "Prévois des jumelles et sors au lever du soleil : hérons, aigrettes et, avec de la chance, la cigogne. La Brière se mérite tôt le matin.",
      route: "Routes de marais étroites, chaussées parfois déformées et bas-côtés mous : n'y roule pas au bord et ne te gare jamais sur l'herbe après la pluie.",
      nuits: [
        { type: "Camping", nom: "Camping Fleur de Brière, à Saint-Lyphard", txt: "Route d'Herbignac (d'après OpenStreetMap : 3 étoiles). On y a dormi le lendemain de notre première nuit sur l'île de Fédrun, par une journée à 34 °C : après une installation un peu compliquée, plongeon direct dans la piscine pour se rafraîchir ! Puis le dîner, une petite bière à la terrasse du bar du camping et une bonne nuit.", pos: [47.3967, -2.3004] },
        { type: "Parking", nom: "Parking de Kerhinet", txt: "On y a dormi en septembre 2025, au calme, juste à côté du village de chaumières : idéal pour le visiter tôt le matin ou en fin de journée. Vérifie que le stationnement de nuit y est toujours autorisé.", verif: true, pos: [47.3633, -2.3509] }
      ],
      adresses: [
        { type: "Crêperie", nom: "Chez Chantal et Jacky", txt: "Sur l'île de Fédrun, voie des Martins. Une crêperie-restaurant dans un lieu très sympathique, qui organise aussi des promenades en chaland : c'est avec eux qu'on a fait la nôtre.", pos: [47.3757, -2.2077] },
        { type: "Brasserie", nom: "La Loge Briéronne", txt: "Une brasserie dans une chaumière, au cœur des marais, avec location de barques : 68, route de la Chaussée-Neuve, à Saint-André-des-Eaux. Elle est très bonne, mais la dernière fois, elle était complète : pense à réserver au 02 51 10 60 89. Vérifie aussi ses jours d'ouverture avant d'y aller.", pos: [47.3394, -2.2871] }
      ],
      teste: "Notre balade en chaland, on l'a faite avec la crêperie Chez Chantal et Jacky, sur l'île de Fédrun : une heure sur les canaux avec une dizaine d'autres passagers et un guide plein d'humour. Franchement super sympa : on a découvert la faune et la flore du marais. Le matin, on avait fait le tour de l'île à vélo et poussé, avec une facilité déconcertante, jusqu'au bourg de Saint-Joachim : tout est plat ! Et Kerhinet, c'est magique : on a du mal à s'imaginer un petit village entier de maisons coiffées de chaume avant de le voir. On adore ce coin, qui n'est pas très loin de chez nous. C'est d'ailleurs dans le coin qu'on a fait notre toute première sortie avec notre premier camping-car, en juillet 2019, avec une première nuit sur l'île de Fédrun, au cœur de la Brière : forcément, ça reste un endroit à part pour nous. On y est revenus en septembre 2025 : on a suivi le chemin du bocage à Kerhinet, dans une ambiance paisible, on s'y est offert des crêpes et une bière, et on a dormi sur place.",
      leon: "En Brière, même les maisons ont une coupe de cheveux en paille. Pour le toit du camping-car, on garde les panneaux solaires."
    },
    {
      j: 7, ville: "Retour à Nantes", theme: "Par l'estuaire et ses œuvres d'art", km: 75,
      pos: [47.3080, -1.9650],
      trace: [[47.3980, -2.3080], [47.36, -2.10], [47.3080, -1.9650], [47.27, -1.75], [47.2436, -1.5601]],
      photos: [
        { src: "photos/81-lavau-sur-loire.jpg", legende: "Lavau-sur-Loire et ses prairies de marais", credit: { auteur: "Loïc LLH", licence: "CC BY-SA 3.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/3.0/deed.fr", source: "https://commons.wikimedia.org/wiki/File:Lavau_sur_Loire_01.JPG" } }
      ],
      voir: [
        { nom: "Lavau-sur-Loire", txt: "Un village posé au bord du marais de l'estuaire, avec son Observatoire : une passerelle en bois qui serpente vers la Loire. C'est une œuvre de l'artiste japonais Tadashi Kawamata, construite en 2007 pour la biennale Estuaire. En 2009, l'artiste y a ajouté un chemin de bois de 800 m à travers les prairies et les roselières, jusqu'à une plateforme et une tour de 6 m d'où l'on domine le marais. Une grande balade très sympa, qui existe toujours. Mais, d'après le Voyage à Nantes, ce chemin de bois ne peut plus être restauré et doit être démonté prochainement : vérifie avant d'y aller qu'il est toujours ouvert. Au bord du quai, ouvre l'œil : l'ancienne auberge du port, toujours debout, a servi de modèle à la Maison dans la Loire que tu verras à Couëron, ce drôle de double qui a l'air de s'enfoncer dans le fleuve. Elle abrite aujourd'hui un bar-crêperie, la Maison du Port, 39, rue du Port.", pos: [47.3080, -1.9650] },
        { nom: "Le parcours Estuaire", txt: "Il fait partie du Voyage à Nantes : une collection permanente de 33 œuvres d'art en plein air, réparties sur 23 sites le long de la Loire, entre Nantes et Saint-Nazaire. Tu en as déjà croisé deux (le serpent, les anneaux) : cherche les autres sur le chemin ! La liste des œuvres et le plan du parcours sont sur le site du Voyage à Nantes : www.levoyageanantes.fr/les-parcours/parcours-estuaire-nantes-saint-nazaire" },
        { nom: "Les bacs de Loire", txt: "Il y en a deux, gratuits depuis 2005 : entre Couëron (Port-Launay) et Le Pellerin, et entre Basse-Indre et Indret. Depuis le XIXᵉ siècle, ils ont été à rames, à chaînes, puis « amphidromes » : ils ont deux avants et n'ont jamais besoin de faire demi-tour. Une super expérience, à ne pas manquer ! Mais attention au gabarit : avec notre camping-car de 7,50 m et ses 2 m de porte-à-faux, on ne peut pas prendre le bac de Couëron vers Le Pellerin (l'autre, on ne l'a pas essayé, mais a priori c'est pareil). Quand la Loire est basse, la cale descend très fort et l'arrière risque de toucher. En van, ça passe ; avec un grand porte-à-faux, sois très prudent." }
      ],
      pepite: "Fais une pause à Couëron pour sa grande tour à plomb, haute de 69 mètres et achevée en 1878 : un vestige industriel unique, au bord du fleuve, classé monument historique. Jusqu'en 1957, on y fabriquait des plombs de chasse : le plomb fondu tombait du sommet à travers une grille et, pendant sa chute, se transformait en gouttelettes parfaitement rondes qui finissaient dans un bac d'eau, au pied de la tour. Pas loin, au bord de l'eau, guette la Maison dans la Loire, une petite maison qui semble s'enfoncer dans le fleuve : une œuvre du parcours Estuaire, réplique de l'auberge du port de Lavau-sur-Loire, qui, elle, est toujours bien au sec sur son quai. Et pour l'histoire, c'est à Couëron qu'est mort en 1488 le duc François II, le père d'Anne de Bretagne croisé au jour 1, et que le célèbre peintre des oiseaux Jean-Jacques Audubon a passé une partie de son enfance : le marais qui porte son nom est une jolie balade nature.",
      route: "Retour par la rive nord. Évite le périphérique nantais entre 7 h 30 et 9 h et entre 17 h et 19 h : les bouchons y sont sévères.",
      nuits: [
        { type: "Camping", nom: "Nantes Camping (Petit Port)", txt: "Pour une dernière soirée en ville avant le retour.", pos: [47.2436, -1.5601] }
      ],
      adresses: [
        { type: "Bar-restaurant", nom: "Bistrot Le Paradis", txt: "À Port-Launay, côté Couëron, juste à la cale du bac qui traverse la Loire vers Le Pellerin. Un bar-restaurant vraiment très sympa, les pieds dans l'eau… parfois au sens propre : lors des très grosses crues, il est souvent submergé !", pos: [47.2059, -1.7522] }
      ],
      teste: "La tour à plomb et la Maison dans la Loire, on les connaît par cœur : on habite tout près !",
      leon: "Fin de la boucle : 300 km, sept jours et des souvenirs plein la soute. La suite du voyage ? C'est toi qui l'écris."
    }
  ],
  variantes: [
    {
      id: "bords-de-loire", jour: 1, ville: "Les bords de Loire, jusqu'à Champtoceaux", theme: "La levée de la Divatte et les coteaux de la Loire", km: 40,
      pos: [47.3387, -1.2657],
      trace: [[47.2184, -1.5536], [47.2582, -1.4253], [47.2677, -1.4109], [47.2925, -1.3810], [47.2954, -1.3936], [47.3455, -1.2891], [47.3387, -1.2657]],
      voir: [
        { nom: "La levée de la Divatte", txt: "En sortant de Nantes, prends la levée de la Divatte, sur la rive sud : c'est la partie où la route longe vraiment la Loire, perchée sur sa digue. File comme ça jusqu'au pont de Mauves. Tout le long de la Divatte, les restaurants sont réputés pour leurs cuisses de grenouille et leur beurre blanc, comme le Clémence : une adresse réputée, où les Nantais venaient souvent déjeuner le dimanche midi.", pos: [47.2582, -1.4253] },
        { nom: "Mauves-sur-Loire", txt: "Traverse la Loire au pont de Mauves : le village est perché sur son piton rocheux, au-dessus du fleuve. L'été, juste après le pont, en dessous, il y a une guinguette bien sympa (horaires à vérifier). Continue ensuite par la rive nord jusqu'à Oudon.", pos: [47.2925, -1.381] },
        { nom: "Le château d'Oudon", txt: "Le château et sa grande tour médiévale dominent le village (horaires de visite à vérifier).", pos: [47.3455, -1.2891] },
        { nom: "Champtoceaux et le Champalud", txt: "À Oudon, repasse la Loire et monte à Champtoceaux, jusqu'au Champalud : un magnifique panorama sur la Loire. Le lendemain, pas besoin de repasser par Nantes : descends directement sur Clisson par La Boissière-du-Doré (il y a un zoo, si l'envie te prend), à une quarantaine de kilomètres, et tu retrouves le jour 2.", pos: [47.3387, -1.2657] }
      ],
      route: "La levée de la Divatte est une route un peu étroite, mais ça passe très bien en camping-car, pas de souci. Ensuite, on traverse la Loire à Mauves et on file par la rive nord jusqu'à Oudon, puis on la retraverse pour monter à Champtoceaux.",
      adresses: [
        { type: "Restaurant", nom: "Le Bistrot de la Forge", txt: "Au cœur de Champtoceaux, place des Piliers, près de l'église. On y a mangé : très bon et très classe !", pos: [47.3374, -1.2678] }
      ],
      nuits: [
        { type: "Aire", nom: "Aire de camping-car du Champalud", txt: "À Champtoceaux, au Champalud, tout près du panorama sur la Loire. Stationnement gratuit. Vidange, eau, électricité et wifi : environ 5 € les 24 h pour l'eau et l'électricité (tarifs à vérifier).", pos: [47.3382, -1.2654] }
      ],
      teste: "On a dormi à l'aire du Champalud, à deux pas du panorama sur la Loire, et on a mangé au Bistrot de la Forge : très bon et très classe. Une belle étape, tout près de Nantes !"
    }
  ],
  avantDepart: [
    "Les nuits marquées « à vérifier » : contrôle les tarifs et les ouvertures avant de partir (site de la commune ou de l'aire), ça change souvent.",
    "Juillet-août : la côte (Pornic, La Baule, Le Croisic) est très fréquentée. Juin et septembre sont parfaits.",
    "Marées : consulte l'horaire pour le Serpent d'océan (marée basse) et pour les pêcheries (marée haute, plus jolie).",
    "Pense aux jumelles pour la Brière et à une glacière pour le sel, le Muscadet et le Curé nantais !"
  ]
};
