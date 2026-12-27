# EP01 — Modificateurs et collections spéciales

**Priorité artistique :** pour les nouveaux résidents humains, appliquer [la direction révisée](RESIDENTS_ORIGINAUX_DIRECTION_REVISEE.md), qui remplace les consignes objet-jouet génériques. Les anciens briefs incompatibles sont à reprendre avant production.

Statut : conception originale Encore, non implémentée. Référence EP01 à vérifier. Les 221925 entrées du registre principal sont des possibilités, pas des assets disponibles.

## Modificateurs
| ID | Parents admissibles | Plafond | Contrat |
| --- | --- | ---: | --- |
| wheel:fusion2 | doubles | 5995 | roues adaptées aux appuis de l'hybride |
| wheel:fusion3 | triples | 215820 | même règle, conserver les trois identités |
| abstract:fusion2 | doubles | 5995 | masse abstraite et motifs des deux parents |
| abstract:fusion3 | triples | 215820 | masse abstraite et motifs des trois parents |

Total supplémentaire 443630 ; total principal et modificateurs 665555. Les modificateurs ne sont pas des parents récursifs. Pas de cumul roue+abstraction automatique. ID stable : modifier + ID fusion canonique trié. Les formes déjà abstraites nécessitent une revue pour éviter une variante redondante. Plafond avant exclusions artistiques.

## Contrats de gameplay
Roues : variante cosmétique par défaut ; si kit distinct, accélération/freinage, adhérence, rebond, attaque roulante, récupération et télégraphes. Abstraction : variante visuelle par défaut ; si kit distinct, stabilité, portée et corps de simulation dédiés. Aucun bonus automatique ni cumul de stats des parents. Conserver les dix slots du moteur, ressources et replay déterministe. Aucun changement de hitbox sans profil explicite.

## Lots spéciaux
| Collection | Cible | Précondition | Direction |
| --- | ---: | --- | --- |
| Failed Fusion | 50 | fusion approuvée | raccords visibles, asymétrie contrôlée |
| Giant Fusion Boss | 30 | fusion approuvée | silhouette massive, phases lisibles |
| Unstable Fusion | 50 | fusion approuvée | changement de posture télégraphié |
| Asymmetric Fusion | 50 | fusion approuvée | répartition volontaire des motifs |
| Partial Abstraction | 50 | fusion approuvée | zones abstraites localisées |
| New Human Avatars | 100 | fiche originale | objet-jouet, personnalité et contradiction |
| Adventure NPC | 100 | aventure définie | rôle fonctionnel et matière locale |
| Enemies | 100 | encounter défini | silhouette, attaque lisible et contre-jeu |
| Bosses | 30 | aventure définie | identité, phases, finale |
| Stages | 50 | lieu défini | décor, plans, props, limites, caméra |

610 cibles de production, non garanties distinctes des variantes précédentes avant déduplication. Pas de personnages aléatoires : les résidents ont une origine humaine fictive, une personnalité, une contradiction, un rapport au groupe et une réaction au programme de Caine ; les PNJ ont une fonction et des limites, pas une origine humaine par défaut.

## Pilotes détaillés
| ID provisoire | Parents / prémisse | Silhouette et comportement | Gameplay proposé |
| --- | --- | --- | --- |
| failed-pomni-jax | Pomni/Jax | bonnet et oreilles mal synchronisés, panique contre provocation | feinte puis récupération visible |
| failed-gangle-zooble | Gangle/Zooble | rubans reliant modules décalés, frustration | détachement temporaire télégraphié |
| giant-caine-bubble-kinger | Caine/Bubble/Kinger | roi flottant à dentition et anneaux | trois phases : contrôle, mobilité, exposition |
| giant-gummigoo-max-chad | trio caïmans | masse gommeuse à motifs distincts | charges annoncées et rebond |
| unstable-pomni-ragatha | Pomni/Ragatha | tissu bouffon, posture alternant inquiétude et soutien | alternance annoncée, pas de hasard caché |
| asymmetric-jax-zooble | Jax/Zooble | lapin modulaire, membres dissymétriques | portée variable explicitement animée |
| partial-kinger-queenie | Kinger/Queenie | pièce royale, abstraction localisée au socle | stabilité et contre-jeu lisibles |

## Critères
Chaque fiche : parents, provenance, distinction canon/original, silhouette, matériaux, personnalité, garde, portrait, points d'appui, dix slots si kit dédié, VFX, SFX autorisés, HUD, QA. Les boss exigent phases, télégraphes, fenêtres de vulnérabilité, sortie et récompense. Les stages exigent références, plans, caméra, collisions, lisibilité et variante réduire mouvements. Aucun slot non produit présenté comme jouable.

## Production
Pilotes EP01 d'abord, puis les sept pilotes ci-dessus ; revue avant extension aux quotas. Le catalogue virtuel ne doit pas précharger les combinaisons. Les 610 cibles sont à détailler individuellement dans les chapitres suivants. Aucun asset, runtime, tracker ni test moteur modifié.
