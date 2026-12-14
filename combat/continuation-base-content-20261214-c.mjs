/** Static series corrections and one observed Sideshow accessory appearance. */
import { CONTINUATION_20261214_C_BASE_REVIEWS } from './continuation-art-reviews-20261214-c.mjs';

const appearances = [
  {
    id: 'series-20261214-coachdictatorer', fighterId: 'evilkinger', identityId: 'evilkinger',
    name: 'Evil Kinger — Coach Dictatorer',
    sourceId: 'glitch-series-20261214-coachdictatorer-c',
    sourceTitle: 'GLITCH — Evil Kinger, Pendantz et Costume Adventure Series',
    sourceUrl: 'https://glitchproductions.store/products/digital-circus-animiniz-costume-adventure-series',
    imageUrl: 'https://cdn.shopify.com/s/files/1/0786/4903/3026/files/80.png?v=1762387272',
    sourceUrls: Object.freeze([
      'https://glitchproductions.store/products/kinger-animiniz-pendantz',
      'https://glitchproductions.store/products/digital-circus-animiniz-costume-adventure-series',
      'https://glitchproductions.store/products/evil-big-tops-t-shirt',
    ]),
    sourceKind: 'Produits et illustration officiels ; correction du rival existant',
    sourceScope: 'Le produit GLITCH nomme ce dessin Evil Kinger. Coach Dictatorer reste un alias de présentation du projet : sa graphie n’a pas été vérifiée dans un dialogue primaire. Les vues de produit montrent les couleurs, la casquette et le manteau ; leurs proportions stylisées ne certifient pas les mesures du modèle animé.',
    relatedAppearanceIds: Object.freeze(['evilkinger', 'rivalbaseballkinger']),
    staticConstraint: 'Conserver le corps de pièce d’échecs lavande, les yeux globuleux, la casquette bleu-violet à étoile et galon dorés, le manteau violet bordé d’or et les gants vert pétrole flottants. Aucun bras, sceptre royal, anneau ou ruban de porte-clés ajouté.',
    // The robe's support is centred at x487.5; the floating glove extends
    // beyond it. This anchor belongs to the reviewed stance, not its portrait.
    visual: Object.freeze({ maxIllustratedWidth: 250, anchorX: 0.386 }),
  },
  {
    id: 'series-20261214-evilorbsman', fighterId: 'evilorbsman', identityId: 'evilorbsman',
    name: 'Evil Orbsman',
    sourceId: 'glitch-series-20261214-evilorbsman-c',
    sourceTitle: 'GLITCH — Evil Orbsman, épisode 5 et Evil Big Tops',
    sourceUrl: 'https://www.youtube.com/watch?v=L4p2gN2CzsA&t=1350s',
    sourceUrls: Object.freeze([
      'https://www.youtube.com/watch?v=L4p2gN2CzsA&t=1350s',
      'https://glitchproductions.store/products/evil-big-tops-t-shirt',
    ]),
    sourceKind: 'Épisode et produit officiels ; correction du rival existant',
    sourceScope: 'L’aperçu officiel de l’épisode 5 vers 22:30 montre le corps rose translucide composé de sphères. Le produit Evil Big Tops nomme Evil Orbsman et précise son absence de l’épisode Sideshow cité : cette correction relève de la série principale. Les vignettes de 320 × 180 pixels ne certifient pas tous les raccords et volumes cachés.',
    relatedAppearanceIds: Object.freeze(['evilorbsman', 'rivalbaseballpinkgiant']),
    staticConstraint: 'Conserver le corps entièrement rose, brillant et translucide, la tête sphérique aux deux yeux ovales noirs, le large torse et les membres assemblés de sphères. Aucun chapeau de magicien, vêtement, chaussure ou identité de nouveau géant ajouté.',
    visual: Object.freeze({ maxIllustratedWidth: 310, anchorX: 0.4735 }),
  },
  {
    id: 'sideshow-ganglebroom', fighterId: 'gangle',
    name: 'Gangle — balai du train',
    sourceId: 'glitch-sideshow-ganglebroom-20261214-c',
    sourceTitle: 'GLITCH — Gangle avec balai, The Train One',
    sourceUrl: 'https://www.youtube.com/watch?v=HiV4mL3h-eg&t=105s',
    sourceUrls: Object.freeze([
      'https://www.youtube.com/watch?v=HiV4mL3h-eg&t=105s',
      'https://www.youtube.com/watch?v=9LxtGUJ-M2o&t=45s',
    ]),
    sourceKind: 'Épisode et bande-annonce officiels ; accessoire de présentation statique',
    sourceScope: 'Gangle est visible entière avec son balai dans le wagon vers 1:45 de The Train One, ainsi que dans la bande-annonce. Le masque tragique blanc et le corps de rubans rouges sont observés. Les larmes bleues d’une autre pose ne sont pas fixées à cette apparence ; le balai ne crée pas une nouvelle identité ni des techniques supplémentaires.',
    relatedAppearanceIds: Object.freeze(['gangle']),
    staticConstraint: 'Conserver le masque tragique blanc, les yeux sombres, la bouche triste et le corps formé uniquement de rubans rouges. Les rubans tiennent un balai à manche de bois et brosse large. Ne pas ajouter de doigts humains, de bras solides, de larmes permanentes ou de masque comique.',
    // Foot band x78..588 gives a body support at x333 in the x78..989
    // visible stance. Centre the performer, not the broad broom head.
    visual: Object.freeze({ maxIllustratedWidth: 250, anchorX: 0.28 }),
  },
];

export const CONTINUATION_20261214_C_BASE_DEFINITIONS = Object.freeze(appearances.map(appearance => Object.freeze({
  ...appearance,
  directory: `../assets/encore/base-costumes/${appearance.id}`,
  introducedOn: '2026-12-14', nativeFacing: 1,
  traits: Object.freeze([...(CONTINUATION_20261214_C_BASE_REVIEWS[appearance.id]?.visibleTraits || [])]),
  scope: 'Deux dessins indépendants : portrait de sélection et garde statique. Tous les états sans dessin spécifique conservent la garde intacte. Le propriétaire, les techniques et le corps de simulation restent ceux du combattant existant. Les poses pour le duel sont des adaptations Encore ; les parties masquées et la correspondance pixel à pixel ne sont pas certifiées.',
  canonicalCostumeClaim: false,
})));

export const CONTINUATION_C_ARCHIVE_APPEARANCES = Object.freeze({
  evilkinger: 'series-20261214-coachdictatorer',
  rivalbaseballkinger: 'series-20261214-coachdictatorer',
  evilorbsman: 'series-20261214-evilorbsman',
  rivalbaseballpinkgiant: 'series-20261214-evilorbsman',
});

function reviewedAppearance(appearanceId, publishedFiles, reviews) {
  const definition = appearanceId && CONTINUATION_20261214_C_BASE_DEFINITIONS.find(item => item.id === appearanceId);
  if (!definition) return null;
  const review = reviews[appearanceId];
  if (review?.status !== 'verified-base-files'
    || !['selection', 'stance'].every(slot => /^[a-f0-9]{64}$/.test(review.sha256?.[slot] || ''))) return null;
  const published = publishedFiles instanceof Set ? publishedFiles : new Set(publishedFiles || []);
  if (!['selection', 'stance'].every(slot => published.has(`${definition.directory}/${slot}.png`))) return null;
  return definition;
}

export function continuationCArchiveIllustrationOverride(archiveId, kind, publishedFiles, reviews = CONTINUATION_20261214_C_BASE_REVIEWS) {
  if (!['selection', 'stance'].includes(kind)) return null;
  const appearanceId = Object.hasOwn(CONTINUATION_C_ARCHIVE_APPEARANCES, archiveId)
    ? CONTINUATION_C_ARCHIVE_APPEARANCES[archiveId] : null;
  const definition = reviewedAppearance(appearanceId, publishedFiles, reviews);
  if (!definition) return null;
  return Object.freeze({ appearanceId, path: `${definition.directory}/${kind}.png`, nativeFacing: definition.nativeFacing === -1 ? -1 : 1 });
}

export function continuationCIllustrationVisual(appearanceId, publishedFiles, reviews = CONTINUATION_20261214_C_BASE_REVIEWS) {
  return reviewedAppearance(appearanceId, publishedFiles, reviews)?.visual || null;
}

/** Presentation labels never replace an ID or mutate a historical fighter. */
export function continuationCIdentityName(appearanceId, publishedFiles, reviews = CONTINUATION_20261214_C_BASE_REVIEWS) {
  const target = Object.hasOwn(CONTINUATION_C_ARCHIVE_APPEARANCES, appearanceId)
    ? CONTINUATION_C_ARCHIVE_APPEARANCES[appearanceId] : appearanceId;
  const definition = reviewedAppearance(target, publishedFiles, reviews);
  return definition?.identityId ? definition.name : null;
}
