/**
 * Sideshow locations use one complete painting each. They do not reuse an old
 * theatre set or claim three independently authored parallax planes.
 */
import { ART_FILES } from './offline-manifest.mjs';
import { SIDESHOW_EPISODE_URL } from './sideshow-base-content-20261214.mjs';
import { SIDESHOW_STAGE_REVIEWS } from './sideshow-art-reviews-20261214.mjs';

export const SIDESHOW_STAGE_SOURCES = Object.freeze([
  Object.freeze({
    id: 'sideshow-ep1', title: 'GLITCH — Digital Circus: Sideshow, The Train One',
    url: SIDESHOW_EPISODE_URL, kind: 'Épisode officiel',
    scope: 'Premier épisode de la mini-série Digital Circus: Sideshow. Les vues de référence sont attribuées séparément ; le lien de l’épisode ne certifie pas une géographie complète ni les dimensions d’un terrain de combat.',
  }),
  Object.freeze({
    id: 'glitch-sideshow-train-teaser-20261209',
    title: 'GLITCH — Sideshow, intérieur du train, visuel promotionnel du 9 décembre 2026',
    url: 'https://bsky.app/profile/glitchprod.com/post/3n4b5ogs3fg26',
    kind: 'Visuel promotionnel officiel',
    scope: 'Publication du compte officiel GLITCH. Le plan montre les banquettes capitonnées brunes, les boiseries, les fenêtres et les appliques du wagon. Les personnages masquent une partie des sièges et du sol ; la largeur de duel et les zones occultées sont des adaptations Encore.',
  }),
  Object.freeze({
    id: 'glitch-sideshow-roof-trailer-20261204',
    title: 'GLITCH — Sideshow, toit du train dans la bande-annonce',
    url: 'https://www.youtube.com/watch?v=9LxtGUJ-M2o&t=46s',
    kind: 'Photogrammes de la bande-annonce officielle',
    scope: 'Plans à 46 et 47 secondes : toit métallique sombre à rivets devant des reliefs ocres et une étendue sableuse. Les personnages, le cadrage rapproché et le flou masquent une partie du convoi. L’élargissement pour le duel reste une adaptation Encore.',
  }),
]);

export const SIDESHOW_STAGE_DEFINITIONS = Object.freeze([
  Object.freeze({
    id: 'sideshowtrain', name: 'Sideshow · Le wagon des passagers',
    description: 'Les boiseries, banquettes capitonnées et fenêtres du train de The Train One.',
    palette: Object.freeze({ sky: '#382619', back: '#8a4c26', accent: '#ffd998', floor: '#b67a3a', grid: '#d8a763' }),
    sourceId: 'sideshow-ep1', referenceId: 'glitch-sideshow-train-teaser-20261209',
    sourceUrl: 'https://bsky.app/profile/glitchprod.com/post/3n4b5ogs3fg26',
    observedTraits: Object.freeze([
      'Banquettes brunes capitonnées à boutons et boiseries chaudes autour de fenêtres rectangulaires.',
      'Appliques murales jaunes, plafond sombre à poutres transversales et plancher de bois éclairé par les fenêtres.',
    ]),
    ambience: 'Vibrations discrètes du wagon',
    path: '../assets/encore/stages/sideshowtrain/scene-20261214.png',
  }),
  Object.freeze({
    id: 'sideshowroof', name: 'Sideshow · Le toit du train',
    description: 'Le toit du convoi de The Train One, adapté en piste de duel.',
    palette: Object.freeze({ sky: '#cad0dc', back: '#a98068', accent: '#f3d9ae', floor: '#433738', grid: '#876d57' }),
    sourceId: 'sideshow-ep1', referenceId: 'glitch-sideshow-roof-trailer-20261204',
    sourceUrl: 'https://www.youtube.com/watch?v=9LxtGUJ-M2o&t=46s',
    observedTraits: Object.freeze([
      'Toit métallique sombre arrondi, joints transversaux et rangées de rivets sur les parois du convoi.',
      'Reliefs rocheux ocres en forme de mesas, vaste sol sableux et ciel bleu pâle à nuages clairs.',
    ]),
    ambience: 'Vent au-dessus du convoi',
    path: '../assets/encore/stages/sideshowroof/scene-20261214.png',
  }),
]);

export function publishedSideshowStages(files = ART_FILES, reviews = SIDESHOW_STAGE_REVIEWS) {
  const published = files instanceof Set ? files : new Set(files);
  return SIDESHOW_STAGE_DEFINITIONS.filter(definition => {
    const review = reviews[definition.id];
    return published.has(definition.path) && review?.status === 'verified-scene-file'
      && /^[a-f0-9]{64}$/.test(review.sha256 || '')
      && Array.isArray(review.visibleTraits) && review.visibleTraits.length > 0;
  }).map(definition => {
    const review = reviews[definition.id];
    return Object.freeze({
      ...definition, artReview: review,
      fidelity: Object.freeze({
        sourceIds: Object.freeze([...new Set([definition.sourceId, definition.referenceId])]),
        observedTraits: Object.freeze([...review.visibleTraits]),
        combatAdaptation: 'Peinture complète adaptée à la caméra de duel 1280 × 720, avec sol horizontal à y568. Le cadrage, la largeur jouable et les surfaces masquées restent une recomposition Encore. Aucun plan de théâtre ni faux découpage en parallaxe.',
        reviewStatus: 'Référence visuelle consultée — comparaison partielle',
        reviewScope: 'Le plan officiel et la peinture native sont comparés séparément. La géographie complète, les dimensions et la continuité hors champ ne sont pas certifiées. Le décor ne modifie ni les collisions ni les règles de combat.',
        assetReview: review,
      }),
      scene: Object.freeze({ path: definition.path, sourceId: definition.referenceId,
        sourceUrl: definition.sourceUrl,
        ...(review.groundAnchor ? { groundAnchor: Object.freeze({ ...review.groundAnchor }) } : {}),
      }),
    });
  });
}

export const SIDESHOW_STAGES = Object.freeze(publishedSideshowStages());
export const SIDESHOW_STAGE_SCENES = Object.freeze(Object.fromEntries(SIDESHOW_STAGES.map(stage => [stage.id, stage.scene])));
export const SIDESHOW_STAGE_FIDELITY = Object.freeze(Object.fromEntries(SIDESHOW_STAGES.map(stage => [stage.id, stage.fidelity])));
