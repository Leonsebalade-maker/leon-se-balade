# Consignes du projet Léon se balade

Ces règles s'appliquent à tous les textes écrits pour Léon se balade : site, roadbooks, livres, publications réseaux, descriptions, légendes.

## Écriture en français
- Pas de virgule devant une conjonction de coordination « et », « ou », « ni ».
  Exception tolérée : « ni… ni… ni… » à trois termes ou plus.
  Mais quand une précision (incise) se termine juste avant « et », on garde la virgule qui la ferme :
  « La ville est dominée par son château, inscrit aux monuments historiques, et bordée par la forêt. »
- La virgule reste devant « mais », « car », « donc ».
- Espace insécable avant « : », « ; », « ! » et « ? ».
- À Saint-Malo, on dit « intra-muros », jamais « ville close », et sans article : « je suis dans intra-muros », « on va à intra-muros », jamais « l'intra-muros ». On dit « la pointe du Grouin », pas « le Grouin ».

## Ton et contenu
- Ne jamais appeler le camping-car du lecteur « Léon » : Léon, c'est notre camping-car.
- Pas de prénoms dans les roadbooks. L'encart vécu s'appelle « Testé par Léon ».
- Ne rien inventer : anecdotes, avis et adresses viennent de nous ; une info non vérifiée est marquée « à vérifier ».
- Ne pas reprendre le contenu de Park4Night (conditions d'utilisation). OpenStreetMap est autorisé, en citant la source.

## Photos personnelles
- Chaque photo perso reçoit deux versions : `photos/` (petit « © Léon se balade ») et `photos-reseaux/` (logo sans fond).
  Script : `roadbook/outils/filigrane.py`.
- Mention obligatoire partout où il y a des photos perso : « Toutes les photos sont des photos personnelles, prises par nous au fil de nos voyages. »
- Photos empruntées (licence libre, surtout Wikimedia Commons), avec parcimonie, quand on n'a pas la nôtre :
  - champ `credit` dans `data.js` : auteur, licence, lien de la licence et page source ; le crédit s'affiche sous la photo ;
  - pas de filigrane Léon se balade et pas de version `photos-reseaux/` ;
  - dans un roadbook qui en contient, la mention devient automatiquement « Sauf mention contraire, les photos sont des photos personnelles, prises par nous au fil de nos voyages. »

## Roadbooks : références, icônes, registre et catalogue
- Tout est décrit dans `roadbook/REFERENCES.md` : la charte des icônes, la nomenclature (35A, 44 • 35 A, BZH A, IE A, EU A…), le registre, la création, la publication et la technique.
- Source unique : `roadbook/registre.json`. Le catalogue public (`roadbooks.html`) et le répertoire des correspondances s'y alimentent tout seuls.
- Icônes : seulement avec le générateur `roadbook/outils/icones/generer.js`, jamais à la main ni avec une IA.
- Ne jamais créer, réserver ni annoncer un roadbook sans demande explicite de Pat. Les exemples de nomenclature ne sont pas des projets.
- Ne jamais réutiliser une référence. Mettre à jour un roadbook ne change pas sa référence.
