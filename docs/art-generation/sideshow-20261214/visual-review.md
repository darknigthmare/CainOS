# Revue visuelle du lot du 14 décembre 2026

## Résultat

Les **12 PNG finaux** ont été examinés : garde et sélection de cinq apparences, plus deux décors. Aucun défaut visuel bloquant ne reste dans les candidats retenus après remplacement des deux premiers dessins de Ragatha. Cette revue porte sur les originaux de génération ; elle n'a pas modifié leurs pixels. Les copies et empreintes des fichiers installés sont suivies séparément dans [native-files.json](native-files.json).

## Comparaison aux références

Les sprites ont été composés pour inspection sur un fond sombre et un fond crème, puis comparés aux [références officielles](sources.md). Le RGB caché des PNG transparents n'a pas été interprété comme un fond visible.

| Apparence ou décor | Éléments contrôlés et conclusion |
| --- | --- |
| Magical Duo Jax & Gangle | Couettes roses, tenue rouge/blanc/or, masque de Gangle dans le nœud de poitrine, gants et bottes à gemmes conservés. Garde et portrait cohérents. |
| Car Pomni | Corps horizontal, tenue de bouffon et quatre roues, dont une partiellement masquée selon l'angle. Aucun châssis automobile ajouté. Chapeau et roues inclus dans le canevas. |
| Balloon Gangle | Corps de chien en ballons rouges, masque triste, larmes bleues, queue et attaches cohérents. Les deux expressions conservent l'identité. |
| Bazooble | Tête jaune à pois roses, œil spiralé, œil jaune, antenne menthe en Y, corps rose, inscription « I'M EVIL », pieds dépareillés et deux mains-tronçonneuses conservés. |
| Horse Whisperer Ragatha | Chapeau cousu, cheveux rouges, chemise à carreaux bleus, gilet brun, foulard, étoile, chaps à motif vache et bottes rouges conservés. Le cheval des deux sorties corrigées possède la tête lisse documentée, sans oreilles ajoutées. |
| Intérieur du train | Bois miel, cuir cognac capitonné, plafond sombre voûté, porte-bagages, lanternes et rideaux verts cohérents avec les captures officielles. Aucun personnage résiduel. |
| Toit du train | Métal sombre nervuré, cabine rivetée, sable clair, mesas terracotta et nuages effilés cohérents avec les captures officielles. Aucun élément parasite visible. |

## Correction demandée et vérifiée

Les deux premiers candidats de Ragatha ont été **écartés** : leur cheval présentait deux petites oreilles dressées absentes de la figurine et de la peluche officielles. La correction native par `imagegen` a retiré ces appendices. La seconde inspection a confirmé la tête lisse et la conservation des yeux, de la main de Ragatha et de la tenue.

| Rôle | Candidat écarté | Sortie corrigée retenue |
| --- | --- | --- |
| Garde | `exec-a34759da-8600-42f3-9077-050c092f03cc.png` | `exec-b7284a3c-629b-4691-80a0-7c11a9c58f81.png` |
| Sélection | `exec-e9df28ca-a9d8-45ea-93c8-bc83c4ab1bb6.png` | `exec-fc00e00b-1fb0-4a1e-8664-099e964b8a70.png` |

## Transparence et cadrage

Aucun halo rectangulaire ni fond résiduel perceptible n'a été relevé sur les compositions. Les sprites ont une médiane d'alpha non nul de 253/255 et des pixels périphériques très faibles. Au seuil **alpha ≥ 12**, utilisé pour les contours du moteur, aucun des dix sprites retenus ne touche un bord du canevas.

| Sprite retenu | Marges gauche / haut / droite / bas, en pixels |
| --- | ---: |
| Jax — garde | 50 / 19 / 59 / 24 |
| Jax — sélection | 18 / 13 / 19 / 10 |
| Car Pomni — garde | 18 / 42 / 54 / 14 |
| Car Pomni — sélection | 24 / 8 / 23 / 5 |
| Balloon Gangle — garde | 45 / 91 / 32 / 71 |
| Balloon Gangle — sélection | 124 / 31 / 122 / 17 |
| Bazooble — garde | 44 / 14 / 42 / 19 |
| Bazooble — sélection | 33 / 16 / 29 / 18 |
| Ragatha corrigée — garde | 196 / 30 / 221 / 35 |
| Ragatha corrigée — sélection | 24 / 7 / 29 / 7 |

Les chapeaux proches du bord des portraits de Ragatha et Pomni sont inclus. Les deux décors mesurent 1672 × 941 pixels et sont entièrement opaques. Les mesures de la revue sont conservées dans [visual-review-measurements.json](visual-review-measurements.json).

## Portée de la validation

Cette validation confirme les traits observables des références retenues et l'intégrité visuelle des illustrations. Les références de figurines ne certifient pas les proportions exactes du modèle animé ; les poses et le dessin 2D sont des adaptations pour Encore. Les deux décors adoptent une caméra latérale et un agencement pour le combat : leur géométrie n'est pas revendiquée comme une reproduction 1:1 de tous les plans de l'épisode.

Balloon Gangle reste une transformation antérieure à Sideshow. Bazooble est rattaché à l'identité `evilzooble` existante. La revue ne valide aucune nouvelle anatomie cachée ni animation d'action.

Pour garder de petits gabarits lisibles, la revue a recommandé `maxIllustratedWidth: 140` pour Car Pomni et `100` pour Balloon Gangle, soit des gardes d'environ 142 et 145 pixels de haut par mise à l'échelle uniforme. Ce sont des réglages de présentation du jeu, pas des dimensions canoniques.
