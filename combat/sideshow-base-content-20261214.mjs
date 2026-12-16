/**
 * Static Sideshow appearances, appended after the published Encore wardrobe.
 * These definitions identify the source design. Only the two reviewed native
 * files can activate a family through base-sprite-content.mjs.
 */
import { SIDESHOW_BASE_REVIEWS } from './sideshow-art-reviews-20261214.mjs';
export const SIDESHOW_EPISODE_URL = 'https://www.youtube.com/watch?v=HiV4mL3h-eg';
export const SIDESHOW_COLLECTION_URL = 'https://glitchproductions.store/products/digital-circus-animiniz-good-vs-evil-series-blindbox';

const appearances = [
  {
    id: 'sideshow-magicaljax', fighterId: 'jax',
    nativeFacing: -1,
    name: 'Sideshow · Jax — Duo magique', sourceName: 'Magical Duo Jax & Gangle',
    imageUrl: 'https://cdn.shopify.com/s/files/1/0786/4903/3026/files/MagicalJax_Animegaz.webp?v=1796248624',
    relatedAppearanceIds: Object.freeze(['jaxgirl']),
    staticConstraint: 'Conserver le duo tel que représenté sur le visuel officiel, y compris Gangle dans la composition. Ne pas remplacer cette apparence par jaxgirl ni attribuer un second corps de simulation au duo.',
    visual: Object.freeze({ maxIllustratedWidth: 250 }),
  },
  {
    id: 'sideshow-carpomni', fighterId: 'pomni',
    nativeFacing: -1,
    name: 'Sideshow · Pomni — Voiture', sourceName: 'Car Pomni',
    staticConstraint: 'Conserver la silhouette de voiture et son visage visibles sur la référence ; ne pas lui ajouter un corps humain, une posture debout ni des membres masqués. La largeur visuelle ne change pas les collisions de Pomni.',
    visual: Object.freeze({ maxIllustratedWidth: 140 }),
  },
  {
    id: 'sideshow-balloongangle', fighterId: 'gangle',
    nativeFacing: -1,
    name: 'Gangle — Ballon', sourceName: 'Balloon Gangle',
    sourceKind: 'Produit dérivé officiel ; illustration pour Encore',
    sourceUrls: Object.freeze([SIDESHOW_COLLECTION_URL]),
    sourceScope: 'La collection officielle Good vs Evil identifie Balloon Gangle. Cette forme existe avant Sideshow dans la série principale ; son ajout au lot du 14 décembre ne constitue pas une première apparition dans la mini-série.',
    staticConstraint: 'Conserver la composition en ballon documentée et ses attaches visibles. Le cadrage entier de la garde conserve les marges ; aucune anatomie cachée ni nouvelle animation n’est déduite.',
    visual: Object.freeze({ maxIllustratedWidth: 100 }),
  },
  {
    id: 'sideshow-bazooble', fighterId: 'evilzooble', identityId: 'evilzooble',
    nativeFacing: -1,
    name: 'Bazooble — Good vs Evil', sourceName: 'Bazooble',
    relatedAppearanceIds: Object.freeze(['evilzooble', 'rivalbaseballzooble']),
    sourceKind: 'Produit dérivé officiel ; apparence d’un invité Encore',
    sourceScope: 'La figurine officielle nomme Bazooble et documente les deux mains-tronçonneuses. Le rattachement au double déjà enregistré comme evilzooble s’appuie sur les références secondaires d’identité consignées dans le dossier. Il conserve l’invité existant, sans ajouter un nouveau PNJ ni une transformation de Zooble.',
    staticConstraint: 'Conserver la tête jaune à pois roses, le corps rose et les deux mains-tronçonneuses de la référence. Aucun bazooka, dépliage inventé ou nouveau projectile. Le kit d’exhibition reste celui de l’invité evilzooble.',
    visual: Object.freeze({ maxIllustratedWidth: 290 }),
  },
  {
    id: 'sideshow-horsewhispererragatha', fighterId: 'ragatha',
    nativeFacing: -1,
    name: 'Sideshow · Ragatha — Dresseuse de chevaux', sourceName: 'Horse Whisperer Ragatha',
    staticConstraint: 'Conserver Ragatha et les éléments visibles de sa composition officielle. Les éléments associés font partie de la présentation statique ; ils ne deviennent pas un nouveau combattant ou une monture contrôlable.',
    visual: Object.freeze({ maxIllustratedWidth: 290 }),
  },
];

export const SIDESHOW_BASE_DEFINITIONS = Object.freeze(appearances.map(appearance => Object.freeze({
  ...appearance,
  directory: `../assets/encore/base-costumes/${appearance.id}`,
  introducedOn: '2026-12-14', nativeFacing: appearance.nativeFacing === -1 ? -1 : 1,
  sourceId: `glitch-${appearance.id}-20261214`,
  sourceTitle: `GLITCH — ${appearance.sourceName}, collection Good vs Evil`,
  sourceUrl: SIDESHOW_COLLECTION_URL,
  sourceUrls: appearance.sourceUrls || Object.freeze([SIDESHOW_COLLECTION_URL, SIDESHOW_EPISODE_URL]),
  traits: Object.freeze([...(SIDESHOW_BASE_REVIEWS[appearance.id]?.visibleTraits || [])]),
  sourceKind: appearance.sourceKind || 'Produit dérivé officiel associé à Sideshow ; illustration pour Encore',
  sourceScope: appearance.sourceScope || 'La collection officielle Good vs Evil identifie cette apparence. Les visuels du produit servent à la comparaison du dessin ; le lien de The Train One situe la mini-série et ne valide pas à lui seul chaque détail, vue ou proportion de l’épisode.',
  scope: 'Deux dessins indépendants : portrait de sélection et garde statique. La garde conserve la forme documentée dans tous les états sans dessin dédié. Techniques, statistiques et collisions restent celles de son propriétaire. Les poses adaptées au duel sont des illustrations Encore, sans certification canonique 1:1 de toutes les vues.',
  canonicalCostumeClaim: false,
})));
