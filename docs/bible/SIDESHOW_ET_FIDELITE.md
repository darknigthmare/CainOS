# Sideshow — périmètre, identités et fidélité

## Périmètre de la mini-série

Cette extension documentaire prend en compte **Digital Circus: Sideshow**, mini-série officielle annoncée par GLITCH en décembre 2026. L’[annonce](https://bsky.app/profile/glitchprod.com/post/3n3x3sk27wn2g) décrit sept épisodes d’environ dix minutes ou plus, consacrés aux aventures et occupations du groupe avant, entre et éventuellement après les événements de la série principale. Au **14 décembre 2026**, seul **[The Train One](https://www.youtube.com/watch?v=HiV4mL3h-eg)**, daté officiellement du **11 décembre** (dans la nuit du 11 au 12 à Paris), entre dans le périmètre des épisodes sortis de cette passe.

La bible peut suivre les sorties futures ; elle ne leur attribue pas par avance un casting, des stages, des costumes ou des événements. Les images promotionnelles de l’annonce restent identifiées comme telles. La [liste détaillée des sources](../art-generation/sideshow-20261214/sources.md) sépare vidéo, publication promotionnelle et produit dérivé.

## Formes de personnages suivies

| Identifiant Encore | Désignation officielle utilisée | Identité et contrat de jeu |
| --- | --- | --- |
| `sideshow-magicaljax` | Magical Duo Jax & Gangle | Présentation du duo documenté ; le corps de simulation reste celui du propriétaire de l’apparence. `jaxgirl` reste une autre référence. |
| `sideshow-carpomni` | Car Pomni | Corps de bouffon horizontal sur roues ; conserver cette transformation sans ajouter de châssis automobile ni remettre le personnage debout. |
| `sideshow-balloongangle` | Balloon Gangle | Forme de la série principale, suivie ici grâce au produit Good vs Evil ; respecter les attaches et la forme visibles, sans première apparition attribuée à Sideshow. |
| `sideshow-bazooble` | Bazooble | Présentation du PNJ `evilzooble` existant ; préserver une seule identité adverse et les deux mains-tronçonneuses visibles. |
| `sideshow-horsewhispererragatha` | Horse Whisperer Ragatha | Tenue et composition officielles comme référence ; cheval ou accessoires restent des éléments de présentation s’ils sont inclus dans le dessin. |

Chacune dispose d’un contrat de **deux dessins statiques indépendants** : portrait de sélection et garde. Le périmètre retient quatre apparences de campagne et une apparence de l’invité `evilzooble`, sans nouveau combattant. Les états sans dessin spécifique reprennent cette garde. Une composition comprenant Gangle ou un cheval ne constitue pas un personnage de simulation supplémentaire, un système tag ou une mécanique de monture. Les propriétés de combat et les collisions gardent leur source dans le moteur.

Les cinq désignations sont publiées par la boutique GLITCH dans la collection [Good vs Evil](https://glitchproductions.store/products/digital-circus-animiniz-good-vs-evil-series-blindbox) ou dans les produits liés. Cette attribution garantit leur provenance documentaire. Elle ne suffit pas à transformer les proportions d’une figurine ou d’une peluche en modèle canonique mesuré de la série.

## Identités à préserver

Le catalogue historique comporte déjà des doubles adverses et des apparences de produits. Une nouvelle image améliore une représentation sans imposer une nouvelle identité.

**Bazooble** est rattaché à l’invité `evilzooble` existant pour cette intégration. La référence du produit présente deux mains-tronçonneuses ; le titre ne justifie ni bazooka ni nouveau projectile. Le suivi conserve la distinction entre nom officiel de produit, comparaison de silhouette et attribution narrative vérifiée par un plan primaire.

**Magical Duo Jax & Gangle** reste distinct de l’archive `jaxgirl`. **Side Show Animiniz**, collection déjà référencée, reste distincte de la nouvelle mini-série **Digital Circus: Sideshow**. Le rapprochement des titres ne doit pas réécrire les anciennes sources ni modifier leurs identifiants.

## Lieux du train

| Identifiant de stage | Source visuelle | Repères et adaptation |
| --- | --- | --- |
| `sideshowtrain` | [Teaser GLITCH du 9 décembre](https://bsky.app/profile/glitchprod.com/post/3n4b5ogs3fg26) et bande-annonce vers 42 s et 81,25 s | Boiseries, sièges bruns capitonnés, fenêtres et appliques ; une peinture complète adaptée à la caméra de duel. |
| `sideshowroof` | [Bande-annonce officielle](https://www.youtube.com/watch?v=9LxtGUJ-M2o), vers 46–47 s | Toiture du convoi et paysage de canyons ; une peinture complète dont la largeur jouable et les portions hors champ sont recomposées. |

La piste de combat utilise les coordonnées du moteur, largeur logique 1280 et sol à y568. Ce choix ne représente pas une mesure du train de la série. L’image complète reste mise à l’échelle de façon uniforme ; les données de cadrage et d’ancrage doivent correspondre à la peinture finalement retenue. Aucun décor existant ne vaut référence du train par simple changement de nom.

## État et suivi

Le [dossier de production du 14 décembre](../art-generation/sideshow-20261214/README.md) porte les douze fichiers natifs intégrés, leur revue et le décompte du catalogue. Les cinq paires se répartissent en quatre apparences de campagne et une d’invité : le total est de 579 tenues de campagne et 592 en modes libres, avec 29 arènes et sans nouveau combattant. Les preuves de tests restent séparées de la revue des images. Le [travail restant](../art-generation/sideshow-20261214/remaining-work.md) conserve également la chambre de Pomni, la thérapie et le bureau C&A, ainsi que les comparaisons des modèles historiques.

Le classeur doit ajouter les nouvelles lignes sans déplacer les anciennes, préserver les colonnes de notes et distinguer production, intégration et QA. Une présence dans les sources, une empreinte de fichier et un test moteur sont trois constats différents. La fidélité 1:1 reste un objectif de comparaison explicite ; elle n’est pas déclarée globale à partir de la seule présence des fichiers ou de tests techniques.
