# Audit complémentaire des assets combat — 15 décembre 2026

Annexe de COMBAT_COVERAGE_AUDIT_2026-12-15.md. Audit statique de la PR 18, sans exécution des tests.

## Projectiles et pièges
| Personnage | Motifs projectile | Motif piège |
|---|---|---|
| Pomni | juggle | fallback |
| Jax | key, trick-box | trick-box |
| Ragatha | button | fallback |
| Gangle | comedy-mask | ribbon-knot |
| Zooble | module | module |
| Kinger | pellet | fallback |
| Caine | confetti | stage-mark |
| Bubble | bubble | fallback |
| Gummigoo | candy | gum |
| Loolilalu | sugar | candy-tile |
| Gloink Queen | gloink | gloink-nest |
| Fudge | fudge | fudge-pool |
| Kaufmo abstrait | corruption | corruption |
| Baron Mildenhall | spectral-shot | hunting-trap |
| 10 abstractions supplémentaires | corruption | corruption |
| 40 PNJ | pellet | fallback |
| 46 invités | signal par défaut | stage-mark par défaut |

Source : combat/render-presentation.mjs. Motifs de rendu, pas preuve de PNG séparés. Les fallbacks ne prouvent pas qu'une technique de piège existe. Vérifier chaque technique, sprite, impact, animation, SFX, origine et fidélité.

## Costumes
599 libres, 581 campagne, 378 crossovers historiques inclus dans ces totaux. Trois styles : hommage, résident, fusion. Neuf univers : Murder Drones, Meta Runner, Sunset Paradise, Gaslight District, Knights of Guinevere, Gameoverse, Lackadaisy, SMG4, Ultra Jump Mania. Couverture théorique 110 × 9 × 3 = 2970, non validée comme objectif obligatoire. Déduire les entrées existantes avant production.

Collections à comparer : Costume Adventure, Beach Vacation, Side Show Animiniz, Good vs Evil, Animate Café, Artbook, peluches, série principale et Sideshow. Les produits dérivés ne prouvent pas une apparition dans un épisode. Les bases statiques nécessitent deux fichiers, revue et manifeste. Exemples présents : contortionistzooble, hotdogabel, cafejax, ribbitsuitjax, cocktailzooble, sandcastlekinger. Sources : combat/costume-additions.mjs, combat/base-sprite-content.mjs, combat/crossovers.mjs.

## Véhicules et machines
| Élément | État | Travail |
|---|---|---|
| Camions Candy Canyon | À vérifier | Variantes, sprites, roues, dégâts |
| Train Sideshow | Décors présents | Locomotive, wagons, véhicule indépendant à vérifier |
| Car Pomni | Statique | Morphologie et gameplay distinct à étudier |
| Cheval Ragatha | Composition | Monture indépendante à vérifier |
| Chariot Abel | Composition | Prop indépendant à vérifier |
| The Machine | Invité | Kit spécifique et rôle boss à qualifier |
| Zooble | Partiel | Pièces, articulations, détachement |
| Murder Drones | À vérifier | Drones, vaisseaux, équipements |
| Meta Runner | À vérifier | Bras et équipements cybernétiques |
| Sunset Paradise | À vérifier | Véhicules et accessoires |
| Gaslight District | À vérifier | Machines et véhicules |
| Knights of Guinevere | À vérifier | Automates et technologies |
| Gameoverse | À vérifier | Véhicules numériques |
| Lackadaisy | À vérifier | Automobiles d'époque |
| SMG4 | À vérifier | Machines et véhicules |
| Ultra Jump Mania | À vérifier | Mécanismes de plateforme |

## Boss et ennemis
Gloink Queen, Fudge, Kaufmo abstrait, Baron Mildenhall : définitions de combat présentes. Angel, Giant Centipede, Gloinks, doubles maléfiques, The Machine et abstractions : rôles, phases, attaques et rencontres spécifiques à qualifier. Ne pas confondre combattant jouable et boss scénarisé. Fiches par phase : silhouette, hitbox, télégraphie, invocations, projectile, décor, transition, récompense et test. Originals distincts du canon.

## Limites
Pas d'extraction exhaustive des 599 costumes calculés, ni comparaison visuelle des PNG, ni modification moteur ou classeur. Les éléments à vérifier ne sont pas des manquants confirmés.
