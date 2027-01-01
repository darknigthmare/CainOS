# Continuation C — méthode de préservation bornée du classeur

## Motif et limites

La première tentative d’importation complète du classeur B a été interrompue par le système avec le code 137, avant le jalon `baseline-imported`. Aucun XLSX C n’avait alors été exporté et aucun des trois fichiers canoniques B n’avait changé. Le journal est conservé dans `full-import-attempt.log`. Cet incident appartient à la production du classeur, séparément des résultats figés de QA du jeu.

Le workflow Tableurs demande de limiter les modifications aux cellules demandées et à leurs dépendances, de préserver les tableaux et formules natifs et de reprendre par une correction minimale après erreur. La reprise utilise exclusivement Artifact Tool pour écrire les cellules, styles, formules, contrôles et la nouvelle table. Le script Python ne calcule ni ne rédige de cellule : il transporte ces éléments déjà exportés et prolonge les structures natives nécessaires.

## Écriture et calcul

L’extraction en lecture seule identifie les 42 formules de Synthèse et leurs 24 306 cellules de dépendance dans le fichier B. La projection Artifact Tool conserve leurs adresses et valeurs, les styles effectifs nécessaires aux vues, les 23 ajouts Production, 3 Arènes, 10 QA, 8 références et 8 textes modifiés de Synthèse. Les autres données historiques restent dans le fichier B et dans le JSON compagnon complet.

Les 42 formules sont écrites et recalculées dans Artifact Tool. Leurs 42 résultats sont comparés aux calculs indépendants sur les tables JSON complètes. Un statut du premier nouvel asset est temporairement changé d’Implémenté à Partiel : les deux compteurs correspondants évoluent de −1 et +1 ; le statut initial est restauré et les 42 résultats sont à nouveau vérifiés avant export.

Un second agent a contrôlé indépendamment les 42 expressions et résultats en lisant uniquement ZIP/XML et JSON. Son reçu est conservé dans `independent-review-results.json` ; il ne revendique aucun importeur de tableur ni test du jeu.

## Deux corrections bornées pendant l’assemblage

Le transporteur a d’abord rencontré l’absence de l’élément OOXML facultatif `dimension`. Il conserve désormais cette omission native. Une seconde protection a refusé un placement qui chevauchait des lignes de Références : la hauteur d’une plage commençant à la ligne 5 avait été confondue avec son dernier numéro de ligne. Aucune ligne historique n’a été écrasée et aucun candidat final n’a été écrit par ces tentatives.

Le même donneur Artifact Tool déjà exporté a été réimporté pour déplacer seulement son bloc de références de `A251:E259` à `A255:E263`. Artifact Tool a rédigé cette correction, recréé sa table et recalculé les 42 formules. Les autres cellules du donneur n’ont pas été reconstruites. La formule d’ancrage du builder a aussi été corrigée pour une exécution reproductible depuis B.

## Assemblage et contrôles natifs

Le transport final copie 475 cellules exportées par Artifact Tool : les 42 cellules de formule, 8 textes de Synthèse et 425 cellules ajoutées. Les 3 tables existantes sont prolongées ; une table de références est ajoutée après toutes les sources et la légende historiques. Les nouvelles validations et règles de couleur proviennent de l’export Artifact Tool ; leurs identifiants sont remappés aux styles déjà présents.

Sur les 49 membres ZIP historiques, 39 sont byte-à-byte identiques. Les 10 membres modifiés sont précisément les 5 feuilles affectées, 3 bornes de tableaux, les relations de Références et la liste des types de contenu. Un seul membre est ajouté, la table de références. Le catalogue des styles, le thème, les liens des autres feuilles, le document workbook, les 14 onglets et les paramètres de calcul restent byte-à-byte identiques.

Chaque cellule transportée est comparée au donneur sur type, valeur, formule et style effectif. Les 24 306 anciennes dépendances sont comparées au fichier final ; les nouvelles dépendances font partie des cellules transportées. Une comparaison native exhaustive contrôle ensuite les 99 003 cellules historiques, les notes utilisateur, valeurs, IDs, ordre, formules, styles, dimensions, volets, filtres, validations, règles de couleur et marges. Seuls les ajouts et modifications de Synthèse explicitement enregistrés sont autorisés.

## Relecture et rendus

La projection finale est réimportée dans Artifact Tool pour contrôler les ajouts et les 42 formules, scanner les erreurs et rendre toutes les plages modifiées. L’identité de ces cellules, valeurs et styles avec le XLSX final est établie par le contrôle natif. Les images sont donc des rendus de projection bornée, pas des captures issues d’une réimportation intégrale du fichier final.

La réimportation complète finale et l’ouverture dans Excel de bureau n’ont pas été réalisées. Les 42 formules restent actives dans le fichier livré, avec leurs plages étendues, leurs données complètes et leurs caches recalculés. Aucun onglet de projection ou de contrôle temporaire n’est ajouté au fichier livré. Les trois vues B inchangées réutilisent leurs preuves déjà publiées et liées au hash exact de B.
