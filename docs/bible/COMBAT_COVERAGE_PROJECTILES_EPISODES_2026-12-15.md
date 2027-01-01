# Raccordement des projectiles et registre des épisodes

Audit statique PR 18, 15 décembre 2026. Corrige les conclusions préliminaires des annexes ASSETS et MANIFEST : projectile-art.mjs prend priorité sur les motifs génériques de render-presentation.mjs. Les 40 PNJ ont une correspondance, les dix abstractions aussi. Les 46 invités sont exclus de la boucle FIGHTERS ; leur rendu illustré reste à étudier. Aucun test rejoué.

## Sprites déclarés (33)
| ID | Taille logique | Mouvement | Manifeste |
|---|---|---|---|
| juggle | 30×30 | spin | Présent |
| key | 48×28 | spin | Présent |
| button | 30×30 | spin | Présent |
| comedy-mask | 35×39 | fixed | Présent |
| module | 36×36 | spin | Présent |
| pellet | 35×20 | velocity | Présent |
| confetti | 44×34 | fixed | Présent |
| bubble | 36×36 | fixed | Présent |
| candy | 44×28 | spin | Présent |
| sugar | 34×34 | spin | Présent |
| gloink | 35×35 | spin | Présent |
| fudge | 42×36 | fixed | Présent |
| corruption | 43×39 | spin | Présent |
| spectral-shot | 48×24 | velocity | Présent |
| trick-box | 40×36 | fixed | Présent |
| queenie-royal | 35×20 | fixed | Présent |
| ribbit-lily | 36×36 | fixed | Présent |
| kaufmo-ball | 30×30 | fixed | Présent |
| ming-star | 44×34 | fixed | Présent |
| ghostly-wisp | 48×24 | fixed | Présent |
| orbsman-orb | 36×36 | fixed | Présent |
| oyster-pearl | 36×36 | fixed | Présent |
| abel-program | 38×30 | fixed | Présent |
| abstraction-cellar-eye | 42×38 | fixed | Présent |
| abstraction-aquatic-foam | 50×28 | fixed | Présent |
| abstraction-jax-shard | 46×30 | fixed | Présent |
| abstraction-queenie-watch | 38×44 | fixed | Présent |
| abstraction-ribbit-skip | 46×31 | fixed | Présent |
| abstraction-pomni-door | 44×39 | fixed | Présent |
| abstraction-ragatha-needle | 52×24 | fixed | Présent |
| abstraction-gangle-ribbon | 48×32 | fixed | Présent |
| abstraction-kinger-bastion | 40×42 | fixed | Présent |
| abstraction-zooble-fragment | 43×36 | fixed | Présent |

## PNJ (40)
| ID | Motif | Type | Description |
|---|---|---|---|
| queenie | queenie-royal | Dédié | Trait royal original en bois, ivoire et rubis, dédié à Queenie ; un dessin statique, sans pouvoir canonique revendiqué. |
| kaufmo | kaufmo-ball | Dédié | Balle de piste originale à panneaux jaunes et rouges et étoile bordeaux, dédiée au clown non abstrait. |
| ribbit | ribbit-lily | Dédié | Bulle originale turquoise au nénuphar menthe à encoche, dédiée à Ribbit ; accessoire de jeu statique. |
| scratch | button | Partagé | Petit accessoire rond lancé par le résident du cirque. |
| wormo | juggle | Partagé | Balle de spectacle pour le résident du chapiteau. |
| bizco | candy | Partagé | Confiserie partagée pour le personnage biscuit. |
| rattie | button | Partagé | Petit accessoire rond pour son kit de précision. |
| spike | sugar | Partagé | Éclat pointu pour la silhouette piquante. |
| pinkcyclops | juggle | Partagé | Balle de spectacle pour le colosse du cirque. |
| yellowclown | confetti | Partagé | Confettis de spectacle pour le clown jaune. |
| oyster | oyster-pearl | Dédié | Perle ivoire et nacre rose originale dédiée à l’Huître ; un accessoire statique du jeu, sans pouvoir canonique revendiqué. |
| bulbcreature | bubble | Partagé | Sphère lumineuse pour le personnage lanterne. |
| abel | abel-program | Dédié | Module rouge et ivoire à losange central original dédié à Abel ; un accessoire statique du programme, sans pouvoir officiel affirmé. |
| max | candy | Partagé | Accessoire de confiserie partagé par les caïmans du canyon. |
| chad | candy | Partagé | Accessoire de confiserie partagé par les caïmans du canyon. |
| orbsman | orbsman-orb | Dédié | Orbe cobalt à anneau clair et cœur bleu original dédié à Orbsman ; un dessin statique isolé. |
| ming | ming-star | Dédié | Étoile de spectacle originale pêche et menthe, dessin individuel dédié à Ming ; aucun pouvoir officiel affirmé. |
| marthamildenhall | spectral-shot | Partagé | Trait spectral associé au thème Mildenhall du kit. |
| ghostly | ghostly-wisp | Dédié | Flamme spectrale menthe à deux motifs crème originale dédiée à Ghostly ; silhouette fixe vers la droite et miroir lors des renvois. |
| angel | spectral-shot | Partagé | Trait spectral associé à l’ange du manoir. |
| disappearingguy | corruption | Partagé | Fragment numérique pour le figurant qui s’efface. |
| committeemember | module | Partagé | Module numérique pour le kit de contrôle du comité. |
| shrimpnpc | bubble | Partagé | Bulle légère évoquant le nom de la créature aquatique. |
| chineseroomnpc | module | Partagé | Module numérique associé à la chambre des règles. |
| blueai | module | Partagé | Module numérique pour l’assistant artificiel. |
| cookiebutterfly | sugar | Partagé | Éclat de sucre pour le papillon de confiserie. |
| gummyelephant | candy | Partagé | Confiserie pour le pachyderme gommeux. |
| giantcentipede | sugar | Partagé | Éclat de sucre pour la créature du canyon. |
| spudsycustomer | fudge | Partagé | Accessoire alimentaire pour le client affamé. |
| candyguardcyan | sugar | Partagé | Éclat de sucre commun à la garde du palais. |
| candyguardblue | sugar | Partagé | Éclat de sucre commun à la garde du palais. |
| candyguardpurple | sugar | Partagé | Éclat de sucre commun à la garde du palais. |
| gummyworm | candy | Partagé | Confiserie pour le ver gommeux. |
| barrelmonkey | juggle | Partagé | Balle de spectacle pour le singe du tonneau. |
| jeffery | confetti | Partagé | Confettis de spectacle pour le résident du cirque. |
| mildenhallsouls | spectral-shot | Partagé | Trait spectral pour les âmes du manoir. |
| redmannequin | module | Partagé | Module détaché pour le mannequin numérique. |
| orangemannequin | module | Partagé | Module détaché pour le mannequin numérique. |
| yellowmannequin | module | Partagé | Module détaché pour le mannequin numérique. |
| magentamannequin | module | Partagé | Module détaché pour le mannequin numérique. |

## Abstractions (10)
| ID | Motif | Description |
|---|---|---|
| cellarabstraction | abstraction-cellar-eye | Écaille bordeaux et noire à grand œil jaune ; motif original d’Encore tiré des facettes de sa garde. |
| aquaticabstraction | abstraction-aquatic-foam | Vague noire à filaments courts et œil cyan, bleu et jaune ; accessoire original commun à ses deux tirs existants. |
| abstractedjax | abstraction-jax-shard | Éclat noir et violet en flèche à œil magenta ; prolongement graphique original du contour de sa garde. |
| abstractedqueenie | abstraction-queenie-watch | Fragment de bouclier à trois pointes, yeux violet et cyan ; motif de veille original, sans pouvoir officiel affirmé. |
| abstractedribbit | abstraction-ribbit-skip | Éclat coudé à iris circulaires jaune et cyan ; motif de rebond original issu des angles de sa silhouette. |
| originalabstractedpomni | abstraction-pomni-door | Arche brisée à quartiers rouges et bleus, moulinet et clochette ; accessoire de la projection originale de Pomni. |
| originalabstractedragatha | abstraction-ragatha-needle | Aiguille facettée, bouton bleu, fil rouge et points beige ; accessoire original de sa projection de chiffon. |
| originalabstractedgangle | abstraction-gangle-ribbon | Ruban noir et rouge en S, yeux colorés et éclat de masque blanc ; dessin original partagé par ses deux tirs. |
| originalabstractedkinger | abstraction-kinger-bastion | Créneau noir et violet à œil cyan et courte garniture de cape ; fragment original de son bastion inventé. |
| originalabstractedzooble | abstraction-zooble-fragment | Triangle asymétrique noir à pièces cyan, roses et jaunes ; accessoire original partagé par ses deux tirs. |

## Sources primaires déjà référencées dans la bible
| ID | Épisode | Source | Portée actuelle |
|---|---|---|---|
| ep1 | Pilot | [Vidéo](https://www.youtube.com/watch?v=HwAPLk_sQ3w) | Référence du cirque, de ses résidents, de Caine, Bubble, Kaufmo et des Gloinks. Les plans non décrits dans les visuels consultés restent à revoir. |
| ep2 | Candy Carrier Chaos! | [Vidéo](https://www.youtube.com/watch?v=4ofJpOEXrZs) | Référence de Candy Canyon et de ses personnages. Les attaques du fan-game ne sont pas attestées par ce lien. |
| ep3 | The Mystery Of Mildenhall Manor | [Vidéo](https://www.youtube.com/watch?v=bKjfw77cxeQ) | Référence du manoir et de ses personnages. Comparaison des plans et des accessoires à poursuivre. |
| ep4 | Fast Food Masquerade | [Vidéo](https://www.youtube.com/watch?v=Q9KWcWKo2T8) | Référence de Spudsy et de la tenue de travail de Gangle. Lien d’épisode ; aucun atlas de costume n’est validé automatiquement. |
| ep5 | Untitled | [Vidéo](https://www.youtube.com/watch?v=L4p2gN2CzsA) | Épisode officiel identifié. Les scènes et costumes attribués à cet épisode dans les archives demandent une comparaison visuelle individuelle. |
| ep6 | They All Get Guns | [Vidéo](https://www.youtube.com/watch?v=mOvhHim78YA) | Épisode officiel identifié. Les accessoires et actions de cet épisode ne valident pas automatiquement les kits du jeu. |
| ep7 | Beach Episode | [Vidéo](https://www.youtube.com/watch?v=oaOG1xOk7XY) | Lien de l’épisode identifié. Comparaison des scènes, des tenues et des archives à effectuer ; aucun horodatage de validation revendiqué. |
| ep8 | hjsakldfhl | [Vidéo](https://www.youtube.com/watch?v=DMNlzf8PiEM) | Épisode officiel identifié. Les variantes et états visuels tardifs restent à comparer individuellement à la vidéo. |
| ep9 | Remember | [Vidéo](https://www.youtube.com/watch?v=PVy-bcTsO8A) | Épisode officiel identifié. Les personnes et contreparties des archives restent à vérifier ; ce lien ne leur attribue aucun kit de combat. |
| sideshow1 | The Train One | [Vidéo](https://www.youtube.com/watch?v=HiV4mL3h-eg) | Revue partielle d'aperçus ; pas de visionnage intégral |

## Protocole d'inventaire canonique restant
Pour chaque épisode, relever les identités, variantes, lieux, accessoires, armes, projectiles, véhicules, machines, créatures, boss, effets et événements avec référence précise. Comparer aux IDs du moteur et aux chemins du manifeste. Statuts : présent, partiel, manquant confirmé, à vérifier, non applicable. Ne pas déduire une identité d'un accessoire ou une mécanique d'une illustration. Ne pas inventer les épisodes Sideshow futurs.

## Priorités
1. Vérifier les 46 invités et leur rendu de projectile.
2. Qualifier les 32 PNJ à sprite partagé : produire un motif dédié uniquement si utile et cohérent.
3. Relever les armes et accessoires des épisodes, notamment ep6, sans confondre objet canonique et pouvoir inventé.
4. Comparer les véhicules et boss aux sources primaires, puis aux assets et au moteur.

Sources internes : combat/projectile-art.mjs, combat/render.mjs, combat/offline-manifest.mjs, combat/fidelity.mjs. Pas de lecture binaire ni visionnage de vidéos dans cette passe.
