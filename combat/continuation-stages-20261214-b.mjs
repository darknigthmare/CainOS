/** Three observed interiors, each with its own complete static painting. */
import { ART_FILES } from './offline-manifest.mjs';
import { CONTINUATION_20261214_STAGE_REVIEWS } from './continuation-art-reviews-20261214-b.mjs';

export const CONTINUATION_20261214_STAGE_SOURCES = Object.freeze([
  Object.freeze({
    id: 'glitch-pomniroom-episode2-20261214',
    title: 'GLITCH — Chambre de Pomni, Candy Carrier Chaos!',
    url: 'https://www.youtube.com/watch?v=4ofJpOEXrZs&t=80s',
    kind: 'Épisode officiel ; repère de décor',
    scope: 'Repérage de la chambre vers 1:20–1:30 : lit en bois ocre, murs et rideaux rouges, encadrements bleus, cubes alphabet et tapis rouge à lignes dorées. Les plans consultés documentent les éléments visibles ; ils ne constituent pas un plan architectural intégral. Le couloir des résidents reste un autre lieu.',
  }),
  Object.freeze({
    id: 'glitch-therapyroom-episode3-20261214',
    title: 'GLITCH — Espace de thérapie de Caine et Zooble',
    url: 'https://www.youtube.com/watch?v=bKjfw77cxeQ&t=630s',
    kind: 'Épisode officiel ; repère de décor',
    scope: 'Séquence de thérapie vers 10:30–12:10 de l’épisode 3 : canapé rouge capitonné, murs bruns, tableaux, lampe blanche, table ronde, plante et grand damier noir/crème. Le cadre de duel élargit la scène ; la caisse Zooble’s issue d’un insert et les lieux hors champ ne sont pas déduits.',
  }),
  Object.freeze({
    id: 'glitch-caoffice-episode8-20261214',
    title: 'GLITCH — Bureau C&A et écrans CRT, épisode 8',
    url: 'https://www.youtube.com/watch?v=DMNlzf8PiEM&t=1460s',
    kind: 'Épisode officiel ; repère de décor',
    scope: 'Plateau de bureaux vers 24:20–24:40 : espace gris, faux plafond fluorescent, cloisons basses, stores vénitiens, tables noires et ordinateurs CRT beiges. Le logo C&A aperçu plus tard dans le montage ne prouve pas sa présence sur ces postes. La peinture recombine les parties observées ; ni bâtiment complet ni fonctionnement de C&A ne sont reconstitués.',
  }),
]);

export const CONTINUATION_20261214_STAGE_DEFINITIONS = Object.freeze([
  Object.freeze({
    id: 'pomniroom', name: 'La chambre de Pomni',
    description: 'Le lit de bois, les tissus rouges et les encadrements bleus de la chambre de Pomni.',
    palette: Object.freeze({ sky: '#38253a', back: '#8b2332', accent: '#e9b65d', floor: '#6f2531', grid: '#224779' }),
    sourceId: 'ep2', referenceId: 'glitch-pomniroom-episode2-20261214',
    sourceUrl: 'https://www.youtube.com/watch?v=4ofJpOEXrZs&t=80s',
    ambience: 'Calme de la chambre',
    path: '../assets/encore/stages/pomniroom/scene-20261214-b.png',
  }),
  Object.freeze({
    id: 'therapyroom', name: 'L’espace de thérapie',
    description: 'Le canapé rouge et les tableaux de la séance entre Caine et Zooble.',
    palette: Object.freeze({ sky: '#382d25', back: '#73533e', accent: '#f1d49e', floor: '#272522', grid: '#d8d1b8' }),
    sourceId: 'ep3', referenceId: 'glitch-therapyroom-episode3-20261214',
    sourceUrl: 'https://www.youtube.com/watch?v=bKjfw77cxeQ&t=630s',
    ambience: 'Silence entre deux questions',
    path: '../assets/encore/stages/therapyroom/scene-20261214-b.png',
  }),
  Object.freeze({
    id: 'caoffice', name: 'Le bureau C&A',
    description: 'Les postes à écrans CRT sous les tubes fluorescents du bureau C&A.',
    palette: Object.freeze({ sky: '#343a38', back: '#747e78', accent: '#d8e1cd', floor: '#575f59', grid: '#aeb9a8' }),
    sourceId: 'ep8', referenceId: 'glitch-caoffice-episode8-20261214',
    sourceUrl: 'https://www.youtube.com/watch?v=DMNlzf8PiEM&t=1460s',
    ambience: 'Ronflement des postes de travail',
    path: '../assets/encore/stages/caoffice/scene-20261214-b.png',
  }),
]);

export function publishedContinuationStages(files = ART_FILES, reviews = CONTINUATION_20261214_STAGE_REVIEWS) {
  const published = files instanceof Set ? files : new Set(files);
  return CONTINUATION_20261214_STAGE_DEFINITIONS.filter(definition => {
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

export const CONTINUATION_20261214_STAGES = Object.freeze(publishedContinuationStages());
export const CONTINUATION_20261214_STAGE_SCENES = Object.freeze(Object.fromEntries(CONTINUATION_20261214_STAGES.map(stage => [stage.id, stage.scene])));
export const CONTINUATION_20261214_STAGE_FIDELITY = Object.freeze(Object.fromEntries(CONTINUATION_20261214_STAGES.map(stage => [stage.id, stage.fidelity])));
