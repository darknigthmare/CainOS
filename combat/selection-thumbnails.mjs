// Each row matches the corresponding eleven native portraits in the selection atlas.
// Stable IDs preserve each cell when a later catalogue inserts another fighter.
import { ART_FILES } from './offline-manifest.mjs';
import { continuationArchiveIllustrationOverride } from './continuation-base-content-20261214-b.mjs';
import { continuationCArchiveIllustrationOverride } from './continuation-base-content-20261214-c.mjs';
const published = new Set(ART_FILES);
const tileIds = [
  'pomni', 'jax', 'ragatha', 'gangle', 'zooble', 'kinger', 'caine', 'bubble', 'gummigoo', 'loolilalu', 'gloinkqueen',
  'fudge', 'abstractedkaufmo', 'baronmildenhall', 'queenie', 'kaufmo', 'ribbit', 'scratch', 'wormo', 'bizco', 'rattie', 'spike',
  'pinkcyclops', 'yellowclown', 'oyster', 'bulbcreature', 'abel', 'max', 'chad', 'orbsman', 'ming', 'marthamildenhall', 'ghostly',
  'angel', 'disappearingguy', 'committeemember', 'shrimpnpc', 'chineseroomnpc', 'blueai', 'cookiebutterfly', 'gummyelephant', 'giantcentipede', 'spudsycustomer', 'candyguardcyan',
  'candyguardblue', 'candyguardpurple', 'gummyworm', 'barrelmonkey', 'jeffery', 'mildenhallsouls', 'redmannequin', 'orangemannequin', 'yellowmannequin', 'magentamannequin', 'cellarabstraction',
  'aquaticabstraction', 'abstractedjax', 'abstractedqueenie', 'abstractedribbit', 'originalabstractedpomni', 'originalabstractedragatha', 'originalabstractedgangle', 'originalabstractedkinger', 'originalabstractedzooble', 'mannequin', 'additionalvoices',
  'stupidburgermannequin', 'cerealmannequin', 'peekingmannequin', 'bonepastor', 'abigailbrooks', 'suzieackerman', 'zoeyraghavan', 'rileyverselis', 'grantbest', 'leeroymateo', 'jaxfather',
  'jaxmother', 'evilpomni', 'eviljax', 'evilragatha', 'evilkinger', 'evilzooble', 'evilorbsman', 'jaxmindviolent', 'jaxmindcomic', 'jaxmindtrapped', 'horrorghost',
  'horrormonster', 'ragathamothershadow', 'laughingshadows', 'gloinkstar', 'gloinkcube', 'gloinkpyramid', 'gloinkcrescent', 'gloinkpin', 'gloinkround', 'sun', 'moon',
  'truthtellerfish', 'liarfish', 'creditsfish', 'healingbutterfly', 'themachine', 'floatingworm', 'abigailfriendone', 'abigailfriendtwo', 'bestchildren', 'destinybest', 'fourthcrocodile',
];
const tiles = new Map(tileIds.map((id, index) => [id, index]));
let atlas;

export async function paintRosterThumbnail(canvas, fighterId) {
  // The atlas predates these corrected rivals. Let the ordinary portrait path
  // draw their reviewed native selection instead of the historical atlas cell.
  if (continuationCArchiveIllustrationOverride(fighterId, 'selection', published)
    || continuationArchiveIllustrationOverride(fighterId, 'selection', published)) return false;
  const index = tiles.get(fighterId);
  if (index === undefined) return false;
  if (!atlas) {
    const image = new Image();
    image.src = new URL('./selection-artist-tiles.png', import.meta.url).href;
    atlas = image.decode().then(() => image).catch(() => {
      atlas = undefined;
      return null;
    });
  }
  const image = await atlas;
  if (!image) return false;
  const width = 96, height = 100;
  const x = (index % 11) * width, y = Math.floor(index / 11) * height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return false;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(image, x, y, width, height, 0, 0, canvas.width, canvas.height);
  return true;
}
