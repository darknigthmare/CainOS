# Modalité des deux builds de QA — continuation C

Les scripts produit `scripts/build-combat.mjs` et `scripts/build-static.js` restent inchangés. Le helper `preload.cjs`, déjà revu pour le lot B, intervient uniquement pendant leur exécution de QA : les images sont reliées par des liens physiques exclusifs dans deux sorties neuves, tandis que le code et les pages sont copiés dans des fichiers indépendants.

Cette modalité limite l'espace nécessaire aux deux exemplaires du pack artistique. Elle vérifie les octets et les arborescences des produits construits ; elle ne prétend pas produire deux copies physiques indépendantes des images. Ne pas modifier les images des sorties QA, qui partagent les mêmes fichiers physiques que les sources.

`verify-builds.mjs` prépare un instantané des sources après gel du runtime, puis rehache chaque source et chaque sortie. Il vérifie l'inventaire, les permissions, les empreintes des scripts et l'identité des liens d'images. Les sorties de B ne servent pas à valider C.

Les reçus courants sont `source-snapshot.json`, `standalone-copy.json`, `full-copy.json` et `build-verification.json`. Leur statut effectif est repris dans [le résumé de QA](../qa-summary.json). Les parcours navigateur des produits construits disposent de [leur propre rapport](../browser-builds/browser-builds-report.json).
