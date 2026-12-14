# Digital Circus: Sideshow — reprise du 14 décembre 2026

Cette passe intègre **12 PNG natifs** : cinq familles de présentation statique, chacune avec un portrait et une garde, et deux arènes fondées sur les vues officielles du train. Les fichiers ajoutent **19 396 942 octets**. Les [copies natives, dimensions et empreintes](native-files.json) et la [revue visuelle](visual-review.md) identifient les sorties effectivement retenues.

Le [catalogue contrôlé](catalogue-check.json) conserve **64 combattants et 579 tenues de campagne**, ainsi que **110 combattants et 592 tenues en modes libres**. Il comprend désormais **29 arènes**, **96 familles statiques** réparties entre 95 apparences de campagne et une d’invité, et **6 327 images**, pour **3 678 241 666 octets**. Les 6 315 images historiques sont conservées ; aucun nouveau combattant n’est ajouté.

## Périmètre officiel consulté

GLITCH annonce une mini-série de **sept épisodes d’environ dix minutes ou plus**, située avant, entre et éventuellement après les événements de la série principale. Au **14 décembre 2026**, le périmètre de cette passe comprend seulement le premier épisode publié, **The Train One**, daté officiellement du **11 décembre 2026** (dans la nuit du 11 au 12 à Paris), ainsi que l’annonce et les visuels officiels associés. Les six épisodes suivants ne sont pas inventoriés comme des contenus déjà observés. Voir les [sources et leurs limites](sources.md).

Les produits **Good vs Evil**, **Magical Duo Animegaz** et **Horse Whisperer Ragatha** apportent des vues de modèles officiels. Ces vues restent des références de produits dérivés. Leur stylisation, leurs poses et leurs proportions ne sont pas attribuées automatiquement au modèle animé de l’épisode. L’ancienne collection **Side Show Animiniz** possède une entrée distincte dans le catalogue historique ; son titre voisin ne prouve pas une apparition dans la nouvelle mini-série.

## Lot de présentation

| Famille intégrée | Identifiant de présentation | Base de comparaison | Fichiers natifs |
| --- | --- | --- | --- |
| Magical Duo Jax & Gangle | `sideshow-magicaljax` | Statue et vues officielles Magical Duo ; duo conservé dans la composition | [Portrait](../../../assets/encore/base-costumes/sideshow-magicaljax/selection.png) · [garde](../../../assets/encore/base-costumes/sideshow-magicaljax/stance.png) |
| Car Pomni | `sideshow-carpomni` | Figurine officielle Good vs Evil | [Portrait](../../../assets/encore/base-costumes/sideshow-carpomni/selection.png) · [garde](../../../assets/encore/base-costumes/sideshow-carpomni/stance.png) |
| Balloon Gangle | `sideshow-balloongangle` | Forme de la série principale ; dessin comparé à la figurine officielle Good vs Evil | [Portrait](../../../assets/encore/base-costumes/sideshow-balloongangle/selection.png) · [garde](../../../assets/encore/base-costumes/sideshow-balloongangle/stance.png) |
| Bazooble | `sideshow-bazooble` | Figurine officielle Good vs Evil ; présentation du PNJ `evilzooble` existant | [Portrait](../../../assets/encore/base-costumes/sideshow-bazooble/selection.png) · [garde](../../../assets/encore/base-costumes/sideshow-bazooble/stance.png) |
| Horse Whisperer Ragatha | `sideshow-horsewhispererragatha` | Figurine, photographies de peluche et image promotionnelle officielles | [Portrait corrigé](../../../assets/encore/base-costumes/sideshow-horsewhispererragatha/selection.png) · [garde corrigée](../../../assets/encore/base-costumes/sideshow-horsewhispererragatha/stance.png) |

Les dix fichiers de personnage sont actifs dans `assets/encore/base-costumes/`, une famille par dossier. Les deux dessins d’une famille ont des cadrages distincts. Les états sans dessin spécifique réutilisent sa garde ; ce contrat de deux images ne constitue pas un nouveau cycle d’animation. Les deux premiers dessins de Ragatha ont été écartés parce que leur cheval présentait des oreilles absentes de la référence ; les sorties corrigées conservent sa tête lisse documentée.

Le contrat d’intégration retient **quatre apparences de campagne et une apparence pour l’invité `evilzooble`**, sans nouveau combattant. **Bazooble** est le nom présent dans la liste officielle du produit. Le visuel comporte deux mains-tronçonneuses ; le nom ne décrit pas un bazooka. Sa présentation conserve une seule identité adverse, sans transformation du personnage héros. **Balloon Gangle** est une forme de la série principale : son produit est suivi dans ce lot, sans lui attribuer une première apparition dans Sideshow. Le [chapitre de bible](../../bible/SIDESHOW_ET_FIDELITE.md) détaille ces distinctions.

## Arènes intégrées

| Identifiant | Vue primaire | Adaptation de combat |
| --- | --- | --- |
| `sideshowtrain` | Intérieur du wagon dans le teaser GLITCH du 9 décembre et la bande-annonce vers 42 s et 81,25 s | Une peinture complète de l’intérieur ; boiseries, banquettes capitonnées, fenêtres et éclairage comparés aux plans disponibles |
| `sideshowroof` | Toit du convoi dans la bande-annonce vers 46–47 s | Une peinture complète du toit et de son paysage désertique ; piste horizontale et cadrage conçus pour la caméra de duel |

Les peintures du [wagon](../../../assets/encore/stages/sideshowtrain/scene-20261214.png) et du [toit](../../../assets/encore/stages/sideshowroof/scene-20261214.png) mesurent chacune **1672 × 941 pixels**. Les surfaces masquées, les dimensions du wagon et la continuité hors champ demandent une recomposition Encore. Les captures ne certifient pas un plan architectural intégral du train.

Le contrat de scène complète garde la peinture statique et lui applique la caméra uniforme du jeu. Les motifs de poussière et de vent du repli ne sont pas superposés à une peinture complète chargée ; ils ne sont donc pas comptés comme deux nouvelles ambiances visuelles procédurales actives. Les thèmes musicaux et ambiances audio suivent leur intégration séparée.

## État de cette passe

Les douze copies correspondent aux fichiers natifs retenus. La revue a examiné les sprites sur fonds sombre et crème ; au seuil alpha ≥ 12 du contour du moteur, aucun des dix sprites ne touche un bord du canevas. La comparaison porte sur les traits visibles des références consultées. Les proportions exactes du modèle animé, les poses absentes des sources et la géométrie complète du train restent hors de cette attestation.

L’activation du catalogue et les compteurs sont constatés dans [catalogue-check.json](catalogue-check.json). La campagne [Node](qa.log) compte **495 tests réussis, zéro échec et zéro test ignoré**. Le [rapport Chromium](browser/browser-report.json) compte **10 contrôles réussis et zéro erreur JavaScript** : cinq paires chargées, garde-robes et modes, deux orientations, deux arènes et deux duels, panne de chargement puis reprise. La [revue du rendu](browser/visual-review.json) et seize captures conservent les observations du navigateur.

La **relance complète de `npm qa` est réussie, avec le code 0**. Les builds autonome et CainOS ont été produits ; les **6 327 images construites** ont été rehachées et **102 fichiers core** comparés aux sources, sans différence. Le [rapport final](qa-summary.json) consigne les **3 678 241 666 octets d’images** et la version d’art `5aaa6429843d1bce`. La [copie du premier essai](qa-node-495-and-build-attempt.log), interrompu avec le code 137 lors d’une exécution concurrente, reste conservée comme historique distinct du résultat final.

Le [suivi des travaux ouverts](remaining-work.md) conserve les demandes antérieures utiles, les points d’identité et les limites observées. Les [sources structurées](sources.json) identifient les URL primaires et séparent épisode, promotion et produits.

## Classeur publié

Le [classeur de suivi](../../DIGITAL_CIRCUS_COMBAT_TRACKER.xlsx) intègre le [packet du lot](tracker-sideshow.json) : **23 lignes Production, 2 arènes, 8 contrôles QA et 10 sources** ajoutés. Ses **14 feuilles** sont conservées ; la comparaison native a contrôlé **98 136 cellules historiques**, avec préservation des identifiants, notes, ordre, valeurs et styles hors modifications déclarées de la synthèse. Les **42 formules** ont été recalculées et réimportées sans erreur. Les treize vues finales ont été inspectées avant publication ; les résultats et leurs empreintes sont conservés dans le [rapport du classeur](../../combat-sideshow-workbook-verification.json).

La ligne de l’essai de build interrompu reste datée et conservée comme historique. Une ligne distincte `SIDESHOW14-QA-FINAL` et la synthèse consignent la réussite finale des 495 tests Node, des deux builds et des 10 contrôles Chromium. Les quatre tenues de campagne et la tenue de l’invité restent comptées séparément.
