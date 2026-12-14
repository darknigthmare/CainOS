# Validation des deux builds

Le [rapport final](build-verification.json) correspond à l’exécution réussie de la QA complète et à la comparaison de chaque fichier source et produit. Les scripts de production n’ont pas été modifiés. Le [snapshot préalable](source-snapshot.json) contient les empreintes des fichiers réellement utilisés.

L’espace disponible ne permettait pas deux copies physiques supplémentaires du pack d’environ 3,7 Go. Le [preload temporaire](preload.cjs) a remplacé les seules copies d’assets par des liens physiques exclusifs dans deux sorties neuves, en dehors du dépôt. Le code et les entrées HTML ont été copiés normalement. Les sorties QA ne doivent pas être éditées : leurs assets partagent les inodes des sources.

Le [vérificateur](verify-builds.mjs) contrôle la liste exacte des fichiers, leurs SHA-256, tailles, permissions, ainsi que l’identité et les dates des assets sources. Il vérifie aussi que le code et les pages de sortie ont leurs propres inodes. Les octets de tous les fichiers ont été relus après le build.

| Sortie | Fichiers | Assets liés | Code/pages indépendants |
| --- | ---: | ---: | ---: |
| Autonome | 6 446 | 6 338 | 108 |
| CainOS | 6 454 | 6 342 | 112 |

Les quatre assets supplémentaires de CainOS appartiennent à son bureau ; le pack Encore comprend 6 338 images dans les deux sorties. Le [parcours de lancement](../browser-builds/browser-builds-report.json) a ensuite ouvert les deux produits et décodé les onze nouveaux PNG à travers leurs chargeurs réels.

Le fichier `premature-verification-attempt.json` conserve un appel effectué avant que le premier essai de QA, arrêté sur trois fixtures de test incomplètes, n’ait produit les sorties. Son erreur de dossier absent ne décrit pas le résultat final.

Pour reproduire dans un environnement limité, utiliser `verify-builds.mjs prepare` avec le dépôt et deux répertoires neufs sur le même système de fichiers que les assets, exécuter la commande du [résumé QA](../qa-summary.json), puis `verify-builds.mjs verify`. Dans un environnement disposant de l’espace nécessaire, la commande normale `npm run qa` utilise les copies physiques habituelles.
