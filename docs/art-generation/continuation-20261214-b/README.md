# Personnages, costumes et lieux — continuation du 14 décembre 2026

Cette livraison complète la première passe **Digital Circus: Sideshow** avec **onze PNG natifs : quatre paires de portraits/poses en pied et trois peintures de lieux**. Elle améliore des identités déjà présentes. Aucun combattant, kit de techniques ou cycle d’animation supplémentaire n’est compté.

Le [catalogue contrôlé](catalogue-check.json) porte le total à **64 combattants et 580 tenues de campagne**, **110 combattants et 596 tenues en modes libres**, **32 arènes**, **100 familles de bases statiques** et **6 338 images**. Les 6 327 images de la passe précédente sont conservées. Les [reçus natifs](native-files.json) donnent les dimensions, empreintes et contrôles de transparence des onze ajouts ; les pixels n’ont subi ni recadrage, ni redimensionnement, ni recoloration après leur sortie du générateur.

## Quatre paires supplémentaires

| Apparence | Raccordement | Points revus |
| --- | --- | --- |
| Evil Jax — Good vs Evil | Invité `eviljax` existant | Peau rose, longues oreilles, salopette lavande, yeux/dents/gants jaunes et expression inquiète. |
| Evil Ragatha — Good vs Evil | Invitée `evilragatha` existante | Cheveux de laine bleus, robe et nœud roses, bouton rouge, œil blanc à paupière violette et dents triangulaires. |
| Kinger — marteau et corde | Nouvelle tenue du Kinger de campagne | Corps de pièce d’échecs, mains flottantes, casque-seau et anse, marteau, corde et robe royale. |
| Evil Ragatha — fusil du train | Seconde tenue de l’invitée `evilragatha` | Grand accessoire noir à bipied ; canon fin, manchon terminal cylindrique et absence de lunette ajoutée. Pose en pied avec accessoire abaissé. |

Le portrait et la pose en pied sont deux fichiers distincts. Les états du moteur qui ne disposent pas de dessin d’action dédié réutilisent cette pose statique. Le fusil, le marteau et la corde restent des accessoires du dessin : cette passe ne leur attribue pas de nouvelles mécaniques de tir, de munitions ou de prise.

Les apparences par défaut d’Evil Jax, Evil Ragatha et Bazooble ainsi que leurs alias d’archives utilisent désormais les paires revues. Bazooble réutilise les deux PNG du lot précédent ; il n’est pas compté une seconde fois. Ses dimensions de présentation sont cohérentes entre apparence par défaut et tenue équipée. Les identifiants des invités et leurs corps de simulation restent les mêmes.

| Personnage | Portrait | Pose statique |
| --- | --- | --- |
| Evil Jax | ![Portrait Evil Jax](../../../assets/encore/base-costumes/sideshow-eviljax/selection.png) | ![Pose Evil Jax](../../../assets/encore/base-costumes/sideshow-eviljax/stance.png) |
| Evil Ragatha | ![Portrait Evil Ragatha](../../../assets/encore/base-costumes/sideshow-evilragatha/selection.png) | ![Pose Evil Ragatha](../../../assets/encore/base-costumes/sideshow-evilragatha/stance.png) |
| Kinger équipé | ![Portrait Kinger](../../../assets/encore/base-costumes/sideshow-kingerhammerrope/selection.png) | ![Pose Kinger](../../../assets/encore/base-costumes/sideshow-kingerhammerrope/stance.png) |
| Evil Ragatha avec fusil | ![Portrait Evil Ragatha équipée](../../../assets/encore/base-costumes/sideshow-evilragatharifle/selection.png) | ![Pose Evil Ragatha équipée](../../../assets/encore/base-costumes/sideshow-evilragatharifle/stance.png) |

## Trois lieux de la série principale

Ces scènes complètent les deux lieux du train déjà intégrés. Elles représentent des pièces observées dans les épisodes, avec un espace central adapté au duel.

### La chambre de Pomni

Murs rouges et bordures bleues, lit en bois ocre, tissus rouges, porte en bois, blocs et sol rouge à filets dorés. Référence : épisode 2, autour de 1:20–1:30.

![La chambre de Pomni](../../../assets/encore/stages/pomniroom/scene-20261214-b.png)

### L’espace de thérapie

Canapé rouge capitonné, murs bruns, tableaux, lampe blanche, table ronde, plante, rideaux et damier noir/crème. Référence : épisode 3, autour de 10:30–12:10. La boîte de pièces de Zooble visible dans un autre insert n’a pas été ajoutée à cette pièce.

![L’espace de thérapie](../../../assets/encore/stages/therapyroom/scene-20261214-b.png)

### Le bureau C&A

Postes à écrans CRT beiges, cloisons grises, stores vénitiens, tables sombres et faux plafond fluorescent. Référence : épisode 8, autour de 24:20–24:40. Aucun logo n’est inventé sur les écrans : sa présence dans une autre partie du montage ne prouve pas sa présence dans ces postes.

![Le bureau aux CRT](../../../assets/encore/stages/caoffice/scene-20261214-b.png)

Chaque scène est **une peinture complète de 1 672 × 941 pixels**. Le jeu conserve ses proportions et son ancrage au sol. Elle ne constitue pas trois plans de parallaxe indépendants. Les éléments procéduraux qui appartenaient à d’anciens décors ne sont pas superposés à ces nouvelles peintures.

## Sources et fidélité

Les [sources officielles](sources.json), les [observations des lieux](references/scene-observations.md) et la [revue visuelle](visual-review.md) distinguent les produits GLITCH, les photogrammes de l’annonce Sideshow et les planches des épisodes. Les [prompts de génération](generation-prompts.json) identifient les candidats remplacés et les sorties réellement retenues.

Au 14 décembre 2026, le périmètre observé de la mini-série comprend **The Train One** et sa promotion officielle. Aucun contenu n’est attribué par anticipation aux épisodes suivants. Les proportions de figurines, les vues latérales recomposées et les parties hors champ ne sont pas présentées comme des mesures exhaustives du modèle animé. La comparaison porte sur les traits visibles ; les tests techniques ne certifient pas une équivalence canonique 1:1 au pixel.

## Intégration, validation et suivi

Les [résultats courants](qa-summary.json) regroupent les tests Node, les deux builds et leur contrôle d’intégrité. Le [rapport Chromium](browser/browser-report.json) couvre les tenues, les alias, les orientations, les trois décors et la récupération après une panne d’image. Les fichiers de preuve des lots précédents restent datés et distincts.

La dernière exécution de `npm run qa` réussit avec **503 tests Node sur 503**, sans test ignoré. Le parcours des nouveaux dessins comporte **11 contrôles Chromium réussis** ; un [second parcours de 5 contrôles](browser-builds/browser-builds-report.json) vérifie les sorties construites, la redirection autonome, le démarrage réel de CainOS, le chargement des onze fichiers et le retour/reprise d’un duel. Aucune erreur JavaScript ou HTTP n’y est relevée.

Les deux builds utilisent les scripts produit inchangés. Pour tenir dans l’espace de travail disponible, un helper temporaire remplace uniquement les copies d’images par des liens physiques exclusifs dans les sorties QA ; le code et les pages sont des copies indépendantes. Les **6 459 fichiers sources**, **6 446 fichiers autonomes** et **6 454 fichiers CainOS** ont été rehachés. La [preuve d’intégrité](build/build-verification.json) documente cette modalité : elle valide les octets et l’arborescence, sans présenter les images comme des copies physiques indépendantes. Un premier essai avait échoué sur trois fixtures d’import désormais corrigées ; son journal reste conservé séparément.

Les préfixes des **579 anciennes tenues de campagne**, **592 anciennes tenues libres** et **29 anciennes arènes** sont conservés. Les anciens programmes sauvegardés gardent leur catalogue de lieux afin que les nouveaux stages ne déplacent pas leurs rencontres.

Le [classeur de production](../../DIGITAL_CIRCUS_COMBAT_TRACKER.xlsx) ajoute les nouvelles lignes sans remplacer les identifiants, notes et historiques existants. La [bible Sideshow](../../bible/SIDESHOW_ET_FIDELITE.md) décrit les identités et les limites de présentation. Le [travail restant](remaining-work.md) sépare les vrais dessins encore absents des comparaisons de fidélité et des fonctions de jeu futures.
