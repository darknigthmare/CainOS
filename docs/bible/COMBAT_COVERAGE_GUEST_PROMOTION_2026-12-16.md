# Invités — inventaire de promotion et rendu projectile

46 invités de duel libre, kit buildExpansionKit commun (10 actions), exclus des routes FIGHTERS. Ne pas promouvoir automatiquement les projections, astres ou figurants. Les dimensions sont celles du contrat moteur, pas des mesures canoniques.

| ID | Rôle | Gabarit | Présentation |
|---|---|---|---|
| mannequin | Invité | 78×214 | Archive ou override à vérifier |
| additionalvoices | Invité | 78×214 | Archive ou override à vérifier |
| stupidburgermannequin | Invité | 78×214 | Archive ou override à vérifier |
| cerealmannequin | Invité | 78×214 | Archive ou override à vérifier |
| peekingmannequin | Invité | 78×214 | Archive ou override à vérifier |
| bonepastor | Invité | 78×214 | Archive ou override à vérifier |
| abigailbrooks | Invité | 78×214 | Archive ou override à vérifier |
| suzieackerman | Invité | 78×214 | Archive ou override à vérifier |
| zoeyraghavan | Invité | 78×214 | Archive ou override à vérifier |
| rileyverselis | Invité | 78×214 | Archive ou override à vérifier |
| grantbest | Invité | 78×214 | Archive ou override à vérifier |
| leeroymateo | Invité | 78×214 | Archive ou override à vérifier |
| jaxfather | Invité | 78×214 | Archive ou override à vérifier |
| jaxmother | Invité | 78×214 | Archive ou override à vérifier |
| evilpomni | Rival | 82×216 | Archive ou override à vérifier |
| eviljax | Rival | 82×216 | Archive ou override à vérifier |
| evilragatha | Rival | 82×216 | Archive ou override à vérifier |
| evilkinger | Rival | 82×216 | Archive ou override à vérifier |
| evilzooble | Rival | 82×216 | Archive ou override à vérifier |
| evilorbsman | Rival | 82×216 | Archive ou override à vérifier |
| jaxmindviolent | Rival | 82×216 | Archive ou override à vérifier |
| jaxmindcomic | Rival | 82×216 | Archive ou override à vérifier |
| jaxmindtrapped | Rival | 82×216 | Archive ou override à vérifier |
| horrorghost | Apparition | 90×204 | Archive ou override à vérifier |
| horrormonster | Apparition | 90×204 | Archive ou override à vérifier |
| ragathamothershadow | Apparition | 90×204 | Archive ou override à vérifier |
| laughingshadows | Apparition | 90×204 | Archive ou override à vérifier |
| gloinkstar | Gloink | 83×116 | Archive ou override à vérifier |
| gloinkcube | Gloink | 83×116 | Archive ou override à vérifier |
| gloinkpyramid | Gloink | 83×116 | Archive ou override à vérifier |
| gloinkcrescent | Gloink | 83×116 | Archive ou override à vérifier |
| gloinkpin | Gloink | 83×116 | Archive ou override à vérifier |
| gloinkround | Gloink | 83×116 | Archive ou override à vérifier |
| sun | Astre | 118×162 | Archive ou override à vérifier |
| moon | Astre | 118×162 | Archive ou override à vérifier |
| truthtellerfish | Créature | 91×138 | Archive ou override à vérifier |
| liarfish | Créature | 91×138 | Archive ou override à vérifier |
| creditsfish | Créature | 91×138 | Archive ou override à vérifier |
| healingbutterfly | Créature | 91×138 | Archive ou override à vérifier |
| themachine | Créature | 91×138 | Archive ou override à vérifier |
| floatingworm | Créature | 138×92 | Archive ou override à vérifier |
| abigailfriendone | Projection | 115×160 | Moniteur, conserver statut projection |
| abigailfriendtwo | Projection | 115×160 | Moniteur, conserver statut projection |
| bestchildren | Projection | 115×160 | Moniteur, conserver statut projection |
| destinybest | Projection | 115×160 | Moniteur, conserver statut projection |
| fourthcrocodile | Projection | 115×160 | Moniteur, conserver statut projection |

## Projectiles
projectile-art.mjs construit namedMoves et fighterMoves uniquement depuis FIGHTERS. Un invité peut récupérer un motif via un nom de technique identique ; sinon null et fallback Canvas. Aucun motif invité individuel garanti par cette table. Le preload par ID ne trouve pas les invités. Tester chaque slot projectile, réflexion, changement de propriétaire et cache avant modification. 460 slots partagés, pas 460 techniques uniques manquantes obligatoires. Priorité proposée : six rivaux Evil, puis créatures et Gloinks ; projections à conserver en exhibition sauf validation. Aucun test exécuté.
