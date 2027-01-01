/**
 * Publication records for the second 14 December continuation.
 * Entries are added only after the actual native files have been inspected.
 * An absent entry keeps planned art out of the playable catalogue.
 */
const captureId = 'docs/art-generation/continuation-20261214-b/native-files.json';
const framing = 'Deux dessins indépendants en pied, silhouettes et accessoires contenus. Aucun pixel alpha ≥ 12 ne touche un bord ; dimensions et limites mesurées dans native-files.json.';
const transparency = 'PNG RGBA natifs, copiés à l’identique. Fond transparent et alpha des marges contrôlés ; les pixels périphériques de faible alpha sont conservés sans détourage ni retouche.';
const proportions = 'Dessin redimensionné uniformément par le moteur. La comparaison porte sur les traits visibles ; les mesures et toutes les vues du modèle animé ne sont pas certifiées.';
const scope = 'Portrait et garde statique. La garde reste identique dans les états sans dessin spécifique ; aucune animation de combat ajoutée. Identité, propriétaire, corps de simulation et techniques existants conservés.';

export const CONTINUATION_20261214_BASE_REVIEWS = Object.freeze({
  'sideshow-eviljax': {
    status: 'verified-base-files',
    sha256: {
      selection: '0bebc566def4fc39ad525e7256102e39b422915e5ea28dd348326641436bf09e',
      stance: '6d748c013ea281a7d2385945884ccc647501e79dd1d8e6018884934f0fd80569',
    },
    visibleTraits: [
      'Lapin rose aux longues oreilles, yeux jaunes à pupilles carrées et sourire aux dents jaunes.',
      'Salopette lavande unie à revers, boutons et gants jaunes, grands pieds roses.',
      'Sourcils relevés et mains ouvertes ; aucun nœud rouge ni rapiéçage ajouté.',
    ],
    identityEvidence: 'Comparaison avec la figurine GLITCH Evil Jax Animatez et la collection Good vs Evil. Cette paire corrige le rival eviljax existant et ses anciennes cartes ; elle ne crée pas une transformation du Jax principal.',
    framing, transparency, proportions, issues: [], scope, captureId,
  },
  'sideshow-evilragatha': {
    status: 'verified-base-files',
    sha256: {
      selection: '71fc277f6d54c892a5e2383a04c1f88d2582f59a5cc33aab4fbfac80a15f1a99',
      stance: '78347f94abba7291f919ea32bc2f5b5d978a880fc869476afcebe86c0ba1071d',
    },
    visibleTraits: [
      'Poupée aux cheveux de laine bleus, grand nœud rose, œil bouton rouge cousu en croix et autre œil blanc/violet.',
      'Robe rose à pièces rapportées rose foncé, col et bordures blancs, chaussures brunes.',
      'Nez triangulaire rouge et bouche rouge à dents triangulaires ; mains libres dans cette paire sans arme.',
    ],
    identityEvidence: 'Comparaison du produit officiel Good vs Evil nommé Evil Ragatha et du plan Sideshow vers 43 secondes. Les cheveux bleus, la robe rose et le bouton rouge remplacent la présentation ancienne du rival evilragatha ; son kit reste inchangé.',
    framing, transparency, proportions, issues: [], scope, captureId,
  },
  'sideshow-kingerhammerrope': {
    status: 'verified-base-files',
    sha256: {
      selection: 'cff5d9756912b5f31e450e4de13645a11664c521a9dbfc9861307a8ff126f7e0',
      stance: '2b098a6618a014f9854c7e91261439ab1e3b6d97a5fd2f746c5e98f77706a4a9',
    },
    visibleTraits: [
      'Corps de pièce d’échecs en bois, yeux globuleux à iris verts et robe pourpre bordée de fourrure claire mouchetée.',
      'Seau métallique brun/bronze renversé sur la tête, avec anse et poignée sous le visage.',
      'Deux gants clairs flottants : marteau à manche brun et corde torsadée orange/brune ; aucun bras ajouté.',
    ],
    identityEvidence: 'Photogramme de la bande-annonce officielle Sideshow vers 79 secondes : casque-seau, marteau et corde observés. Costume de Kinger existant ; le nom décrit ces objets et ne remplace pas l’ancienne tenue bugtamerkinger au cerceau.',
    framing, transparency, proportions, issues: [], scope, captureId,
  },
  'sideshow-evilragatharifle': {
    status: 'verified-base-files',
    sha256: {
      selection: 'e62569d8ee9c04470f5bae7d3ee90e383489aef4b1f3e3a09ab9d60d4810afee',
      stance: 'ee866056d5435592cf124e3b2fac07e156fa50504103e1e59f23ff014a72bc4e',
    },
    visibleTraits: [
      'Evil Ragatha conserve ses cheveux bleus, son nœud rose, son bouton rouge et sa robe rose rapiécée à bordure blanche.',
      'Grand accessoire noir à canon long, large embout cylindrique et bipied visible, tenu à deux mains.',
      'Garde de repos, canon abaissé ; silhouette complète et pieds visibles. Aucun ajout de lunette de visée.',
    ],
    identityEvidence: 'Le photogramme officiel Sideshow vers 43 secondes montre Evil Ragatha avec ce fusil et son bipied. Les premiers dessins portant une lunette ou un canon évasé ont été écartés. La garde de repos est une composition Encore, sans prétendre reproduire une pose animée.',
    framing: 'Deux dessins indépendants en pied, accessoire entier. La garde corrigée conserve une frange alpha ≤ 21 au bord supérieur ; aucun élément opaque n’est tronqué, les limites alpha ≥ 128 commencent à y5. Dimensions et limites détaillées dans native-files.json.',
    transparency: 'PNG RGBA natifs, copiés à l’identique. La première garde de repos montrait une brume claire sous l’ourlet et près de la jambe : remplacée par une sortie corrigée via imagegen, puis revue à nouveau. Le dernier fichier conserve ses pixels périphériques de faible alpha sans retouche locale.',
    proportions: 'Échelle uniforme à la hauteur du rival existant. L’ancre horizontale 0,223 place le corps vers x416 de la garde native, au lieu de centrer la longueur du fusil. Ce réglage de présentation conserve le corps et les zones de contact de simulation.',
    issues: [],
    scope: 'Deux dessins statiques distincts de la paire sans arme. L’accessoire ne crée aucune mécanique de tir ou de munitions : les techniques du rival evilragatha restent inchangées. Proportions, parties masquées et actions animées non certifiées à l’identique.',
    captureId,
  },
});

export const CONTINUATION_20261214_STAGE_REVIEWS = Object.freeze({
  pomniroom: {
    status: 'verified-scene-file',
    sha256: '8376e4410818957a170c304e82df314983d17999f21a43517cd7c78b3c97c404',
    visibleTraits: [
      'Murs rouges encadrés de bandes bleues, porte brune à panneaux et bouton doré.',
      'Lit à tête de bois ocre arrondie et pointes latérales, draperie et literie rouges.',
      'Cubes alphabet colorés empilés et sol rouge aux deux lignes dorées ; premier plan dégagé.',
    ],
    framing: 'Peinture native opaque de 1672 × 941 pixels. Lit et mobilier placés en arrière de la piste ; largeur recomposée pour le duel 1280 × 720.',
    issues: [],
    scope: 'Comparaison aux aperçus officiels de l’épisode 2 vers 80–90 secondes. Le tableau intérieur, l’agencement et les surfaces hors champ restent une recomposition Encore. Les vignettes de 320 × 180 pixels ne valident pas une architecture complète ni une correspondance pixel à pixel.',
    captureId,
  },
  therapyroom: {
    status: 'verified-scene-file',
    sha256: '62240427b3d65e2f491dbc3aeeb1e0dfaf385df9af07541fb637e89541d936f8',
    visibleTraits: [
      'Canapé rouge capitonné aux accoudoirs courbes, murs bruns et cadres de paysages surréalistes.',
      'Table ronde en bois, lampe à abat-jour blanc et plante verte, rideau rouge et draperie orange festonnée.',
      'Grand sol en damier noir/crème, élargi au premier plan pour la piste de duel.',
    ],
    framing: 'Peinture native opaque de 1672 × 941 pixels. Le sol de duel est dégagé devant le canapé ; décor entier dans un seul plan statique.',
    issues: [],
    scope: 'Comparaison aux aperçus officiels de l’épisode 3 vers 630–730 secondes. Mobilier, couleurs et damier sont observés ; leurs dimensions, l’extension du sol et le raccord des différents angles sont adaptés à Encore. La caisse Zooble’s de l’insert est absente ; aucune salle de contrôle de Caine n’est déduite.',
    captureId,
  },
  caoffice: {
    status: 'verified-scene-file',
    sha256: 'a356593752fc070a9709e6001a16842b1492c9aa0a4a551e7a8f38860e24e4a8',
    visibleTraits: [
      'Plateau gris froid, plafond suspendu en dalles et rangées de plafonniers fluorescents blancs.',
      'Colonnes, cloisons basses et stores vénitiens ; postes à surfaces sombres et écrans CRT beiges.',
      'Claviers et souris beiges, écrans noirs ; large sol gris dégagé au centre sans logo C&A inventé sur un poste.',
    ],
    framing: 'Peinture native opaque de 1672 × 941 pixels. Les postes bordent une piste centrale ; perspective et largeur adaptées à la caméra de duel.',
    issues: [],
    scope: 'Comparaison aux aperçus officiels de l’épisode 8 vers 1460–1480 secondes. L’implantation, la profondeur et le mobilier secondaire restent une recomposition Encore. Le plan du logo C&A proche du fort de Kinger ne prouve pas sa présence sur ces postes ; aucun plan complet du bâtiment n’est revendiqué.',
    captureId,
  },
});
