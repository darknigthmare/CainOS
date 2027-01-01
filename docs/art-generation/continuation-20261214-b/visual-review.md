# Revue visuelle — continuation B du 14 décembre 2026

## Conclusion et portée

Les **onze PNG sélectionnés** ont été comparés aux références officielles disponibles : quatre paires de personnages et trois scènes. Les traits distinctifs, les palettes et les accessoires décrits ci-dessous sont retrouvés dans les images retenues. Les corrections du manchon et de la lunette de l’accessoire d’Evil Ragatha sont présentes dans les deux dessins finaux. La dernière révision de sa posture élimine la brume de transparence repérée sous l’ourlet, sans recul matériel d’identité observé.

Cette revue **ne certifie ni une fidélité canonique globale 1:1, ni une équivalence au pixel**. Les poses, la caméra de duel, les cadrages et les parties hors champ restent des adaptations Encore. Les empreintes identifient les fichiers examinés ; elles ne prouvent pas leur conformité au canon.

Le périmètre est celui de [native-files.json](native-files.json), avec les références et les empreintes complètes dans [sources.json](sources.json). Les onze copies du projet et leurs natifs ont été relus et leurs SHA-256 comparés au reçu avant rédaction. Aucun pixel d’asset n’a été modifié par cette revue. Les prompts et les révisions générées sont consignés dans [generation-prompts.json](generation-prompts.json).

## Méthode de contrôle

Les personnages ont été composités avec leur alpha réel sur un fond sombre `RGB(30, 32, 42)` et un fond crème `RGB(247, 236, 215)`. Cela distingue un résidu effectivement visible d’une couleur RGB cachée derrière un alpha nul. Les aperçus temporaires servent uniquement à l’inspection ; les PNG du projet restent les sorties natives sélectionnées.

Le mobilier et la palette des scènes ont été comparés aux six planches YouTube officielles détaillées dans [references/storyboard-sources.json](references/storyboard-sources.json) et [references/scene-observations.md](references/scene-observations.md). Chaque case mesure **320 × 180 pixels** et les échantillons sont espacés de **10 secondes**. Ce sont des prévisualisations officielles, pas des captures continues pleine résolution. Aucun MP4 complet des épisodes 2, 3 ou 8 n’a été inspecté dans cette passe.

L’annonce Sideshow a été inspectée directement par le lecteur vidéo aux repères **43,5187 s**, **44,0000 s**, **79,0227 s** et **79,5000 s** du MP4 officiel local. Ces repères documentent les objets visibles ; ils ne constituent pas un modèle à 360°. La revue suit les critères identité, cohésion, transparence, cadrage et provenance du guide local `create-game-assets`. Les contrôles en jeu, du navigateur et des builds restent une preuve séparée.

## Résultat par PNG retenu

Les préfixes SHA-256 ci-dessous correspondent aux empreintes complètes des reçus. Le chemin de chaque fichier et son natif sont conservés sans ambiguïté dans `native-files.json`.

| Famille | Slot | Dimensions | SHA-256, préfixe | Critères observés |
| --- | --- | --- | --- | --- |
| Evil Jax | Portrait | 1024 × 1536 | `0bebc566def4…` | Rose, salopette lavande, gants et yeux jaunes, pupilles rectangulaires, sourire inquiet ; silhouette longue et portrait complet. |
| Evil Jax | Posture statique | 1024 × 1536 | `6d748c013ea2…` | Même palette et identité que le portrait ; pose défensive vers la droite, mains levées et pieds séparés ; oreilles et pieds visibles. |
| Evil Ragatha | Portrait | 1095 × 1437 | `71fc277f6d54…` | Cheveux en mèches bleu-violet, nœud rose, bouton rouge à droite anatomique, œil blanc/paupière violette, dents triangulaires ; robe rose à pièces rouges. |
| Evil Ragatha | Posture statique | 1094 × 1437 | `78347f94abba…` | Même visage, cheveux, nœud, robe et souliers que le portrait ; garde originale sans accessoire, silhouette complète. |
| Kinger — casque, marteau, corde | Portrait | 1039 × 1514 | `cff5d9756912…` | Casque-seau à anneaux et anse avec grip brun, yeux saillants, robe violette bordée de fourrure tachetée ; marteau et corde dans deux gants flottants. |
| Kinger — casque, marteau, corde | Posture statique | 1039 × 1514 | `2b098a6618a0…` | Même tenue et accessoires ; corps d’échecs incliné et orienté vers la droite, marteau présenté devant, corde conservée derrière ; pas de jambes humaines. |
| Chambre de Pomni | Scène | 1672 × 941 | `8376e4410818…` | Parois rouges à larges bandes bleues, lit bois ocre à pointes et drapé rouge, porte à panneaux/bouton doré, blocs alphabet, tapis rouge à deux filets or. |
| Espace de thérapie | Scène | 1672 × 941 | `62240427b3d6…` | Sofa rouge capitonné aux accoudoirs courbes, murs bruns, table ronde/lampe blanche/plante, tableaux surréalistes, rideaux rouge et feston orange, sol noir-crème en damier. |
| Bureau aux CRT | Scène | 1672 × 941 | `a356593752fc…` | Bureau gris, plafond à dalles et fluorescents, stores vénitiens, colonnes/cloisons basses, postes à CRT beige, clavier/souris et surface sombre ; pas de logo C&A ajouté. |
| Evil Ragatha — accessoire à bipied | Portrait | 1536 × 1024 | `e62569d8ee9c…` | Identité Evil Ragatha maintenue ; long tube noir avec manchon terminal cylindrique à épaulement net et bouche annulaire plate, bipied, absence de lunette. |
| Evil Ragatha — accessoire à bipied | Posture statique | 1536 × 1024 | `ee866056d543…` | Pose de repos avec accessoire abaissé ; même manchon droit, bouche annulaire, bipied et absence de lunette ; identité maintenue et brume sous ourlet éliminée visuellement par nouvelle génération. |

## Sources et décisions de fidélité

### Evil Jax

Sources : [Good vs Evil — Animiniz](https://glitchproductions.store/products/digital-circus-animiniz-good-vs-evil-series-blindbox) et [Evil Jax — Animatez](https://glitchproductions.store/products/evil-jax-animatez). Les images produit officielles sont attribuées par leur URL CDN et leur empreinte dans `sources.json`.

La peau rose, la salopette lavande, les gants jaunes, les yeux jaunes aux petites pupilles rectangulaires, les sourcils inquiets et le sourire aux dents jaunes restent cohérents entre portrait et posture. La silhouette garde les longues oreilles et les membres fins. La posture défensive tournée vers la droite est une composition de jeu ; la figurine n’est pas traitée comme une feuille de mesures du modèle animé.

### Evil Ragatha

Sources : [Good vs Evil — Animiniz](https://glitchproductions.store/products/digital-circus-animiniz-good-vs-evil-series-blindbox), image produit `9.webp`, et [annonce Sideshow vers 43 s](https://www.youtube.com/watch?v=9LxtGUJ-M2o&t=43s).

Les mèches bleu-violet, le nœud rose, le bouton rouge situé à droite anatomique, l’œil blanc à paupière inférieure violette, le nez triangulaire rouge, la robe rose à pièces plus foncées et les bordures blanches distinguent la variante. Les dents triangulaires sont confirmées par la figurine officielle. Les poses sans accessoire sont originales ; les plis et le placement de chaque couture ne sont pas certifiés au pixel.

### Kinger avec casque-seau, marteau et corde

Source : [annonce Sideshow vers 79 s](https://www.youtube.com/watch?v=9LxtGUJ-M2o&t=79s), repère inspecté **79,0227 s**.

Le seau métallique porte des anneaux et une anse descendant sous les yeux ; le petit élément brun à hauteur de bouche est la poignée de cette anse. Il n’est pas interprété comme une bouche, un nez ou une moustache. Le marteau à panne courbe, la corde brune épaisse, les gants flottants et la robe violette à bordure crème tachetée sont présents dans les deux dessins. La contre-plongée officielle ne montre pas tout le corps : le bas de robe, la base d’échecs et l’orientation latérale demeurent une reconstruction pour Encore. Le nom de tenue décrit les objets visibles et n’invente pas de profession.

### Evil Ragatha avec accessoire à bipied

Source : [annonce Sideshow vers 43 s](https://www.youtube.com/watch?v=9LxtGUJ-M2o&t=43s), repères inspectés **43,5187 s** et **44,0000 s**.

Le plan montre un long tube étroit entrant dans un gros manchon noir par une transition brusque. Les bords de ce manchon sont droits, sa bouche est annulaire et plate. La perspective fait paraître la bouche très large. Aucune courbe de pavillon de tromblon n’est établie, et aucune lunette séparée n’est visible au-dessus du boîtier : le cercle près du visage appartient à l’œil de Ragatha. Les deux dessins retenus corrigent donc le pavillon ajouté et la lunette du premier candidat.

La **longueur et le diamètre exacts du manchon restent incertains**, faute de profil latéral complet. Les proportions retenues sont une interprétation documentée, pas une mesure officielle. Aucun modèle réel d’arme ni fonctionnement de munitions n’est attribué.

Le slot `stance` utilise **une posture de repos avec l’accessoire abaissé**, tenue à deux mains. Cette image est un dessin fixe distinct du portrait. Elle ne représente pas une frame de tir et ne prouve aucun cycle animé.

#### Révision de transparence retenue

Le candidat `e0a6c864` présentait une petite brume claire translucide à l’extérieur du mollet gauche écran, juste sous l’ourlet. L’observation sur fond sombre a été confirmée par le canal alpha : ce n’était pas seulement du RGB caché. La nouvelle sortie native `7961a2e7` élimine cette brume **visuellement** dans les composites sombre et crème. Deux points de fond contrôlés passent d’alpha 5/8 à 1/2 ; cela ne signifie pas que chaque pixel hors silhouette vaut exactement zéro.

La dernière image garde une frange de très faible alpha sur le bord supérieur : maximum 21/255 sur la première ligne. Les bornes au seuil alpha 12 atteignent donc `y = 0`, tandis que les bornes au seuil 128 sont `[126, 5, 1431, 1015]`. Cela ne démontre ni une coupe du personnage ni une marge totalement vide au seuil 12. Le cadrage effectif doit être surveillé dans le rendu du jeu.

Le manchon, le bipied, l’absence de lunette, la posture abaissée et les signes distinctifs du visage et du costume sont conservés. La texture du tissu varie légèrement et paraît plus marquée ; aucun changement matériel du dessin n’a été relevé. La correction provient du générateur et n’est pas un détourage appliqué après génération aux pixels du fichier livré.

### Chambre de Pomni

Source : [épisode 2 — Candy Carrier Chaos!, vers 1:20–1:30](https://www.youtube.com/watch?v=4ofJpOEXrZs&t=80s), planches M0 et M1.

Le lit ocre à extrémités pointues et la draperie rouge apparaissent vers 80 s ; les murs rouges bordés de bleu, la porte en bois à bouton doré, les cubes alphabet et les deux filets dorés du sol sont visibles vers 90 s. La peinture conserve ces repères. La vue de combat élargit la pièce et recule le mobilier pour laisser un premier plan utilisable.

La continuité complète entre lit, porte et murs n’est pas démontrée par les vignettes. Les vues de Ragatha dans l’embrasure vers 100–110 s et le couloir vers 130 s restent distinguées de l’intérieur ; elles ne justifient pas de transférer toute la galerie du couloir dans la chambre. La scène n’ajoute ni bureau personnel, ni fenêtre extérieure, ni bibliothèque.

### Espace de thérapie

Source : [épisode 3 — The Mystery Of Mildenhall Manor, vers 10:30–12:10](https://www.youtube.com/watch?v=bKjfw77cxeQ&t=630s), planches M7 et M8.

La peinture reprend le canapé rouge capitonné à accoudoirs courbes, les murs bruns, les tableaux surréalistes, la table ronde, la lampe blanche et la plante. Le feston orange à bord sombre, le rideau rouge et le grand damier noir-crème correspondent aux parties observées. La caisse Zooble’s visible dans un insert vers 660 s n’a pas été ajoutée à ce mobilier.

La longueur de la pièce, le cadrage latéral et l’étendue du damier hors champ sont adaptés. Les tableaux et les volumes sont recomposés pour une scène de duel ; leur topologie exacte et chaque détail pictural ne sont pas certifiés.

### Bureau aux CRT

Source : [épisode 8 — hjsakldfhl, vers 24:20–24:40](https://www.youtube.com/watch?v=DMNlzf8PiEM&t=1460s), planches M16 et M17.

L’espace gris, le faux plafond fluorescent, les stores vénitiens, les colonnes/cloisons basses, les CRT beiges, les claviers/souris et les surfaces de bureau sombres suivent les plans observés. Le cadrage conserve la profondeur du plateau et ouvre le premier plan pour le combat. Certains meubles secondaires et la continuité des rangées demeurent adaptés.

Le logo C&A aperçu vers 25:20 se trouve dans un montage proche du CRT de Kinger dans son fort de coussins. Les vignettes ne prouvent pas qu’il soit affiché sur les ordinateurs du bureau gris. La peinture l’omet donc. Le fort de coussins et le plateau de bureaux restent des lieux distincts.

## Mini-série et limites de publication

La mini-série identifiée est **Digital Circus: SIDESHOW**. L’[annonce officielle](https://www.youtube.com/watch?v=9LxtGUJ-M2o) présente sept épisodes ; la publication du [premier épisode, The Train One](https://www.youtube.com/watch?v=HiV4mL3h-eg), est vérifiée. Le reçu de source donne sa sortie au **11 décembre 2026 à 23:00 UTC**, soit **le 12 décembre à 00:00 à Paris**. La vérification de publication ne doit pas être confondue avec un visionnage complet de l’épisode dans cette passe.

Au **14 décembre 2026**, ce dossier ne déduit aucun costume, lieu, finisseur ou événement des épisodes 2 à 7. Le nombre annoncé n’est pas un nombre d’épisodes inspectés. Les produits officiels permettent d’identifier des variantes ; ils ne suffisent pas à établir leur apparition dans un épisode précis.

Les onze PNG documentent des **bases fixes et des scènes**. Cette revue ne ferme pas la production des animations complètes, des dessins d’action, des mesures du modèle, des vues masquées ou des vérifications en jeu. Les résultats techniques et les captures de cette continuation doivent être consultés séparément ; aucune réussite historique n’est réutilisée comme preuve de ce lot.
