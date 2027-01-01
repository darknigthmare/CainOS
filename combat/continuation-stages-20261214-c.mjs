/** Three observed locations, each published only with its own reviewed painting. */
import { ART_FILES } from './offline-manifest.mjs';
import { CONTINUATION_20261214_C_STAGE_REVIEWS } from './continuation-art-reviews-20261214-c.mjs';

export const CONTINUATION_20261214_C_STAGE_SOURCES = Object.freeze([
  Object.freeze({
    id: 'glitch-series-20261214-pillowfort-c',
    title: 'GLITCH — Le fort de coussins de Kinger, épisode 8',
    url: 'https://www.youtube.com/watch?v=DMNlzf8PiEM&t=1550s',
    kind: 'Épisode officiel ; repère de décor',
    scope: 'Aperçus officiels vers 25:30–25:50 et 26:30 : ouverture en coussins colorés, Kinger dans la pénombre avec un écran CRT vert et un clavier, puis extérieur en coussins rectangulaires pastel. L’intérieur observé est serré ; son élargissement et les surfaces hors champ restent une adaptation pour le duel.',
  }),
  Object.freeze({
    id: 'glitch-series-20261214-presidentoffice-c',
    title: 'GLITCH — Le bureau de President Pomni, épisode 5',
    url: 'https://www.youtube.com/watch?v=L4p2gN2CzsA&t=360s',
    kind: 'Épisode officiel ; repère de décor',
    scope: 'Plans vers 5:30–6:00 : moulures crème, haute fenêtre et rideaux dorés, drapeau américain, bureau de bois sombre, fauteuil noir, téléphone, étagères blanches et parquet en chevrons. Les identités des portraits encadrés ne sont pas établies. La caméra latérale et le dégagement du premier plan sont adaptés à Encore.',
  }),
  Object.freeze({
    id: 'glitch-sideshow-20261214-bridgecanyon-c',
    title: 'GLITCH — Le canyon sous le pont ferroviaire, The Train One',
    url: 'https://www.youtube.com/watch?v=HiV4mL3h-eg&t=345s',
    kind: 'Épisode officiel ; repère de décor',
    scope: 'Plans vers 5:45–6:35 : charpente métallique brun-noir en arche, sable doré, mesas et cactus lointains, grandes ombres diagonales sous le pont. Les plans ont des lumières différentes ; la peinture choisit une ambiance de fin de journée, sans prétendre reproduire toutes ces vues ou le trajet complet du convoi.',
  }),
]);

export const CONTINUATION_20261214_C_STAGE_DEFINITIONS = Object.freeze([
  Object.freeze({
    id: 'pillowfort', name: 'Le fort de coussins',
    description: 'Les coussins colorés et la pénombre du refuge de Kinger.',
    palette: Object.freeze({ sky: '#272636', back: '#5d526d', accent: '#a2dbc6', floor: '#6f6479', grid: '#b5a6bf' }),
    sourceId: 'ep8', referenceId: 'glitch-series-20261214-pillowfort-c',
    sourceUrl: 'https://www.youtube.com/watch?v=DMNlzf8PiEM&t=1550s',
    ambience: 'Silence sous les coussins',
    path: '../assets/encore/stages/pillowfort/scene-20261214-c.png',
  }),
  Object.freeze({
    id: 'presidentoffice', name: 'Le bureau présidentiel',
    description: 'Les boiseries, moulures et rideaux de l’aventure President Pomni.',
    palette: Object.freeze({ sky: '#d8d1bc', back: '#a99368', accent: '#f0d998', floor: '#6f4a32', grid: '#b38b57' }),
    sourceId: 'ep5', referenceId: 'glitch-series-20261214-presidentoffice-c',
    sourceUrl: 'https://www.youtube.com/watch?v=L4p2gN2CzsA&t=360s',
    ambience: 'Parquet et rideaux',
    path: '../assets/encore/stages/presidentoffice/scene-20261214-c.png',
  }),
  Object.freeze({
    id: 'traincanyon', name: 'Le canyon du train',
    description: 'Le sable doré et les ombres de la charpente sous le pont ferroviaire.',
    palette: Object.freeze({ sky: '#d89471', back: '#8b593f', accent: '#f6d590', floor: '#c59a5f', grid: '#614738' }),
    sourceId: 'sideshow-ep1', referenceId: 'glitch-sideshow-20261214-bridgecanyon-c',
    sourceUrl: 'https://www.youtube.com/watch?v=HiV4mL3h-eg&t=345s',
    ambience: 'Brise sous le pont',
    path: '../assets/encore/stages/traincanyon/scene-20261214-c.png',
  }),
]);

export function publishedContinuationCStages(files = ART_FILES, reviews = CONTINUATION_20261214_C_STAGE_REVIEWS) {
  const published = files instanceof Set ? files : new Set(files);
  return CONTINUATION_20261214_C_STAGE_DEFINITIONS.filter(definition => {
    const review = reviews[definition.id];
    return published.has(definition.path) && review?.status === 'verified-scene-file'
      && /^[a-f0-9]{64}$/.test(review.sha256 || '')
      && Array.isArray(review.visibleTraits) && review.visibleTraits.length > 0;
  }).map(definition => {
    const review = reviews[definition.id];
    return Object.freeze({
      ...definition, artReview: review,
      fidelity: Object.freeze({
        sourceIds: Object.freeze([definition.sourceId, definition.referenceId]),
        observedTraits: Object.freeze([...review.visibleTraits]),
        combatAdaptation: 'Peinture complète pour la caméra latérale 1280 × 720, avec une piste horizontale à y568. Le cadrage, le dégagement du sol et les surfaces masquées restent une recomposition Encore. Ce fichier ne constitue pas trois plans de parallaxe distincts.',
        reviewStatus: 'Référence visuelle consultée — comparaison partielle',
        reviewScope: 'Les éléments visibles du lieu sont comparés aux plans consultés. La géométrie complète, les dimensions et la continuité hors champ ne sont pas certifiées. Le décor ne modifie pas les collisions ni les règles de combat.',
        assetReview: review,
      }),
      scene: Object.freeze({ path: definition.path, sourceId: definition.referenceId,
        sourceUrl: definition.sourceUrl,
        ...(review.groundAnchor ? { groundAnchor: Object.freeze({ ...review.groundAnchor }) } : {}),
      }),
    });
  });
}

export const CONTINUATION_20261214_C_STAGES = Object.freeze(publishedContinuationCStages());
export const CONTINUATION_20261214_C_STAGE_SCENES = Object.freeze(Object.fromEntries(CONTINUATION_20261214_C_STAGES.map(stage => [stage.id, stage.scene])));
export const CONTINUATION_20261214_C_STAGE_FIDELITY = Object.freeze(Object.fromEntries(CONTINUATION_20261214_C_STAGES.map(stage => [stage.id, stage.fidelity])));
