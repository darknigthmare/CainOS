# Dessins de combat et fidélité — passe du 29 octobre 2026

## État de la reprise du 30 octobre

Les **14 combattants de base disposent de 16 poses de combat dédiées chacun**, soit
**224 poses dans 14 planches PNG avec transparence native**. Les fichiers présents
occupent **17 466 716 octets**. Cette passe améliore l'identité des personnages et
leur représentation en combat ; son statut de fidélité reste **partiel**.
`canonical1to1` et `fullAnimation` restent tous deux à `false`.

Le jeu reste en version **0.7.0**, avec le profil v1 et les règles de simulation
0.5.0. Les 140 techniques, 51 costumes et 12 arènes conservent leur périmètre.
Seize poses communes par combattant ne constituent pas 140 animations complètes,
et les 51 costumes ne reçoivent pas chacun une nouvelle famille de poses.

La reprise part du commit `6c4aed9d9cd3f678f12d11c9accc79effd069c18`.
Une perte du système de fichiers temporaire a imposé de rétablir le travail :

- **Onze planches ont été récupérées avec un SHA256 identique** à celui consigné
  avant l'interruption : Pomni, Jax, Ragatha, Gangle, Zooble, Kinger, Caine, Bubble,
  Gummigoo, Loolilalu et la Reine Gloink.
- **Fudge, le Baron Mildenhall et Kaufmo abstrait ont été régénérés le 30 octobre**,
  à partir des références secondaires attribuées. Ce sont de nouveaux fichiers,
  avec de nouvelles empreintes, même si leur nom conserve la date de la passe.
- Les tableaux numériques de régions et d'ancrages ont été **mesurés à nouveau**.
  Leur identité avec les métadonnées perdues n'est pas revendiquée. La vérification
  actuelle porte sur les fichiers, coordonnées et sources de code présents.

La [provenance des fichiers actuels](combat-art-provenance-2026-10-29.json)
sépare ces deux situations, donne les empreintes complètes et indique les preuves
locales disponibles. Les tentatives d'écriture distante qui n'ont pas abouti ne
valent pas publication. Ce rapport ne certifie aucun envoi GitHub ni aucune fusion.
Les registres, preuves JSON et captures liés dans ce rapport se trouvent dans
le dossier `docs` de l'archive jouable.

## Guides de développement appliqués

La collection demandée est intégrée sous forme d'un instantané versionné :
**un routeur et neuf guides**, soit 35 fichiers avec leurs licences et notices,
issus du commit amont `19d93f97c9c1ea0f8b306e77aa81e0d3e352d3e9`.
Le [manifeste](gamedev/manifest.json) enregistre chaque fichier et son empreinte.
La vérification des 35 fichiers présents ne relève aucune divergence.

Les consignes du dépôt et le [workflow CainOS](GAMEDEV_WORKFLOW.md) relient ces
guides au moteur JavaScript ESM / Canvas existant : commandes et récupération
après interruption, séparation entre simulation à 60 Hz et rendu, création et
contrôle des sprites, interface, audio, performances, IA et sauvegardes.
Cette passe applique surtout les règles de production d'assets, de rendu et de
preuve : références nommées, régions et ancrages contrôlés, images revues en jeu,
compatibilité des profils et replays, puis résultat enregistré dans le suivi.
L'audit raster utilise également le lecteur `asset_report.py` du guide conservé
pour inspecter les PNG ; le guide contribue donc directement au contrôle des
dimensions, découpes et transparences.

## Références et corrections d'identité

Le [registre des références primaires](COMBAT_FIDELITY_SOURCES_2026-10-29.json)
documente les observations retenues : images officielles de GLITCH, publications
de son compte et présentation du casting par Netflix. Les onze références
visuelles primaires de la recherche initiale établissent des traits visibles,
pas un modèle coté ni toutes les vues nécessaires à une reproduction exacte.

Le registre reconstruit distingue les observations historiques des fichiers
retrouvés : dix images publiques ou miniatures ont une empreinte vérifiée lors
de la reprise, tandis que le localisateur exact de l'image Netflix reste à
récupérer. Les anciennes images extraites des vidéos de Gummigoo et Loolilalu
ne sont pas remplacées dans les preuves par leurs simples miniatures. Les
promotions du casting et de la Reine disposent actuellement de prévisualisations
plus petites, sans prétendre avoir retrouvé leur pleine résolution historique.

Le tableau suivant décrit les critères de la passe. Les gestes de combat,
projections, réactions et poses de victoire sont des compositions originales
pour Encore. Les observations d'identité et les choix d'adaptation doivent rester
distincts dans les futures revues.

| Combattant | Critères suivis et correction ciblée | Limite de la comparaison |
| --- | --- | --- |
| Pomni | Silhouette de bouffon, alternance rouge et bleu, visage clair, bonnet et gants ; seize poses dédiées. | Les proportions et volumes n'ont pas été cotés contre un modèle officiel. |
| Jax | Lapin violet, longues oreilles, tenue et gants caractéristiques ; gestes lisibles dans le sens du combat. | La famille de poses est une adaptation ; la boucle historique reste distincte. |
| Ragatha | Cheveux de laine rouges, œil-bouton, nœud et robe bleu-violet ; conservation de l'identité de poupée. | Matières, coutures et plis n'ont pas une validation exhaustive sous plusieurs éclairages. |
| Gangle | Corps en rubans, masque identifié et membres sans mains humaines inventées. | Les états des masques et les costumes exigent leurs propres comparaisons. |
| Zooble | Assemblage asymétrique et éléments de la configuration de base ; correction de l'espacement des poses. | Les variantes d'éléments vues dans les promotions ne sont pas fusionnées en une identité unique. |
| Kinger | Roi d'échecs en bois, croix, manteau et gants détachés ; suppression des manches et pieds humains inventés. | Le déplacement utilise désormais une pose dédiée, sans prétendre former un nouveau cycle complet. |
| Caine | Mâchoire, tenue de maître de piste, chapeau, yeux bleu et vert ; attaques orientées correctement. | La correction n'implique pas que l'intégralité de l'ancien dessin était erronée. |
| Bubble | Sphère irisée, petits yeux, sourire et états de mâchoire ; intérieur translucide. | Une expression primaire ne détermine pas toute sa gamme de déformations ni une opacité physiquement mesurée. |
| Gummigoo | Corps de bonbon jaune et vert, ventre clair et chapeau brun ; remplacement de la représentation écailleuse et habillée. | Les gestes et les déformations du corps sont conçus pour le jeu. |
| Loolilalu | Visage de confiserie orange à spirale jaune, yeux roses saillants, cheveux roses, couronne et robe de glaçage. | Les vues cachées restent interprétées ; le sceptre est un accessoire de l'adaptation. |
| Reine Gloink | Face rouge-orange, taches jaunes, yeux surélevés et lèvres bleues ; poses basses redessinées pour être réellement plus basses. | La référence primaire ne mesure ni toute la longueur du corps ni son dessous. |
| Fudge | Masse de chocolat bordeaux, yeux à spirales de confiserie et dents de bonbons ; silhouette basse et fluide. | Référence secondaire ; dessous, extensions et actions originales. |
| Baron Mildenhall | Tête cadavérique chauve inclinée, orbites sombres, costume foncé et fusil. | La référence secondaire est assise : jambes, chaussures et mouvements debout sont reconstruits. |
| Kaufmo abstrait | Quadrupède noir facetté, long cou et yeux jaunes et roses dispersés. | Référence secondaire ; l'origine exacte du rendu attribué reste à confirmer. |

### Trois références secondaires explicitement séparées

Le [registre secondaire](COMBAT_ART_SECONDARY_PROVENANCE_2026-10-29.json)
conserve les attributions, les limites et la génération correspondante :

- **Fudge** : image attribuée à *Candy Carrier Chaos* via
  [la fiche IMDb de l'épisode](https://www.imdb.com/title/tt31457042/).
  L'image a servi à l'identité visuelle ; l'accès initial à la page complète
  rencontrait un refus 403. Cette attribution ne transforme pas IMDb en source
  visuelle primaire de production.
- **Baron Mildenhall** : portrait de la
  [fiche du personnage sur TVmaze](https://www.tvmaze.com/characters/1307285/the-amazing-digital-circus-baron-mildenhall).
  Le portrait ne montre pas une référence complète du corps debout.
- **Kaufmo abstrait** : rendu attribué depuis
  [la page Kaufmo de Villains Wiki](https://villains.fandom.com/wiki/Kaufmo).
  L'origine précise du détourage ou du rendu dérivé n'est pas établie.

La confirmation contre des images primaires reste ouverte pour ces trois
personnages. Une créature ambiguë d'une promotion collective n'est pas utilisée
comme preuve de l'identité de Kaufmo abstrait. De même, le Kaufmo non abstrait et
le second personnage d'échecs d'une image de groupe ne servent pas de référence
à Loolilalu.

## Intégration dans le moteur existant

Les seize positions du registre correspondent à : attente, accroupissement,
garde, garde basse, anticipation, coup léger, coup fort, coup bas, saisie,
projectile, soutien, super, saut, déplacement rapide, recul après impact et
victoire. Le moteur sélectionne les dessins à partir de ses états existants ;
les phases d'anticipation, d'activité et de récupération ne deviennent pas une
nouvelle règle de simulation.

Sept bases auparavant statiques utilisent également leur nouveau dessin neutre :
Bubble, Gummigoo, Loolilalu, Fudge, Baron Mildenhall, Reine Gloink et Kaufmo abstrait.
Les six familles historiques de boucles d'attente et de marche de **Pomni, Jax,
Ragatha, Gangle, Zooble et Caine** restent conservées.

**Kinger est l'exception explicite.** L'attente et le portrait utilisent la pose 0,
et l'état de marche du moteur la pose de déplacement 13, afin que les manches et pieds supprimés ne réapparaissent
pas entre deux attaques. Le chargement initial du portrait prépare aussi sa
planche dédiée. Son ancien atlas et ses coordonnées restent disponibles comme
repli lorsque la nouvelle source ne charge pas. La pose 13 seule ne constitue
pas une animation complète de marche.

Les **51 costumes conservent leur propre illustration statique** en combat et
dans les portraits. Ils ne récupèrent pas silencieusement les vêtements et la
famille de poses de la base. Leur animation complète reste un travail séparé.

L'échelle est uniforme sur les deux axes et calculée à partir du dessin neutre
de la même planche. Chaque pose dispose d'une région explicite et d'un point
d'appui du corps. Les membres d'attaque allongés ne déplacent pas artificiellement
le point d'appui. L'orientation native est conservée aussi lors du retour à une
ancienne illustration.

### Chargements interrompus et reprise

Un échec d'image reste visible dans l'état du chargeur. Une préparation explicite
du portrait ou du combat peut réessayer après un délai de 1, 2, 4 puis 8 secondes
au maximum. Les demandes concurrentes partagent la même tentative. Le rendu
image par image ne déclenche pas de boucle de nouvelles requêtes.

L'échec d'une source ne contamine pas la préparation d'un autre combattant sain.
L'ancien dessin sert de repli lorsqu'il est disponible. Cette réparation ne
promet ni récupération d'une ressource définitivement absente ni nouvelle
tentative sans préparation explicite. La reproduction fraîche réussit **4 contrôles sur 9 avec le moteur de rendu de
référence avant correction, puis 9 sur 9 avec le moteur corrigé**. Les cinq échecs
initiaux caractérisent le défaut reproduit, sans constituer des échecs restants
de la version corrigée. Les rapports sont séparés et ces nombres ne reprennent
pas une ancienne campagne.

## Fichiers sources, découpe et restauration

Chaque PNG sélectionné mesure **1 254 × 1 254 pixels**. La grille nominale est de
4 × 4 ; ses cases arrondies à 313 pixels ne suffisent pas à définir les découpes.
Les seize régions et ancrages mesurés dans
[`combat/combat-art.mjs`](../combat/combat-art.mjs) constituent le contrat utilisé
par le rendu. Une coordonnée relative négative peut désigner une partie complète
d'un dessin qui déborde de sa case nominale ; elle ne justifie pas de couper une
silhouette ou d'inclure un voisin.

Les fichiers générés sélectionnés sont conservés sans retouche de pixels par
Python. Les scripts mesurent l'alpha, regroupent les composantes, vérifient les
bords des régions et enregistrent les empreintes ; les extractions ont lieu dans
le moteur. Les corrections artistiques ont été produites avec l'outil de
génération d'images. La restauration ne revendique pas la récupération de prompts
exacts ou de tableaux numériques qui n'ont pas été retrouvés.

Le premier Fudge régénéré le 30 octobre a été rejeté : les bras des cases d'indices 5, 6 et
7 se recouvraient et introduisaient des membres voisins dans une extraction
complète. Une nouvelle édition a réduit et espacé les figures ; son fichier
accepté est celui dont le SHA256 commence par `a0f57940`. Les nouvelles sources du
Baron et de Kaufmo abstrait commencent respectivement par `1d34395a` et
`3c632e4e`. Les empreintes complètes sont dans la provenance.

La recherche du 29 octobre avait également identifié des défauts d'orientation,
d'espacement et des poses accroupies de la Reine plus hautes que l'attente. Ces
constats expliquent la sélection des onze planches récupérées. Les candidats
perdus ne sont pas présentés comme des fichiers actuels consultables. Pour les
sources présentes, les découpes et les poses basses ont été revérifiées après
restauration.

## Vérification locale et état de livraison

<!-- FIDELITY_VALIDATION_RESULTS_START -->
**Campagne complète du 30 octobre : 699 contrôles réussis, sans échec.** Elle
comprend **403 tests Node dans 29 suites** et **296 contrôles Chromium dans
18 suites**. Les essais ont porté sur le commit source
`e175f54d17745d5338074a3566d7e418e481cceb`, entre 18:37:55 et 18:52:57 UTC.
Les empreintes du moteur sont restées identiques pendant toute l'exécution.
La campagne est locale, avec `runUrl: null` ; elle ne constitue pas une nouvelle
exécution GitHub Actions ni une preuve de publication distante.

| Vérification fraîche | Résultat observé | Portée |
| --- | --- | --- |
| Fichiers des quatorze planches | 14 fichiers, 224 poses, 17 466 716 octets ; empreintes vérifiées | Onze récupérations identiques et trois générations nouvelles. |
| Audit technique des ressources | 58 images, 69 634 455 octets, 0 violation | 21 planches et 280 cellules : 7 planches historiques/56 cellules, 14 planches de combat/224 cellules. |
| Suite ciblée de rendu Chromium restaurée | 12 contrôles réussis, 0 échec | 224 cellules, 448 orientations, six actions clavier par base, soit 84 actions observées. |
| Captures de la campagne finale | 17 JPEG, 1 906 498 octets, revus visuellement | Quatorze planches-contact et trois captures de coups bas joués. Quinze images sont identiques à celles déjà revues ; les deux captures modifiées ont été réinspectées. |
| Reprise après échec de chargement | Rendu de référence avant correction : 4/9 ; rendu corrigé : 9/9 | Deux exécutions fraîches distinctes ; les échecs avant correction ne sont pas des régressions restantes. |
| Campagne complète Node et Chromium | 403/403 tests Node et 296/296 contrôles Chromium | 699 contrôles au total, sans addition des suites ciblées qui les recouvrent. |
| Distributions CainOS et Encore autonome | Les deux builds réussissent | Sources du moteur inchangées au cours de la campagne. |
| Compatibilité des dessins historiques | 10 contrôles réussis sur 10 | Comparaison fraîche avec la base `171f422`, récupérée en lecture seule ; ce groupe recouvre des contrôles de la campagne complète. |

Les planches-contact sont des fixtures de présentation. Elles montrent les seize
dessins, mais ne prouvent pas seize actions jouées par personnage. La partie jouée
utilise garde, accroupissement, garde basse et trois attaques clavier sur chacune
des quatorze bases. Les contrôles couvrent aussi le portrait de Kinger chargé à
froid, les 51 costumes, le repli et la conservation du profil et du replay.

Les résultats exécutés sont consignés dans la
[campagne complète](combat-qa-evidence-fidelity-2026-10-29.json), la
[preuve ciblée](fidelity-validation-2026-10-29.json) et les captures qui y sont
référencées. La [revue du classeur](combat-workbook-fidelity-review-2026-10-29.json)
confirme la conservation des cellules et du suivi existants, le recalcul après
export et réimport, ainsi que la répétition sans ajout de ligne ni modification
des données. Les contrôles ciblés ne sont pas ajoutés une seconde fois aux
699 contrôles de la campagne.

Le classeur comprend **105 fonctionnalités, 711 tâches de production et
85 scénarios**. La production se répartit en **413 éléments implémentés,
284 partiels et 14 prévus**. Ses **2 299 lignes QA** réunissent l'historique,
les 699 cas de la campagne actuelle et quatre contrôles ciblés qui la recouvrent :
2 295 lignes sont réussies, trois restent non exécutées et une reste à vérifier.
Ce total de lignes n'est pas un nombre de nouveaux tests.

La comparaison indépendante porte sur **40 093 cellules existantes**.
Les dix feuilles, neuf tables et **39 formules** sont conservées et contrôlées,
sans erreur de formule. Les identifiants, l'ordre et les zones de notes sont
préservés. **15 aperçus** ont été revus visuellement. Une seconde génération
isolée conserve les mêmes données, formules, styles résolus et règles de statut.
La correction de l'export des couleurs conditionnelles fait partie de cette
vérification ; elle ne modifie pas le moteur testé.
<!-- FIDELITY_VALIDATION_RESULTS_END -->

## Lancer la version jouable

Décompresser entièrement l'archive de livraison, puis utiliser
`LANCER_ENCORE.cmd` sous Windows ou `sh LANCER_ENCORE.sh` sous macOS/Linux.
**Python 3 et un navigateur moderne sont nécessaires.** Le lanceur démarre
un serveur local et ouvre le jeu. En cas de port occupé, exécuter
`python3 LANCER_ENCORE.py --port 4180`.

Le jeu doit être servi par ce lanceur ; ouvrir directement un fichier HTML ne
charge pas ses modules. Pour conserver le profil local, garder le même navigateur,
le même hôte et le même port, ou exporter le profil avant de changer d'origine.
Les fonctions hors ligne nécessitent d'achever le téléchargement du spectacle
dans les réglages avant de couper le réseau.

Le contenu livré reste une application web autonome. La validation des lanceurs
porte sur leur syntaxe Python/POSIX dans l'environnement Linux de cette passe ;
elle ne vaut pas essai de paquets natifs sur Windows ou macOS.

## Travail restant pour une fidélité plus complète

| Domaine | Écart concret | Travail à mener et preuve attendue |
| --- | --- | --- |
| Dimensions et silhouettes | Les traits observés ne définissent pas un modèle coté de chaque personnage. | Réunir des vues primaires comparables de face, profil et trois-quarts ; contrôler hauteur relative, tête, membres et accessoires dans une même scène. |
| Matières et couleurs | Bois, tissu, rubans, bonbon translucide, chocolat et surfaces irisées sont interprétés dans les dessins. | Comparer sous des éclairages nommés, distinguer couleur propre et éclairage de scène, puis revoir les contours et la transparence en combat. |
| Fudge, Baron et Kaufmo abstrait | La confirmation primaire reste ouverte ; le corps debout du Baron et l'origine exacte du rendu de Kaufmo ne sont pas établis. | Obtenir les plans primaires appropriés et documenter ce qu'ils montrent réellement avant d'étendre une certification. |
| Animation complète | Seize poses clés ne constituent pas toutes les images intermédiaires des 140 techniques, ni tous les cycles de déplacement. | Définir les poses manquantes par technique, dessiner transitions et cycles, puis revoir timing, contacts et silhouettes dans des actions jouées. |
| 51 costumes | Les costumes ont leurs propres images statiques et des niveaux de référence inégaux. | Identifier chaque costume contre sa source, conserver son identité et produire sa propre famille de poses ; ne pas compter les poses de base comme travail terminé. |
| Work Gangle | Le masque souriant denté et la tenue de travail exigent une comparaison précise, distincte des masques Comedy/Tragedy. | Compléter la comparaison avec les vues officielles du comptoir et de la promotion Spudsy, puis vérifier portrait, tenue et gestes ensemble. |
| 12 arènes | Cette passe ne redessine aucune arène ; les rapports antérieurs conservent leurs limites. | Rechercher les vues primaires manquantes, dimensions, plans de sol et matériaux avant une nouvelle reconstruction. |
| Voix et mixage | Les voix dédiées ne sont pas produites ; les sons procéduraux ne valent pas des performances vocales. | Réaliser et revoir les voix prévues, leur déclenchement, sous-titres et mixage, puis valider sur les appareils visés. |
| Appareils et distribution | Les contrôles automatisés ne remplacent pas téléphones physiques, deux manettes réelles, lecteurs d'écran ou matériel modeste. | Exécuter les scénarios manuels conservés ouverts ; vérifier séparément les paquets natifs et la publication effective. |

Pour les arènes, les écarts de recherche sont précis : les terrains du cirque ont
des motifs primaires de pelouse, chapiteau, falaises et parcours, mais pas de
dimensions vérifiées ; la route et le canyon de Candy demandent des vues propres,
car la cour du palais ne suffit pas. Le manoir exige une vue large de la pièce
retenue. Une promotion extérieure de la Reine ne décrit pas l'intérieur du nid.
La cour du royaume comporte des parties floues ou masquées ; le couloir des
résidents garde une confirmation primaire ouverte ; aucune référence primaire
dédiée au lac n'a été identifiée dans cette recherche. Ces lacunes restent
ouvertes sans inventer de plans ou de mesures.

Les **114 entrées d'archive supplémentaires** n'acquièrent pas automatiquement un
kit de combat. Leur présence au catalogue ne doit pas gonfler le nombre de
combattants, de costumes animés ou de tâches terminées. Le classeur doit conserver
les identifiants, notes et preuves historiques, puis enregistrer seulement les
éléments réellement exécutés et revus lors de cette passe.
