// Free-match casting. The programme catalogue stays fixed for saved routes.
// Each ID refers to an inspected native cutout, or to the separate portrait
// mounted on a Circus monitor when the archive only contains a bust.
const cast = [
  { role: 'Invité', width: 78, height: 214, color: '#efba78', ids: [
    'mannequin', 'additionalvoices', 'stupidburgermannequin', 'cerealmannequin',
    'peekingmannequin', 'bonepastor', 'abigailbrooks', 'suzieackerman', 'zoeyraghavan',
    'rileyverselis', 'grantbest', 'leeroymateo', 'jaxfather', 'jaxmother',
  ] },
  { role: 'Rival', width: 82, height: 216, color: '#f99896', ids: [
    'evilpomni', 'eviljax', 'evilragatha', 'evilkinger', 'evilzooble', 'evilorbsman',
    'jaxmindviolent', 'jaxmindcomic', 'jaxmindtrapped',
  ] },
  { role: 'Apparition', width: 90, height: 204, color: '#a89cf1', ids: [
    'horrorghost', 'horrormonster', 'ragathamothershadow', 'laughingshadows',
  ] },
  { role: 'Gloink', width: 83, height: 116, color: '#a5dd71', ids: [
    'gloinkstar', 'gloinkcube', 'gloinkpyramid', 'gloinkcrescent', 'gloinkpin', 'gloinkround',
  ] },
  { role: 'Astre', width: 118, height: 162, color: '#ffd87b', ids: ['sun', 'moon'] },
  { role: 'Créature', width: 91, height: 138, color: '#6ed9cf', ids: [
    'truthtellerfish', 'liarfish', 'creditsfish', 'healingbutterfly', 'themachine',
  ] },
  { role: 'Créature', width: 138, height: 92, color: '#8fbedb', ids: ['floatingworm'] },
  { role: 'Projection', width: 115, height: 160, color: '#a6e9e2', ids: [
    'abigailfriendone', 'abigailfriendtwo', 'bestchildren', 'destinybest', 'fourthcrocodile',
  ] },
];

const outfits = [
  ['rivalbaseballzooble', 'evilzooble'], ['rivalbaseballpinkgiant', 'evilorbsman'],
  ['rivalbaseballragatha', 'evilragatha'], ['rivalbaseballjax', 'eviljax'],
  ['rivalbaseballkinger', 'evilkinger'], ['abelmannequin', 'abel'], ['abelfullbody', 'abel'],
  ['bestchildren-b', 'bestchildren', 'Enfant Best B'],
  ['laughingshadows-b', 'laughingshadows', 'Ombre rieuse B'],
  ['laughingshadows-c', 'laughingshadows', 'Ombre rieuse C'],
  ['mildenhallsouls-b', 'mildenhallsouls', 'Âme de Mildenhall B'],
  ['mildenhallsouls-c', 'mildenhallsouls', 'Âme de Mildenhall C'],
];

// Native three-quarter and profile drawings which look left in the archive.
// Symmetric and front-on cutouts use the renderer's usual right-facing baseline.
const looksLeft = new Set(['truthtellerfish', 'fourthcrocodile', 'bonepastor', 'horrorghost',
  'abelmannequin', 'rivalbaseballpinkgiant', 'rivalbaseballkinger', 'stupidburgermannequin',
  'peekingmannequin', 'bestchildren-a', 'abigailfriendone', 'abigailfriendtwo']);

function archiveSprite(id, projection = false) {
  const drawing = id === 'bestchildren' ? 'bestchildren-a' : id;
  const src = '../assets/encore/selection/' + drawing + '.png';
  return { src, cols: 1, rows: 1, col: 0, row: 0, baseOnly: true,
    selectionArt: src, stanceArt: src, projection, nativeFacing: looksLeft.has(drawing) ? -1 : 1, matteMode: 'preserve-source' };
}

export function createGuestRoster(archive, costumeCatalogue, buildFighter) {
  const records = new Map(archive.map(entry => [entry.id, entry]));
  const evilPomni = costumeCatalogue.find(entry => entry.id === 'evilpomni-pendantz');
  const fighters = cast.flatMap(({ ids, role, width, height, color }) => ids.map(id => {
    const entry = records.get(id);
    const sprite = id === 'evilpomni' ? { ...evilPomni.sprite, illustrationId: evilPomni.id } : archiveSprite(id, role === 'Projection');
    const name = id === 'bestchildren' ? 'Enfants Best' : entry.name;
    const title = role === 'Projection' ? 'Projection sur un moniteur du cirque' : 'Invité des duels libres';
    return buildFighter({ id, name, role, color, width, height, sprite, title });
  }));
  const costumes = outfits.map(([id, fighterId, name]) => ({
    id, fighterId, baseFighterId: fighterId, name: name || records.get(id).name,
    sprite: archiveSprite(id, fighterId === 'bestchildren'), category: 'variant',
    provenance: 'Apparence des archives pour les duels libres.',
  }));
  return { fighters, costumes };
}

// These two archive cards refer to the same Evil Pomni. The reviewed Pendantz
// drawing already used in the wardrobe supplies her guest stance and portrait.
// Bazooble names the documented appearance of the existing evilzooble guest;
// the alias resolves only when the complete Sideshow pair is published.
export const GUEST_ARCHIVE_ALIASES = Object.freeze({
  rivalbaseballpomni: 'evilpomni', bazooble: 'sideshow-bazooble',
});
