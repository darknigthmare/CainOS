/**
 * Publication records for the third 14 December continuation.
 * Entries describe the actual native files inspected for this publication.
 * Missing files or either missing SHA keep a planned pair out of the game.
 */
const captureId = 'docs/art-generation/continuation-20261214-c/native-files.json';
const framing = 'Deux dessins indépendants en pied, silhouettes et accessoires contenus. Aucun pixel alpha ≥ 12 ne touche un bord ; dimensions et limites mesurées dans native-files.json.';
const transparency = 'PNG RGBA natifs copiés à l’identique. Alpha et marges contrôlés sans recadrage, recoloration ni détourage. Le RGB lumineux présent sous des pixels alpha 0 n’appartient pas à la silhouette visible et reste préservé dans le fichier natif.';
const proportions = 'Échelle uniforme appliquée à la silhouette. La comparaison porte sur les traits visibles ; les dimensions du modèle animé, les parties masquées et toutes ses vues ne sont pas certifiées.';
const scope = 'Portrait et garde statique. La garde reste identique dans les états sans dessin spécifique ; aucune animation de combat ajoutée. Identité, propriétaire, corps de simulation et techniques existants conservés.';

export const CONTINUATION_20261214_C_BASE_REVIEWS = Object.freeze({
  'series-20261214-coachdictatorer': {
    status: 'verified-base-files',
    sha256: {
      selection: 'a14e3838ec5de82372e08a12a7a486884102451638dda98cff10df5ddaad6b2b',
      stance: 'a1d0b12fc69e0531e00f5ae7a4c9e1b4d6670bab9b4cd8eefda72df2cd147e15',
    },
    visibleTraits: [
      'Pièce d’échecs lavande, grands yeux blancs à iris bleus et sourcils noirs.',
      'Casquette violette à bande vert pétrole, étoile et galon dorés ; longue robe violette bordée d’or.',
      'Deux gants vert pétrole flottants avec poignets dorés ; aucun bras, sceptre ni anneau de porte-clés.',
    ],
    identityEvidence: 'La vue officielle Costume Adventure Series, image 80.png, documente la silhouette longue et les gants ; la page Kinger Pendantz nomme le produit Evil Kinger. Coach Dictatorer reste l’alias du projet, sans prétendre avoir vérifié ce nom dans le dialogue de la série. Les anciens IDs evilkinger et rivalbaseballkinger gardent le même propriétaire.',
    framing, transparency,
    proportions: `${proportions} La base de robe est centrée vers x487,5 ; l’ancre horizontale 0,386 ne laisse pas le gant flottant décaler le corps du combattant.`,
    issues: [], scope, captureId,
  },
  'series-20261214-evilorbsman': {
    status: 'verified-base-files',
    sha256: {
      selection: 'f790d0263cb6624c9f0f9194a068dbd3eb630de61258ba64e418ef78c23b4da7',
      stance: 'a2dfde3143728e2dadc8989c1ab8e1a1cfbab0771718fc275694f4566a18c3fd',
    },
    visibleTraits: [
      'Corps entièrement rose vif, translucide et brillant, composé de sphères reliées.',
      'Tête sphérique aux deux yeux ovales noirs bordés de clair, larges épaules et torse volumineux.',
      'Bras, poings, jambes et pieds segmentés en volumes sphériques ; aucun vêtement, chapeau ou chaussure.',
    ],
    identityEvidence: 'Comparaison à l’aperçu officiel de l’épisode 5 vers 22:30 et au produit Evil Big Tops qui nomme Evil Orbsman. Les sphères et raccords de ces dessins restent des interprétations de vues limitées. Ce rival de la série principale n’est pas présenté comme observé dans l’épisode Sideshow.',
    framing, transparency,
    proportions: `${proportions} L’ancre 0,4735 est placée vers x577,5, au centre du support des pieds de la garde. Le plafond de largeur revu permet de conserver la hauteur de l’invité sans changer sa collision.`,
    issues: [], scope, captureId,
  },
  'sideshow-ganglebroom': {
    status: 'verified-base-files',
    sha256: {
      selection: '4aea0b6c058e2396ebb3b65a2ecc23c06cc172c7e0c78db9c1e052259e892f8f',
      stance: 'c0b89bb9fdf9f6a1d3979a77b83bce69c2eb649504e6a255a5282d2ac6f32e88',
    },
    visibleTraits: [
      'Masque tragique blanc aux grands yeux sombres et à la bouche triste, sans larmes bleues permanentes.',
      'Torse en spirale et membres constitués de rubans rouges ; deux rubans entourent le manche du balai.',
      'Manche de bois clair et large brosse gris-violet ; garde de trois quarts à droite, pieds-rubans entiers.',
    ],
    identityEvidence: 'Gangle tient un balai dans le wagon vers 1:45 de The Train One et dans la bande-annonce officielle. Les larmes d’une autre pose ne sont pas reprises. Le balai est un accessoire de cette tenue, sans nouveau personnage ou kit de combat.',
    framing, transparency,
    proportions: `${proportions} La tête du balai élargit la silhouette à droite : l’ancre 0,28 place le support des pieds vers x333 dans la garde, au lieu de centrer l’accessoire. Le portrait reste ajusté à sa propre carte.`,
    issues: [], scope, captureId,
  },
});

export const CONTINUATION_20261214_C_STAGE_REVIEWS = Object.freeze({
  pillowfort: {
    status: 'verified-scene-file',
    sha256: '6de6885302f507bd0e3b87888db69696a2628490c68e18e5cb0e6b5f581baae3',
    visibleTraits: [
      'Amoncellement de coussins rectangulaires jaunes, mauves, bleus, rouges et vert d’eau, avec coutures visibles.',
      'Ouverture sombre dans le fort et écran CRT vert avec clavier posé à l’intérieur.',
      'Colonnes rouges à bagues dorées du cirque et large damier crème/brun au premier plan.',
    ],
    framing: 'Peinture native opaque de 1672 × 941 pixels. Entrée du fort en arrière de la piste ; sol dégagé à la ligne de combat.',
    issues: [],
    scope: 'Comparaison aux aperçus officiels de l’épisode 8 vers 1530–1550 et 1590 secondes. L’ouverture et les coussins sont recomposés pour montrer à la fois le refuge et son écran ; leur taille, le nombre exact de coussins, la profondeur et le dégagement du damier restent une adaptation Encore.',
    captureId,
  },
  presidentoffice: {
    status: 'verified-scene-file',
    sha256: '6fe50fed7b889ce2cbcfdcc36e92eb9c338b0bd526e6aea5eea47726b7237f3a',
    visibleTraits: [
      'Moulures crème, haute fenêtre à cadre blanc, rideaux dorés et drapeau américain.',
      'Bureau rectangulaire en bois sombre, fauteuil noir capitonné, téléphone et boucles de fils colorés.',
      'Étagère blanche à niche en coquille, cadres dorés, porte à fronton triangulaire et parquet en chevrons.',
    ],
    framing: 'Peinture native opaque de 1671 × 941 pixels, conservée à ses dimensions réelles. Le bureau est derrière le premier plan libre ; le moteur conserve les proportions du dessin.',
    issues: [],
    scope: 'Comparaison aux aperçus officiels de l’épisode 5 vers 330–360 secondes. Les portraits restent des silhouettes non attribuées. Le point de vue du duel, les arbres hors de la fenêtre et l’espacement du mobilier sont une recomposition Encore ; aucune architecture complète ni identité de portrait n’est certifiée.',
    captureId,
  },
  traincanyon: {
    status: 'verified-scene-file',
    sha256: 'b2dc4859214d5044a41e2843ea582d2c7dcb612a890ec3d915b68a9da9e27e06',
    visibleTraits: [
      'Grande arche métallique brun-noir, poutres en treillis et assemblages rivetés au-dessus de la piste.',
      'Étendue sableuse dorée, mesas ocres à l’horizon et grandes ombres diagonales de la charpente.',
      'Ciel de fin de journée orange, rose et violet ; premier plan sableux large et dégagé.',
    ],
    framing: 'Peinture native opaque de 1672 × 941 pixels. L’arche encadre le décor et laisse la piste de duel libre sous le pont.',
    issues: [],
    scope: 'Comparaison aux aperçus officiels de The Train One vers 345–395 secondes. La peinture choisit une seule lumière de fin de journée ; l’architecture précise du pont, la forme des mesas et les petits cactus des vues de référence ne sont pas reproduits à l’identique. Aucun tracé complet du chemin de fer n’est déduit.',
    captureId,
  },
});
