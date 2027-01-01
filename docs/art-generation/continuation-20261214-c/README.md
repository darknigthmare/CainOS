# Rivaux, Gangle au balai et trois lieux — continuation C du 14 décembre 2026

Cette livraison ajoute **neuf PNG natifs : trois paires de sélection/pose statique et trois peintures de lieux**. Elle poursuit la série principale et **Digital Circus: Sideshow** avec les identités déjà présentes dans Encore. Aucun nouveau combattant ni kit de techniques n'est ajouté.

Les [reçus natifs](native-files.json) identifient chaque image, ses dimensions, sa transparence et son empreinte. Les neuf fichiers représentent **13 945 009 octets** ; ils sont copiés à l'identique depuis les sorties du générateur. Aucune découpe, recoloration, mise à l'échelle ou retouche d'alpha n'est appliquée aux pixels après génération. Les [prompts et candidats remplacés](generation-prompts.json) conservent le détail des corrections.

## Trois paires indépendantes

| Apparence et propriétaire | Référence et correction | Portrait | Pose statique |
| --- | --- | --- | --- |
| **Evil Kinger / Coach Dictatorer** — invité `evilkinger` | Photo officielle Animiniz : silhouette longue lavande, casquette violette à étoile, gants vert pétrole détachés et bordures dorées. « Coach Dictatorer » reste le nom de présentation du projet ; le produit GLITCH est nommé Evil Kinger. | ![Evil Kinger, sélection](../../../assets/encore/base-costumes/series-20261214-coachdictatorer/selection.png) | ![Evil Kinger, garde](../../../assets/encore/base-costumes/series-20261214-coachdictatorer/stance.png) |
| **Evil Orbsman** — invité `evilorbsman` | Le plan de l'épisode 5 montre un corps rose composé d'orbes, de gros yeux noirs et aucun vêtement. La nouvelle paire remplace l'ancienne présentation de magicien. | ![Evil Orbsman, sélection](../../../assets/encore/base-costumes/series-20261214-evilorbsman/selection.png) | ![Evil Orbsman, garde](../../../assets/encore/base-costumes/series-20261214-evilorbsman/stance.png) |
| **Gangle — balai du train** — combattante `gangle` | Masque tragique blanc, rubans rouges, manche de bois clair et large tête grise à fibres courtes observés dans la promotion Sideshow. Les larmes bleues du premier candidat ont été retirées. | ![Gangle au balai, sélection](../../../assets/encore/base-costumes/sideshow-ganglebroom/selection.png) | ![Gangle au balai, garde](../../../assets/encore/base-costumes/sideshow-ganglebroom/stance.png) |

Les portraits et poses sont six fichiers distincts. Les deux rivaux conservent leurs identifiants historiques et leurs alias `rivalbaseballkinger` / `rivalbaseballpinkgiant`. Le nom de présentation et la recherche du coach sont reliés à la nouvelle paire sans modifier son identité de simulation. Le balai reste un accessoire dessiné ; il n'ajoute pas de vol ou de système d'arme. Les actions sans dessin dédié réutilisent la pose statique.

## Trois lieux réellement observés

### Le bureau présidentiel — épisode 5

Murs crème moulurés, fenêtre à rideaux dorés, drapeau à sa droite, chaise noire, bureau brun, appareil à fils colorés, bibliothèque et porte à fronton. Le drapeau du premier candidat a été déplacé pour suivre la référence ; les visages inventés dans les tableaux sont remplacés par des silhouettes indistinctes. Le décor reste distinct du bureau C&A gris aux CRT ajouté dans B.

![Bureau présidentiel](../../../assets/encore/stages/presidentoffice/scene-20261214-c.png)

### Le fort de coussins — épisode 8

Le tas de coussins pastel, l'ouverture sombre, le petit CRT vert avec clavier et le sol à damier proviennent des vues consultées. La voûte large et la bande de sol jouable recomposent les plans serrés et la vue extérieure ; cette image ne mesure pas la géométrie complète du fort.

![Fort de coussins](../../../assets/encore/stages/pillowfort/scene-20261214-c.png)

### Le canyon du train — Sideshow, The Train One

Le sol sableux sous le grand pont métallique, ses arches et diagonales, les longues ombres, les mesas et le ciel du couchant reprennent les plans autour de 5:45–6:40. Ce lieu est distinct du wagon et du toit du convoi déjà intégrés.

![Canyon sous le pont ferroviaire](../../../assets/encore/stages/traincanyon/scene-20261214-c.png)

Les scènes sont trois peintures complètes, sans plans de parallaxe séparés. Le bureau mesure **1 671 × 941 pixels**, le fort et le canyon **1 672 × 941 pixels**. Les images gardent leurs proportions ; leur cadrage et leur ancrage sont définis par le moteur.

## Base publiée

Cette passe repart du commit distant `fcaadcc495bf4f698bfd1431c0817445954ad772`. Les deux commits locaux préparés pour B ont été publiés par la connexion GitHub avec des identifiants de commit différents, mais des arbres Git strictement identiques. La [correspondance des snapshots](baseline-publication.json) préserve la provenance des preuves et des fixtures locales sans les faire passer pour les anciens identifiants publiés.

## Validation de cette continuation

La commande complète `npm run qa` réussit avec **511 tests Node sur 511**, sans échec, annulation ni test ignoré. Les 131 tests ciblés exécutés auparavant font partie de cette suite ; ils ne sont pas ajoutés au total. Les deux builds, autonome et CainOS, sont produits avec les scripts du projet inchangés.

Le [parcours navigateur des illustrations](browser/browser-report.json) passe **11 contrôles** : sélection, garde-robe, noms et alias, correction des rivaux, ancrage et orientation, trois duels dans les nouveaux lieux et repli explicite si une scène manque. Le [parcours des produits construits](browser-builds/browser-builds-report.json) passe **6 contrôles** : entrée autonome, décodage des neuf fichiers, duel, démarrage réel de CainOS, retour/reprise du combat en pause et disponibilité du compte sur le bureau sans recouvrir le HUD en combat. Aucune erreur JavaScript ou HTTP n'est relevée dans ce dernier parcours. Les vues de HUD à 1 440 et 390 pixels contrôlent le nom du coach des deux côtés ; le nom mobile est abrégé par le comportement existant.

La revue de la première capture CainOS avait détecté le badge hôte « COMPTE: LOCAL » sur la fin du nom du coach. Une règle CSS masque maintenant ce badge pendant que le combat occupe l'écran ; le panneau compte redevient utilisable au retour sur le bureau. La [première tentative et sa capture](attempts/embedded-account-badge/qa-summary.json) sont conservées. La suite complète, les deux builds et leur parcours navigateur ont ensuite été réexécutés. Les contrôles art antérieurs restent valides sur les mêmes empreintes de code combat ; la correction concerne uniquement la feuille de style de CainOS.

L'ancre du dessin revu prend maintenant priorité sur celle du combattant historique. Une régression compare la géométrie des accès par défaut, par alias d'archives et par tenue équipée dans les deux orientations ; elle conserve les identités et kits existants. Les préfixes des **580 tenues de campagne, 596 tenues libres et 32 arènes** sont identiques. Le recalcul des empreintes confirme la conservation des **6 338 images historiques**.

Le catalogue courant comporte **581 tenues de campagne, 599 tenues libres, 35 arènes partagées et 6 347 images**. Les 64 combattants de campagne, 110 combattants libres et 640 techniques restent inchangés. L'inventaire artistique est `81d2e022071ccc22`, le manifeste hors ligne `0.7.0-d912d3858eed`.

La [vérification des builds](build/build-verification.json) rehache les 6 471 fichiers source ainsi que tous les fichiers des deux produits. Pour respecter l'espace disponible, seules les copies d'images utilisent des liens physiques exclusifs pendant ce contrôle ; le code et les pages générées sont des copies indépendantes. Les images des produits QA ne sont donc pas des copies physiques indépendantes. Les essais utilisent Chromium sans interface, avec dimensions de bureau et mobile ; ils ne constituent pas une session sur téléphone physique ni un téléchargement hors ligne complet.

![Gangle au balai et Evil Kinger dans le bureau présidentiel, capture du jeu](browser/presidentoffice-hud-desktop.png)

## Références, portée et suivi

Les [sources officielles](sources.json) et la [revue visuelle](visual-review.md) distinguent photo de produit, illustration promotionnelle et vignettes officielles d'épisodes. La photo Animiniz d'Evil Kinger fournit une meilleure vue complète que le porte-clés chibi initialement envisagé. Elle ne constitue pas un relevé des proportions du modèle animé. Le nombre exact des petites bulles d'Evil Orbsman n'est pas certifié depuis les vignettes de 320 × 180 pixels.

L'épisode 1 de Sideshow a été examiné au travers de ses planches officielles espacées de cinq secondes, complétées par les photogrammes de l'annonce. Ce parcours n'est pas présenté comme un visionnage vidéo continu. Aucun épisode futur n'est inventorié comme observé. La boutique GLITCH distingue explicitement Evil Orbsman de l'apparition Sideshow : sa correction reste rattachée à la série principale.

Les [contrôles du catalogue](catalogue-check.json), les [résultats de validation](qa-summary.json), la [bible mise à jour](../../bible/SIDESHOW_ET_FIDELITE.md) et le [classeur de production](../../DIGITAL_CIRCUS_COMBAT_TRACKER.xlsx) accompagnent les fichiers. Les résultats des lots A et B restent datés ; ils ne sont pas comptés comme de nouvelles exécutions. Le [travail restant](remaining-work.md) suit séparément les variantes à comparer, les dessins encore absents et les animations futures.

Les fichiers et tests techniques ne constituent pas une certification globale de fidélité canonique 1:1. Les adaptations de pose, de caméra et d'espace jouable sont explicites, tandis que les traits visibles comparables restent documentés par apparence.
