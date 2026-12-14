# Travaux ouverts — 14 décembre 2026

## Lot Sideshow

Les cinq paires portrait/garde et les deux peintures de train sont produites, revues et actives dans les registres. Les [fichiers natifs](native-files.json), la [revue visuelle](visual-review.md) et le [décompte du catalogue](catalogue-check.json) étayent ces constats. Les animations d’action, les vues non documentées et la comparaison exhaustive aux plans de la série gardent leur propre statut.

| Point | État constaté | Limite ou suite |
| --- | --- | --- |
| Magical Duo Jax & Gangle | Portrait et garde intégrés | Duo et accessoires comparés aux vues consultées ; autres poses et cycles d’action sans dessin dédié |
| Car Pomni | Portrait et garde intégrés | Corps de bouffon horizontal sur roues conservé ; largeur de rendu adaptée au jeu et non mesurée dans la série |
| Balloon Gangle | Portrait et garde intégrés | Forme de la série principale ; la collection ne prouve pas une première apparition dans Sideshow |
| Bazooble | Portrait et garde intégrés sur `evilzooble` | Mains-tronçonneuses et palette revues ; relation au PNJ conservée sans nouvelle entrée de combattant |
| Horse Whisperer Ragatha | Deux sorties corrigées intégrées | Oreilles ajoutées sur deux premiers candidats retirées ; proportions de produits distinguées du modèle animé |
| Wagon des passagers | Peinture complète intégrée | Sièges, bois, ouvertures et éclairage revus ; piste et surfaces masquées recomposées pour le duel |
| Toit du train | Peinture complète intégrée | Toiture, convoi et canyons revus ; hors champ et largeur de duel recomposés |

Les épisodes 2 à 7 restent hors de l’inventaire observé au 14 décembre 2026. Le suivi de la mini-série doit ajouter leurs références à mesure de leur publication, sans fabriquer à l’avance personnages, lieux ou costumes.

## Autres lieux encore à traiter

L’audit du catalogue historique distingue trois lieux documentés mais absents des 27 arènes de référence avant cette passe. Les repères proviennent du [dossier du 27 novembre](../focus-20261127/references.md).

| Lieu | Source et repère | Travail encore nécessaire |
| --- | --- | --- |
| Chambre de Pomni | [Épisode 2](https://www.youtube.com/watch?v=4ofJpOEXrZs), vers 1:20–1:30 | Conserver tête de lit en bois, tissus rouges, encadrements bleus, porte, cadres et blocs ; documenter les parties hors champ avant de composer l’arène |
| Espace de thérapie Caine/Zooble | [Épisode 3](https://www.youtube.com/watch?v=bKjfw77cxeQ), vers 10:30–11:50 | Comparer canapé Chesterfield rouge, murs bruns, tableaux, lampe, table et plante ; définir un cadrage jouable explicite |
| Bureau C&A avec CRT | [Épisode 8](https://www.youtube.com/watch?v=DMNlzf8PiEM), vers 24:00–25:20 | Comparer bureau gris, faux plafond fluorescent, tables noires et ordinateurs beiges ; conserver les contraintes de visibilité du plan |

Le couloir des résidents possède déjà l’identifiant `backstage`. Il demande éventuellement une revue de fidélité ; il ne constitue pas un nouveau lieu à compter une seconde fois.

## Portraits, apparences et narration historiques

Les formes Evil déjà présentes doivent conserver leur identité unique. `evilpomni` et `rivalbaseballpomni` partagent déjà le portrait et la garde corrigés `evilpomni-pendantz`. Une meilleure paire pour un autre PNJ ne crée pas automatiquement un nouveau combattant. L’attribution de Bazooble demande particulièrement ce contrôle.

Les quarante tableaux intermédiaires des dix routes d’abstraction possèdent déjà une composition dynamique mais pas chacun une peinture propre. Les vingt peintures du lot précédent restent vingt fichiers ; elles ne clôturent pas les soixante tableaux de ces routes. Les quatorze arènes utilisant trois plans historiques sont chargées et affichées ; leur fidélité doit être comparée individuellement avant de conclure à un manque de dessin.

Les 168 fiches de « revue des formes de série » à vérifier dans le suivi historique sont des travaux de comparaison. Elles ne représentent pas 168 paires d’images absentes. De même, l’ancienne demande de référence de bas du corps pour Maid Ribbit ne doit pas faire oublier la paire `maidribbit` déjà intégrée.

Les autres crossovers possibles, les gestes de sélection, les systèmes tag, les supers d’équipe, les bonus et le hub possèdent leurs propres exigences dans la bible. Leur conception ne constitue pas une tenue officielle manquante de la mini-série.

## Contrôles à rattacher aux nouveaux fichiers

La traçabilité native, les dimensions, les SHA-256 et la revue visuelle des douze sorties sont consignés. Les [495 tests Node](qa-node-495-and-build-attempt.log) et les [10 contrôles Chromium](browser/browser-report.json) sont réussis. Le navigateur a vérifié le chargement des paires, les états statiques, les orientations, les garde-robes, les miniatures, les scènes et les duels, puis une panne de chargement et sa reprise. Ces contrôles ne constituent pas une session sur appareils physiques.

Le build autonome de la commande globale `npm qa` a été interrompu avec le code 137 après les tests réussis. Sa relance isolée et la preuve de livraison complète restent à rattacher. L’essai partiel est conservé dans son [journal daté](qa-node-495-and-build-attempt.log), sans transférer un résultat de build historique à cette passe.
