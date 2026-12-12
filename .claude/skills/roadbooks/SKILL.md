---
name: roadbooks
description: Créer, mettre à jour, référencer ou publier un roadbook Léon se balade (dossier roadbook/), générer ses icônes officielles, tenir le registre et le catalogue public. À utiliser dès qu'une tâche touche un roadbook, son icône, sa référence (35A, 44A…), le registre ou la page roadbooks.html.
---

# Roadbooks Léon se balade

Lis d'abord `roadbook/REFERENCES.md` (la référence officielle) et `CLAUDE.md` (les règles d'écriture).

## Les réflexes
1. **Pas de création sans demande explicite de Pat.** Les exemples de nomenclature ne sont pas des projets.
2. **Référence automatique.** `node roadbook/registre.js prochaine <catégorie> <codes…>`, puis `ajouter`.
   - Ne demande pas la lettre à Pat.
   - Demande-lui seulement si le classement est ambigu, ou s'il faut une nouvelle catégorie ou une nouvelle abréviation (3 départements ou plus, plusieurs régions, pays hors d'Europe).
3. **Icônes.** Seulement avec `node roadbook/outils/icones/generer.js <REF>` (installer les dépendances une fois : `npm --prefix roadbook/outils/icones install`).
   Modèle : la lettre encerclée en exposant, le trait terracotta et la mention ROADBOOK.
4. **Branchement.**
   - Dans `index.html` : favicon.ico, favicon.svg, apple-touch-icon, chacun avec `?v=`, et le titre « Roadbook REF ».
   - Le manifeste : son `short_name` et ses icônes.
   - Dans `sw.js` : augmenter `VERSION` et ajouter les favicons au `SHELL`.
5. **Contrôle.** `node roadbook/registre.js verifier`. Il met aussi à jour la durée, les km et la date de modification.
6. **Publication.** Passer le `statut` à `publié` dans `roadbook/registre.json`. Le catalogue et le répertoire suivent tout seuls.
   - Pour retirer un roadbook, passer son statut à `archivé` et ne jamais supprimer l'entrée.
7. **Traductions.** Après chaque modification de `data.js`, mettre à jour `data-en.js`, `data-es.js`, `data-de.js` et `data-nl.js`.
   Puis lancer `node roadbook/outils/verif-traduction.js <dossier> <langue>`.
8. **Git.** Travailler sur la branche, puis vérifier l'aperçu Cloudflare. Pas de pull request tant que Pat ne la demande pas.
