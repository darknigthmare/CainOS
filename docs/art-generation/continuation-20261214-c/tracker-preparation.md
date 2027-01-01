# Préparation du suivi — continuation C, 14 décembre 2026

Ce document prépare le lot. Il ne valide ni une image générée, ni un test courant, ni une fidélité canonique exhaustive. Le packet final sera construit depuis les modules, fichiers natifs et reçus effectivement terminés.

## Périmètre retenu

| Famille | Identité existante | Fichiers prévus |
| --- | --- | --- |
| `series-20261214-coachdictatorer` | `evilkinger`, alias `rivalbaseballkinger` | Sélection + garde ; correction du défaut et des archives |
| `series-20261214-evilorbsman` | `evilorbsman`, alias `rivalbaseballpinkgiant` | Sélection + garde ; correction du défaut et des archives |
| `sideshow-ganglebroom` | `gangle` | Sélection + garde avec balai ; aucun nouveau kit ni vol |
| `pillowfort` | Nouveau lieu observé dans l’épisode 8 | Une peinture complète |
| `presidentoffice` | Nouveau lieu observé dans l’épisode 5 | Une peinture complète |
| `traincanyon` | Nouveau lieu observé dans Sideshow 1 | Une peinture complète |

Le canyon sous le pont ne figure pas parmi les 32 stages de B. `candy` est la route de confiseries, `sideshowtrain` le wagon et `sideshowroof` la toiture. Le bureau présidentiel est distinct de `caoffice`. Le fort est distinct de la salle commune `bigtop`.

Le [packet de préparation](tracker-preparation.json) porte les chemins absolus, empreintes et limites des sources inspectées. Ces images sont des références ; elles ne sont pas comptées parmi les neuf PNG du jeu.

## Sources utiles à la synthèse

- Gangle : [annonce Sideshow vers 45 s](https://www.youtube.com/watch?v=9LxtGUJ-M2o&t=45s), puis [vers 80 s](https://www.youtube.com/watch?v=9LxtGUJ-M2o&t=80s). Le balai a une tête large rectangulaire grise à fibres courtes, pas une tête de paille. Conserver les rubans et le masque, sans créer de tenue de sorcière.
- Fort : [épisode 8 vers 1550 s](https://www.youtube.com/watch?v=DMNlzf8PiEM&t=1550s). La planche `episode8-L3-M17.jpg` montre l’ouverture de coussins et le CRT ; elle ne révèle pas une grande pièce complète. Le plan extérieur vers 1590 s complète la silhouette du fort.
- Bureau présidentiel : [épisode 5 vers 360 s](https://www.youtube.com/watch?v=L4p2gN2CzsA&t=360s). Les planches M3 et M4 montrent le bureau sculpté, les fenêtres, les rideaux dorés, les moulures, la bibliothèque, le drapeau et le parquet.
- Canyon ferroviaire : [Sideshow 1 vers 345 s](https://www.youtube.com/watch?v=HiV4mL3h-eg&t=345s). Les planches M7 et M8 montrent le sol sableux, la charpente métallique, les mesas et le ciel chaud. Ce sont des vignettes officielles de 320 × 180 pixels espacées de cinq secondes ; les épisodes principaux utilisent ici dix secondes.
- Coach et Orbsman : observations primaires détaillées sous la responsabilité de la recherche `official_references_c`, à reprendre dans l’index final. Ne pas transférer la revue de leurs anciennes images aux nouvelles paires avant inspection.

## Classeur : deux chargements complets au total

La base B publiée est `fcaadcc495bf4f698bfd1431c0817445954ad772`, arbre `3f8081d3c83afeaf0f6b0d38ae0cf825fd5d4f1c`, attestée par `baseline-publication.json`. Elle est également liée par ses empreintes : XLSX `74803b10a2a11dce17192f46b9d5c85e48f3d83ea0053bd56fd9b5b9e4509477`, tracker `cab0e7b6411893ef8c025c665d175b24cb04286b1594ec0bfedadb65a5b6ed20`.

1. Figer les neuf PNG, leurs revues, le runtime, les reçus de QA et tous les libellés de synthèse.
2. Préparer le packet final sans charger Artifact Tool. Les compteurs et les octets doivent correspondre aux fichiers publiés ; le SHA de la base publiée est fourni explicitement.
3. Réutiliser les trois vues de référence B vérifiées, avec leur méthode d’origine explicite. Aucun nouvel import de baseline n’est requis.
4. Importer une seule fois pour ajouter C, recalculer et exporter avec Artifact Tool.
5. Réimporter l’export une seule fois, vérifier les tables et formules, comparer les propriétés natives, puis rendre toutes les zones modifiées dans le même processus.
6. Inspecter les images finales et publier les fichiers en staging. Aucun stage, commit ou push Git depuis ce script.

Conserver les 14 feuilles, les 42 formules et les notes historiques. Les préfixes à préserver sont 580 tenues campagne, 596 tenues libres et 32 stages. Les ajouts commencent après 4 114 lignes Production, 2 562 QA et 233 Références. Le nouveau tableau de sources porte un nom propre à C.

Le libellé H9 est fixé à `35 arènes : 26 hors crossover · 9 crossovers`. Les trois chemins de présentation — défaut, alias des archives et tenue sélectionnée — doivent conserver la même largeur et le même ancrage, avec priorité des métadonnées `frame.visual.anchorX`.

Le libellé H14 est fixé dès la préparation : `Chromium : {artChecks} contrôles art · {buildChecks} contrôles builds`. Le nombre de contrôles des builds ne désigne jamais un nombre de lancements. Les éventuels essais infructueux ne sont ajoutés que s’ils ont réellement été exécutés ; neuf lignes de QA courante sont prévues, sans échec fictif obligatoire.

## Compteurs prévisionnels

581 tenues campagne, 599 libres, 35 arènes, 6 347 images, 103 familles de bases statiques et 110 combattants libres. Le lot représente trois paires et trois décors, soit neuf PNG. Les octets restent inconnus avant mesure des natifs.

La préparation prévoit 23 lignes Production, trois Arènes, huit Références et neuf lignes QA courante, plus les essais historiques réels s’il en existe. Ces valeurs seront confrontées au packet final avant toute écriture dans le classeur.

La catégorie Circus comprend 45 apparences historiques et 19 bases officielles, soit **64 apparences / 533 PNG**. Le total de campagne reste **52 variantes d’archive + 64 apparences Circus + 465 crossovers = 581**. Les formules existantes de Synthèse B11 et H27 consomment les lignes Tenue Circus ajoutées ; aucune archive ni tenue crossover supplémentaire n’est comptée.
