# Roadbooks Léon se balade : références, icônes, registre et catalogue

Ce document est la référence officielle. Il complète `CLAUDE.md` (règles d'écriture) sans le remplacer.

## 1. Charte graphique des icônes

Maquette officielle de Pat, seule référence graphique : `roadbook/charte/maquette-icones.jpg` (rendu validé par Pat le 13 décembre 2026 : olive de la charte, coins carrés).
Rendu du générateur : `roadbook/charte/collection-icones.jpg` (exemples graphiques, pas des projets).
Le modèle graphique maître est le générateur `roadbook/outils/icones/generer.js` : toutes les icônes en sortent, sans IA générative.

- Fond plein vert olive `#59634c` (léger dégradé de lumière), carré, **sans coins arrondis** : le téléphone les arrondit lui-même.
- Référence (chiffres ou abréviation) en crème `#f7f3e9`, Playfair Display ExtraBold, chiffres alignés.
- **Lettre encerclée en exposant** : petite capitale en Playfair Display italique (demi-gras) dans un cercle fin crème, en haut à droite de la référence.
  Diamètre du cercle ≈ la moitié de la hauteur des chiffres. Au-delà de Z (AA, AB…), le cercle s'allonge en pastille arrondie.
- Pas d'entrelacement, pas d'arabesque, pas de vague.
- Petit trait horizontal terracotta `#b26f45` sous la référence.
- Mention `ROADBOOK` en capitales crème (DM Sans SemiBold, légèrement espacé) sous le trait.
- Léger relief : ombre portée douce sous les éléments crème et terracotta.
- Deux départements : point médian épais `•` entre les numéros (jamais de tiret ni de barre oblique) ; la taille s'adapte toute seule.
- Favicons (16 à 48 px) : version simplifiée, la référence et sa lettre encerclée seules, en grand.
- Polices : `roadbook/outils/icones/polices/` (licence SIL OFL, fichiers OFL joints).

## 2. Nomenclature des références

La lettre encerclée est un élément graphique. Dans le registre, la référence reste en texte : `35A`, `44 • 35 A`, `BZH A`.

| Catégorie | Code | Exemple de forme |
|---|---|---|
| Un département | numéro officiel | 35A |
| Deux départements | deux numéros + point médian | 44 • 35 A |
| Trois départements ou plus | abréviation géographique **à faire valider par Pat** | — |
| Une région | abréviation (BZH, PDL, NOR, OCC, ARA, NAQ, HDF, IDF, GES, BFC, CVL, PACA, COR) | BZH A |
| Plusieurs régions | deux abréviations si lisible, sinon proposition à Pat | — |
| Un pays | code ISO à 2 lettres (FR, DE, IE, ES, IT, AT, NL, GB, PT, BE, CH, NO…) | IE A |
| Plusieurs pays européens (UE ou non) | EU | EU A |
| Plusieurs pays hors d'Europe | **à proposer à Pat avant toute icône** | — |

- Bretagne = **BZH**, jamais BRE.
- Chaque territoire a sa propre série de lettres, qui commence à A, dans l'ordre de création.
  44 • 35 et 35 • 44 forment la même série.
- Après Z : AA, AB, AC…
- Une référence n'est **jamais réutilisée**, même si le roadbook est archivé ou supprimé.
- Mettre à jour un roadbook ne change jamais sa référence.
- Exceptions validées : `35A` = Saint-Malo & la Côte d'Émeraude (passe aussi par le 22 et le 50) ; `44A` = premier roadbook de Loire-Atlantique.
- Les exemples de ce document et du lexique public ne sont **pas** des projets : ne rien créer, réserver ni annoncer à partir d'eux.

## 3. Registre (source unique)

- `roadbook/registre.json` : un roadbook par entrée.
  - Champs : `ref`, `code`, `lettre`, `serie`, `categorie`, `titre`, `departements`, `regions`, `pays`, `description`, `duree`, `km`, `cree`, `modifie`, `dossier`, `url`, `icone`, `image`, `statut`, `note`.
  - `statut` vaut `en préparation`, `publié` ou `archivé`. On n'efface jamais une entrée : on l'archive.
- `roadbook/territoires.json` : noms des départements, régions et pays. Données de référence seulement, aucun roadbook.
- `roadbook/registre.js` : l'outil qui travaille sur le registre.
  - `node roadbook/registre.js verifier` :
    - contrôle les doublons, les séries, les fichiers et les statuts ;
    - met à jour seul la durée et les km (lus dans `data.js`) et la date de modification (lue dans git).
  - `node roadbook/registre.js prochaine <catégorie> <codes…>` : donne la prochaine référence libre, sans rien écrire.
  - `node roadbook/registre.js ajouter fiche.json` : inscrit un nouveau roadbook avec la prochaine lettre libre.

## 4. Créer un nouveau roadbook (seulement sur demande explicite de Pat)

1. Identifier le territoire et la catégorie.
   Demander à Pat seulement si le classement est ambigu, ou s'il faut une nouvelle catégorie ou une nouvelle abréviation.
2. Créer le dossier `roadbook/<nom>/` sur le modèle des roadbooks existants (moteur commun `roadbook/commun/`).
3. Écrire `fiche.json`, puis lancer `node roadbook/registre.js ajouter fiche.json`.
   La lettre est attribuée automatiquement, sans la demander à Pat.
4. Générer les icônes :
   - `npm --prefix roadbook/outils/icones install`, une fois par machine ;
   - puis `node roadbook/outils/icones/generer.js <REF>`.
5. Brancher les icônes dans le roadbook (voir section 6).
6. `node roadbook/registre.js verifier`.
7. Le jour de la publication, passer le `statut` à `publié`.
   Le catalogue et le répertoire se mettent à jour tout seuls.

## 5. Catalogue public et lexique

- Page : `roadbooks.html`, avec `roadbooks.css` et `roadbooks.js`. Lien « Nos roadbooks » dans le menu de toutes les pages.
  Maquette validée : `roadbook/charte/maquette-catalogue.jpg`.
- Tout est lu dans `registre.json`, sans double saisie. Seuls les roadbooks au statut `publié` s'affichent.
- Recherche et filtres (pays, région, département, référence) : seules les valeurs réellement présentes sont proposées.
- Au-delà de 4 roadbooks affichés, ils sont regroupés par zone (pays · région).
- Les encarts « Comprendre les références de nos roadbooks » et « Répertoire des correspondances » :
  - le répertoire se remplit seul, à partir du registre : icône, référence, titre, territoire et durée ;
  - sur téléphone, les deux encarts se replient.

## 6. Installation technique des icônes (dans `roadbook/<nom>/icons/`)

| Fichier | Usage |
|---|---|
| `icone.svg` | icône vectorielle (catalogue, manifeste) |
| `icon-1024.png`, `icon-512.png`, `icon-192.png` | images principales, manifeste |
| `icon-maskable-512.png` | Android (dessin dans la zone sûre centrale) |
| `apple-touch-icon.png` (180 × 180) | écran d'accueil de l'iPhone |
| `favicon.ico` (16, 32 et 48 px), `favicon.svg`, `favicon-32.png` | onglets des navigateurs |

Dans `index.html` :

```html
<link rel="icon" href="icons/favicon.ico?v=REF-N" sizes="any">
<link rel="icon" href="icons/favicon.svg?v=REF-N" type="image/svg+xml">
<link rel="apple-touch-icon" href="icons/apple-touch-icon.png?v=REF-N">
<meta name="apple-mobile-web-app-title" content="Roadbook REF">
```

- Dans le manifeste : `short_name` « Roadbook REF », plus les icônes 192, 512, 1024, maskable et SVG.
- À chaque nouvelle icône :
  - augmenter le `?v=` dans `index.html` et dans le manifeste ;
  - augmenter `VERSION` dans `sw.js` ;
  - ajouter les favicons à la liste `SHELL` de `sw.js`.
- Une icône déjà posée sur l'écran d'accueil d'un iPhone ne change pas toute seule : il faut la supprimer, puis rajouter le roadbook depuis Safari.

## 7. Publication

- Travail sur la branche de développement, aperçu Cloudflare Pages, validation de Pat.
- Puis pull request groupée vers `main`, seulement quand Pat la demande.

## 8. Liens dans les textes

- Dans les textes des roadbooks (spots, adresses, nuits, pépites, route, « Testé par Léon », « Avant de partir »), un site (`www.exemple.fr`, `exemple.com`…), une adresse mail ou un numéro de téléphone devient cliquable tout seul : on l'écrit simplement en clair.
- Quand il faut réserver (restaurant, camping, visite, bateau…), on donne le moyen de réservation officiel : site, mail ou téléphone. Jamais un revendeur, et seulement une info vérifiée (sinon « à vérifier »).
- Bloc optionnel `encore: { titre, txt }` dans `data.js` : encadré terracotta en bas de l'accueil.

## 9. Protection des roadbooks vendus (clé d'accès)

Principe : la page, les photos et l'appli restent publiques ; seul le contenu (`data.js` et `data-xx.js`) est protégé. Sans clé activée, le roadbook affiche l'écran « Active ton roadbook » (`roadbook/commun/acces.js`, 5 langues).

- **Vente** : Lemon Squeezy, produit numérique avec **clés de licence** activées, limite d'activations = 3 (réglable dans Lemon Squeezy ; le chiffre affiché à l'écran vient de `appareils` dans `index.html`, à garder identique).
- **Serveur** : fonctions Cloudflare Pages (gratuites) : `functions/api/roadbook/activer.js` (active la clé chez Lemon Squeezy et pose un cookie signé, valable 10 ans) et `functions/roadbook/_middleware.js` (refuse `data*.js` sans cookie valide, revérifie la licence tous les 30 jours). Code commun : `functions-lib/acces.js`.
- **Hors connexion** : après activation, le service worker garde le contenu ; une réponse refusée n'écrase jamais la copie gardée.
- **Aperçu** : la clé de test `TEST-35A` (TEST- + référence) marche partout sauf sur leonsebalade.com et leon-se-balade.pages.dev.

Pour protéger un roadbook :
1. l'ajouter dans `PROTEGES` (`functions-lib/acces.js`) ;
2. ajouter ses fichiers `data*.js` dans `/_routes.json` ;
3. dans son `index.html`, avant `data.js` : `window.ROADBOOK_ACCES = { ref, slug, appareils, langues, achat }`, puis charger `../commun/acces.js` entre `data.js` et `app.js` ;
4. dans son `sw.js`, sortir les `data*.js` de `SHELL` et les mettre dans `PROTEGES`.

À régler une fois dans Cloudflare (Pages › leon-se-balade › Paramètres › Variables, environnement Production, type « Secret ») avant la mise en vente :
- `LSB_SECRET` : une longue phrase aléatoire, à ne jamais changer (sinon tous les acheteurs devront réactiver) ;
- `LSB_PRODUIT_35A` : le numéro du produit Lemon Squeezy du roadbook 35A.
- `LSB_PRODUIT_44A` : le numéro du produit Lemon Squeezy du roadbook 44A (protégé avec aperçu, jour 1 offert ; clé de test `TEST-44A`).
Sans ces variables, en production, la vente reste « pas encore ouverte » et le contenu protégé est refusé à tout le monde.

### Jour offert (aperçu gratuit)
- `node roadbook/outils/apercu.js <dossier> [jours offerts, 1 par défaut]` fabrique `apercu.js` et `apercu-xx.js` : les jours offerts complets, les autres réduits à la ville, au thème, aux km, à la carte et à la première photo, marqués `verrou`.
- **À relancer après chaque modification de `data.js` ou d'une traduction**, sinon l'aperçu montre l'ancienne version du jour offert.
- Dans `ROADBOOK_ACCES`, ajouter `apercu: true, prix: "7,90 €", jours: 7` : sans clé, le roadbook s'ouvre sur l'aperçu avec un encart « Le jour 1 est offert » (bouton d'achat et champ « Tu as déjà une clé ? ») ; les jours verrouillés montrent le même bouton.
- Les fichiers `apercu*.js` vont dans le `SHELL` du `sw.js` (ils sont publics).
