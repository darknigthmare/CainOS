/** Static portrait/stance continuation, preserving published identities. */
import { SIDESHOW_BASE_DEFINITIONS, SIDESHOW_COLLECTION_URL } from './sideshow-base-content-20261214.mjs';
import { SIDESHOW_BASE_REVIEWS } from './sideshow-art-reviews-20261214.mjs';
import { CONTINUATION_20261214_BASE_REVIEWS } from './continuation-art-reviews-20261214-b.mjs';

const appearances = [
  {
    id: 'sideshow-eviljax', fighterId: 'eviljax', identityId: 'eviljax',
    name: 'Evil Jax — Good vs Evil',
    sourceTitle: 'GLITCH — Evil Jax, Good vs Evil et Animatez',
    sourceUrl: SIDESHOW_COLLECTION_URL,
    sourceUrls: Object.freeze([SIDESHOW_COLLECTION_URL, 'https://glitchproductions.store/products/evil-jax-animatez']),
    sourceKind: 'Produit dérivé officiel ; portrait et garde du rival existant',
    sourceScope: 'Les produits officiels nomment Evil Jax et montrent sa peau rose et sa salopette lavande. Les vues de produit guident la correction des anciennes illustrations ; elles ne certifient pas les mesures du modèle animé ni une transformation de Jax principal.',
    relatedAppearanceIds: Object.freeze(['eviljax', 'rivalbaseballjax']),
    staticConstraint: 'Conserver les longues oreilles roses, la salopette lavande, les yeux et dents jaunes de la référence. Aucun nœud rouge ni rapiéçage ajouté. Le rival conserve son identité et son kit d’exhibition.',
    visual: Object.freeze({ maxIllustratedWidth: 180 }),
  },
  {
    id: 'sideshow-evilragatha', fighterId: 'evilragatha', identityId: 'evilragatha',
    name: 'Evil Ragatha — Good vs Evil',
    sourceTitle: 'GLITCH — Evil Ragatha, Good vs Evil et bande-annonce Sideshow',
    sourceUrl: SIDESHOW_COLLECTION_URL,
    sourceUrls: Object.freeze([SIDESHOW_COLLECTION_URL, 'https://www.youtube.com/watch?v=9LxtGUJ-M2o&t=43s']),
    sourceKind: 'Produit dérivé et bande-annonce officiels ; portrait et garde du rival existant',
    sourceScope: 'Evil Ragatha est nommée dans Good vs Evil et visible dans la bande-annonce Sideshow. Les cheveux bleus, la robe et le nœud roses ainsi que le bouton rouge distinguent son dessin des anciennes archives rouges et violettes. Les parties masquées et les mesures du modèle animé restent hors de cette comparaison.',
    relatedAppearanceIds: Object.freeze(['evilragatha', 'rivalbaseballragatha']),
    staticConstraint: 'Conserver la poupée aux cheveux bleus, robe rose, nœud rose et œil bouton rouge. Aucun bras humain ou accessoire de baseball non observé. Le kit d’exhibition reste celui du rival evilragatha.',
    visual: Object.freeze({ maxIllustratedWidth: 220 }),
  },
  {
    id: 'sideshow-kingerhammerrope', fighterId: 'kinger',
    name: 'Kinger — marteau et corde',
    sourceTitle: 'GLITCH — Kinger avec marteau et corde, bande-annonce Sideshow',
    sourceUrl: 'https://www.youtube.com/watch?v=9LxtGUJ-M2o&t=79s',
    sourceKind: 'Photogramme de la bande-annonce officielle ; composition statique pour Encore',
    sourceScope: 'Le plan vers 79 secondes montre Kinger sous un casque-seau kaki à anse, avec un marteau et une corde dans ses gants flottants. Le nom de la tenue décrit les objets visibles ; il ne lui attribue pas un métier, un nouveau personnage ou un épisode non publié.',
    relatedAppearanceIds: Object.freeze(['bugtamerkinger']),
    staticConstraint: 'Conserver le corps de pièce d’échecs, la robe royale, le casque-seau kaki et les deux gants flottants. Un gant tient le marteau et l’autre la corde. Ne pas ajouter de bras ni substituer le cerceau de bugtamerkinger.',
    visual: Object.freeze({ maxIllustratedWidth: 245 }),
  },
  {
    id: 'sideshow-evilragatharifle', fighterId: 'evilragatha', identityId: 'evilragatha',
    name: 'Evil Ragatha — fusil du train',
    sourceTitle: 'GLITCH — Evil Ragatha avec fusil, bande-annonce Sideshow',
    sourceUrl: 'https://www.youtube.com/watch?v=9LxtGUJ-M2o&t=43s',
    sourceKind: 'Photogramme de la bande-annonce officielle ; composition statique pour Encore',
    sourceScope: 'Le plan vers 43 secondes montre Evil Ragatha avec un grand fusil noir et son bipied. La paire illustre ces accessoires visibles, sans inventer un modèle réel d’arme, une mécanique de munitions ou un épisode supplémentaire.',
    relatedAppearanceIds: Object.freeze(['evilragatha', 'sideshow-evilragatha']),
    staticConstraint: 'Conserver les cheveux bleus, la robe et le nœud roses ainsi que le bouton rouge, avec le fusil et le bipied visibles dans la référence. L’arme appartient à la composition statique ; les dix techniques et projectiles éventuels restent ceux du kit d’exhibition existant.',
    // Measured on the final resting stance: the body is at x416 in a visible
    // x125..1432 silhouette. The long accessory must not centre the performer.
    visual: Object.freeze({ maxIllustratedWidth: 440, anchorX: 0.223 }),
  },
];

export const CONTINUATION_20261214_BASE_DEFINITIONS = Object.freeze(appearances.map(appearance => Object.freeze({
  ...appearance,
  directory: `../assets/encore/base-costumes/${appearance.id}`,
  introducedOn: '2026-12-14', nativeFacing: 1,
  sourceId: `glitch-${appearance.id}-20261214-b`,
  sourceUrls: appearance.sourceUrls || Object.freeze([appearance.sourceUrl]),
  traits: Object.freeze([...(CONTINUATION_20261214_BASE_REVIEWS[appearance.id]?.visibleTraits || [])]),
  scope: 'Deux dessins indépendants : portrait de sélection et garde statique. Tous les états sans dessin spécifique réutilisent la garde. Le costume conserve le propriétaire, ses techniques et son corps de simulation. Les poses pour le duel restent des adaptations Encore ; les parties non documentées et la correspondance pixel à pixel ne sont pas certifiées.',
  canonicalCostumeClaim: false,
})));

// Old archive identifiers remain stable. Their current presentation uses the
// corrected native pair only once both files and both reviews are published.
export const CONTINUATION_ARCHIVE_APPEARANCES = Object.freeze({
  eviljax: 'sideshow-eviljax', rivalbaseballjax: 'sideshow-eviljax',
  evilragatha: 'sideshow-evilragatha', rivalbaseballragatha: 'sideshow-evilragatha',
  evilzooble: 'sideshow-bazooble', rivalbaseballzooble: 'sideshow-bazooble',
  bazooble: 'sideshow-bazooble',
});
const archiveDefinitions = [...SIDESHOW_BASE_DEFINITIONS, ...CONTINUATION_20261214_BASE_DEFINITIONS];
const archiveReviews = Object.freeze({ ...SIDESHOW_BASE_REVIEWS, ...CONTINUATION_20261214_BASE_REVIEWS });

function reviewedAppearance(appearanceId, publishedFiles, reviews) {
  const definition = appearanceId && archiveDefinitions.find(item => item.id === appearanceId);
  if (!definition) return null;
  const review = reviews[appearanceId];
  if (review?.status !== 'verified-base-files'
    || !['selection', 'stance'].every(slot => /^[a-f0-9]{64}$/.test(review.sha256?.[slot] || ''))) return null;
  const published = publishedFiles instanceof Set ? publishedFiles : new Set(publishedFiles || []);
  if (!['selection', 'stance'].every(slot => published.has(`${definition.directory}/${slot}.png`))) return null;
  return definition;
}

export function continuationArchiveIllustrationOverride(archiveId, kind, publishedFiles, reviews = archiveReviews) {
  if (!['selection', 'stance'].includes(kind)) return null;
  const appearanceId = Object.hasOwn(CONTINUATION_ARCHIVE_APPEARANCES, archiveId)
    ? CONTINUATION_ARCHIVE_APPEARANCES[archiveId] : null;
  const definition = reviewedAppearance(appearanceId, publishedFiles, reviews);
  if (!definition) return null;
  return Object.freeze({ appearanceId, path: `${definition.directory}/${kind}.png`, nativeFacing: definition.nativeFacing === -1 ? -1 : 1 });
}

/** The same native frame has the same width ceiling whether selected as a
 * reviewed costume or used to correct the existing guest's default drawing.
 */
export function continuationIllustrationVisual(appearanceId, publishedFiles, reviews = archiveReviews) {
  return reviewedAppearance(appearanceId, publishedFiles, reviews)?.visual || null;
}
