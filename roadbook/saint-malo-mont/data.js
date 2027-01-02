/* © 2026 Léon se balade (leonsebalade.com) – tous droits réservés. Reproduction ou revente interdites. */
/* Contenu du roadbook. Champs facultatifs par jour : photos [{ src, legende }, …] (une, plusieurs ou aucune), adresses [{ type, nom, txt, pos }], teste (vécu « Testé par Léon »), leon (clin d'œil).
   Les nuits marquées "verif:true" sont à revérifier (tarifs, horaires, accès) avant publication. */
window.ROADBOOK = {
  id: "rb35",
  langues: ["fr", "en", "es", "de", "nl"],
  court: "Saint-Malo & la Côte d'Émeraude",
  titre: "Saint‑Malo & la Côte d'Émeraude",
  sousTitre: "Du cap Fréhel au Mont‑Saint‑Michel",
  gabarit: "Pensé pour les vans et les camping-cars jusqu'à 7,50 m",
  totalKm: 230,
  intro: "De Saint-Malo au Mont-Saint-Michel, la Côte d'Émeraude comme on l'aime : intra-muros à pied, Dinard en bateau, les huîtres de Cancale, le Mont au calme du soir, puis Dinan et le cap Fréhel. Des étapes courtes, des marées à surveiller et nos adresses de cœur.",
  jours: [
    {
      j: 1, ville: "Saint-Malo", theme: "Intra-muros, à pied", km: 0,
      pos: [48.6490, -2.0245],
      trace: [[48.6361, -2.0283], [48.6490, -2.0245]],
      photos: [
        { src: "photos/33-porte-intra-muros-soir.jpg", legende: "Le soir, la Grand'Porte" },
        { src: "photos/41-chateau-saint-malo.jpg", legende: "Le château de Saint-Malo, à l'entrée d'intra-muros" },
        { src: "photos/73-chateau-illumine-route-du-rhum.jpg", legende: "Le château de Saint-Malo illuminé pour la Route du Rhum" },
        { src: "photos/75-intra-muros-nuit-reflets.jpg", legende: "Intra-muros la nuit, et ses reflets dans le bassin" },
        { src: "photos/42-hotel-de-ville-chateau.jpg", legende: "L'hôtel de ville, installé dans le château" },
        { src: "photos/64-saint-malo-grand-be.jpg", legende: "Le Grand Bé à marée basse, le fort du Petit Bé à gauche et la piscine de Bon-Secours au premier plan", credit: { auteur: "W. Bulach", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/deed.fr", source: "https://commons.wikimedia.org/wiki/File:00_0564_Saint_Malo_-_Grand_B%C3%A9_-_Fort_du_Petit_B%C3%A9_(%C3%8Ele-de-mar%C3%A9e).jpg" } },
        { src: "photos/65-saint-malo-fort-national.jpg", legende: "Le Fort National à marée basse, vu depuis le château", credit: { auteur: "Pline", licence: "CC BY-SA 3.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/3.0/deed.fr", source: "https://commons.wikimedia.org/wiki/File:Fort-National-DSC_6293.jpg" } }
      ],
      voir: [
        { nom: "Le tour des remparts", txt: "Près de 2 km de chemin de ronde autour de la cité, avec la mer d'un côté et les toits de granit de l'autre. Gratuit et la plus belle façon de découvrir Saint-Malo. Pendant plus de 600 ans, la ville a été gardée la nuit par 24 dogues, les chiens du guet. À 22 h, la cloche Noguette sonnait le couvre-feu et on fermait les portes de la ville et on lâchait les chiens au pied des remparts, sur la grève, pour protéger la ville et les cargaisons des bateaux contre les voleurs. Mieux valait être rentré à temps ! Les chiens ont disparu en 1770 et Noguette a rejoint en 1804 le clocher de la cathédrale, où la ville a gardé la tradition de ses dix coups du soir.", pos: [48.6490, -2.0245] },
        { nom: "Le Grand Bé", txt: "L'îlot où repose Chateaubriand, face au large. Une légende tenace raconte qu'il y serait enterré debout… Les historiens disent que non, mais les Malouins aiment encore la raconter. ⚠️ On n'y va qu'à marée basse : vérifie l'horaire, la mer remonte vite et coupe le passage.", pos: [48.6510, -2.0310] },
        { nom: "Le Fort National", txt: "Le fort de Vauban posé sur un rocher, accessible lui aussi à marée basse seulement.", pos: [48.6525, -2.0210] },
        { nom: "La piscine de Bon-Secours", txt: "Un bassin d'eau de mer au pied des remparts, avec son plongeoir : la baignade la plus photogénique de la ville, remplie à chaque marée.", pos: [48.6497, -2.0290] }
      ],
      pepite: "Le coucher de soleil depuis les remparts, côté Grand Bé. Et pour rentrer, la balade du bord de mer par Saint-Servan jusqu'à la Cité d'Aleth.",
      route: "En camping-car, oublie intra-muros : rues étroites, stationnement impossible. Pose-le au camping de la Cité d'Aleth et fais tout à pied : c'est l'idéal.",
      adresses: [
        { type: "Crêperie", nom: "Le Comptoir Breizh Café", txt: "La crêperie bretonne revisitée avec une touche japonaise par Bertrand Larcher : sarrasin breton, produits locaux et associations de saveurs originales. Pour nous, les galettes y sont extra. Réservation : 02 99 56 96 08.", pos: [48.6481, -2.0251] },
        { type: "Crêperie", nom: "Chez Chantal 1955", txt: "Plus classique, une petite crêperie dans intra-muros : pour nous, un incontournable et depuis de très nombreuses années. Réservation : 02 99 40 93 97.", pos: [48.6486, -2.0266] },
        { type: "Bar", nom: "Le Shamrock", txt: "Notre petit bar préféré à Saint-Malo, pour finir la journée intra-muros avant de rentrer à pied au camping.", pos: [48.6487, -2.0249] }
      ],
      nuits: [
        { type: "Camping", nom: "Camping de la Cité d'Aleth", txt: "Tout en haut de la presqu'île d'Aleth, un peu au-dessus de la tour Solidor, avec la mer tout autour. On rejoint intra-muros à pied en une vingtaine de minutes, en passant par le port des Bas-Sablons. Notre coup de cœur absolu. Réserve tôt en été, par téléphone au 02 90 63 02 13 ou par mail : campingsaintmalo@gmail.com.", pos: [48.6361, -2.0283], verif: true },
        { type: "Aire", nom: "Aire de l'hippodrome et parking Paul Féval", txt: "Le plan B pratique, côté Marville. L'aire de l'hippodrome sert seulement pour l'eau et la vidange : on n'y stationne pas et on la trouve souvent peu propre. Pour dormir, direction le grand parking Paul Féval, juste en face. Il accueille les camping-cars jour et nuit : environ 100 places, 7,50 € les 24 h, toilettes. Avec le ticket de parking, un bus gratuit à 100 m emmène jusqu'à 5 personnes dans intra-muros. Il ne ferme que pendant la Route du Rhum.", pos: [48.6437, -1.9931], verif: true }
      ],
      teste: "Notre spot préféré, sans hésiter : le camping de la Cité d'Aleth. On y revient à chaque départ de la Route du Rhum. On laisse le camping-car et Saint-Malo se fait entièrement à pied. C'est un peu magique.",
      leon: "À Saint-Malo, la marée décide de tout, même de l'heure de ta balade. Normal : on est à l'entrée de la baie du Mont-Saint-Michel, là où la mer monte et descend le plus en Europe, avec jusqu'à 12 mètres d'écart lors des grandes marées. Ces jours-là, le spectacle est grandiose : sur la digue du Sillon, les vagues passent parfois par-dessus les immeubles. À admirer de loin ! Ici, on ne regarde pas sa montre, on regarde l'annuaire des marées."
    },
    {
      j: 2, ville: "Cité d'Aleth & Dinard", theme: "La presqu'île, puis Dinard en bateau", km: 0,
      pos: [48.6340, -2.0300],
      trace: [[48.6361, -2.0283], [48.6465, -2.0255], [48.6330, -2.0570]],
      photos: [
        { src: "photos/21-vue-aleth-intra-muros.jpg", legende: "Intra-muros vu depuis la pointe d'Aleth" },
        { src: "photos/27-vue-haut-cite-aleth.jpg", legende: "La vue depuis le haut de la Cité d'Aleth, au-dessus du camping" },
        { src: "photos/26-ruines-aleth.jpg", legende: "Les ruines de l'ancienne cathédrale d'Aleth" },
        { src: "photos/24-tour-solidor-nuit.jpg", legende: "La tour Solidor, la nuit, à deux pas du camping de la Cité d'Aleth" },
        { src: "photos/30-arche-saint-servan.jpg", legende: "Saint-Servan à marée basse, sous une arche du bord de mer" },
        { src: "photos/61-dinard-clair-de-lune-moulinet.jpg", legende: "La promenade du Clair de Lune, vers la pointe du Moulinet", credit: { auteur: "Rémih", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/deed.fr", source: "https://commons.wikimedia.org/wiki/File:Pointe_du_Moulinet.jpg" } },
        { src: "photos/56-dinard-plage-ecluse-villas.jpg", legende: "Dinard, la plage de l'Écluse et ses villas Belle Époque", credit: { auteur: "Avi1111 dr. avishai teicher", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/deed.fr", source: "https://commons.wikimedia.org/wiki/File:Dinard_beach_(3).jpg" } }
      ],
      voir: [
        { nom: "Le tour de la Cité d'Aleth", txt: "Le berceau de Saint-Malo : la presqu'île est fortifiée depuis le IVᵉ siècle, à l'époque gallo-romaine. On y voit les ruines de l'ancienne cathédrale d'Aleth, un rare témoin de l'architecture paléochrétienne en Bretagne, et, dans le fort, un mémorial de la Seconde Guerre mondiale. Un peu partout, des blockhaus très abîmés racontent encore les combats de 1944. On fait le tour de la presqu'île à pied depuis le camping, avec intra-muros, l'entrée du port et Dinard en face. Puis on descend à pied vers intra-muros en passant par les Bas-Sablons.", pos: [48.6385, -2.0300] },
        { nom: "La tour Solidor", txt: "Le donjon du XIVᵉ siècle qui garde l'embouchure de la Rance, juste au pied du camping. Superbe de jour, magique une fois illuminée. Elle a aussi servi de prison : prêtres, religieuses et militaires y ont été enfermés, et leurs graffitis sont encore lisibles sur les portes des anciennes cellules. De 1970 à 2019, elle a ensuite abrité le musée des cap-horniers. Juste devant, sur le rocher de Bizeux, la statue de la Vierge de Bizeux lève le bras pour bénir les bateaux.", pos: [48.6340, -2.0262] },
        { nom: "Saint-Servan", txt: "L'anse Solidor et le port Saint-Père à marée basse, avec l'église Sainte-Croix en toile de fond : le Saint-Malo des habitants, loin de la foule. Et un quartier qui a du caractère : Saint-Servan a été une commune à part entière jusqu'en 1967. Dès 1255, les Servannais se révoltaient contre Saint-Malo et, en 1789, la ville se proclamait « commune distincte ». Autre surprise : en 1973, on a découvert dans le port Solidor une station de pompage romaine qui ravitaillait les bateaux en eau douce. Depuis le port, la vue file sur l'estuaire de la Rance jusqu'à l'usine marémotrice.", pos: [48.6365, -2.0230] },
        { nom: "Dinard par le bateau", txt: "La navette maritime relie Saint-Malo (cale près de la porte de Dinan) à Dinard en une dizaine de minutes. Tu laisses le camping-car au camping et tu vas à la porte de Dinan prendre la navette, qui te dépose à Dinard : ni bouchons ni stationnement. Service saisonnier : horaires et tarifs sur le site de la Compagnie Corsaire (compagniecorsaire.com). À Dinard, elle accoste sur la promenade du Clair de Lune.", pos: [48.6465, -2.0255] },
        { nom: "La promenade du Clair de Lune", txt: "À Dinard, le bord de mer entre villas Belle Époque et jardins, face à Saint-Malo. Puis la plage de l'Écluse et la pointe du Moulinet.", pos: [48.6330, -2.0570] }
      ],
      pepite: "Depuis Dinard, regarde Saint-Malo de l'autre côté de l'eau : c'est le point de vue qu'on n'a pas quand on y est. Et le retour en bateau, intra-muros droit devant, vaut à lui seul la traversée.",
      route: "Le camping-car ne bouge pas aujourd'hui. Pour la navette, compte 20 à 25 minutes à pied du camping jusqu'à l'embarcadère, par le bord de mer. ⚠️ Repère l'heure du dernier bateau retour.",
      adresses: [
        { type: "Bar", nom: "Le Cancalais", txt: "Un bar d'angle sur le port Solidor, face à la mer. Très sympa, on y va à chaque fois. Téléphone : 02 99 81 15 79.", pos: [48.6353, -2.0228] }
      ],
      nuits: [
        { type: "Camping", nom: "Camping de la Cité d'Aleth", txt: "Deuxième nuit au même endroit : on ne s'en lasse pas.", pos: [48.6361, -2.0283], verif: true }
      ],
      teste: "Pour nous, deux jours à Saint-Malo, c'est un vrai minimum pour découvrir la ville et tout ce qu'il y a autour : un pour intra-muros, un pour la Cité d'Aleth et Dinard.",
      leon: "Dinard en dix minutes de bateau, sans chercher de place pour se garer : le seul trajet de la semaine où le camping-car fait la grasse matinée."
    },
    {
      j: 3, ville: "Rothéneuf", theme: "Par la côte, jusqu'aux rochers sculptés de l'abbé Fouré", km: 10,
      pos: [48.6830, -1.9700],
      trace: [[48.6361, -2.0283], [48.6560, -2.0060], [48.6830, -1.9700]],
      photos: [
        { src: "photos/40-fort-national-brise-lames.jpg", legende: "La plage du Sillon à marée basse, ses brise-lames et le Fort National" },
        { src: "photos/62-saint-malo-brise-lames-couchant.jpg", legende: "Coucher de soleil à travers les brise-lames, plage de l'Éventail, au bout du Sillon", credit: { auteur: "TCY", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/deed.fr", source: "https://commons.wikimedia.org/wiki/File:Soleil_couchant_a_travers_les_brise-lames,_Saint-Malo_2024.jpg" } },
        { src: "photos/63-saint-malo-brise-lames-1927.jpg", legende: "La grande plage du Sillon et ses brise-lames en 1927, intra-muros au fond", credit: { auteur: "Agence Rol, 1927 (BnF)", licence: "domaine public", licenceUrl: "https://fr.wikipedia.org/wiki/Domaine_public_(propri%C3%A9t%C3%A9_intellectuelle)", source: "https://commons.wikimedia.org/wiki/File:Saint-Malo,_la_grande_plage_et_les_brises_lames_-_btv1b53173868s.jpg" } },
        { src: "photos/53-rotheneuf-rochers-sculptes.jpg", legende: "Les rochers sculptés, taillés dans la falaise par l'abbé Fouré", credit: { auteur: "Thérèse Gaigé", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/deed.fr", source: "https://commons.wikimedia.org/wiki/File:Rochers_sculpt%C3%A9s_de_Roth%C3%A9neuf.jpg" } },
        { src: "photos/54-rotheneuf-personnage-mer.jpg", legende: "Un personnage de l'abbé Fouré, face à la mer", credit: { auteur: "Selmoval", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/deed.fr", source: "https://commons.wikimedia.org/wiki/File:Rochers_de_Roth%C3%A9neuf_11.jpg" } },
        { src: "photos/55-rotheneuf-visage-barbu.jpg", legende: "Un visage barbu, sculpté à même le granit", credit: { auteur: "Selmoval", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/deed.fr", source: "https://commons.wikimedia.org/wiki/File:Rochers_de_Roth%C3%A9neuf_09.jpg" } },
        { src: "photos/74-rotheneuf-pieuvre-sculptee.jpg", legende: "Une pieuvre sculptée dans le granit par l'abbé Fouré" }
      ],
      voir: [
        { nom: "La plage du Sillon", txt: "La grande plage de Saint-Malo et ses brise-lames en bois, ces milliers de troncs plantés dans le sable pour casser les vagues. Ils ont presque deux siècles : en 2021, un grand chantier en a retiré un millier. La moitié a été replantée, l'autre remplacée à l'identique par des troncs de chêne de 7 m, enfoncés profondément dans le sable.", pos: [48.6560, -2.0060] },
        { nom: "La pointe de la Varde", txt: "En longeant la côte vers l'est, une pointe sauvage à 32 m au-dessus de la mer, avec vue sur toute la baie de Saint-Malo. Son ancien nom, l'Arboulé ou « L'Avarde », a fini par donner « la Varde ». En 1694, on y a bâti un fort à la va-vite pour protéger Saint-Malo des attaques venues de la mer, et les bunkers allemands de 1942 sont toujours là.", pos: [48.6740, -1.9850] },
        { nom: "Les rochers sculptés de Rothéneuf", txt: "À la fin du XIXᵉ siècle, l'abbé Fouré a taillé dans la falaise environ 300 personnages : la légende d'une famille de corsaires, face à la mer. Une curiosité unique que beaucoup de visiteurs ratent.", pos: [48.6830, -1.9700] },
        { nom: "Le havre de Rothéneuf", txt: "Une petite baie presque fermée : à marée basse, balade pieds nus garantie. À l'entrée du havre, ne rate pas la minuscule chapelle Notre-Dame-des-Flots : c'était une guérite de douaniers, transformée en chapelle en 1889.", pos: [48.6790, -1.9620] }
      ],
      pepite: "Rothéneuf, c'est l'étape où l'on pose le camping-car sans se poser de questions : on s'arrête, on se balade et on y dort facilement.",
      route: "Le front de mer du Sillon est vite saturé en été : longe-le plutôt à pied. Pour rejoindre Rothéneuf, prends la route côtière tranquillement, elle est jolie mais pas pressée.",
      adresses: [
        { type: "Restaurant", nom: "Le Bénétin", txt: "Juste à l'entrée des rochers sculptés. Il était fermé lors de notre passage, on ne l'a donc pas encore testé. Mais les avis des clients sont unanimes : une vue sur la mer magnifique, surtout au coucher du soleil, et une cuisine raffinée, avec des poissons parfaitement cuisinés. Une adresse plutôt chic, à réserver. Réservation : 02 99 56 97 64.", pos: [48.6861, -1.9676] }
      ],
      nuits: [
        { type: "Aire", nom: "Aire des Îlots, à Rothéneuf", txt: "Un ancien camping municipal transformé en aire : vraiment chouette, facile pour dormir, avec la mer et la plage à moins de 200 mètres et les rochers sculptés à deux pas. Ouverte toute l'année, avec un tarif tout compris : emplacement, électricité, eau, vidange et wifi (autour de 15 € la nuit d'après OpenStreetMap, à vérifier). Les commerces sont à 300 m et la ligne de bus 3 rejoint intra-muros environ toutes les 30 minutes.", pos: [48.6799, -1.9630], verif: true }
      ],
      teste: "Rothéneuf, c'est un spot où l'on aime s'arrêter : l'aire est un ancien camping municipal, vraiment chouette, y dormir est facile et la plage est à moins de 200 mètres. Les rochers sculptés sont juste à côté.",
      leon: "300 personnages sculptés par un seul homme dans la falaise… et toi, tu te plains de devoir vider la cassette ?"
    },
    {
      j: 4, ville: "Cancale & la pointe du Grouin", theme: "Huîtres et grand large", km: 15,
      pos: [48.6735, -1.8530],
      trace: [[48.6830, -1.9700], [48.7095, -1.8425], [48.6735, -1.8530]],
      photos: [
        { src: "photos/35-cancale-houle-maree-basse.jpg", legende: "Cancale et le port de la Houle à marée basse" },
        { src: "photos/36-cancale-port-houle.jpg", legende: "Le port de la Houle, la jetée et le phare" },
        { src: "photos/70-cancale-huitres-greve.jpg", legende: "Au marché aux huîtres, on déguste sur les marches et les coquilles finissent sur la grève", credit: { auteur: "Fuzheado", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/deed.fr", source: "https://commons.wikimedia.org/wiki/File:Cancale_-_2026-08-13_-_March%C3%A9_aux_Hu%C3%AEtres_-_oyster_beach_wide.jpg" } },
        { src: "photos/66-pointe-du-grouin-ile-des-landes.jpg", legende: "Depuis la pointe du Grouin, les ajoncs en fleurs et l'île des Landes" },
        { src: "photos/67-pointe-du-grouin-rochers.jpg", legende: "Les rochers de la pointe du Grouin, face au grand large" },
        { src: "photos/60-cancale-sentier-douaniers.jpg", legende: "Le sentier des douaniers, au-dessus de l'anse de Port-Mer", credit: { auteur: "René Hourdry", licence: "CC0", licenceUrl: "https://creativecommons.org/publicdomain/zero/1.0/deed.fr", source: "https://commons.wikimedia.org/wiki/File:Cancale_-_Port-Mer-_Le_Chemin_des_Douaniers_23.jpg" } }
      ],
      voir: [
        { nom: "Les huîtres du port de la Houle", txt: "Au bout du port, les étals des ostréiculteurs : on achète sa douzaine, on la mange assis sur la cale face à la baie, avec un petit verre de blanc, et on jette les coquilles sur la grève, comme tout le monde ici. L'huître, à Cancale, c'est toute une histoire : en 1545, François Iᵉʳ a fait du bourg une « ville » parce qu'il fournissait en huîtres plates la table royale. Les plus grosses huîtres sauvages étaient surnommées les « pieds de cheval ». L'hiver 1963 a été terrible : par −16 °C, le port de la Houle est resté pris dans la glace pendant une semaine. Et depuis 2019, l'élevage des huîtres de Cancale est inscrit au patrimoine culturel immatériel de l'Unesco.", pos: [48.6735, -1.8530] },
        { nom: "La pointe du Grouin", txt: "Le coin sauvage, au bout de la Côte d'Émeraude : falaises, île des Landes juste en face et, par temps clair, le Mont-Saint-Michel au loin. Avec un peu de chance, tu verras des dauphins juste devant toi. Nous, on les a vus sur la gauche de la pointe, face à la mer. Le sémaphore, construit en 1861, surveillait le passage des bateaux. Le panorama file du cap Fréhel jusqu'à Granville, avec les îles Chausey au large. L'île des Landes est une réserve d'oiseaux. À marée basse, le GR 34 permet même d'aller explorer une grotte creusée dans la falaise : surveille bien l'heure de la marée !", pos: [48.7095, -1.8425] },
        { nom: "Le sentier des douaniers (GR 34)", txt: "Entre Cancale et la pointe du Grouin, un des plus beaux tronçons du GR 34, avec des criques à chaque virage. Ce sentier, ce sont les anciens chemins des douaniers, créés en 1791 pour lutter contre la contrebande. Les « gabelous », comme on surnommait ces douaniers, patrouillaient en se relayant toutes les deux heures et s'abritaient dans de petites cabanes de pierre sèche, à peu près tous les 2 km. Aujourd'hui, le GR 34 longe plus de 2 000 km de côte, du Mont-Saint-Michel à Saint-Nazaire." }
      ],
      pepite: "Les parcs à huîtres à marée basse, vus d'en haut depuis le sentier : un damier qui s'étend jusqu'au Mont.",
      route: "La descente vers le port de la Houle est étroite, mais on peut y aller en camping-car : on l'a fait avec le nôtre. Plus bas, les parkings ont des barrières de hauteur, alors gare-toi plutôt à l'entrée, sur les places en épi où un camping-car rentre. Sinon, laisse-le à l'aire de la Ville Ballet et descends à pied, il n'y a que 10 minutes. Pour la pointe du Grouin, gare-toi au parking de Port-Mer, à l'entrée de la route de la pointe, et finis à pied.",
      adresses: [
        { type: "Restaurant", nom: "Le Querrien", txt: "Un restaurant de poisson sur le port de la Houle : pour nous, il est vraiment très bon. Réservation : 02 99 89 64 56.", pos: [48.6700, -1.8569] },
        { type: "Parking", nom: "Parking de Port-Mer, route de la pointe du Grouin", txt: "Face au camping, à l'entrée de la route de la pointe : stationnement en journée, sans limite de hauteur. ⚠️ Interdit la nuit, de 22 h à 7 h. On peut y vider ses eaux usées et ses cassettes, mais le plein d'eau se paie au camping.", pos: [48.7047, -1.8497] }
      ],
      nuits: [
        { type: "Aire", nom: "Aire de la Ville Ballet", txt: "L'aire officielle, à l'entrée de Cancale en arrivant de Saint-Malo : pratique, à 10 minutes à pied des quais et du centre. Eau, vidange et électricité. Payante (environ 12 € la nuit d'après OpenStreetMap). C'est l'endroit idéal pour faire le plein et vider les cassettes avant le Mont, où la borne de services est difficile d'accès.", pos: [48.6695, -1.8657], verif: true },
        { type: "Camping", nom: "Camping municipal du Grouin", txt: "À Port-Mer, face au parking de la pointe : pour se réveiller face au large. On peut y payer le plein d'eau. Par contre, il te faudra des vélos pour rejoindre Cancale.", pos: [48.7049, -1.8465], verif: true }
      ],
      leon: "La douzaine d'huîtres sur la cale, c'est le seul endroit où l'on a le droit de jeter ses déchets par terre. Profites-en, ça ne durera pas."
    },
    {
      j: 5, ville: "Le Mont-Saint-Michel", theme: "Arriver quand les autres repartent", km: 50,
      pos: [48.6361, -1.5115],
      trace: [[48.6735, -1.8530], [48.6050, -1.7050], [48.6086, -1.5082], [48.6361, -1.5115]],
      photos: [
        { src: "photos/68-baie-chapelle-herbus.jpg", legende: "Une petite chapelle au milieu des herbus, sur la route de la baie" },
        { src: "photos/69-baie-mont-au-loin.jpg", legende: "Le Mont au loin, au bout des herbus" },
        { src: "photos/09-mont-heure-bleue.jpg", legende: "Le Mont à l'heure bleue" },
        { src: "photos/05-grande-rue-soir.jpg", legende: "La Grande Rue, le soir, quand la foule est repartie" },
        { src: "photos/18-omelette-mere-poulard.jpg", legende: "L'omelette de la Mère Poulard : à photographier avant de la manger" }
      ],
      voir: [
        { nom: "La route de la baie", txt: "De Cancale au Mont par la côte : Saint-Benoît-des-Ondes, les moulins et les chars à voile de Cherrueix, avec le Mont qui grossit à l'horizon. La route longe la digue de la Duchesse-Anne, 20 km construits au Moyen Âge pour protéger les terres de la mer. À Cherrueix, la mer se retire jusqu'à 7 km à marée basse : c'est le paradis du char à voile, qui y a accueilli les championnats du monde en 2012. Au large, les rangées de pieux couverts de moules sont des bouchots : le port du Vivier-Cherrueix est le premier port mytilicole de France, alors goûte les moules de la baie ! Le long de la route, les marchands d'ail et de légumes vendent aussi l'ail rose du coin : on en achète à chaque fois. On dit que la mer revient « à la vitesse d'un cheval au galop ». En vrai, elle monte plutôt à la vitesse d'un marcheur, mais elle arrive de partout à la fois : ne pars jamais à pied dans la baie sans guide.", pos: [48.6050, -1.7050] },
        { nom: "Le Mont au calme du soir", txt: "Arrive en fin de journée, quand les cars repartent. La Grande Rue se vide, les remparts sont à toi et le Mont s'illumine. Il ne compte que 23 habitants, les Montois. Pendant la guerre de Cent Ans, ce fut la seule place de Normandie que les Anglais n'ont jamais réussi à prendre. Et si tu te demandes pourquoi le Mont est normand et pas breton, le dicton te répond : « Le Couesnon dans sa folie a mis le Mont en Normandie. » ⚠️ Vérifie bien que les navettes tournent encore pour redescendre, sinon le retour se fait à pied.", pos: [48.6361, -1.5115] },
        { nom: "Dîner sur le Mont", txt: "La Mère Poulard est mythique : omelette battue et cuite au feu de bois depuis 1888. Prix relevés sur place : de 39 à 46 € l'omelette et 99 € à la truffe. Pour l'expérience, oui ; pour le budget, accroche-toi ! Réservation : 02 33 89 68 68. Les crêperies de la Grande Rue sont une alternative plus douce." }
      ],
      pepite: "Réserve dès ce soir, en ligne sur www.abbaye-mont-saint-michel.fr, le premier créneau de visite de l'abbaye pour demain matin. C'est LE secret pour la visiter sans la foule.",
      route: "Les véhicules s'arrêtent au grand parking du continent. Depuis l'aire camping-car, l'arrêt de la navette gratuite « Le Passeur » est à 400 m, avec un départ environ toutes les 12 minutes ; sinon, compte environ 45 minutes à pied. ⚠️ Les chiens ne sont pas admis dans la navette et vérifie l'heure de la dernière du soir. Et ne t'aventure jamais seul dans la baie : marées très rapides et sables mouvants, uniquement avec un guide.",
      nuits: [
        { type: "Aire", nom: "Parking P8, réservé aux camping-cars", txt: "Sur le grand parking du continent, à Beauvoir : 110 places, ouvert toute l'année, 25 € les 24 h. L'entrée se fait par le côté opposé, ne te laisse pas surprendre. Une borne de services est signalée (une borne bleue, de mémoire), mais il faut réussir à se garer juste à côté : ne compte pas dessus et arrive avec les réservoirs pleins et les cassettes vides !", pos: [48.6086, -1.5082], verif: true },
        { type: "Camping", nom: "Campings de Beauvoir et des environs", txt: "Plusieurs campings à quelques kilomètres, reliés au Mont à vélo.", verif: true },
        { type: "Aire", nom: "Aire de Saint-Benoît-des-Ondes", txt: "Sur la route de la baie, une aire où l'on s'arrête souvent et où l'on se sent bien. Juste à côté, une petite boulangerie et un marchand de poissons et d'huîtres : tout ce qu'il faut. Elle est gratuite et, d'après OpenStreetMap, elle compte 33 places, ouvertes toute l'année, avec vidange et électricité.", pos: [48.6162, -1.8480] }
      ],
      teste: "Le mieux est d'arriver en fin de journée, au moment où tout le monde repart. On monte presque seuls, on dîne sur place et la Grande Rue déserte, à la tombée de la nuit, c'est magique.",
      leon: "Une omelette à 46 €, il vaut mieux la photographier avant de la manger. Au moins, la photo, elle, est gratuite."
    },
    {
      j: 6, ville: "L'abbaye, puis Dol-de-Bretagne", theme: "Le Mont au petit matin", km: 30,
      pos: [48.5505, -1.7585],
      trace: [[48.6086, -1.5082], [48.5700, -1.7620], [48.5505, -1.7585]],
      photos: [
        { src: "photos/14-abbatiale-nef.jpg", legende: "La nef de l'église abbatiale" },
        { src: "photos/15-cloitre.jpg", legende: "Le cloître, presque pour nous seuls" },
        { src: "photos/16-refectoire.jpg", legende: "Le réfectoire des moines" },
        { src: "photos/11-vue-terrasse-passerelle.jpg", legende: "Depuis la terrasse de l'abbaye, au petit matin" },
        { src: "photos/46-dol-grande-rue-stuarts.jpg", legende: "Dol-de-Bretagne, la Grande Rue des Stuarts" },
        { src: "photos/47-dol-maison-guillotiere.jpg", legende: "La Guillotière, maison à pans de bois du XVᵉ siècle sur ses piliers de granit" },
        { src: "photos/49-dol-cour-chartier.jpg", legende: "Le porche de la Cour Chartier, un hôtel particulier du XVᵉ siècle" },
        { src: "photos/50-dol-cathedrale-porche.jpg", legende: "Le porche gothique de la cathédrale Saint-Samson" },
        { src: "photos/51-dol-cathedrale-nef.jpg", legende: "La nef de la cathédrale Saint-Samson" }
      ],
      voir: [
        { nom: "L'abbaye à l'ouverture", txt: "Avec ton créneau réservé la veille, tu entres parmi les premiers : l'abbatiale, le cloître suspendu entre ciel et mer, le réfectoire et ses salles voûtées, presque pour toi seul. Un endroit vraiment majestueux, c'est assez incroyable. Difficile d'imaginer qu'il a aussi servi de prison d'État, de Louis XI jusqu'en 1863, avec jusqu'à 700 détenus. Certains étaient enfermés dans des cages suspendues, qui oscillaient au moindre de leurs mouvements. Tout en haut, la statue de saint Michel culmine à 157 m au-dessus de la mer.", pos: [48.6361, -1.5115] },
        { nom: "La terrasse de l'Ouest", txt: "La vue sur la baie et la passerelle au soleil du matin : la photo du voyage." },
        { nom: "Le Mont-Dol", txt: "Si tu as le temps, arrête-toi : une butte de granit isolée au milieu des marais. Gare le camping-car en bas et monte à pied, ça grimpe dur ! En haut, la chapelle Notre-Dame-de-l'Espérance a remplacé l'ancienne chapelle Saint-Michel : la légende dit que l'archange y a combattu le diable, qui a laissé la trace de ses griffes dans la roche. Et tu domines tous les environs, avec une vue à 360° sur la baie et le Mont que tu viens de quitter.", pos: [48.5700, -1.7620] },
        { nom: "Dol-de-Bretagne", txt: "La cathédrale Saint-Samson et la Grande Rue des Stuarts aux maisons à piliers. Le samedi matin, elle accueille le marché : superbe, c'est notre préféré depuis toujours (environ 100 exposants, de 8 h 30 à 13 h). Son nom n'est pas un hasard : les Stuart, future dynastie royale d'Écosse, descendent d'un sénéchal de Dol, parti avec Guillaume le Conquérant en 1066. La rue porte leur nom depuis 1967.", pos: [48.5505, -1.7585] }
      ],
      pepite: "Redescends du Mont par le chemin des remparts plutôt que par la Grande Rue : moins de monde et des points de vue à chaque tour.",
      route: "En repartant, évite la route de la baie en milieu de journée l'été : ça roule au pas. Les routes intérieures vers Dol sont plus fluides.",
      nuits: [
        { type: "Aire", nom: "AirePark de Dol-de-Bretagne", txt: "20 places, avec eau, vidange et électricité, autour de 13 € d'après OpenStreetMap. Après la nuit sans services du Mont, c'est le moment de refaire les pleins.", pos: [48.5467, -1.7581], verif: true }
      ],
      teste: "On avait réservé la veille le premier créneau, vers 8 h 30 : on était les premiers dans l'abbaye. Le cloître sans personne, ça n'a pas de prix.",
      leon: "Au XIXᵉ siècle, quand l'abbaye était une prison, les détenus montaient les vivres en marchant dans une grande roue. Toi, tu as la navette : aucune excuse pour rater l'ouverture."
    },
    {
      j: 7, ville: "Dinan & le cap Fréhel", theme: "Le Jerzual, Fort La Latte et les falaises pour finir en beauté", km: 80,
      pos: [48.6840, -2.3170],
      trace: [[48.5467, -1.7581], [48.4542, -2.0381], [48.6705, -2.2860], [48.6840, -2.3170]],
      photos: [
        { src: "photos/58-dinan-rue-du-petit-fort.jpg", legende: "La rue du Petit-Fort, qui grimpe du port vers la porte du Jerzual", credit: { auteur: "Patrick from Compiègne", licence: "CC BY-SA 2.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/2.0/deed.fr", source: "https://commons.wikimedia.org/wiki/File:Dinan_(C%C3%B4tes-d%27Armor)_-_Rue_du_Petit-Fort_-_Porte_du_Jerzual_(50508656441).jpg" } },
        { src: "photos/59-dinan-rue-du-jerzual.jpg", legende: "La rue du Jerzual, pavée et bien pentue", credit: { auteur: "chisloup", licence: "CC BY 3.0", licenceUrl: "https://creativecommons.org/licenses/by/3.0/deed.fr", source: "https://commons.wikimedia.org/wiki/File:Rue_du_jerzual_a_dinan_-_panoramio_(4).jpg" } },
        { src: "photos/71-dinan-place-des-merciers.jpg", legende: "La place des Merciers, ses maisons à pans de bois posées sur leurs porches à poteaux", credit: { auteur: "Gzen92", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/deed.fr", source: "https://commons.wikimedia.org/wiki/File:Place_des_Merciers_(Dinan).jpg" } },
        { src: "photos/72-dinan-maisons-colombages.jpg", legende: "Une maison à pans de bois, à l'angle de la place des Merciers", credit: { auteur: "Avi1111 dr. avishai teicher", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/deed.fr", source: "https://commons.wikimedia.org/wiki/File:Timber_framing_in_Dinan.jpg" } },
        { src: "photos/37-fort-la-latte-fougeres.jpg", legende: "Fort La Latte, perché au-dessus de la mer" },
        { src: "photos/38-fort-la-latte-chemin.jpg", legende: "Le chemin d'accès au fort" },
        { src: "photos/43-gr34-vers-fort-la-latte.jpg", legende: "Sur le GR 34, Fort La Latte au loin" },
        { src: "photos/44-gr34-anse-frehel.jpg", legende: "Une anse turquoise au bord du sentier, le fort en vue" },
        { src: "photos/39-cap-frehel-phare.jpg", legende: "Le cap Fréhel et son phare, vus depuis le sentier" },
        { src: "photos/45-phare-cap-frehel.jpg", legende: "Le phare du cap Fréhel et, à gauche, la vieille tour de Vauban" }
      ],
      voir: [
        { nom: "La vieille ville de Dinan", txt: "Maisons à colombages, remparts et place des Merciers : une des cités médiévales les mieux conservées de Bretagne. Près de 3 km de remparts, commencés à la fin du XIIIᵉ siècle, entourent encore la ville. Le château, avec son donjon du XIVᵉ siècle, veille sur la porte Saint-Louis. Viens tôt, avant la foule, et prends le temps d'admirer ces maisons à pans de bois photographiées par le monde entier. C'est Bertrand Du Guesclin qui a défendu Dinan contre les Anglais en 1357 et la basilique Saint-Sauveur garde encore le monument de son cœur. Grimpe aussi à la tour de l'Horloge, haute de 45 m, pour la vue sur toute la ville. Et pour l'anecdote, Hollywood est passé par là{N}: deux scènes d'Armageddon, avec Bruce Willis, ont été tournées place des Cordeliers.", pos: [48.4537, -2.0441] },
        { nom: "La rue du Petit-Fort et le Jerzual", txt: "La montée la plus pentue de Dinan : depuis le viaduc, on grimpe par la rue du Petit-Fort, la vieille route tout en pavés, et ça monte très, très dur ! Passé la porte du Jerzual, elle devient la rue du Jerzual, entre les ateliers d'artisans, jusqu'à la vieille ville : en haut, c'est magnifique. 75 m de dénivelé et des passages à 35 % : chaque année, des coureurs l'attaquent pour le défi du Jerzual, devant des milliers de spectateurs. Dans la moitié haute, sur la droite, la crêperie du Gouverneur et sa belle terrasse. Ensuite, la redescente n'est que du bonheur : tout en bas, face à la Rance, la boulangerie Gât'&Vous fait des kouign-amann délicieux, juste avant de retrouver le camping-car.", pos: [48.4556, -2.0405] },
        { nom: "Fort La Latte", txt: "Un vrai château fort médiéval perché sur la falaise, avec son pont-levis. Il a servi de décor à plusieurs films, dont Les Vikings (1958), avec Kirk Douglas et Tony Curtis : le combat final se joue sur le donjon. Cherche le four à boulets, où l'on chauffait au rouge les boulets de canon avant de les tirer sur les navires ennemis. Et côté mer, un faux pont-levis servait à tromper les assaillants pour les attirer vers les rochers. Visite payante, 8,50 € par adulte en 2026.", pos: [48.6705, -2.2860] },
        { nom: "Le cap Fréhel", txt: "Des falaises de grès rose, la lande violette en fin d'été, le phare et les oiseaux marins. Le sentier entre le cap et le fort est inoubliable. Les falaises plongent de 70 m dans la mer. Le phare actuel, inauguré en 1950, se visite par 145 marches et, juste à côté, le vieux phare de 1701 a été bâti par un disciple de Vauban. En été, la falaise accueille la plus grande colonie de guillemots de France : environ 85 % de ceux qui nichent dans le pays.", pos: [48.6840, -2.3170] }
      ],
      pepite: "Fais le sentier du cap au fort à pied, environ 1 h 30 aller : le fort qui apparaît au détour de la falaise, c'est une image de film. Ce sentier fait partie du GR 34, le sentier des douaniers qui longe toute la côte : il est formidable et chaque étape de ce roadbook en offre un morceau.",
      route: "À Dinan, ne t'aventure pas dans les ruelles en camping-car : pose-le au parking sous le viaduc et monte à pied. Ensuite, la route du cap Fréhel est étroite par endroits. Au cap Fréhel, le parking camping-car est payant en journée et interdit la nuit : prévois ta nuit ailleurs. Pour rentrer à Saint-Malo, compte environ 45 km par le barrage de la Rance, l'usine marémotrice de 1966, qui se visite : on peut se garer sur place. Si tu as un jour de plus, la pointe du Décollé à Saint-Lunaire et Saint-Briac sont sur le chemin.",
      adresses: [
        { type: "Crêperie", nom: "Crêperie du Gouverneur", txt: "15 rue du Petit-Fort, dans la montée : sympa, avec une belle terrasse. Réservation : 02 96 85 28 75.", pos: [48.4560, -2.0406] },
        { type: "Boulangerie", nom: "Gât'&Vous", txt: "82 rue du Petit-Fort, tout en bas, face à la Rance : des kouign-amann délicieux.", pos: [48.4563, -2.0385] },
        { type: "Bar-restaurant", nom: "Quai N7", txt: "7 rue du Port, sur le port de Dinan : une très chouette terrasse au-dessus de l'eau et de l'animation. Réservation : 02 96 80 55 84.", pos: [48.4559, -2.0387] },
        { type: "Parking", nom: "Parking camping-car sous le viaduc de Dinan", txt: "Le parking idéal pour visiter Dinan : environ 20 minutes de marche jusqu'à la vieille ville, par la rue du Petit-Fort. 12 places, sans services et pas terrible pour dormir. Payant en journée sur la zone pavée (horodateur, environ 1,80 € l'heure), gratuit sur l'espace vert derrière. Toilettes et vidange des eaux usées à une minute, vers le port. La ligne de bus 4, gratuite, monte au centre depuis l'arrêt d'en face.", pos: [48.4542, -2.0381] },
        { type: "Parking", nom: "Parking du cap Fréhel", txt: "En pleine lande, à deux pas du phare. Autorisé de 8 h à 22 h seulement : on n'a pas eu le droit d'y dormir. Payant jusqu'à 20 h (environ 5 € les 3 h), toilettes, mais aucun service pour le camping-car.", pos: [48.6816, -2.3174] }
      ],
      nuits: [
        { type: "Camping", nom: "Camping municipal du Cap Fréhel", txt: "À Plévenon, le plus proche du cap : pour une dernière nuit au bout du monde. Ouvert en saison, jusqu'au 15 septembre. Pas de réservation : arrive tôt, la réception ferme vers 19 h en juin et septembre, vers 20 h 30 en juillet-août. Vidange, électricité, douches, wifi et pain le matin. Téléphone : 02 96 41 43 34.", pos: [48.6636, -2.3399], verif: true },
        { type: "Aire", nom: "Aire de Fréhel, la Ville Oie", txt: "À Pléhérel-Plage, environ 45 places, avec vidange et électricité. Payante, autour de 15 € d'après OpenStreetMap.", pos: [48.6506, -2.3533], verif: true },
        { type: "Aire", nom: "Aire de la Roche aux Cygrons", txt: "À Plévenon, sur la route du cap : eau et vidange, environ 3,50 € d'après OpenStreetMap. Pratique pour refaire le plein.", pos: [48.6558, -2.3280], verif: true },
        { type: "Camping", nom: "Retour à la Cité d'Aleth", txt: "Pour boucler la boucle là où tout a commencé.", pos: [48.6361, -2.0283], verif: true }
      ],
      leon: "Sept jours, des marées, un bateau, une omelette hors de prix et des milliers de photos. Le plus dur, maintenant, c'est de choisir laquelle mettre en fond d'écran."
    }
  ],
  encore: {
    titre: "Et ce n'est qu'un aperçu !",
    txt: "Sept jours, ce n'est vraiment pas assez pour visiter tout ce coin. Nous sommes passés à côté de Saint-Briac, Saint-Lunaire, Saint-Suliac et de tellement d'autres endroits magnifiques. Si tu peux t'offrir quelques jours de plus, n'hésite pas."
  },
  avantDepart: [
    "Prévois de bonnes chaussures : le GR 34, le sentier des douaniers, longe toute la côte et se parcourt par petits tronçons à chaque étape.",
    "Un vélo n'est pas obligatoire, mais franchement, il y a tellement de beaux parcours et de belles choses à faire et à voir que, pour nous, il est indispensable.",
    "Télécharge l'annuaire des marées : le Grand Bé, le Fort National, le havre de Rothéneuf et la baie en dépendent.",
    "Réserve le camping de la Cité d'Aleth tôt en été, par téléphone au 02 90 63 02 13 ou par mail : campingsaintmalo@gmail.com. Et si ton voyage tombe pendant la Route du Rhum (tous les quatre ans, en novembre ; prochaine édition en 2030), réserve des mois à l'avance.",
    "Navette maritime Saint-Malo – Dinard (Compagnie Corsaire) : vérifie la saison, les horaires et le dernier retour sur compagniecorsaire.com.",
    "Mont-Saint-Michel : la borne de services du parking est difficile d'accès, fais le plein d'eau et les vidanges la veille. Réserve l'abbaye en ligne la veille pour le premier créneau (www.abbaye-mont-saint-michel.fr) et vérifie les horaires des navettes (montsaintmichel.gouv.fr).",
    "Les nuits marquées « à vérifier » : contrôle tarifs et ouvertures sur Park4Night ou CamperContact avant de partir."
  ]
};
