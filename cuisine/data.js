/* Recettes pour 2 (ou 4 portions quand p vaut 4 : le reste sert pour un midi). Thermomix TM5, airfryer Ninja Crispi.
   Ingrédient : clé, puis [nom, unité, rayon]. */
const AISLES = ["Fruits et légumes", "Boucherie et charcuterie", "Crèmerie", "Boulangerie", "Épicerie", "Surgelés", "Placard, à vérifier"];
const ING = {
  potimarron: ["Potimarron", "g", 0], carotte: ["Carottes", "g", 0], poireau: ["Poireaux", "g", 0], pdt: ["Pommes de terre", "g", 0],
  champi: ["Champignons", "g", 0], oignon: ["Oignons", "", 0], ail: ["Ail", "gousse", 0], endive: ["Endives", "", 0], pomme: ["Pommes", "", 0],
  mache: ["Mâche ou salade", "g", 0], brocoli: ["Brocoli", "g", 0], courgette: ["Courgettes", "g", 0], aubergine: ["Aubergine", "g", 0],
  poivron: ["Poivron", "", 0], tomate: ["Tomates", "g", 0], concombre: ["Concombre", "", 0], citron: ["Citron", "", 0],
  cuisse: ["Cuisses de poulet", "", 1], poulet: ["Filets de poulet", "g", 1], jambon: ["Jambon blanc", "tranche", 1], cru: ["Jambon cru", "tranche", 1],
  saucisse: ["Saucisses", "", 1], chair: ["Chair à saucisse", "g", 1], lardon: ["Lardons", "g", 1], steak: ["Steaks hachés", "", 1],
  creme: ["Crème", "g", 2], lait: ["Lait", "g", 2], beurre: ["Beurre", "g", 2], oeuf: ["Œufs", "", 2], emmental: ["Emmental râpé", "g", 2],
  parmesan: ["Parmesan", "g", 2], chevre: ["Bûche de chèvre", "g", 2], mozza: ["Mozzarella", "g", 2], yaourt: ["Yaourt grec", "g", 2], cheddar: ["Cheddar", "tranche", 2],
  pain: ["Pain de campagne", "tranche", 3], mie: ["Pain de mie", "tranche", 3], bun: ["Pains à burger", "", 3], naan: ["Pains naan ou pita", "", 3],
  arborio: ["Riz arborio", "g", 4], riz: ["Riz long", "g", 4], pates: ["Pâtes", "g", 4], nouilles: ["Nouilles chinoises", "g", 4],
  concassee: ["Tomates concassées", "g", 4], coulis: ["Coulis de tomate", "g", 4], concentre: ["Concentré de tomate", "c. à s.", 4],
  rouges: ["Haricots rouges (boîte de 400 g)", "", 4], pois: ["Pois chiches (boîte de 400 g)", "", 4], corail: ["Lentilles corail", "g", 4], lentille: ["Lentilles vertes", "g", 4],
  coco: ["Lait de coco", "g", 4], bouillon: ["Cubes de bouillon", "", 4], noix: ["Cerneaux de noix", "g", 4], thon: ["Thon (boîte de 140 g)", "", 4],
  olive: ["Olives", "g", 4], corn: ["Corn flakes nature", "g", 4],
  saumon: ["Pavés de saumon", "", 5], cabillaud: ["Pavés de cabillaud", "", 5], hache: ["Bœuf haché", "g", 5], crevette: ["Crevettes décortiquées", "g", 5],
  epinard: ["Épinards", "g", 5], hv: ["Haricots verts", "g", 5], ppois: ["Petits pois", "g", 5],
  huile: ["Huile d’olive", null, 6], vinaigre: ["Vinaigre", null, 6], moutarde: ["Moutarde", null, 6], miel: ["Miel", null, 6], curry: ["Curry", null, 6],
  cumin: ["Cumin", null, 6], paprika: ["Paprika", null, 6], soja: ["Sauce soja", null, 6], farine: ["Farine", null, 6], maizena: ["Fécule de maïs", null, 6], herbes: ["Herbes de Provence", null, 6]
};
/* s : saison (h = octobre à avril, e = mai à septembre) ; v : à faire la veille ; m : à préparer d'avance */
const R = [
  { id: "veloute", n: "Velouté de potimarron, tartines chèvre-miel", c: "soupe", t: 40, p: 4, s: "h", i: { potimarron: 600, carotte: 200, oignon: 1, bouillon: 1, creme: 50, pain: 4, chevre: 100, mache: 75, huile: 0, miel: 0 }, m: "Potimarron en dés avec la peau, carottes en rondelles",
    e: ["Thermomix : oignon en quartiers, 5 s / vitesse 5. Ajouter 15 g d’huile, 3 min / 120 °C / vitesse 1.", "Ajouter potimarron, carottes, 600 g d’eau et le cube : 20 min / 100 °C / vitesse 1.", "Ajouter la crème et mixer 1 min en montant progressivement de 5 à 10, gobelet en place.", "Airfryer : tartines de chèvre et miel, mode Air Fry, 4 à 6 min."] },
  { id: "poulet-puree", n: "Cuisses de poulet croustillantes, purée maison", c: "viande", t: 45, p: 2, i: { cuisse: 2, pdt: 500, lait: 200, beurre: 20, huile: 0, paprika: 0 },
    e: ["Airfryer : huiler le poulet, saler, ajouter le paprika. Mode Air Fry, 25 à 30 min, en retournant à mi-cuisson. Vérifier 74 °C à cœur.", "Thermomix avec le fouet : pommes de terre en petits dés, lait et sel, 25 min / 95 °C / vitesse 1.", "Ajouter le beurre, 20 s / vitesse 3."] },
  { id: "risotto", n: "Risotto poireaux-champignons", c: "vege", t: 35, p: 2, s: "h", i: { arborio: 160, poireau: 150, champi: 150, oignon: 1, parmesan: 40, bouillon: 1, huile: 0 }, m: "150 g de poireaux émincés",
    e: ["Thermomix : parmesan 10 s / vitesse 10, réserver.", "Oignon 5 s / vitesse 5. Ajouter 15 g d’huile, poireaux et champignons émincés : 4 min / 120 °C / sens inverse / vitesse 1.", "Ajouter le riz : 3 min / 120 °C / sens inverse / vitesse 1.", "Ajouter 400 g d’eau et le cube : 13 min / 100 °C / sens inverse / vitesse 1. Repos 2 min, puis parmesan."] },
  { id: "saumon", n: "Saumon, fondue de poireaux, riz", c: "poisson", t: 30, p: 2, s: "h", i: { saumon: 2, poireau: 250, carotte: 100, beurre: 20, creme: 50, riz: 120, huile: 0 }, v: "Passer le saumon du congélateur au frigo", m: "250 g de poireaux émincés, 100 g de carottes en bâtonnets",
    e: ["Thermomix : légumes, beurre et 50 g d’eau, 12 min / 100 °C / sens inverse / vitesse 1.", "Ajouter la crème : 2 min / 90 °C / sens inverse / vitesse 1.", "Airfryer : saumon légèrement huilé, mode Air Fry, 10 à 13 min selon l’épaisseur.", "Cuire le riz à la casserole."] },
  { id: "chili", n: "Chili con carne, riz", c: "viande", t: 40, p: 4, i: { hache: 300, oignon: 1, ail: 1, carotte: 100, concassee: 400, rouges: 1, concentre: 1, riz: 240, huile: 0, cumin: 0, paprika: 0 }, v: "Passer le bœuf haché du congélateur au frigo",
    e: ["Thermomix : oignon, ail et carottes 5 s / vitesse 5. Ajouter 15 g d’huile, 3 min / 120 °C / vitesse 1.", "Ajouter la viande émiettée : 5 min / 120 °C / sens inverse / vitesse 1.", "Ajouter tomates, concentré, haricots rincés et épices : 20 min / 100 °C / sens inverse / vitesse 1.", "Cuire la moitié du riz ce soir, l’autre au moment de manger le reste."] },
  { id: "croque", n: "Croque-monsieur, endives aux noix", c: "snack", t: 20, p: 2, s: "h", i: { mie: 4, jambon: 2, emmental: 60, creme: 40, endive: 2, pomme: 1, noix: 30, moutarde: 0, huile: 0, vinaigre: 0 },
    e: ["Mélanger crème et moutarde, tartiner le pain, garnir de jambon et de fromage, refermer.", "Airfryer : mode Air Fry, 7 à 9 min, en retournant à mi-cuisson. Un cure-dent empêche le pain de s’envoler.", "Servir avec endives, pomme et noix en vinaigrette."] },
  { id: "omelette", n: "Omelette vide-frigo, salade", c: "snack", t: 15, p: 2, i: { oeuf: 5, emmental: 40, champi: 100, mache: 75, huile: 0, vinaigre: 0 },
    e: ["Poêle : faire revenir les champignons et tous les restes de légumes 6 min.", "Verser les œufs battus et le fromage, cuire 4 à 5 min.", "Servir avec la salade."] },
  { id: "dahl", n: "Dahl de lentilles corail, riz", c: "vege", t: 35, p: 4, i: { corail: 200, oignon: 1, ail: 1, carotte: 150, concassee: 400, coco: 200, riz: 240, huile: 0, curry: 0 },
    e: ["Thermomix : oignon, ail et carottes 5 s / vitesse 5. Ajouter 15 g d’huile et 2 c. à c. de curry, 3 min / 120 °C / vitesse 1.", "Ajouter lentilles rincées, tomates, lait de coco, 300 g d’eau et sel : 20 min / 100 °C / sens inverse / vitesse 1.", "Cuire la moitié du riz ce soir, l’autre au moment de manger le reste."] },
  { id: "saucisse", n: "Saucisses aux lentilles", c: "viande", t: 45, p: 2, s: "h", i: { saucisse: 2, lentille: 160, oignon: 1, carotte: 100, bouillon: 1, moutarde: 0, huile: 0 },
    e: ["Thermomix : oignon et carottes 4 s / vitesse 5. Ajouter 10 g d’huile, 3 min / 120 °C / vitesse 1.", "Ajouter lentilles rincées, 700 g d’eau et le cube : 30 min / 100 °C / sens inverse / vitesse 1. Goûter, égoutter.", "Airfryer : saucisses, mode Air Fry, 12 à 16 min, en retournant. Vérifier qu’elles sont cuites à cœur.", "Servir avec une pointe de moutarde."] },
  { id: "blanquette", n: "Blanquette de poulet express, riz", c: "viande", t: 40, p: 2, s: "h", i: { poulet: 300, carotte: 200, champi: 150, poireau: 100, bouillon: 1, creme: 60, riz: 120, maizena: 0 }, m: "100 g de poireaux émincés, 200 g de carottes en rondelles fines",
    e: ["Thermomix : poulet en gros dés, légumes, 350 g d’eau et le cube, 20 min / 100 °C / sens inverse / vitesse 1. Vérifier la cuisson du poulet.", "Ajouter la crème et 15 g de fécule délayée dans un peu d’eau : 4 min / 90 °C / sens inverse / vitesse 1.", "Cuire le riz à la casserole."] },
  { id: "bolo", n: "Pâtes à la bolognaise", c: "pates", t: 40, p: 4, i: { hache: 300, oignon: 1, ail: 1, carotte: 100, concassee: 400, concentre: 1, pates: 400, parmesan: 30, huile: 0, herbes: 0 }, v: "Passer le bœuf haché du congélateur au frigo",
    e: ["Thermomix : oignon, ail et carottes 5 s / vitesse 5. Ajouter 15 g d’huile, 3 min / 120 °C / vitesse 1.", "Ajouter la viande émiettée : 5 min / 120 °C / sens inverse / vitesse 1.", "Ajouter tomates, concentré et herbes : 20 min / 100 °C / sens inverse / vitesse 1.", "Cuire la moitié des pâtes ce soir. La sauce restante se congèle."] },
  { id: "cabillaud", n: "Cabillaud vapeur, pommes de terre et carottes", c: "poisson", t: 45, p: 2, i: { cabillaud: 2, pdt: 400, carotte: 200, creme: 80, citron: 1, moutarde: 0 }, v: "Passer le cabillaud du congélateur au frigo",
    e: ["Thermomix : 700 g d’eau dans le bol. Pommes de terre en dés dans le panier, carottes en rondelles fines dans le Varoma : 18 min / Varoma / vitesse 1.", "Ajouter le poisson sur le plateau du Varoma : 12 min / Varoma / vitesse 1. Il doit se défaire facilement.", "À la casserole, tiédir crème, moutarde et jus de citron."] },
  { id: "endives", n: "Endives au jambon gratinées", c: "viande", t: 55, p: 2, s: "h", i: { endive: 4, jambon: 4, lait: 300, beurre: 25, emmental: 50, farine: 0 },
    e: ["Thermomix : 700 g d’eau dans le bol, endives coupées en deux dans le Varoma, 30 min / Varoma / vitesse 1. Bien les égoutter.", "Vider le bol. Béchamel : lait, beurre, 25 g de farine, sel, 8 min / 90 °C / vitesse 4.", "Rouler les endives dans le jambon, les poser dans la cuve en verre, napper, ajouter le fromage.", "Airfryer : mode Air Fry, 8 à 12 min, jusqu’à ce que ce soit doré."] },
  { id: "burger", n: "Burgers et frites maison", c: "snack", t: 40, p: 2, i: { bun: 2, steak: 2, cheddar: 2, pdt: 400, tomate: 100, mache: 30, huile: 0, moutarde: 0 },
    e: ["Couper les frites, les rincer, bien les sécher, ajouter 1 c. à s. d’huile.", "Airfryer : mode Air Fry, 20 à 25 min, en secouant deux fois.", "Poêle : cuire les steaks à cœur, poser le cheddar à la fin. Monter les burgers."] },
  { id: "poireau-pdt", n: "Soupe poireaux-pommes de terre, tartines gratinées", c: "soupe", t: 35, p: 4, s: "h", i: { poireau: 300, pdt: 300, bouillon: 1, creme: 50, pain: 4, emmental: 60, jambon: 2, beurre: 15 }, m: "300 g de poireaux émincés",
    e: ["Thermomix : poireaux et beurre, 4 min / 120 °C / vitesse 1.", "Ajouter pommes de terre en dés, 700 g d’eau et le cube : 20 min / 100 °C / vitesse 1.", "Ajouter la crème et mixer 1 min en montant progressivement de 5 à 10, gobelet en place.", "Airfryer : tartines jambon-emmental, mode Air Fry, 4 à 6 min."] },
  { id: "pois-chiches", n: "Curry de pois chiches aux épinards", c: "vege", t: 30, p: 4, i: { pois: 2, epinard: 300, oignon: 1, ail: 1, concassee: 400, coco: 200, riz: 240, huile: 0, curry: 0 },
    e: ["Thermomix : oignon et ail 5 s / vitesse 5. Ajouter 15 g d’huile et 2 c. à c. de curry, 3 min / 120 °C / vitesse 1.", "Ajouter tomates, lait de coco, pois chiches rincés et épinards : 18 min / 100 °C / sens inverse / vitesse 1.", "Cuire la moitié du riz ce soir, l’autre au moment de manger le reste."] },
  { id: "wok", n: "Wok de crevettes, nouilles et brocoli", c: "poisson", t: 25, p: 2, i: { crevette: 250, nouilles: 150, brocoli: 200, carotte: 100, ail: 1, huile: 0, soja: 0 }, v: "Passer les crevettes du congélateur au frigo", m: "Brocoli en petits bouquets, 100 g de carottes en bâtonnets",
    e: ["Cuire les nouilles selon le paquet, égoutter.", "Poêle : brocoli et carottes 6 min à feu vif avec un fond d’eau.", "Ajouter ail et crevettes : 4 min, elles doivent être bien chaudes et fermes.", "Ajouter les nouilles et la sauce soja, mélanger 1 min."] },
  { id: "carbo", n: "Pâtes carbonara", c: "pates", t: 20, p: 2, i: { pates: 200, lardon: 120, oeuf: 3, parmesan: 50 },
    e: ["Cuire les pâtes. Faire dorer les lardons à la poêle.", "Battre les œufs avec le parmesan et du poivre.", "Hors du feu, mélanger pâtes, lardons et œufs avec un peu d’eau de cuisson."] },
  { id: "pane", n: "Poulet pané aux corn flakes, brocoli", c: "viande", t: 35, p: 2, i: { poulet: 300, corn: 60, oeuf: 1, brocoli: 300, citron: 1, farine: 0, paprika: 0, huile: 0 },
    e: ["Thermomix : corn flakes 3 s / vitesse 5, réserver. Rincer le bol, y verser 600 g d’eau, brocoli dans le Varoma : 18 min / Varoma / vitesse 1.", "Couper le poulet en lanières. Passer dans la farine, l’œuf battu, puis les corn flakes au paprika.", "Airfryer : un filet d’huile, mode Air Fry, 12 à 16 min, en retournant. Vérifier 74 °C à cœur."] },
  { id: "naan", n: "Pizzas express sur pain naan", c: "snack", t: 20, p: 2, i: { naan: 2, coulis: 100, mozza: 125, jambon: 2, champi: 50, mache: 50, herbes: 0, huile: 0 },
    e: ["Étaler le coulis, ajouter jambon, champignons fins, mozzarella bien égouttée et herbes.", "Airfryer : mode Air Fry, 6 à 9 min, une pizza à la fois si besoin.", "Servir avec la salade."] },
  { id: "ratatouille", n: "Ratatouille, œufs au plat", c: "vege", t: 40, p: 4, s: "e", i: { courgette: 300, aubergine: 250, poivron: 1, tomate: 400, oignon: 1, ail: 1, oeuf: 4, huile: 0, herbes: 0 }, m: "Courgettes, aubergine et poivron en dés",
    e: ["Thermomix : oignon et ail 4 s / vitesse 5. Ajouter 30 g d’huile, 3 min / 120 °C / vitesse 1.", "Ajouter les légumes en dés, herbes et sel : 25 min / 100 °C / sens inverse / vitesse 1, sans le gobelet, panier posé sur le couvercle.", "Poêle : cuire deux œufs ce soir, les deux autres avec le reste."] },
  { id: "gaspacho", n: "Gaspacho, tartines au jambon cru", c: "soupe", t: 15, p: 2, s: "e", i: { tomate: 600, concombre: 0.5, poivron: 0.5, ail: 1, pain: 4, cru: 4, huile: 0, vinaigre: 0 }, m: "Gaspacho entier : il sera meilleur bien frais",
    e: ["Thermomix : tomates, concombre, poivron, ail, 30 g d’huile, 10 g de vinaigre et sel, 1 min / vitesse 10.", "Laisser au moins 2 h au frigo.", "Airfryer : pain, mode Air Fry, 3 à 4 min, puis ajouter le jambon cru."] },
  { id: "nicoise", n: "Salade niçoise", c: "poisson", t: 30, p: 2, s: "e", i: { pdt: 300, hv: 200, oeuf: 3, thon: 1, tomate: 200, olive: 40, mache: 50, huile: 0, vinaigre: 0 },
    e: ["Casserole : pommes de terre 15 à 20 min, œufs 10 min, haricots verts selon le paquet.", "Laisser refroidir et couper.", "Assembler avec thon, tomates, olives et salade, puis assaisonner."] },
  { id: "courgette", n: "Pâtes courgettes-chèvre", c: "pates", t: 20, p: 2, s: "e", i: { pates: 200, courgette: 300, chevre: 100, ail: 1, citron: 1, huile: 0 },
    e: ["Cuire les pâtes en gardant un peu d’eau de cuisson.", "Poêle : courgettes en fines rondelles et ail, 8 min.", "Ajouter pâtes, chèvre, zeste de citron et un peu d’eau de cuisson."] },
  { id: "brochettes", n: "Brochettes de poulet, tzatziki", c: "viande", t: 35, p: 2, s: "e", i: { poulet: 300, poivron: 1, concombre: 0.5, yaourt: 150, ail: 1, naan: 2, citron: 1, huile: 0, paprika: 0 },
    e: ["Mélanger poulet en dés, citron, huile et paprika. Monter des brochettes courtes avec le poivron.", "Tzatziki : concombre râpé et pressé, yaourt, ail, sel.", "Airfryer : mode Air Fry, 12 à 16 min, en retournant. Vérifier 74 °C à cœur."] },
  { id: "risotto-pois", n: "Risotto aux petits pois et citron", c: "vege", t: 30, p: 2, s: "e", i: { arborio: 160, ppois: 200, oignon: 1, parmesan: 40, citron: 1, bouillon: 1, huile: 0 },
    e: ["Thermomix : parmesan 10 s / vitesse 10, réserver.", "Oignon 5 s / vitesse 5. Ajouter 15 g d’huile, 3 min / 120 °C / vitesse 1. Ajouter le riz, 3 min / 120 °C / sens inverse / vitesse 1.", "Ajouter 400 g d’eau, le cube et les petits pois : 14 min / 100 °C / sens inverse / vitesse 1.", "Repos 2 min, puis parmesan et zeste de citron."] },
  { id: "farcies", n: "Tomates farcies, riz", c: "viande", t: 50, p: 2, s: "e", i: { tomate: 700, chair: 250, oignon: 1, mie: 1, riz: 120, herbes: 0, huile: 0 },
    e: ["Évider 4 tomates. Thermomix : oignon, pain de mie et herbes 5 s / vitesse 5, puis mélanger à la chair à saucisse.", "Farcir, poser dans la cuve en verre avec un filet d’huile.", "Airfryer : mode Air Fry, 25 à 30 min. Vérifier 74 °C au cœur de la farce.", "Cuire le riz, servir avec le jus."] }
];
/* Versions sans Thermomix. Clé = appareils nécessaires en plus du feu : "" feu seul, c Cookéo, a airfryer, ca les deux. Valeur : [minutes, étapes].
   HOME : matériel de la version maison (t Thermomix, a airfryer, "" feu seul). */
const HOME = { "poulet-puree": "ta", veloute: "ta", saumon: "ta", saucisse: "ta", endives: "ta", "poireau-pdt": "ta", pane: "ta", gaspacho: "ta", farcies: "ta",
  croque: "a", burger: "a", naan: "a", brochettes: "a", omelette: "", wok: "", carbo: "", nicoise: "", courgette: "" };
const RIZ2 = "Cuire la moitié du riz à la casserole ce soir, l’autre au moment de manger le reste.";
const ALT = {
  veloute: {
    c: [35, ["Mode dorer : oignon émincé et un filet d’huile, 3 min.", "Ajouter potimarron, carottes, 600 g d’eau et le cube. Cuisson sous pression : 12 min.", "Ajouter la crème et passer au mixeur plongeant. Sans mixeur : écraser à la fourchette, façon soupe rustique.", "Tartines chèvre-miel : à la poêle, 4 min à couvert, ou à l’airfryer en mode Air Fry, 4 à 6 min."]],
    "": [45, ["Casserole : faire revenir l’oignon émincé 3 min dans l’huile.", "Ajouter potimarron, carottes, 600 g d’eau et le cube. Couvrir, 25 min à petit feu.", "Ajouter la crème et passer au mixeur plongeant, ou écraser à la fourchette.", "Tartines chèvre-miel : à la poêle, 4 min à couvert."]] },
  "poulet-puree": {
    c: [40, ["Mode dorer : poulet salé et poudré de paprika, un peu d’huile, 4 min en le retournant.", "Ajouter 200 g d’eau, puis les pommes de terre en gros morceaux. Cuisson sous pression : 20 min. Vérifier 74 °C au cœur du poulet.", "Sortir le poulet, égoutter et écraser les pommes de terre avec le beurre et un peu de lait, à ajouter petit à petit."]],
    a: [40, ["Airfryer : huiler le poulet, saler, ajouter le paprika. Mode Air Fry, 25 à 30 min, en retournant à mi-cuisson. Vérifier 74 °C à cœur.", "Casserole : pommes de terre 20 min à l’eau salée, puis les écraser avec le beurre et un peu de lait, à ajouter petit à petit."]] },
  risotto: {
    c: [25, ["Mode dorer : oignon, poireaux et champignons avec un filet d’huile, 5 min.", "Ajouter le riz, remuer 2 min, puis verser 380 g d’eau et le cube.", "Cuisson sous pression : 8 min. Remuer, laisser reposer 2 min, ajouter le parmesan."]],
    "": [40, ["Casserole : oignon, poireaux et champignons avec un filet d’huile, 6 min. Ajouter le riz, 2 min.", "Verser le bouillon chaud louche après louche (environ 600 g), 18 à 20 min en remuant.", "Hors du feu, ajouter le parmesan."]] },
  saumon: {
    c: [30, ["Mode dorer : poireaux, carottes et beurre, 3 min. Ajouter 200 g d’eau, cuisson sous pression : 4 min.", "Égoutter si besoin, ajouter la crème et réchauffer 1 min en mode dorer.", "Poêle : saumon, 4 min de chaque côté. Riz à la casserole."]],
    a: [30, ["Poêle : poireaux, carottes, beurre et un fond d’eau, 12 min à couvert, puis la crème.", "Airfryer : saumon légèrement huilé, mode Air Fry, 10 à 13 min selon l’épaisseur. Riz à la casserole."]],
    "": [35, ["Poêle : poireaux, carottes, beurre et un fond d’eau, 12 min à couvert, puis la crème. Réserver.", "Poêle : saumon, 4 min de chaque côté. Riz à la casserole."]] },
  chili: {
    c: [30, ["Mode dorer : oignon, ail et carottes hachés avec un filet d’huile, 3 min. Ajouter la viande, 5 min.", "Verser 100 g d’eau et bien gratter le fond. Ajouter tomates, concentré, haricots rincés et épices.", "Cuisson sous pression : 10 min.", RIZ2]],
    "": [45, ["Casserole : oignon, ail et carottes hachés avec un filet d’huile, 3 min. Ajouter la viande, 5 min.", "Ajouter tomates, concentré, haricots rincés, épices et un demi-verre d’eau. Mijoter 30 min.", RIZ2]] },
  croque: { "": [20, ["Mélanger crème et moutarde, tartiner le pain, garnir de jambon et de fromage, refermer.", "Poêle : 3 à 4 min de chaque côté à feu doux, à couvert.", "Servir avec endives, pomme et noix en vinaigrette."]] },
  dahl: {
    c: [25, ["Mode dorer : oignon, ail et carottes hachés, huile et 2 c. à c. de curry, 3 min.", "Verser 400 g d’eau et bien gratter le fond. Ajouter lentilles rincées, tomates, lait de coco et sel.", "Cuisson sous pression : 8 min, puis remuer.", RIZ2]],
    "": [35, ["Casserole : oignon, ail et carottes hachés, huile et 2 c. à c. de curry, 3 min.", "Ajouter lentilles rincées, tomates, lait de coco, 300 g d’eau et sel. Mijoter 20 à 25 min en remuant souvent.", RIZ2]] },
  saucisse: {
    c: [35, ["Mode dorer : saucisses, oignon et carottes, 5 min.", "Ajouter lentilles rincées, 600 g d’eau et le cube. Cuisson sous pression : 15 min.", "Vérifier que les saucisses sont cuites à cœur, égoutter, servir avec de la moutarde."]],
    a: [40, ["Casserole : oignon et carottes 3 min, puis lentilles, 700 g d’eau et le cube, 25 à 30 min.", "Airfryer : saucisses, mode Air Fry, 12 à 16 min, en retournant. Vérifier qu’elles sont cuites à cœur."]],
    "": [40, ["Casserole : oignon et carottes 3 min, puis lentilles, 700 g d’eau et le cube, 25 à 30 min.", "Poêle : saucisses, 15 min à feu moyen, en les tournant. Vérifier qu’elles sont cuites à cœur."]] },
  blanquette: {
    c: [30, ["Mode dorer : poulet en gros dés, 3 min.", "Ajouter les légumes, 300 g d’eau et le cube. Cuisson sous pression : 10 min. Vérifier la cuisson du poulet.", "Mode dorer : ajouter la crème et 15 g de fécule délayée dans un peu d’eau, 2 min en remuant.", "Cuire le riz à la casserole."]],
    "": [40, ["Casserole : poulet en gros dés, légumes, eau à hauteur et le cube, 25 min à petit feu. Vérifier la cuisson du poulet.", "Ajouter la crème et 15 g de fécule délayée dans un peu d’eau, 2 min en remuant. Cuire le riz à part."]] },
  bolo: {
    c: [30, ["Mode dorer : oignon, ail et carottes hachés avec un filet d’huile, 3 min. Ajouter la viande, 5 min.", "Verser 100 g d’eau et bien gratter le fond. Ajouter tomates, concentré et herbes.", "Cuisson sous pression : 10 min.", "Cuire la moitié des pâtes ce soir, à la casserole. La sauce restante se garde au frais ou se congèle."]],
    "": [45, ["Casserole : oignon, ail et carottes hachés avec un filet d’huile, 3 min. Ajouter la viande, 5 min.", "Ajouter tomates, concentré, herbes et un demi-verre d’eau. Mijoter 30 min.", "Cuire la moitié des pâtes ce soir."]] },
  cabillaud: {
    c: [30, ["Verser 250 g d’eau dans la cuve. Panier vapeur : pommes de terre en dés et carottes en rondelles, cuisson sous pression 8 min.", "Poser le poisson dessus : 4 min de plus. Il doit se défaire facilement.", "À la casserole, tiédir crème, moutarde et jus de citron."]],
    "": [40, ["Casserole : pommes de terre et carottes, 15 à 20 min à l’eau salée.", "Poêle : poisson à couvert avec un fond d’eau, 8 à 10 min. Il doit se défaire facilement.", "Tiédir crème, moutarde et jus de citron."]] },
  endives: {
    ca: [45, ["Cookéo : 250 g d’eau dans la cuve, endives coupées en deux dans le panier vapeur, 12 min sous pression. Bien les égoutter.", "Casserole : beurre et 25 g de farine 1 min, puis lait petit à petit en fouettant, 6 min.", "Rouler les endives dans le jambon, poser dans la cuve en verre, napper, ajouter le fromage.", "Airfryer : mode Air Fry, 8 à 12 min."]],
    a: [55, ["Casserole : endives coupées en deux, un fond d’eau, 25 min à couvert. Bien les égoutter.", "Casserole : beurre et 25 g de farine 1 min, puis lait petit à petit en fouettant, 6 min.", "Rouler les endives dans le jambon, poser dans la cuve en verre, napper, ajouter le fromage.", "Airfryer : mode Air Fry, 8 à 12 min."]] },
  "poireau-pdt": {
    c: [30, ["Mode dorer : poireaux et beurre, 4 min.", "Ajouter pommes de terre en dés, 700 g d’eau et le cube. Cuisson sous pression : 12 min.", "Ajouter la crème et passer au mixeur plongeant, ou écraser à la fourchette.", "Tartines jambon-emmental : à la poêle, 4 min à couvert, ou à l’airfryer en mode Air Fry, 4 à 6 min."]],
    "": [40, ["Casserole : poireaux et beurre, 4 min. Ajouter pommes de terre en dés, 700 g d’eau et le cube, 20 à 25 min.", "Ajouter la crème et passer au mixeur plongeant, ou écraser à la fourchette.", "Tartines jambon-emmental : à la poêle, 4 min à couvert."]] },
  "pois-chiches": {
    c: [20, ["Mode dorer : oignon et ail hachés, huile et 2 c. à c. de curry, 3 min.", "Verser 100 g d’eau et bien gratter le fond. Ajouter tomates, lait de coco, pois chiches rincés et épinards.", "Cuisson sous pression : 5 min.", RIZ2]],
    "": [30, ["Casserole : oignon et ail hachés, huile et 2 c. à c. de curry, 3 min.", "Ajouter tomates, lait de coco, pois chiches rincés et épinards. Mijoter 20 min.", RIZ2]] },
  pane: {
    a: [35, ["Écraser les corn flakes à la main dans un sac. Couper le poulet en lanières.", "Passer le poulet dans la farine, l’œuf battu, puis les corn flakes au paprika.", "Airfryer : un filet d’huile, mode Air Fry, 12 à 16 min, en retournant. Vérifier 74 °C à cœur.", "Casserole : brocoli, 8 min à l’eau salée."]],
    "": [35, ["Écraser les corn flakes à la main dans un sac. Couper le poulet en lanières.", "Passer le poulet dans la farine, l’œuf battu, puis les corn flakes au paprika.", "Poêle : 10 à 12 min dans l’huile à feu moyen, en retournant. Vérifier 74 °C à cœur.", "Casserole : brocoli, 8 min à l’eau salée."]] },
  naan: { "": [20, ["Étaler le coulis, ajouter jambon, champignons fins, mozzarella bien égouttée et herbes.", "Poêle : 6 à 8 min à feu doux et à couvert, une pizza à la fois.", "Servir avec la salade."]] },
  ratatouille: {
    c: [30, ["Mode dorer : oignon et ail avec un filet d’huile, 3 min.", "Ajouter les légumes en dés, 100 g d’eau, herbes et sel. Cuisson sous pression : 8 min.", "Mode dorer, sans couvercle : quelques minutes pour réduire le jus.", "Poêle : cuire deux œufs ce soir, les deux autres avec le reste."]],
    "": [50, ["Casserole : oignon et ail avec un filet d’huile, 3 min.", "Ajouter les légumes en dés, herbes et sel. Mijoter 35 min.", "Poêle : cuire deux œufs ce soir, les deux autres avec le reste."]] },
  brochettes: { "": [35, ["Mélanger poulet en dés, citron, huile et paprika. Monter des brochettes courtes avec le poivron.", "Tzatziki : concombre râpé et pressé, yaourt, ail, sel.", "Poêle ou plancha : 12 à 15 min, en retournant. Vérifier 74 °C à cœur."]] },
  "risotto-pois": {
    c: [25, ["Mode dorer : oignon haché et un filet d’huile, 3 min. Ajouter le riz, 2 min.", "Verser 380 g d’eau, le cube et les petits pois. Cuisson sous pression : 8 min.", "Repos 2 min, puis parmesan et zeste de citron."]],
    "": [35, ["Casserole : oignon haché et un filet d’huile, 3 min. Ajouter le riz, 2 min.", "Verser le bouillon chaud louche après louche (environ 600 g), 18 à 20 min en remuant. Ajouter les petits pois à mi-cuisson.", "Hors du feu, ajouter parmesan et zeste de citron."]] },
  farcies: { a: [50, ["Évider 4 tomates. Hacher l’oignon, émietter le pain de mie, mélanger avec herbes et chair à saucisse.", "Farcir, poser dans la cuve en verre avec un filet d’huile.", "Airfryer : mode Air Fry, 25 à 30 min. Vérifier 74 °C au cœur de la farce.", "Cuire le riz, servir avec le jus."]] }
};
R.forEach(r => { const h = HOME[r.id] ?? "t"; r.w = { [h]: [r.t, r.e], ...ALT[r.id] }; r.h = h; });
