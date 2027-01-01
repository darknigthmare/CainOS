# Registre des techniques — 15 décembre 2026

Extraction statique PR 18. Les techniques sont des adaptations Encore, pas des pouvoirs canoniques. Les champs non surchargés héritent des valeurs par défaut de data.mjs. Aucun test ni équilibrage exécuté.

## Techniques historiques extraites (140)
| ID | Slot | Nom | Description | Surcharges |
|---|---|---|---|---|
| pomni.light | light | Réflexe de survie | Une frappe rapide pour interrompre une approche. |  startup: 5, damage: 300, reach: 72  |
| pomni.heavy | heavy | Grand écart paniqué | Un coup de pied haut qui repousse. |  startup: 13, damage: 640, reach: 126  |
| pomni.low | low | Glissade sous la porte | Passe sous les attaques hautes et touche les jambes. |  travel: 2, damage: 400, reach: 118  |
| pomni.throw | throw | Laissez-moi passer | Une saisie courte et un dégagement. |  startup: 7, damage: 730  |
| pomni.special | special | Balle de jonglerie | Un projectile léger à mi-hauteur. |  damage: 430, speed: 17, life: 48, cost: 16, tag: 'confetti'  |
| pomni.specialDown | specialDown | Détour sous le rideau | Une esquive basse en recul, sans dégâts. |  kind: 'mobility', damage: 0, startup: 4, active: 12, recovery: 17, cost: 18, travel: -6, lowProfile: true  |
| pomni.specialForward | specialForward | Course vers EXIT | Une avancée offensive courte. |  damage: 580, travel: 8, active: 7, cost: 22  |
| pomni.specialBack | specialBack | Mauvaise porte | Une esquive physique en retrait, sans dégâts. |  kind: 'mobility', damage: 0, startup: 5, active: 15, recovery: 10, travel: -10, cost: 25  |
| pomni.super | super | Encore une fausse sortie | Une traversée du ring suivie d’un impact. |  damage: 1650, travel: 9, reach: 180, meter: 75  |
| pomni.utility | utility | Reprendre son souffle | Récupère de la stabilité pendant une ouverture. |  restore: 34  |
| jax.light | light | Petite provocation | Un jab vif, facile à enchaîner. |  startup: 5, damage: 300, reach: 86  |
| jax.heavy | heavy | Grand coup de pied | Un coup haut avec une longue portée. |  damage: 650, reach: 145  |
| jax.low | low | Croche-patte | Un balayage discret. |  startup: 8, reach: 125, damage: 410  |
| jax.throw | throw | La porte est par là | Repousse l’adversaire après la saisie. |  damage: 780, reach: 82  |
| jax.special | special | Clef qui ricoche | Une clef lancée revient vers son point de départ. |  damage: 420, cost: 17, returnAt: 24, life: 65, reach: 920, speed: 17, tag: 'trick'  |
| jax.specialDown | specialDown | Mauvaise surprise | Pose un piège au sol après un court délai. |  arm: 24, damage: 600, cost: 24, duration: 250, tag: 'trick'  |
| jax.specialForward | specialForward | Coup dans le décor | Une attaque avançante qui soulève légèrement. |  damage: 610, travel: 6, launch: -6  |
| jax.specialBack | specialBack | Tu y as cru | Une riposte sur attaque de mêlée. |  startup: 2, active: 10, damage: 520, cost: 18  |
| jax.super | super | La blague finale | Un projectile retardé explose près du rival. |  kind: 'projectile', reach: 720, speed: 12, life: 75, height: 165, fuse: 35, radius: 125, damage: 1750, tag: 'explosive'  |
| jax.utility | utility | Air innocent | Récupère de la stabilité. |  startup: 20, restore: 32  |
| ragatha.light | light | Main tendue | Une frappe courte et fiable. |  reach: 82, damage: 340  |
| ragatha.heavy | heavy | Coup de chiffon | Un impact ample avec le corps de poupée. |  startup: 16, damage: 740, reach: 132  |
| ragatha.low | low | Ruban de cheville | Une attaque basse de contrôle. |  damage: 440, reach: 126  |
| ragatha.throw | throw | Étreinte ferme | Une saisie au contact. |  damage: 900  |
| ragatha.special | special | Bouton lancé | Un bouton rebondit vers l’adversaire. |  tag: 'button', speed: 13, height: 118, damage: 500, bounces: 1  |
| ragatha.specialDown | specialDown | Couture solide | Réduit les dégâts du prochain impact. |  kind: 'buff', damage: 0, buff: 'armor', hits: 1, duration: 150, cost: 25  |
| ragatha.specialForward | specialForward | Rattrapage | Une avancée lourde et courte. |  damage: 720, travel: 4, reach: 140  |
| ragatha.specialBack | specialBack | Ça va aller | Riposte si un adversaire frappe trop tôt. |  active: 11, damage: 460  |
| ragatha.super | super | Debout malgré tout | Un grand impact de poupée. |  startup: 26, damage: 1950, reach: 205, launch: -9  |
| ragatha.utility | utility | Petite réparation | Soigne seulement la portion récupérable de vie. |  kind: 'heal', heal: 380, restore: 0, startup: 24, recovery: 38, cost: 22, cooldown: 300  |
| gangle.light | light | Ruban vif | Un contact léger à distance. |  damage: 280, reach: 110  |
| gangle.heavy | heavy | Arc de ruban | Un grand fouetté haut. |  startup: 15, reach: 180, damage: 620, tag: 'ribbon'  |
| gangle.low | low | Ruban rasant | Un balayage long, sensible à la punition. |  reach: 165, startup: 12, recovery: 23, damage: 410  |
| gangle.throw | throw | Nœud serré | Une saisie de rubans. |  reach: 95, damage: 730  |
| gangle.special | special | Masque de comédie | Un masque lancé à mi-hauteur. |  tag: 'mask', speed: 12, damage: 450, life: 72, cost: 18  |
| gangle.specialDown | specialDown | Nœud au sol | Un ruban au sol ralentit au contact. |  damage: 380, arm: 22, status: 'slow', duration: 130, cost: 23, tag: 'ribbon'  |
| gangle.specialForward | specialForward | Rubans déployés | Une longue frappe, presque sans déplacement. |  travel: 1, reach: 235, damage: 630, startup: 16, active: 6  |
| gangle.specialBack | specialBack | Masque protecteur | Arrête un projectile léger pendant un instant. |  kind: 'buff', damage: 0, buff: 'barrier', hits: 1, duration: 90, startup: 7, active: 1, cost: 24  |
| gangle.super | super | Rideau de rubans | Une grande zone de frappe devant Gangle. |  reach: 290, damage: 1700, startup: 27, active: 10, tag: 'ribbon'  |
| gangle.utility | utility | Ajuster le masque | Restaure la stabilité. |  restore: 36, recovery: 38  |
| zooble.light | light | Poing dépareillé | Une attaque droite très lisible. |  damage: 350, reach: 90  |
| zooble.heavy | heavy | Bras allongé | Frappe lourde à distance. |  damage: 700, reach: 160, startup: 17  |
| zooble.low | low | Pied triangulaire | Une attaque basse à angle court. |  damage: 450, reach: 120  |
| zooble.throw | throw | Remise en pièces | Une saisie suivie d’une projection. |  damage: 840, reach: 80  |
| zooble.special | special | Pièce détachée | Un module lancé peut revenir. |  tag: 'geometry', damage: 510, returnAt: 28, speed: 14, life: 70, reach: 900, cost: 21  |
| zooble.specialDown | specialDown | Bloc au sol | Un obstacle offensif temporaire. |  damage: 550, hp: 220, maxTraps: 1, duration: 280, tag: 'geometry'  |
| zooble.specialForward | specialForward | Extension modulaire | Allonge la frappe en avançant peu. |  reach: 210, travel: 2, damage: 680, startup: 16  |
| zooble.specialBack | specialBack | Changement de pièce | Une parade de contact. |  damage: 550, startup: 4, active: 10  |
| zooble.super | super | Assemblage impossible | Une extension lourde projette le rival. |  reach: 230, damage: 1850, launch: -10, tag: 'geometry'  |
| zooble.utility | utility | Réassembler | Récupère de la stabilité pendant une longue ouverture. |  restore: 38, recovery: 40  |
| kinger.light | light | Gant royal | Une frappe de main flottante. |  reach: 95, damage: 330  |
| kinger.heavy | heavy | Échec | Un impact haut et lourd. |  startup: 18, damage: 760, reach: 145  |
| kinger.low | low | Balayage du socle | Protège l’espace au sol. |  reach: 130, damage: 470, startup: 12  |
| kinger.throw | throw | Roi au centre | Une projection rapprochée. |  damage: 850  |
| kinger.special | special | Écho du manoir | Une salve virtuelle à portée moyenne. |  tag: 'digital', count: 3, interval: 3, damage: 190, speed: 17, life: 37, cost: 24, height: 150  |
| kinger.specialDown | specialDown | Fort de coussins | Absorbe deux projectiles légers. |  kind: 'buff', damage: 0, buff: 'barrier', duration: 180, hits: 2, cost: 28  |
| kinger.specialForward | specialForward | Sortie du fort | Une frappe avançante lente. |  startup: 19, damage: 760, reach: 160, travel: 3  |
| kinger.specialBack | specialBack | Dans l’obscurité | Une parade réfléchit les projectiles simples. |  parryMode: 'projectile', active: 14, damage: 0, cost: 20  |
| kinger.super | super | Échec et mat | Un impact puissant à courte portée. |  damage: 2000, startup: 29, reach: 205, meter: 80  |
| kinger.utility | utility | Moment de lucidité | Restaure la stabilité. |  restore: 40, startup: 24, recovery: 38  |
| caine.light | light | Coup de canne | Une frappe rapide du présentateur. |  reach: 102, damage: 315  |
| caine.heavy | heavy | Grand geste | Un large coup haut. |  reach: 156, damage: 670  |
| caine.low | low | Balayage de piste | Une frappe basse de la canne. |  reach: 140, damage: 420  |
| caine.throw | throw | Place au spectacle | Replace le rival après une saisie. |  damage: 760, reach: 85  |
| caine.special | special | Confettis numériques | Un projectile de spectacle à longue portée. |  tag: 'confetti', speed: 14, life: 85, damage: 520, cost: 20  |
| caine.specialDown | specialDown | Marque de scène | Un piège lumineux marque sa cible. |  damage: 420, status: 'marked', duration: 160, cost: 26, tag: 'confetti'  |
| caine.specialForward | specialForward | Entrée spectaculaire | Une frappe accompagnée d’une avancée. |  travel: 7, damage: 610, reach: 155  |
| caine.specialBack | specialBack | Changement de décor | Se décale vers l’arrière sans frapper. |  kind: 'mobility', damage: 0, blink: -180, startup: 9, active: 1, recovery: 28, cost: 28  |
| caine.super | super | Le grand final | Une série de projectiles, coûteuse et lisible. |  kind: 'projectile', reach: 1100, count: 5, interval: 6, damage: 410, speed: 17, life: 72, height: 150, recovery: 52, cost: 35, meter: 80, tag: 'confetti'  |
| caine.utility | utility | Préparer le prochain numéro | Restaure la stabilité. |  restore: 32, startup: 22  |
| bubble.light | light | Petit claquement | Une courte morsure virtuelle. |  startup: 4, reach: 63, height: 98, damage: 260  |
| bubble.heavy | heavy | Grande bouche | Un claquement plus lent. |  startup: 12, reach: 110, height: 115, damage: 610  |
| bubble.low | low | Rebond rasant | Un contact au ras du sol. |  startup: 7, reach: 108, damage: 370, travel: 3  |
| bubble.throw | throw | Bouchée de pixels | Une saisie très courte. |  reach: 65, damage: 710  |
| bubble.special | special | Petite bulle | Un projectile lent de contrôle. |  tag: 'bubble', damage: 380, speed: 8, life: 105, height: 100, cost: 15  |
| bubble.specialDown | specialDown | Rebond arrière | Recule rapidement en restant bas. |  kind: 'mobility', damage: 0, travel: -8, startup: 3, active: 10, recovery: 18, cost: 20, lowProfile: true  |
| bubble.specialForward | specialForward | Bulle-bélier | Une charge rapide. |  startup: 9, active: 9, travel: 9, damage: 570, reach: 100, height: 110  |
| bubble.specialBack | specialBack | Surface réfléchissante | Dévie un projectile simple au bon moment. |  parryMode: 'projectile', damage: 0, active: 10, cost: 18  |
| bubble.super | super | Ça va éclater | Une bulle retardée produit une explosion. |  kind: 'projectile', reach: 720, tag: 'explosive', height: 110, speed: 11, life: 75, fuse: 38, radius: 150, damage: 1650  |
| bubble.utility | utility | Se regonfler | Restaure la stabilité. |  startup: 18, restore: 32  |
| gummigoo.light | light | Poing gommeux | Un jab franc. |  damage: 350, reach: 84  |
| gummigoo.heavy | heavy | Coup de queue | Un large coup à moyenne portée. |  damage: 710, reach: 155  |
| gummigoo.low | low | Balayage de gomme | Une frappe basse avec la queue. |  reach: 140, damage: 460  |
| gummigoo.throw | throw | Déchargement | Une projection au contact. |  damage: 850, reach: 80  |
| gummigoo.special | special | Bonbon ricochet | Un projectile bas et rebondissant. |  tag: 'candy', height: 100, bounces: 1, speed: 15, damage: 510, cost: 19  |
| gummigoo.specialDown | specialDown | Gomme collante | Une flaque qui ralentit. |  damage: 370, status: 'slow', duration: 130, arm: 18, cost: 24, tag: 'candy'  |
| gummigoo.specialForward | specialForward | Convoi lancé | Une charge offensive. |  damage: 740, travel: 6, active: 9, startup: 15, reach: 140  |
| gummigoo.specialBack | specialBack | Réflexe du canyon | Une riposte de mêlée. |  damage: 540, active: 9  |
| gummigoo.super | super | Dernière livraison | Une charge lourde qui projette. |  damage: 1900, travel: 8, reach: 170, launch: -8  |
| gummigoo.utility | utility | Pause du convoyeur | Restaure la stabilité. |  restore: 34, recovery: 36  |
| loolilalu.light | light | Sceptre léger | Un coup rapide du sceptre. |  reach: 100, damage: 290  |
| loolilalu.heavy | heavy | Ordre royal | Un coup long à punir en cas d’échec. |  reach: 170, startup: 18, recovery: 29, damage: 650  |
| loolilalu.low | low | Cercle de sucre | Une attaque basse autour du sceptre. |  reach: 150, damage: 420  |
| loolilalu.throw | throw | Hors du palais | Une projection de proximité. |  damage: 740  |
| loolilalu.special | special | Éclat de sucre | Un projectile régulier à distance. |  tag: 'candy', speed: 13, damage: 470, life: 90, cost: 18  |
| loolilalu.specialDown | specialDown | Carreau de bonbon | Une zone piégée au sol. |  damage: 560, arm: 27, duration: 280, cost: 26, tag: 'candy'  |
| loolilalu.specialForward | specialForward | Salut du palais | Un grand coup de sceptre. |  travel: 2, reach: 205, damage: 680, startup: 17  |
| loolilalu.specialBack | specialBack | Garde de sucre | Une barrière absorbe un projectile simple. |  kind: 'buff', buff: 'barrier', damage: 0, hits: 1, duration: 120, startup: 8, active: 1, cost: 22  |
| loolilalu.super | super | Décret de Candy Canyon | Trois grands éclats de sucre successifs. |  kind: 'projectile', reach: 1050, count: 3, interval: 9, speed: 14, life: 85, height: 150, damage: 660, cost: 35, meter: 80, tag: 'candy'  |
| loolilalu.utility | utility | Rétablir l’ordre | Restaure la stabilité. |  restore: 35, startup: 23  |
| gloinkqueen.light | light | Coup de mandibule | Un impact court et lourd devant la bouche. |  startup: 9, damage: 400, reach: 250  |
| gloinkqueen.heavy | heavy | Poids royal | Une frappe lente et puissante. |  startup: 22, damage: 880, reach: 310, recovery: 31  |
| gloinkqueen.low | low | Roulis du nid | Un balayage massif au sol. |  startup: 15, damage: 550, reach: 285  |
| gloinkqueen.throw | throw | Objet réquisitionné | Une prise lourde au contact. |  startup: 12, reach: 245, damage: 1000, recovery: 34  |
| gloinkqueen.special | special | Gloink projeté | Projette un Gloink géométrique. |  tag: 'geometry', damage: 560, speed: 11, height: 165, life: 88, cost: 22  |
| gloinkqueen.specialDown | specialDown | Nid de Gloinks | Un piège robuste mais limité à un exemplaire. |  damage: 680, arm: 40, hp: 260, maxTraps: 1, duration: 300, cost: 30, tag: 'geometry'  |
| gloinkqueen.specialForward | specialForward | Charge de la reine | Avance lourdement en frappant. |  startup: 21, active: 12, recovery: 35, travel: 4, reach: 295, damage: 850, cost: 28  |
| gloinkqueen.specialBack | specialBack | Carapace royale | Réduit les dégâts des deux prochains impacts. |  kind: 'buff', damage: 0, buff: 'armor', duration: 150, hits: 2, startup: 15, active: 1, recovery: 32, cost: 30  |
| gloinkqueen.super | super | Tout devient Gloink | Un grand choc frontal très lent. |  startup: 34, active: 12, recovery: 50, damage: 2150, reach: 365, launch: -10, meter: 85  |
| gloinkqueen.utility | utility | Réorganiser le nid | Restaure de la stabilité avec une longue récupération. |  restore: 40, startup: 28, recovery: 42  |
| fudge.light | light | Coulée courte | Un coup épais à proximité. |  startup: 10, reach: 115, damage: 390  |
| fudge.heavy | heavy | Vague de fudge | Une frappe ample et lente. |  startup: 23, damage: 900, reach: 185, recovery: 34  |
| fudge.low | low | Flot rampant | Une attaque basse de grande portée. |  startup: 15, damage: 520, reach: 180  |
| fudge.throw | throw | Enrobage | Une saisie pesante. |  startup: 12, reach: 105, damage: 980  |
| fudge.special | special | Boulet chocolaté | Un projectile lent et puissant. |  tag: 'fudge', damage: 650, speed: 8, life: 110, height: 150, cost: 25, startup: 24  |
| fudge.specialDown | specialDown | Mare de fudge | Ralentit l’adversaire au sol. |  damage: 450, status: 'slow', duration: 140, arm: 20, maxTraps: 1, cost: 28, tag: 'fudge'  |
| fudge.specialForward | specialForward | Déferlante | Une avancée lente mais longue. |  startup: 20, active: 14, travel: 4, reach: 160, damage: 800, recovery: 38  |
| fudge.specialBack | specialBack | Masse compacte | Une armure temporaire sur un impact. |  kind: 'buff', damage: 0, buff: 'armor', hits: 1, duration: 180, cost: 26, startup: 14, active: 1  |
| fudge.super | super | Inondation du canyon | Un grand boulet lourd à longue portée. |  kind: 'projectile', reach: 1080, speed: 10, life: 110, height: 135, damage: 2050, tag: 'fudge', startup: 33, recovery: 52, cost: 36, meter: 85  |
| fudge.utility | utility | Se rassembler | Restaure la stabilité. |  restore: 42, startup: 28, recovery: 44  |
| abstractedkaufmo.light | light | Griffe déformée | Une frappe de contact agressive. |  startup: 7, damage: 370, reach: 104, tag: 'glitch'  |
| abstractedkaufmo.heavy | heavy | Masse d’erreurs | Une attaque haute qui projette légèrement. |  damage: 780, reach: 170, startup: 18, launch: -6, tag: 'glitch'  |
| abstractedkaufmo.low | low | Tentacule rampant | Une longue frappe basse. |  reach: 164, startup: 12, damage: 490, tag: 'glitch'  |
| abstractedkaufmo.throw | throw | Contact corrompu | Une saisie au contact. |  damage: 900, reach: 94, tag: 'glitch'  |
| abstractedkaufmo.special | special | Éclat de corruption | Un fragment numérique marque sa cible. |  damage: 480, status: 'marked', duration: 120, speed: 15, cost: 24, tag: 'glitch'  |
| abstractedkaufmo.specialDown | specialDown | Trace d’erreur | Une zone piège laisse une brève perturbation. |  damage: 420, status: 'shock', arm: 26, duration: 210, cost: 27, maxTraps: 1, tag: 'glitch'  |
| abstractedkaufmo.specialForward | specialForward | Ruée abstraite | Une charge rapide, très punissable si évitée. |  travel: 8, startup: 14, active: 10, recovery: 39, damage: 760, reach: 165, cost: 28, tag: 'glitch'  |
| abstractedkaufmo.specialBack | specialBack | Repli instable | Un recul physique continu, sans dégâts. |  kind: 'mobility', damage: 0, startup: 8, active: 15, recovery: 13, travel: -9, cost: 28  |
| abstractedkaufmo.super | super | Débordement du cellier | Un impact large à longue préparation. |  startup: 30, damage: 2000, reach: 245, launch: -11, tag: 'glitch', meter: 85  |
| abstractedkaufmo.utility | utility | Réinitialisation partielle | Récupère de la stabilité de simulation. |  restore: 34, startup: 25, recovery: 38  |
| baronmildenhall.light | light | Crosse courte | Un coup bref de défense. |  damage: 310, reach: 90  |
| baronmildenhall.heavy | heavy | Crosse de chasse | Un grand coup de l’arme virtuelle. |  damage: 690, reach: 145, startup: 16  |
| baronmildenhall.low | low | Balayage du chasseur | Une frappe basse de proximité. |  damage: 420, reach: 125  |
| baronmildenhall.throw | throw | Hors de mon manoir | Éloigne le rival par une saisie. |  damage: 790, reach: 80  |
| baronmildenhall.special | special | Tir spectral | Un tir rapide à longue portée. |  tag: 'precision', damage: 580, speed: 22, life: 58, height: 155, startup: 23, cost: 25  |
| baronmildenhall.specialDown | specialDown | Piège de chasse | Un piège marqué au sol. |  damage: 600, arm: 35, duration: 270, cost: 27, maxTraps: 1, tag: 'spectral'  |
| baronmildenhall.specialForward | specialForward | Avancée du chasseur | Une charge mesurée avec la crosse. |  startup: 16, travel: 4, reach: 150, damage: 670  |
| baronmildenhall.specialBack | specialBack | Contre du manoir | Punit une attaque de contact. |  damage: 570, active: 8, cost: 19  |
| baronmildenhall.super | super | Dernière chasse | Trois tirs spectraux espacés. |  kind: 'projectile', reach: 1100, tag: 'precision', count: 3, interval: 10, speed: 23, life: 58, height: 155, damage: 690, startup: 30, recovery: 52, cost: 38, meter: 85  |
| baronmildenhall.utility | utility | Préparer la cartouche | Restaure la stabilité du tir virtuel. |  restore: 36, startup: 24, recovery: 36  |

## Extension PNJ (40 × 10)
| ID | Slot | Nom généré |
|---|---|---|
| queenie.light | light | Coup léger de Queenie |
| queenie.heavy | heavy | Coup fort de Queenie |
| queenie.low | low | Coup bas de Queenie |
| queenie.throw | throw | Saisie de Queenie |
| queenie.special | special | Projectile de Queenie |
| queenie.specialDown | specialDown | Piège au sol de Queenie |
| queenie.specialForward | specialForward | Avancée de Queenie |
| queenie.specialBack | specialBack | Riposte de Queenie |
| queenie.super | super | Finale de Queenie |
| queenie.utility | utility | Récupération de Queenie |
| kaufmo.light | light | Coup léger de Kaufmo |
| kaufmo.heavy | heavy | Coup fort de Kaufmo |
| kaufmo.low | low | Coup bas de Kaufmo |
| kaufmo.throw | throw | Saisie de Kaufmo |
| kaufmo.special | special | Projectile de Kaufmo |
| kaufmo.specialDown | specialDown | Piège au sol de Kaufmo |
| kaufmo.specialForward | specialForward | Avancée de Kaufmo |
| kaufmo.specialBack | specialBack | Riposte de Kaufmo |
| kaufmo.super | super | Finale de Kaufmo |
| kaufmo.utility | utility | Récupération de Kaufmo |
| ribbit.light | light | Coup léger de Ribbit |
| ribbit.heavy | heavy | Coup fort de Ribbit |
| ribbit.low | low | Coup bas de Ribbit |
| ribbit.throw | throw | Saisie de Ribbit |
| ribbit.special | special | Projectile de Ribbit |
| ribbit.specialDown | specialDown | Piège au sol de Ribbit |
| ribbit.specialForward | specialForward | Avancée de Ribbit |
| ribbit.specialBack | specialBack | Riposte de Ribbit |
| ribbit.super | super | Finale de Ribbit |
| ribbit.utility | utility | Récupération de Ribbit |
| scratch.light | light | Coup léger de Scratch |
| scratch.heavy | heavy | Coup fort de Scratch |
| scratch.low | low | Coup bas de Scratch |
| scratch.throw | throw | Saisie de Scratch |
| scratch.special | special | Projectile de Scratch |
| scratch.specialDown | specialDown | Piège au sol de Scratch |
| scratch.specialForward | specialForward | Avancée de Scratch |
| scratch.specialBack | specialBack | Riposte de Scratch |
| scratch.super | super | Finale de Scratch |
| scratch.utility | utility | Récupération de Scratch |
| wormo.light | light | Coup léger de Wormo |
| wormo.heavy | heavy | Coup fort de Wormo |
| wormo.low | low | Coup bas de Wormo |
| wormo.throw | throw | Saisie de Wormo |
| wormo.special | special | Projectile de Wormo |
| wormo.specialDown | specialDown | Piège au sol de Wormo |
| wormo.specialForward | specialForward | Avancée de Wormo |
| wormo.specialBack | specialBack | Riposte de Wormo |
| wormo.super | super | Finale de Wormo |
| wormo.utility | utility | Récupération de Wormo |
| bizco.light | light | Coup léger de Bizco |
| bizco.heavy | heavy | Coup fort de Bizco |
| bizco.low | low | Coup bas de Bizco |
| bizco.throw | throw | Saisie de Bizco |
| bizco.special | special | Projectile de Bizco |
| bizco.specialDown | specialDown | Piège au sol de Bizco |
| bizco.specialForward | specialForward | Avancée de Bizco |
| bizco.specialBack | specialBack | Riposte de Bizco |
| bizco.super | super | Finale de Bizco |
| bizco.utility | utility | Récupération de Bizco |
| rattie.light | light | Coup léger de Rattie |
| rattie.heavy | heavy | Coup fort de Rattie |
| rattie.low | low | Coup bas de Rattie |
| rattie.throw | throw | Saisie de Rattie |
| rattie.special | special | Projectile de Rattie |
| rattie.specialDown | specialDown | Piège au sol de Rattie |
| rattie.specialForward | specialForward | Avancée de Rattie |
| rattie.specialBack | specialBack | Riposte de Rattie |
| rattie.super | super | Finale de Rattie |
| rattie.utility | utility | Récupération de Rattie |
| spike.light | light | Coup léger de Spike |
| spike.heavy | heavy | Coup fort de Spike |
| spike.low | low | Coup bas de Spike |
| spike.throw | throw | Saisie de Spike |
| spike.special | special | Projectile de Spike |
| spike.specialDown | specialDown | Piège au sol de Spike |
| spike.specialForward | specialForward | Avancée de Spike |
| spike.specialBack | specialBack | Riposte de Spike |
| spike.super | super | Finale de Spike |
| spike.utility | utility | Récupération de Spike |
| pinkcyclops.light | light | Coup léger de Pink Furry Cyclops |
| pinkcyclops.heavy | heavy | Coup fort de Pink Furry Cyclops |
| pinkcyclops.low | low | Coup bas de Pink Furry Cyclops |
| pinkcyclops.throw | throw | Saisie de Pink Furry Cyclops |
| pinkcyclops.special | special | Projectile de Pink Furry Cyclops |
| pinkcyclops.specialDown | specialDown | Piège au sol de Pink Furry Cyclops |
| pinkcyclops.specialForward | specialForward | Avancée de Pink Furry Cyclops |
| pinkcyclops.specialBack | specialBack | Riposte de Pink Furry Cyclops |
| pinkcyclops.super | super | Finale de Pink Furry Cyclops |
| pinkcyclops.utility | utility | Récupération de Pink Furry Cyclops |
| yellowclown.light | light | Coup léger de Frowning Yellow Clown |
| yellowclown.heavy | heavy | Coup fort de Frowning Yellow Clown |
| yellowclown.low | low | Coup bas de Frowning Yellow Clown |
| yellowclown.throw | throw | Saisie de Frowning Yellow Clown |
| yellowclown.special | special | Projectile de Frowning Yellow Clown |
| yellowclown.specialDown | specialDown | Piège au sol de Frowning Yellow Clown |
| yellowclown.specialForward | specialForward | Avancée de Frowning Yellow Clown |
| yellowclown.specialBack | specialBack | Riposte de Frowning Yellow Clown |
| yellowclown.super | super | Finale de Frowning Yellow Clown |
| yellowclown.utility | utility | Récupération de Frowning Yellow Clown |
| oyster.light | light | Coup léger de The Oyster |
| oyster.heavy | heavy | Coup fort de The Oyster |
| oyster.low | low | Coup bas de The Oyster |
| oyster.throw | throw | Saisie de The Oyster |
| oyster.special | special | Projectile de The Oyster |
| oyster.specialDown | specialDown | Piège au sol de The Oyster |
| oyster.specialForward | specialForward | Avancée de The Oyster |
| oyster.specialBack | specialBack | Riposte de The Oyster |
| oyster.super | super | Finale de The Oyster |
| oyster.utility | utility | Récupération de The Oyster |
| bulbcreature.light | light | Coup léger de Light Green Bulb Creature |
| bulbcreature.heavy | heavy | Coup fort de Light Green Bulb Creature |
| bulbcreature.low | low | Coup bas de Light Green Bulb Creature |
| bulbcreature.throw | throw | Saisie de Light Green Bulb Creature |
| bulbcreature.special | special | Projectile de Light Green Bulb Creature |
| bulbcreature.specialDown | specialDown | Piège au sol de Light Green Bulb Creature |
| bulbcreature.specialForward | specialForward | Avancée de Light Green Bulb Creature |
| bulbcreature.specialBack | specialBack | Riposte de Light Green Bulb Creature |
| bulbcreature.super | super | Finale de Light Green Bulb Creature |
| bulbcreature.utility | utility | Récupération de Light Green Bulb Creature |
| abel.light | light | Coup léger de Abel |
| abel.heavy | heavy | Coup fort de Abel |
| abel.low | low | Coup bas de Abel |
| abel.throw | throw | Saisie de Abel |
| abel.special | special | Projectile de Abel |
| abel.specialDown | specialDown | Piège au sol de Abel |
| abel.specialForward | specialForward | Avancée de Abel |
| abel.specialBack | specialBack | Riposte de Abel |
| abel.super | super | Finale de Abel |
| abel.utility | utility | Récupération de Abel |
| max.light | light | Coup léger de Max |
| max.heavy | heavy | Coup fort de Max |
| max.low | low | Coup bas de Max |
| max.throw | throw | Saisie de Max |
| max.special | special | Projectile de Max |
| max.specialDown | specialDown | Piège au sol de Max |
| max.specialForward | specialForward | Avancée de Max |
| max.specialBack | specialBack | Riposte de Max |
| max.super | super | Finale de Max |
| max.utility | utility | Récupération de Max |
| chad.light | light | Coup léger de Chad |
| chad.heavy | heavy | Coup fort de Chad |
| chad.low | low | Coup bas de Chad |
| chad.throw | throw | Saisie de Chad |
| chad.special | special | Projectile de Chad |
| chad.specialDown | specialDown | Piège au sol de Chad |
| chad.specialForward | specialForward | Avancée de Chad |
| chad.specialBack | specialBack | Riposte de Chad |
| chad.super | super | Finale de Chad |
| chad.utility | utility | Récupération de Chad |
| orbsman.light | light | Coup léger de Orbsman |
| orbsman.heavy | heavy | Coup fort de Orbsman |
| orbsman.low | low | Coup bas de Orbsman |
| orbsman.throw | throw | Saisie de Orbsman |
| orbsman.special | special | Projectile de Orbsman |
| orbsman.specialDown | specialDown | Piège au sol de Orbsman |
| orbsman.specialForward | specialForward | Avancée de Orbsman |
| orbsman.specialBack | specialBack | Riposte de Orbsman |
| orbsman.super | super | Finale de Orbsman |
| orbsman.utility | utility | Récupération de Orbsman |
| ming.light | light | Coup léger de Ming |
| ming.heavy | heavy | Coup fort de Ming |
| ming.low | low | Coup bas de Ming |
| ming.throw | throw | Saisie de Ming |
| ming.special | special | Projectile de Ming |
| ming.specialDown | specialDown | Piège au sol de Ming |
| ming.specialForward | specialForward | Avancée de Ming |
| ming.specialBack | specialBack | Riposte de Ming |
| ming.super | super | Finale de Ming |
| ming.utility | utility | Récupération de Ming |
| marthamildenhall.light | light | Coup léger de Martha Mildenhall |
| marthamildenhall.heavy | heavy | Coup fort de Martha Mildenhall |
| marthamildenhall.low | low | Coup bas de Martha Mildenhall |
| marthamildenhall.throw | throw | Saisie de Martha Mildenhall |
| marthamildenhall.special | special | Projectile de Martha Mildenhall |
| marthamildenhall.specialDown | specialDown | Piège au sol de Martha Mildenhall |
| marthamildenhall.specialForward | specialForward | Avancée de Martha Mildenhall |
| marthamildenhall.specialBack | specialBack | Riposte de Martha Mildenhall |
| marthamildenhall.super | super | Finale de Martha Mildenhall |
| marthamildenhall.utility | utility | Récupération de Martha Mildenhall |
| ghostly.light | light | Coup léger de Ghostly |
| ghostly.heavy | heavy | Coup fort de Ghostly |
| ghostly.low | low | Coup bas de Ghostly |
| ghostly.throw | throw | Saisie de Ghostly |
| ghostly.special | special | Projectile de Ghostly |
| ghostly.specialDown | specialDown | Piège au sol de Ghostly |
| ghostly.specialForward | specialForward | Avancée de Ghostly |
| ghostly.specialBack | specialBack | Riposte de Ghostly |
| ghostly.super | super | Finale de Ghostly |
| ghostly.utility | utility | Récupération de Ghostly |
| angel.light | light | Coup léger de Angel |
| angel.heavy | heavy | Coup fort de Angel |
| angel.low | low | Coup bas de Angel |
| angel.throw | throw | Saisie de Angel |
| angel.special | special | Projectile de Angel |
| angel.specialDown | specialDown | Piège au sol de Angel |
| angel.specialForward | specialForward | Avancée de Angel |
| angel.specialBack | specialBack | Riposte de Angel |
| angel.super | super | Finale de Angel |
| angel.utility | utility | Récupération de Angel |
| disappearingguy.light | light | Coup léger de Disappearing Guy |
| disappearingguy.heavy | heavy | Coup fort de Disappearing Guy |
| disappearingguy.low | low | Coup bas de Disappearing Guy |
| disappearingguy.throw | throw | Saisie de Disappearing Guy |
| disappearingguy.special | special | Projectile de Disappearing Guy |
| disappearingguy.specialDown | specialDown | Piège au sol de Disappearing Guy |
| disappearingguy.specialForward | specialForward | Avancée de Disappearing Guy |
| disappearingguy.specialBack | specialBack | Riposte de Disappearing Guy |
| disappearingguy.super | super | Finale de Disappearing Guy |
| disappearingguy.utility | utility | Récupération de Disappearing Guy |
| committeemember.light | light | Coup léger de Committee Member |
| committeemember.heavy | heavy | Coup fort de Committee Member |
| committeemember.low | low | Coup bas de Committee Member |
| committeemember.throw | throw | Saisie de Committee Member |
| committeemember.special | special | Projectile de Committee Member |
| committeemember.specialDown | specialDown | Piège au sol de Committee Member |
| committeemember.specialForward | specialForward | Avancée de Committee Member |
| committeemember.specialBack | specialBack | Riposte de Committee Member |
| committeemember.super | super | Finale de Committee Member |
| committeemember.utility | utility | Récupération de Committee Member |
| shrimpnpc.light | light | Coup léger de Shrimp NPC |
| shrimpnpc.heavy | heavy | Coup fort de Shrimp NPC |
| shrimpnpc.low | low | Coup bas de Shrimp NPC |
| shrimpnpc.throw | throw | Saisie de Shrimp NPC |
| shrimpnpc.special | special | Projectile de Shrimp NPC |
| shrimpnpc.specialDown | specialDown | Piège au sol de Shrimp NPC |
| shrimpnpc.specialForward | specialForward | Avancée de Shrimp NPC |
| shrimpnpc.specialBack | specialBack | Riposte de Shrimp NPC |
| shrimpnpc.super | super | Finale de Shrimp NPC |
| shrimpnpc.utility | utility | Récupération de Shrimp NPC |
| chineseroomnpc.light | light | Coup léger de Chinese Room NPC |
| chineseroomnpc.heavy | heavy | Coup fort de Chinese Room NPC |
| chineseroomnpc.low | low | Coup bas de Chinese Room NPC |
| chineseroomnpc.throw | throw | Saisie de Chinese Room NPC |
| chineseroomnpc.special | special | Projectile de Chinese Room NPC |
| chineseroomnpc.specialDown | specialDown | Piège au sol de Chinese Room NPC |
| chineseroomnpc.specialForward | specialForward | Avancée de Chinese Room NPC |
| chineseroomnpc.specialBack | specialBack | Riposte de Chinese Room NPC |
| chineseroomnpc.super | super | Finale de Chinese Room NPC |
| chineseroomnpc.utility | utility | Récupération de Chinese Room NPC |
| blueai.light | light | Coup léger de Blue AI |
| blueai.heavy | heavy | Coup fort de Blue AI |
| blueai.low | low | Coup bas de Blue AI |
| blueai.throw | throw | Saisie de Blue AI |
| blueai.special | special | Projectile de Blue AI |
| blueai.specialDown | specialDown | Piège au sol de Blue AI |
| blueai.specialForward | specialForward | Avancée de Blue AI |
| blueai.specialBack | specialBack | Riposte de Blue AI |
| blueai.super | super | Finale de Blue AI |
| blueai.utility | utility | Récupération de Blue AI |
| cookiebutterfly.light | light | Coup léger de Cookie Butterfly |
| cookiebutterfly.heavy | heavy | Coup fort de Cookie Butterfly |
| cookiebutterfly.low | low | Coup bas de Cookie Butterfly |
| cookiebutterfly.throw | throw | Saisie de Cookie Butterfly |
| cookiebutterfly.special | special | Projectile de Cookie Butterfly |
| cookiebutterfly.specialDown | specialDown | Piège au sol de Cookie Butterfly |
| cookiebutterfly.specialForward | specialForward | Avancée de Cookie Butterfly |
| cookiebutterfly.specialBack | specialBack | Riposte de Cookie Butterfly |
| cookiebutterfly.super | super | Finale de Cookie Butterfly |
| cookiebutterfly.utility | utility | Récupération de Cookie Butterfly |
| gummyelephant.light | light | Coup léger de Gummy Elephant |
| gummyelephant.heavy | heavy | Coup fort de Gummy Elephant |
| gummyelephant.low | low | Coup bas de Gummy Elephant |
| gummyelephant.throw | throw | Saisie de Gummy Elephant |
| gummyelephant.special | special | Projectile de Gummy Elephant |
| gummyelephant.specialDown | specialDown | Piège au sol de Gummy Elephant |
| gummyelephant.specialForward | specialForward | Avancée de Gummy Elephant |
| gummyelephant.specialBack | specialBack | Riposte de Gummy Elephant |
| gummyelephant.super | super | Finale de Gummy Elephant |
| gummyelephant.utility | utility | Récupération de Gummy Elephant |
| giantcentipede.light | light | Coup léger de Giant Centipede |
| giantcentipede.heavy | heavy | Coup fort de Giant Centipede |
| giantcentipede.low | low | Coup bas de Giant Centipede |
| giantcentipede.throw | throw | Saisie de Giant Centipede |
| giantcentipede.special | special | Projectile de Giant Centipede |
| giantcentipede.specialDown | specialDown | Piège au sol de Giant Centipede |
| giantcentipede.specialForward | specialForward | Avancée de Giant Centipede |
| giantcentipede.specialBack | specialBack | Riposte de Giant Centipede |
| giantcentipede.super | super | Finale de Giant Centipede |
| giantcentipede.utility | utility | Récupération de Giant Centipede |
| spudsycustomer.light | light | Coup léger de Spudsy Customer |
| spudsycustomer.heavy | heavy | Coup fort de Spudsy Customer |
| spudsycustomer.low | low | Coup bas de Spudsy Customer |
| spudsycustomer.throw | throw | Saisie de Spudsy Customer |
| spudsycustomer.special | special | Projectile de Spudsy Customer |
| spudsycustomer.specialDown | specialDown | Piège au sol de Spudsy Customer |
| spudsycustomer.specialForward | specialForward | Avancée de Spudsy Customer |
| spudsycustomer.specialBack | specialBack | Riposte de Spudsy Customer |
| spudsycustomer.super | super | Finale de Spudsy Customer |
| spudsycustomer.utility | utility | Récupération de Spudsy Customer |
| candyguardcyan.light | light | Coup léger de Candy Guard Cyan |
| candyguardcyan.heavy | heavy | Coup fort de Candy Guard Cyan |
| candyguardcyan.low | low | Coup bas de Candy Guard Cyan |
| candyguardcyan.throw | throw | Saisie de Candy Guard Cyan |
| candyguardcyan.special | special | Projectile de Candy Guard Cyan |
| candyguardcyan.specialDown | specialDown | Piège au sol de Candy Guard Cyan |
| candyguardcyan.specialForward | specialForward | Avancée de Candy Guard Cyan |
| candyguardcyan.specialBack | specialBack | Riposte de Candy Guard Cyan |
| candyguardcyan.super | super | Finale de Candy Guard Cyan |
| candyguardcyan.utility | utility | Récupération de Candy Guard Cyan |
| candyguardblue.light | light | Coup léger de Candy Guard Blue |
| candyguardblue.heavy | heavy | Coup fort de Candy Guard Blue |
| candyguardblue.low | low | Coup bas de Candy Guard Blue |
| candyguardblue.throw | throw | Saisie de Candy Guard Blue |
| candyguardblue.special | special | Projectile de Candy Guard Blue |
| candyguardblue.specialDown | specialDown | Piège au sol de Candy Guard Blue |
| candyguardblue.specialForward | specialForward | Avancée de Candy Guard Blue |
| candyguardblue.specialBack | specialBack | Riposte de Candy Guard Blue |
| candyguardblue.super | super | Finale de Candy Guard Blue |
| candyguardblue.utility | utility | Récupération de Candy Guard Blue |
| candyguardpurple.light | light | Coup léger de Candy Guard Violet |
| candyguardpurple.heavy | heavy | Coup fort de Candy Guard Violet |
| candyguardpurple.low | low | Coup bas de Candy Guard Violet |
| candyguardpurple.throw | throw | Saisie de Candy Guard Violet |
| candyguardpurple.special | special | Projectile de Candy Guard Violet |
| candyguardpurple.specialDown | specialDown | Piège au sol de Candy Guard Violet |
| candyguardpurple.specialForward | specialForward | Avancée de Candy Guard Violet |
| candyguardpurple.specialBack | specialBack | Riposte de Candy Guard Violet |
| candyguardpurple.super | super | Finale de Candy Guard Violet |
| candyguardpurple.utility | utility | Récupération de Candy Guard Violet |
| gummyworm.light | light | Coup léger de Gummy Worm |
| gummyworm.heavy | heavy | Coup fort de Gummy Worm |
| gummyworm.low | low | Coup bas de Gummy Worm |
| gummyworm.throw | throw | Saisie de Gummy Worm |
| gummyworm.special | special | Projectile de Gummy Worm |
| gummyworm.specialDown | specialDown | Piège au sol de Gummy Worm |
| gummyworm.specialForward | specialForward | Avancée de Gummy Worm |
| gummyworm.specialBack | specialBack | Riposte de Gummy Worm |
| gummyworm.super | super | Finale de Gummy Worm |
| gummyworm.utility | utility | Récupération de Gummy Worm |
| barrelmonkey.light | light | Coup léger de Barrel Monkey |
| barrelmonkey.heavy | heavy | Coup fort de Barrel Monkey |
| barrelmonkey.low | low | Coup bas de Barrel Monkey |
| barrelmonkey.throw | throw | Saisie de Barrel Monkey |
| barrelmonkey.special | special | Projectile de Barrel Monkey |
| barrelmonkey.specialDown | specialDown | Piège au sol de Barrel Monkey |
| barrelmonkey.specialForward | specialForward | Avancée de Barrel Monkey |
| barrelmonkey.specialBack | specialBack | Riposte de Barrel Monkey |
| barrelmonkey.super | super | Finale de Barrel Monkey |
| barrelmonkey.utility | utility | Récupération de Barrel Monkey |
| jeffery.light | light | Coup léger de Jeffery |
| jeffery.heavy | heavy | Coup fort de Jeffery |
| jeffery.low | low | Coup bas de Jeffery |
| jeffery.throw | throw | Saisie de Jeffery |
| jeffery.special | special | Projectile de Jeffery |
| jeffery.specialDown | specialDown | Piège au sol de Jeffery |
| jeffery.specialForward | specialForward | Avancée de Jeffery |
| jeffery.specialBack | specialBack | Riposte de Jeffery |
| jeffery.super | super | Finale de Jeffery |
| jeffery.utility | utility | Récupération de Jeffery |
| mildenhallsouls.light | light | Coup léger de Mildenhall Souls |
| mildenhallsouls.heavy | heavy | Coup fort de Mildenhall Souls |
| mildenhallsouls.low | low | Coup bas de Mildenhall Souls |
| mildenhallsouls.throw | throw | Saisie de Mildenhall Souls |
| mildenhallsouls.special | special | Projectile de Mildenhall Souls |
| mildenhallsouls.specialDown | specialDown | Piège au sol de Mildenhall Souls |
| mildenhallsouls.specialForward | specialForward | Avancée de Mildenhall Souls |
| mildenhallsouls.specialBack | specialBack | Riposte de Mildenhall Souls |
| mildenhallsouls.super | super | Finale de Mildenhall Souls |
| mildenhallsouls.utility | utility | Récupération de Mildenhall Souls |
| redmannequin.light | light | Coup léger de Red Mannequin |
| redmannequin.heavy | heavy | Coup fort de Red Mannequin |
| redmannequin.low | low | Coup bas de Red Mannequin |
| redmannequin.throw | throw | Saisie de Red Mannequin |
| redmannequin.special | special | Projectile de Red Mannequin |
| redmannequin.specialDown | specialDown | Piège au sol de Red Mannequin |
| redmannequin.specialForward | specialForward | Avancée de Red Mannequin |
| redmannequin.specialBack | specialBack | Riposte de Red Mannequin |
| redmannequin.super | super | Finale de Red Mannequin |
| redmannequin.utility | utility | Récupération de Red Mannequin |
| orangemannequin.light | light | Coup léger de Orange Mannequin |
| orangemannequin.heavy | heavy | Coup fort de Orange Mannequin |
| orangemannequin.low | low | Coup bas de Orange Mannequin |
| orangemannequin.throw | throw | Saisie de Orange Mannequin |
| orangemannequin.special | special | Projectile de Orange Mannequin |
| orangemannequin.specialDown | specialDown | Piège au sol de Orange Mannequin |
| orangemannequin.specialForward | specialForward | Avancée de Orange Mannequin |
| orangemannequin.specialBack | specialBack | Riposte de Orange Mannequin |
| orangemannequin.super | super | Finale de Orange Mannequin |
| orangemannequin.utility | utility | Récupération de Orange Mannequin |
| yellowmannequin.light | light | Coup léger de Yellow Mannequin |
| yellowmannequin.heavy | heavy | Coup fort de Yellow Mannequin |
| yellowmannequin.low | low | Coup bas de Yellow Mannequin |
| yellowmannequin.throw | throw | Saisie de Yellow Mannequin |
| yellowmannequin.special | special | Projectile de Yellow Mannequin |
| yellowmannequin.specialDown | specialDown | Piège au sol de Yellow Mannequin |
| yellowmannequin.specialForward | specialForward | Avancée de Yellow Mannequin |
| yellowmannequin.specialBack | specialBack | Riposte de Yellow Mannequin |
| yellowmannequin.super | super | Finale de Yellow Mannequin |
| yellowmannequin.utility | utility | Récupération de Yellow Mannequin |
| magentamannequin.light | light | Coup léger de Magenta Mannequin |
| magentamannequin.heavy | heavy | Coup fort de Magenta Mannequin |
| magentamannequin.low | low | Coup bas de Magenta Mannequin |
| magentamannequin.throw | throw | Saisie de Magenta Mannequin |
| magentamannequin.special | special | Projectile de Magenta Mannequin |
| magentamannequin.specialDown | specialDown | Piège au sol de Magenta Mannequin |
| magentamannequin.specialForward | specialForward | Avancée de Magenta Mannequin |
| magentamannequin.specialBack | specialBack | Riposte de Magenta Mannequin |
| magentamannequin.super | super | Finale de Magenta Mannequin |
| magentamannequin.utility | utility | Récupération de Magenta Mannequin |

## Abstractions (10 × 10)
| ID | Slot | Nom |
|---|---|---|
| cellarabstraction.light | light | Griffe du cellier |
| cellarabstraction.heavy | heavy | Masse des regards |
| cellarabstraction.low | low | Racines d’erreur |
| cellarabstraction.throw | throw | Étreinte du seuil |
| cellarabstraction.special | special | Œil détaché |
| cellarabstraction.specialDown | specialDown | Tache du cellier |
| cellarabstraction.specialForward | specialForward | Avancée des regards |
| cellarabstraction.specialBack | specialBack | Ancrage obscur |
| cellarabstraction.super | super | Le cercle se referme |
| cellarabstraction.utility | utility | Rassembler le signal |
| aquaticabstraction.light | light | Griffe de surface |
| aquaticabstraction.heavy | heavy | Vague noire |
| aquaticabstraction.low | low | Ressac rampant |
| aquaticabstraction.throw | throw | Étreinte du courant |
| aquaticabstraction.special | special | Écume d’erreur |
| aquaticabstraction.specialDown | specialDown | Flaque irisée |
| aquaticabstraction.specialForward | specialForward | Marée de travers |
| aquaticabstraction.specialBack | specialBack | Retrait du ressac |
| aquaticabstraction.super | super | Déferlante numérique |
| aquaticabstraction.utility | utility | Ralentir le courant |
| abstractedjax.light | light | Griffe oblique |
| abstractedjax.heavy | heavy | Sommet disloqué |
| abstractedjax.low | low | Angle rasant |
| abstractedjax.throw | throw | Contact sans voix |
| abstractedjax.special | special | Fragment du contour |
| abstractedjax.specialDown | specialDown | Trace sans rire |
| abstractedjax.specialForward | specialForward | Percée dissonante |
| abstractedjax.specialBack | specialBack | Repli du contour |
| abstractedjax.super | super | Silence en éclats |
| abstractedjax.utility | utility | Retenir le signal |
| abstractedqueenie.light | light | Griffe de la veille |
| abstractedqueenie.heavy | heavy | Couronne d’angles |
| abstractedqueenie.low | low | Bordure d’ombre |
| abstractedqueenie.throw | throw | Étreinte des pointes |
| abstractedqueenie.special | special | Éclat de veille |
| abstractedqueenie.specialDown | specialDown | Repère dans le noir |
| abstractedqueenie.specialForward | specialForward | Pas du seuil |
| abstractedqueenie.specialBack | specialBack | Veille immobile |
| abstractedqueenie.super | super | La dernière veille |
| abstractedqueenie.utility | utility | Calmer le signal |
| abstractedribbit.light | light | Griffe du rebond |
| abstractedribbit.heavy | heavy | Angle de rupture |
| abstractedribbit.low | low | Appui glissant |
| abstractedribbit.throw | throw | Prise du contour |
| abstractedribbit.special | special | Éclat du rebond |
| abstractedribbit.specialDown | specialDown | Empreinte brisée |
| abstractedribbit.specialForward | specialForward | Bond de traverse |
| abstractedribbit.specialBack | specialBack | Recul du seuil |
| abstractedribbit.super | super | Dernier rebond |
| abstractedribbit.utility | utility | Fixer les appuis |
| originalabstractedpomni.light | light | Griffe du détour |
| originalabstractedpomni.heavy | heavy | Arche fracturée |
| originalabstractedpomni.low | low | Passage rasant |
| originalabstractedpomni.throw | throw | Nœud du labyrinthe |
| originalabstractedpomni.special | special | Éclat de la fausse porte |
| originalabstractedpomni.specialDown | specialDown | Seuil fracturé |
| originalabstractedpomni.specialForward | specialForward | Détour fulgurant |
| originalabstractedpomni.specialBack | specialBack | Pas hors du cadre |
| originalabstractedpomni.super | super | Le labyrinthe se replie |
| originalabstractedpomni.utility | utility | Retrouver un repère |
| originalabstractedragatha.light | light | Fil tranchant |
| originalabstractedragatha.heavy | heavy | Pelote disloquée |
| originalabstractedragatha.low | low | Couture rampante |
| originalabstractedragatha.throw | throw | Nœud de tissu noir |
| originalabstractedragatha.special | special | Aiguille de signal |
| originalabstractedragatha.specialDown | specialDown | Point d’arrêt |
| originalabstractedragatha.specialForward | specialForward | Ourlet de traverse |
| originalabstractedragatha.specialBack | specialBack | Découdre la distance |
| originalabstractedragatha.super | super | La grande couture |
| originalabstractedragatha.utility | utility | Retendre le fil |
| originalabstractedgangle.light | light | Ruban en biseau |
| originalabstractedgangle.heavy | heavy | Boucle d’erreur |
| originalabstractedgangle.low | low | Lanière rasante |
| originalabstractedgangle.throw | throw | Nœud sans masque |
| originalabstractedgangle.special | special | Ruban détaché |
| originalabstractedgangle.specialDown | specialDown | Boucle au sol |
| originalabstractedgangle.specialForward | specialForward | Déroulé d’ombre |
| originalabstractedgangle.specialBack | specialBack | Contre de la boucle |
| originalabstractedgangle.super | super | Rideau dissonant |
| originalabstractedgangle.utility | utility | Rassembler les rubans |
| originalabstractedkinger.light | light | Angle du bastion |
| originalabstractedkinger.heavy | heavy | Tour des regards |
| originalabstractedkinger.low | low | Base rampante |
| originalabstractedkinger.throw | throw | Prise du rempart |
| originalabstractedkinger.special | special | Éclat du bastion |
| originalabstractedkinger.specialDown | specialDown | Case d’ombre |
| originalabstractedkinger.specialForward | specialForward | Avancée du rempart |
| originalabstractedkinger.specialBack | specialBack | Bastion fermé |
| originalabstractedkinger.super | super | L’échiquier sans roi |
| originalabstractedkinger.utility | utility | Rallumer un repère |
| originalabstractedzooble.light | light | Éclat asymétrique |
| originalabstractedzooble.heavy | heavy | Assemblage rompu |
| originalabstractedzooble.low | low | Pièce rasante |
| originalabstractedzooble.throw | throw | Prise hors registre |
| originalabstractedzooble.special | special | Fragment dissident |
| originalabstractedzooble.specialDown | specialDown | Pièce oubliée |
| originalabstractedzooble.specialForward | specialForward | Angle de traverse |
| originalabstractedzooble.specialBack | specialBack | Reprise des angles |
| originalabstractedzooble.super | super | Assemblage impossible |
| originalabstractedzooble.utility | utility | Stabiliser les fragments |

## Invités (46 × 10)
| ID | Slot | Kit |
|---|---|---|
| mannequin.light | light | Coup léger — exhibition |
| mannequin.heavy | heavy | Coup fort — exhibition |
| mannequin.low | low | Coup bas — exhibition |
| mannequin.throw | throw | Saisie — exhibition |
| mannequin.special | special | Projectile — exhibition |
| mannequin.specialDown | specialDown | Piège au sol — exhibition |
| mannequin.specialForward | specialForward | Avancée — exhibition |
| mannequin.specialBack | specialBack | Riposte — exhibition |
| mannequin.super | super | Finale — exhibition |
| mannequin.utility | utility | Récupération — exhibition |
| additionalvoices.light | light | Coup léger — exhibition |
| additionalvoices.heavy | heavy | Coup fort — exhibition |
| additionalvoices.low | low | Coup bas — exhibition |
| additionalvoices.throw | throw | Saisie — exhibition |
| additionalvoices.special | special | Projectile — exhibition |
| additionalvoices.specialDown | specialDown | Piège au sol — exhibition |
| additionalvoices.specialForward | specialForward | Avancée — exhibition |
| additionalvoices.specialBack | specialBack | Riposte — exhibition |
| additionalvoices.super | super | Finale — exhibition |
| additionalvoices.utility | utility | Récupération — exhibition |
| stupidburgermannequin.light | light | Coup léger — exhibition |
| stupidburgermannequin.heavy | heavy | Coup fort — exhibition |
| stupidburgermannequin.low | low | Coup bas — exhibition |
| stupidburgermannequin.throw | throw | Saisie — exhibition |
| stupidburgermannequin.special | special | Projectile — exhibition |
| stupidburgermannequin.specialDown | specialDown | Piège au sol — exhibition |
| stupidburgermannequin.specialForward | specialForward | Avancée — exhibition |
| stupidburgermannequin.specialBack | specialBack | Riposte — exhibition |
| stupidburgermannequin.super | super | Finale — exhibition |
| stupidburgermannequin.utility | utility | Récupération — exhibition |
| cerealmannequin.light | light | Coup léger — exhibition |
| cerealmannequin.heavy | heavy | Coup fort — exhibition |
| cerealmannequin.low | low | Coup bas — exhibition |
| cerealmannequin.throw | throw | Saisie — exhibition |
| cerealmannequin.special | special | Projectile — exhibition |
| cerealmannequin.specialDown | specialDown | Piège au sol — exhibition |
| cerealmannequin.specialForward | specialForward | Avancée — exhibition |
| cerealmannequin.specialBack | specialBack | Riposte — exhibition |
| cerealmannequin.super | super | Finale — exhibition |
| cerealmannequin.utility | utility | Récupération — exhibition |
| peekingmannequin.light | light | Coup léger — exhibition |
| peekingmannequin.heavy | heavy | Coup fort — exhibition |
| peekingmannequin.low | low | Coup bas — exhibition |
| peekingmannequin.throw | throw | Saisie — exhibition |
| peekingmannequin.special | special | Projectile — exhibition |
| peekingmannequin.specialDown | specialDown | Piège au sol — exhibition |
| peekingmannequin.specialForward | specialForward | Avancée — exhibition |
| peekingmannequin.specialBack | specialBack | Riposte — exhibition |
| peekingmannequin.super | super | Finale — exhibition |
| peekingmannequin.utility | utility | Récupération — exhibition |
| bonepastor.light | light | Coup léger — exhibition |
| bonepastor.heavy | heavy | Coup fort — exhibition |
| bonepastor.low | low | Coup bas — exhibition |
| bonepastor.throw | throw | Saisie — exhibition |
| bonepastor.special | special | Projectile — exhibition |
| bonepastor.specialDown | specialDown | Piège au sol — exhibition |
| bonepastor.specialForward | specialForward | Avancée — exhibition |
| bonepastor.specialBack | specialBack | Riposte — exhibition |
| bonepastor.super | super | Finale — exhibition |
| bonepastor.utility | utility | Récupération — exhibition |
| abigailbrooks.light | light | Coup léger — exhibition |
| abigailbrooks.heavy | heavy | Coup fort — exhibition |
| abigailbrooks.low | low | Coup bas — exhibition |
| abigailbrooks.throw | throw | Saisie — exhibition |
| abigailbrooks.special | special | Projectile — exhibition |
| abigailbrooks.specialDown | specialDown | Piège au sol — exhibition |
| abigailbrooks.specialForward | specialForward | Avancée — exhibition |
| abigailbrooks.specialBack | specialBack | Riposte — exhibition |
| abigailbrooks.super | super | Finale — exhibition |
| abigailbrooks.utility | utility | Récupération — exhibition |
| suzieackerman.light | light | Coup léger — exhibition |
| suzieackerman.heavy | heavy | Coup fort — exhibition |
| suzieackerman.low | low | Coup bas — exhibition |
| suzieackerman.throw | throw | Saisie — exhibition |
| suzieackerman.special | special | Projectile — exhibition |
| suzieackerman.specialDown | specialDown | Piège au sol — exhibition |
| suzieackerman.specialForward | specialForward | Avancée — exhibition |
| suzieackerman.specialBack | specialBack | Riposte — exhibition |
| suzieackerman.super | super | Finale — exhibition |
| suzieackerman.utility | utility | Récupération — exhibition |
| zoeyraghavan.light | light | Coup léger — exhibition |
| zoeyraghavan.heavy | heavy | Coup fort — exhibition |
| zoeyraghavan.low | low | Coup bas — exhibition |
| zoeyraghavan.throw | throw | Saisie — exhibition |
| zoeyraghavan.special | special | Projectile — exhibition |
| zoeyraghavan.specialDown | specialDown | Piège au sol — exhibition |
| zoeyraghavan.specialForward | specialForward | Avancée — exhibition |
| zoeyraghavan.specialBack | specialBack | Riposte — exhibition |
| zoeyraghavan.super | super | Finale — exhibition |
| zoeyraghavan.utility | utility | Récupération — exhibition |
| rileyverselis.light | light | Coup léger — exhibition |
| rileyverselis.heavy | heavy | Coup fort — exhibition |
| rileyverselis.low | low | Coup bas — exhibition |
| rileyverselis.throw | throw | Saisie — exhibition |
| rileyverselis.special | special | Projectile — exhibition |
| rileyverselis.specialDown | specialDown | Piège au sol — exhibition |
| rileyverselis.specialForward | specialForward | Avancée — exhibition |
| rileyverselis.specialBack | specialBack | Riposte — exhibition |
| rileyverselis.super | super | Finale — exhibition |
| rileyverselis.utility | utility | Récupération — exhibition |
| grantbest.light | light | Coup léger — exhibition |
| grantbest.heavy | heavy | Coup fort — exhibition |
| grantbest.low | low | Coup bas — exhibition |
| grantbest.throw | throw | Saisie — exhibition |
| grantbest.special | special | Projectile — exhibition |
| grantbest.specialDown | specialDown | Piège au sol — exhibition |
| grantbest.specialForward | specialForward | Avancée — exhibition |
| grantbest.specialBack | specialBack | Riposte — exhibition |
| grantbest.super | super | Finale — exhibition |
| grantbest.utility | utility | Récupération — exhibition |
| leeroymateo.light | light | Coup léger — exhibition |
| leeroymateo.heavy | heavy | Coup fort — exhibition |
| leeroymateo.low | low | Coup bas — exhibition |
| leeroymateo.throw | throw | Saisie — exhibition |
| leeroymateo.special | special | Projectile — exhibition |
| leeroymateo.specialDown | specialDown | Piège au sol — exhibition |
| leeroymateo.specialForward | specialForward | Avancée — exhibition |
| leeroymateo.specialBack | specialBack | Riposte — exhibition |
| leeroymateo.super | super | Finale — exhibition |
| leeroymateo.utility | utility | Récupération — exhibition |
| jaxfather.light | light | Coup léger — exhibition |
| jaxfather.heavy | heavy | Coup fort — exhibition |
| jaxfather.low | low | Coup bas — exhibition |
| jaxfather.throw | throw | Saisie — exhibition |
| jaxfather.special | special | Projectile — exhibition |
| jaxfather.specialDown | specialDown | Piège au sol — exhibition |
| jaxfather.specialForward | specialForward | Avancée — exhibition |
| jaxfather.specialBack | specialBack | Riposte — exhibition |
| jaxfather.super | super | Finale — exhibition |
| jaxfather.utility | utility | Récupération — exhibition |
| jaxmother.light | light | Coup léger — exhibition |
| jaxmother.heavy | heavy | Coup fort — exhibition |
| jaxmother.low | low | Coup bas — exhibition |
| jaxmother.throw | throw | Saisie — exhibition |
| jaxmother.special | special | Projectile — exhibition |
| jaxmother.specialDown | specialDown | Piège au sol — exhibition |
| jaxmother.specialForward | specialForward | Avancée — exhibition |
| jaxmother.specialBack | specialBack | Riposte — exhibition |
| jaxmother.super | super | Finale — exhibition |
| jaxmother.utility | utility | Récupération — exhibition |
| evilpomni.light | light | Coup léger — exhibition |
| evilpomni.heavy | heavy | Coup fort — exhibition |
| evilpomni.low | low | Coup bas — exhibition |
| evilpomni.throw | throw | Saisie — exhibition |
| evilpomni.special | special | Projectile — exhibition |
| evilpomni.specialDown | specialDown | Piège au sol — exhibition |
| evilpomni.specialForward | specialForward | Avancée — exhibition |
| evilpomni.specialBack | specialBack | Riposte — exhibition |
| evilpomni.super | super | Finale — exhibition |
| evilpomni.utility | utility | Récupération — exhibition |
| eviljax.light | light | Coup léger — exhibition |
| eviljax.heavy | heavy | Coup fort — exhibition |
| eviljax.low | low | Coup bas — exhibition |
| eviljax.throw | throw | Saisie — exhibition |
| eviljax.special | special | Projectile — exhibition |
| eviljax.specialDown | specialDown | Piège au sol — exhibition |
| eviljax.specialForward | specialForward | Avancée — exhibition |
| eviljax.specialBack | specialBack | Riposte — exhibition |
| eviljax.super | super | Finale — exhibition |
| eviljax.utility | utility | Récupération — exhibition |
| evilragatha.light | light | Coup léger — exhibition |
| evilragatha.heavy | heavy | Coup fort — exhibition |
| evilragatha.low | low | Coup bas — exhibition |
| evilragatha.throw | throw | Saisie — exhibition |
| evilragatha.special | special | Projectile — exhibition |
| evilragatha.specialDown | specialDown | Piège au sol — exhibition |
| evilragatha.specialForward | specialForward | Avancée — exhibition |
| evilragatha.specialBack | specialBack | Riposte — exhibition |
| evilragatha.super | super | Finale — exhibition |
| evilragatha.utility | utility | Récupération — exhibition |
| evilkinger.light | light | Coup léger — exhibition |
| evilkinger.heavy | heavy | Coup fort — exhibition |
| evilkinger.low | low | Coup bas — exhibition |
| evilkinger.throw | throw | Saisie — exhibition |
| evilkinger.special | special | Projectile — exhibition |
| evilkinger.specialDown | specialDown | Piège au sol — exhibition |
| evilkinger.specialForward | specialForward | Avancée — exhibition |
| evilkinger.specialBack | specialBack | Riposte — exhibition |
| evilkinger.super | super | Finale — exhibition |
| evilkinger.utility | utility | Récupération — exhibition |
| evilzooble.light | light | Coup léger — exhibition |
| evilzooble.heavy | heavy | Coup fort — exhibition |
| evilzooble.low | low | Coup bas — exhibition |
| evilzooble.throw | throw | Saisie — exhibition |
| evilzooble.special | special | Projectile — exhibition |
| evilzooble.specialDown | specialDown | Piège au sol — exhibition |
| evilzooble.specialForward | specialForward | Avancée — exhibition |
| evilzooble.specialBack | specialBack | Riposte — exhibition |
| evilzooble.super | super | Finale — exhibition |
| evilzooble.utility | utility | Récupération — exhibition |
| evilorbsman.light | light | Coup léger — exhibition |
| evilorbsman.heavy | heavy | Coup fort — exhibition |
| evilorbsman.low | low | Coup bas — exhibition |
| evilorbsman.throw | throw | Saisie — exhibition |
| evilorbsman.special | special | Projectile — exhibition |
| evilorbsman.specialDown | specialDown | Piège au sol — exhibition |
| evilorbsman.specialForward | specialForward | Avancée — exhibition |
| evilorbsman.specialBack | specialBack | Riposte — exhibition |
| evilorbsman.super | super | Finale — exhibition |
| evilorbsman.utility | utility | Récupération — exhibition |
| jaxmindviolent.light | light | Coup léger — exhibition |
| jaxmindviolent.heavy | heavy | Coup fort — exhibition |
| jaxmindviolent.low | low | Coup bas — exhibition |
| jaxmindviolent.throw | throw | Saisie — exhibition |
| jaxmindviolent.special | special | Projectile — exhibition |
| jaxmindviolent.specialDown | specialDown | Piège au sol — exhibition |
| jaxmindviolent.specialForward | specialForward | Avancée — exhibition |
| jaxmindviolent.specialBack | specialBack | Riposte — exhibition |
| jaxmindviolent.super | super | Finale — exhibition |
| jaxmindviolent.utility | utility | Récupération — exhibition |
| jaxmindcomic.light | light | Coup léger — exhibition |
| jaxmindcomic.heavy | heavy | Coup fort — exhibition |
| jaxmindcomic.low | low | Coup bas — exhibition |
| jaxmindcomic.throw | throw | Saisie — exhibition |
| jaxmindcomic.special | special | Projectile — exhibition |
| jaxmindcomic.specialDown | specialDown | Piège au sol — exhibition |
| jaxmindcomic.specialForward | specialForward | Avancée — exhibition |
| jaxmindcomic.specialBack | specialBack | Riposte — exhibition |
| jaxmindcomic.super | super | Finale — exhibition |
| jaxmindcomic.utility | utility | Récupération — exhibition |
| jaxmindtrapped.light | light | Coup léger — exhibition |
| jaxmindtrapped.heavy | heavy | Coup fort — exhibition |
| jaxmindtrapped.low | low | Coup bas — exhibition |
| jaxmindtrapped.throw | throw | Saisie — exhibition |
| jaxmindtrapped.special | special | Projectile — exhibition |
| jaxmindtrapped.specialDown | specialDown | Piège au sol — exhibition |
| jaxmindtrapped.specialForward | specialForward | Avancée — exhibition |
| jaxmindtrapped.specialBack | specialBack | Riposte — exhibition |
| jaxmindtrapped.super | super | Finale — exhibition |
| jaxmindtrapped.utility | utility | Récupération — exhibition |
| horrorghost.light | light | Coup léger — exhibition |
| horrorghost.heavy | heavy | Coup fort — exhibition |
| horrorghost.low | low | Coup bas — exhibition |
| horrorghost.throw | throw | Saisie — exhibition |
| horrorghost.special | special | Projectile — exhibition |
| horrorghost.specialDown | specialDown | Piège au sol — exhibition |
| horrorghost.specialForward | specialForward | Avancée — exhibition |
| horrorghost.specialBack | specialBack | Riposte — exhibition |
| horrorghost.super | super | Finale — exhibition |
| horrorghost.utility | utility | Récupération — exhibition |
| horrormonster.light | light | Coup léger — exhibition |
| horrormonster.heavy | heavy | Coup fort — exhibition |
| horrormonster.low | low | Coup bas — exhibition |
| horrormonster.throw | throw | Saisie — exhibition |
| horrormonster.special | special | Projectile — exhibition |
| horrormonster.specialDown | specialDown | Piège au sol — exhibition |
| horrormonster.specialForward | specialForward | Avancée — exhibition |
| horrormonster.specialBack | specialBack | Riposte — exhibition |
| horrormonster.super | super | Finale — exhibition |
| horrormonster.utility | utility | Récupération — exhibition |
| ragathamothershadow.light | light | Coup léger — exhibition |
| ragathamothershadow.heavy | heavy | Coup fort — exhibition |
| ragathamothershadow.low | low | Coup bas — exhibition |
| ragathamothershadow.throw | throw | Saisie — exhibition |
| ragathamothershadow.special | special | Projectile — exhibition |
| ragathamothershadow.specialDown | specialDown | Piège au sol — exhibition |
| ragathamothershadow.specialForward | specialForward | Avancée — exhibition |
| ragathamothershadow.specialBack | specialBack | Riposte — exhibition |
| ragathamothershadow.super | super | Finale — exhibition |
| ragathamothershadow.utility | utility | Récupération — exhibition |
| laughingshadows.light | light | Coup léger — exhibition |
| laughingshadows.heavy | heavy | Coup fort — exhibition |
| laughingshadows.low | low | Coup bas — exhibition |
| laughingshadows.throw | throw | Saisie — exhibition |
| laughingshadows.special | special | Projectile — exhibition |
| laughingshadows.specialDown | specialDown | Piège au sol — exhibition |
| laughingshadows.specialForward | specialForward | Avancée — exhibition |
| laughingshadows.specialBack | specialBack | Riposte — exhibition |
| laughingshadows.super | super | Finale — exhibition |
| laughingshadows.utility | utility | Récupération — exhibition |
| gloinkstar.light | light | Coup léger — exhibition |
| gloinkstar.heavy | heavy | Coup fort — exhibition |
| gloinkstar.low | low | Coup bas — exhibition |
| gloinkstar.throw | throw | Saisie — exhibition |
| gloinkstar.special | special | Projectile — exhibition |
| gloinkstar.specialDown | specialDown | Piège au sol — exhibition |
| gloinkstar.specialForward | specialForward | Avancée — exhibition |
| gloinkstar.specialBack | specialBack | Riposte — exhibition |
| gloinkstar.super | super | Finale — exhibition |
| gloinkstar.utility | utility | Récupération — exhibition |
| gloinkcube.light | light | Coup léger — exhibition |
| gloinkcube.heavy | heavy | Coup fort — exhibition |
| gloinkcube.low | low | Coup bas — exhibition |
| gloinkcube.throw | throw | Saisie — exhibition |
| gloinkcube.special | special | Projectile — exhibition |
| gloinkcube.specialDown | specialDown | Piège au sol — exhibition |
| gloinkcube.specialForward | specialForward | Avancée — exhibition |
| gloinkcube.specialBack | specialBack | Riposte — exhibition |
| gloinkcube.super | super | Finale — exhibition |
| gloinkcube.utility | utility | Récupération — exhibition |
| gloinkpyramid.light | light | Coup léger — exhibition |
| gloinkpyramid.heavy | heavy | Coup fort — exhibition |
| gloinkpyramid.low | low | Coup bas — exhibition |
| gloinkpyramid.throw | throw | Saisie — exhibition |
| gloinkpyramid.special | special | Projectile — exhibition |
| gloinkpyramid.specialDown | specialDown | Piège au sol — exhibition |
| gloinkpyramid.specialForward | specialForward | Avancée — exhibition |
| gloinkpyramid.specialBack | specialBack | Riposte — exhibition |
| gloinkpyramid.super | super | Finale — exhibition |
| gloinkpyramid.utility | utility | Récupération — exhibition |
| gloinkcrescent.light | light | Coup léger — exhibition |
| gloinkcrescent.heavy | heavy | Coup fort — exhibition |
| gloinkcrescent.low | low | Coup bas — exhibition |
| gloinkcrescent.throw | throw | Saisie — exhibition |
| gloinkcrescent.special | special | Projectile — exhibition |
| gloinkcrescent.specialDown | specialDown | Piège au sol — exhibition |
| gloinkcrescent.specialForward | specialForward | Avancée — exhibition |
| gloinkcrescent.specialBack | specialBack | Riposte — exhibition |
| gloinkcrescent.super | super | Finale — exhibition |
| gloinkcrescent.utility | utility | Récupération — exhibition |
| gloinkpin.light | light | Coup léger — exhibition |
| gloinkpin.heavy | heavy | Coup fort — exhibition |
| gloinkpin.low | low | Coup bas — exhibition |
| gloinkpin.throw | throw | Saisie — exhibition |
| gloinkpin.special | special | Projectile — exhibition |
| gloinkpin.specialDown | specialDown | Piège au sol — exhibition |
| gloinkpin.specialForward | specialForward | Avancée — exhibition |
| gloinkpin.specialBack | specialBack | Riposte — exhibition |
| gloinkpin.super | super | Finale — exhibition |
| gloinkpin.utility | utility | Récupération — exhibition |
| gloinkround.light | light | Coup léger — exhibition |
| gloinkround.heavy | heavy | Coup fort — exhibition |
| gloinkround.low | low | Coup bas — exhibition |
| gloinkround.throw | throw | Saisie — exhibition |
| gloinkround.special | special | Projectile — exhibition |
| gloinkround.specialDown | specialDown | Piège au sol — exhibition |
| gloinkround.specialForward | specialForward | Avancée — exhibition |
| gloinkround.specialBack | specialBack | Riposte — exhibition |
| gloinkround.super | super | Finale — exhibition |
| gloinkround.utility | utility | Récupération — exhibition |
| sun.light | light | Coup léger — exhibition |
| sun.heavy | heavy | Coup fort — exhibition |
| sun.low | low | Coup bas — exhibition |
| sun.throw | throw | Saisie — exhibition |
| sun.special | special | Projectile — exhibition |
| sun.specialDown | specialDown | Piège au sol — exhibition |
| sun.specialForward | specialForward | Avancée — exhibition |
| sun.specialBack | specialBack | Riposte — exhibition |
| sun.super | super | Finale — exhibition |
| sun.utility | utility | Récupération — exhibition |
| moon.light | light | Coup léger — exhibition |
| moon.heavy | heavy | Coup fort — exhibition |
| moon.low | low | Coup bas — exhibition |
| moon.throw | throw | Saisie — exhibition |
| moon.special | special | Projectile — exhibition |
| moon.specialDown | specialDown | Piège au sol — exhibition |
| moon.specialForward | specialForward | Avancée — exhibition |
| moon.specialBack | specialBack | Riposte — exhibition |
| moon.super | super | Finale — exhibition |
| moon.utility | utility | Récupération — exhibition |
| truthtellerfish.light | light | Coup léger — exhibition |
| truthtellerfish.heavy | heavy | Coup fort — exhibition |
| truthtellerfish.low | low | Coup bas — exhibition |
| truthtellerfish.throw | throw | Saisie — exhibition |
| truthtellerfish.special | special | Projectile — exhibition |
| truthtellerfish.specialDown | specialDown | Piège au sol — exhibition |
| truthtellerfish.specialForward | specialForward | Avancée — exhibition |
| truthtellerfish.specialBack | specialBack | Riposte — exhibition |
| truthtellerfish.super | super | Finale — exhibition |
| truthtellerfish.utility | utility | Récupération — exhibition |
| liarfish.light | light | Coup léger — exhibition |
| liarfish.heavy | heavy | Coup fort — exhibition |
| liarfish.low | low | Coup bas — exhibition |
| liarfish.throw | throw | Saisie — exhibition |
| liarfish.special | special | Projectile — exhibition |
| liarfish.specialDown | specialDown | Piège au sol — exhibition |
| liarfish.specialForward | specialForward | Avancée — exhibition |
| liarfish.specialBack | specialBack | Riposte — exhibition |
| liarfish.super | super | Finale — exhibition |
| liarfish.utility | utility | Récupération — exhibition |
| creditsfish.light | light | Coup léger — exhibition |
| creditsfish.heavy | heavy | Coup fort — exhibition |
| creditsfish.low | low | Coup bas — exhibition |
| creditsfish.throw | throw | Saisie — exhibition |
| creditsfish.special | special | Projectile — exhibition |
| creditsfish.specialDown | specialDown | Piège au sol — exhibition |
| creditsfish.specialForward | specialForward | Avancée — exhibition |
| creditsfish.specialBack | specialBack | Riposte — exhibition |
| creditsfish.super | super | Finale — exhibition |
| creditsfish.utility | utility | Récupération — exhibition |
| healingbutterfly.light | light | Coup léger — exhibition |
| healingbutterfly.heavy | heavy | Coup fort — exhibition |
| healingbutterfly.low | low | Coup bas — exhibition |
| healingbutterfly.throw | throw | Saisie — exhibition |
| healingbutterfly.special | special | Projectile — exhibition |
| healingbutterfly.specialDown | specialDown | Piège au sol — exhibition |
| healingbutterfly.specialForward | specialForward | Avancée — exhibition |
| healingbutterfly.specialBack | specialBack | Riposte — exhibition |
| healingbutterfly.super | super | Finale — exhibition |
| healingbutterfly.utility | utility | Récupération — exhibition |
| themachine.light | light | Coup léger — exhibition |
| themachine.heavy | heavy | Coup fort — exhibition |
| themachine.low | low | Coup bas — exhibition |
| themachine.throw | throw | Saisie — exhibition |
| themachine.special | special | Projectile — exhibition |
| themachine.specialDown | specialDown | Piège au sol — exhibition |
| themachine.specialForward | specialForward | Avancée — exhibition |
| themachine.specialBack | specialBack | Riposte — exhibition |
| themachine.super | super | Finale — exhibition |
| themachine.utility | utility | Récupération — exhibition |
| floatingworm.light | light | Coup léger — exhibition |
| floatingworm.heavy | heavy | Coup fort — exhibition |
| floatingworm.low | low | Coup bas — exhibition |
| floatingworm.throw | throw | Saisie — exhibition |
| floatingworm.special | special | Projectile — exhibition |
| floatingworm.specialDown | specialDown | Piège au sol — exhibition |
| floatingworm.specialForward | specialForward | Avancée — exhibition |
| floatingworm.specialBack | specialBack | Riposte — exhibition |
| floatingworm.super | super | Finale — exhibition |
| floatingworm.utility | utility | Récupération — exhibition |
| abigailfriendone.light | light | Coup léger — exhibition |
| abigailfriendone.heavy | heavy | Coup fort — exhibition |
| abigailfriendone.low | low | Coup bas — exhibition |
| abigailfriendone.throw | throw | Saisie — exhibition |
| abigailfriendone.special | special | Projectile — exhibition |
| abigailfriendone.specialDown | specialDown | Piège au sol — exhibition |
| abigailfriendone.specialForward | specialForward | Avancée — exhibition |
| abigailfriendone.specialBack | specialBack | Riposte — exhibition |
| abigailfriendone.super | super | Finale — exhibition |
| abigailfriendone.utility | utility | Récupération — exhibition |
| abigailfriendtwo.light | light | Coup léger — exhibition |
| abigailfriendtwo.heavy | heavy | Coup fort — exhibition |
| abigailfriendtwo.low | low | Coup bas — exhibition |
| abigailfriendtwo.throw | throw | Saisie — exhibition |
| abigailfriendtwo.special | special | Projectile — exhibition |
| abigailfriendtwo.specialDown | specialDown | Piège au sol — exhibition |
| abigailfriendtwo.specialForward | specialForward | Avancée — exhibition |
| abigailfriendtwo.specialBack | specialBack | Riposte — exhibition |
| abigailfriendtwo.super | super | Finale — exhibition |
| abigailfriendtwo.utility | utility | Récupération — exhibition |
| bestchildren.light | light | Coup léger — exhibition |
| bestchildren.heavy | heavy | Coup fort — exhibition |
| bestchildren.low | low | Coup bas — exhibition |
| bestchildren.throw | throw | Saisie — exhibition |
| bestchildren.special | special | Projectile — exhibition |
| bestchildren.specialDown | specialDown | Piège au sol — exhibition |
| bestchildren.specialForward | specialForward | Avancée — exhibition |
| bestchildren.specialBack | specialBack | Riposte — exhibition |
| bestchildren.super | super | Finale — exhibition |
| bestchildren.utility | utility | Récupération — exhibition |
| destinybest.light | light | Coup léger — exhibition |
| destinybest.heavy | heavy | Coup fort — exhibition |
| destinybest.low | low | Coup bas — exhibition |
| destinybest.throw | throw | Saisie — exhibition |
| destinybest.special | special | Projectile — exhibition |
| destinybest.specialDown | specialDown | Piège au sol — exhibition |
| destinybest.specialForward | specialForward | Avancée — exhibition |
| destinybest.specialBack | specialBack | Riposte — exhibition |
| destinybest.super | super | Finale — exhibition |
| destinybest.utility | utility | Récupération — exhibition |
| fourthcrocodile.light | light | Coup léger — exhibition |
| fourthcrocodile.heavy | heavy | Coup fort — exhibition |
| fourthcrocodile.low | low | Coup bas — exhibition |
| fourthcrocodile.throw | throw | Saisie — exhibition |
| fourthcrocodile.special | special | Projectile — exhibition |
| fourthcrocodile.specialDown | specialDown | Piège au sol — exhibition |
| fourthcrocodile.specialForward | specialForward | Avancée — exhibition |
| fourthcrocodile.specialBack | specialBack | Riposte — exhibition |
| fourthcrocodile.super | super | Finale — exhibition |
| fourthcrocodile.utility | utility | Récupération — exhibition |

## Critères de production
Pour chaque technique : référence visuelle, animation de préparation/activité/récupération, hitbox, hurtbox, impact, VFX, SFX, projectile/prop si applicable, coût, dégâts, contre-jeu, test. Les 40 PNJ et 46 invités utilisent un modèle commun ; individualisation à étudier. Les 7 personnages historiques dotés d'un atlas animé ne disposent pas nécessairement de cycles complets. Sources : combat/data.mjs, combat/roster-expansion.mjs, combat/abstractions-content.mjs, combat/guest-roster.mjs. Les noms des invités sont référencés par ID, pas résolus depuis l'atlas.
