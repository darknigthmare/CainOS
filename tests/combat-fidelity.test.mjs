import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { CombatEngine, FIXED_DT } from '../combat/engine.mjs';
import { FIGHTERS, MOVES, MOVE_SLOTS, STAGES, SOURCES, VARIANTS, getFighter, getReplayFighter } from '../combat/data.mjs';
import {
  FIDELITY_SOURCES, FIGHTER_FIDELITY, MOVE_FIDELITY, STAGE_FIDELITY,
  getFighterFidelity, getMoveFidelity, getStageFidelity, getFidelitySources,
} from '../combat/fidelity.mjs';
import { COSTUME_FIDELITY, getCostumeFidelity } from '../combat/costume-fidelity.mjs';
import { EXPANSION_DEFS } from '../combat/roster-expansion.mjs';
import { COSTUME_REFINEMENTS, REFINED_COSTUME_IDS } from '../combat/costume-refinements.mjs';

test('all playable fighters, techniques and stages expose the shared review records', () => {
  assert.deepEqual(Object.keys(FIGHTER_FIDELITY).sort(), FIGHTERS.map(f => f.id).sort());
  assert.deepEqual(Object.keys(MOVE_FIDELITY).sort(), MOVES.map(m => m.id).sort());
  assert.deepEqual(Object.keys(STAGE_FIDELITY).sort(), STAGES.map(s => s.id).sort());
  assert.equal(MOVES.length, FIGHTERS.length * MOVE_SLOTS.length);
  for (const fighter of FIGHTERS) {
    assert.equal(fighter.fidelity, getFighterFidelity(fighter.id));
    for (const slot of MOVE_SLOTS) assert.equal(fighter.moves[slot].fidelity, getMoveFidelity(fighter.id, slot));
  }
  for (const move of MOVES) assert.equal(move.fidelity, getMoveFidelity(move.fighterId, move.slot));
  for (const stage of STAGES) assert.equal(stage.fidelity, getStageFidelity(stage.id));
});

test('review records keep source scope, observations and invented combat separate', () => {
  const sourceIds = new Set(FIDELITY_SOURCES.map(s => s.id));
  assert.equal(sourceIds.size, FIDELITY_SOURCES.length);
  assert.equal(new Set(SOURCES.map(s => s.id)).size, SOURCES.length);
  for (const source of FIDELITY_SOURCES) {
    const url = new URL(source.url);
    assert.equal(url.protocol, 'https:');
    assert.ok(['www.glitchprod.com', 'static.wixstatic.com', 'steamcommunity.com', 'www.youtube.com', 'glitchproductions.store', 'smg4.store', 'www.tvmaze.com', 'www.comicsbeat.com', 'occ-0-3012-114.1.nflxso.net', 'static.wikia.nocookie.net', 'pbs.twimg.com', 'prtimes.jp', 'bsky.app'].includes(url.hostname), `Unreviewed source host: ${url.hostname}`);
    if (url.hostname === 'bsky.app') {
      assert.equal(source.id, 'glitch-sideshow-train-teaser-20261209');
      assert.equal(url.pathname, '/profile/glitchprod.com/post/3n4b5ogs3fg26');
      assert.equal(source.kind, 'Visuel promotionnel officiel');
    }
    if (url.hostname === 'smg4.store') {
      // The official store's terms identify Glitch Productions as operator.
      // This product reference supports only these three original crossovers.
      assert.equal(url.pathname, '/products/smg4-plush');
      assert.ok(['hommage', 'resident', 'fusion'].some(style =>
        source.id === `encore-kaufmo-smg4-${style}-20261127-completion`));
      assert.equal(source.kind, 'Création originale pour Encore avec références officielles');
      assert.match(source.scope, /créations Encore, non des apparitions officielles/);
    }
    if (url.hostname === 'www.tvmaze.com') {
      assert.equal(source.id, 'max-tvmaze-reproduction-20261127');
      assert.equal(url.pathname, '/characters/1304195/the-amazing-digital-circus-max');
      assert.equal(source.kind, 'Reproduction sur un hébergement tiers');
      assert.match(source.scope, /reproduction secondaire complète les cellules officielles/);
      assert.match(source.scope, /ne devient pas une source primaire et ne mesure pas les proportions du modèle/);
    }
    if (url.hostname === 'prtimes.jp') {
      // Animate Holdings' own release for its official Digital Circus café collaboration.
      assert.equal(url.pathname, '/main/html/rd/p/000008857.000016756.html');
      assert.equal(source.kind, 'Illustration officielle de collaboration commerciale');
      const reviewedCafeScopes = {
        'animate-cafe-ribbit': [/Pendantz Maid/, /ne qualifie pas le bas encore masqué de maidribbit/],
        'animate-cafe-kinger': [/corps conique et sa base entière/, /mains ne sont pas clairement attribuables à Kinger/, /gants flottants/, /sans ajout de bras/],
        'animate-cafe-pomni': [/silhouette entière, les deux jambes et les deux chaussures/, /mains croisées.*masquent une partie du haut du plastron/, /dos non montré/, /Distincte de maidpomni/],
        'animate-cafe-ragatha': [/grands nœuds bleus du tablier/, /distincte de maidragatha/, /surfaces arrière non visibles/, /Aucune présence en épisode/],
        'animate-cafe-gangle': [/Distinct de maidgangle/, /appendices gris lilas/, /anatomie des doigts et le dos masqué ne sont pas certifiés/, /aucune anatomie animale ou humaine supplémentaire/],
        'animate-cafe-zooble': [/Distincte de noirzooble/, /attaches partiellement masquées/, /aucune apparition en épisode/, /correspondance 1:1/],
        'animate-cafe-jax': [/Collaboration officielle DECOTTO/, /aucune tenue en épisode affirmée/],
        'animate-cafe-caine': [/Collaboration officielle DECOTTO/, /aucune tenue en épisode affirmée/],
      };
      assert.ok(Object.hasOwn(reviewedCafeScopes, source.id), 'Unreviewed Animate Café source');
      for (const scope of reviewedCafeScopes[source.id]) assert.match(source.scope, scope, source.id);
    }
    if (source.kind === 'Vignettes de l’épisode officiel') {
      const reviewedStoryboards = {
        'glitch-barnoir-storyboards': { video: 'L4p2gN2CzsA', time: '690', limits: [/Aucun visionnage du flux complet revendiqué/] },
        'glitch-softballfield-storyboards': { video: 'L4p2gN2CzsA', time: '1120', limits: [/Aucun visionnage du flux complet revendiqué/] },
        'glitch-pilot-locations-20261127': { video: 'HwAPLk_sQ3w', time: null, limits: [/230\/260 s/, /650\/740 s/, /990\/1010 s/, /Horodatages approximatifs/, /Aucun visionnage du flux complet, mesure de décor ni détail occulté certifié/] },
        'glitch-canyon-storyboards-20261127': { video: '4ofJpOEXrZs', time: '420', limits: [/420 et 520 s/, /Les véhicules masquent une partie du sol/, /La cour du palais ne sert pas de référence à cette route/] },
        'glitch-manor-storyboards-20261127': { video: 'bKjfw77cxeQ', time: '180', limits: [/180\/220 s/, /détails, objets occultés et géométrie complète restent partiels/] },
        'glitch-max-episode2-storyboards-20261127': { video: '4ofJpOEXrZs', time: '1220', limits: [/340, 420, 1220 et 1240 s/, /ni un visionnage continu ni une mesure du modèle 3D/, /episode2-storyboards\.json/] },
      };
      assert.ok(Object.hasOwn(reviewedStoryboards, source.id), `Unreviewed episode storyboard source: ${source.id}`);
      const reviewed = reviewedStoryboards[source.id];
      assert.equal(url.hostname, 'www.youtube.com');
      assert.equal(url.pathname, '/watch');
      assert.equal(url.searchParams.get('v'), reviewed.video);
      assert.equal(url.searchParams.get('t'), reviewed.time);
      assert.match(source.scope, /320 × 180/);
      for (const limit of reviewed.limits) assert.match(source.scope, limit, source.id);
    }
    if (['static.wikia.nocookie.net', 'pbs.twimg.com'].includes(url.hostname)) {
      assert.equal(source.kind, 'Copie sur un hébergement tiers');
      assert.match(source.scope, /tiers|republiée/);
      assert.match(source.scope, /pas vérifiée directement|sans mesure ni comparaison directe/);
    }
    assert.ok(source.title && source.kind && source.scope);
    assert.ok(SOURCES.includes(source));
  }
  const all = [...Object.values(FIGHTER_FIDELITY), ...Object.values(MOVE_FIDELITY), ...Object.values(STAGE_FIDELITY)];
  for (const item of all) {
    assert.ok(Array.isArray(item.sourceIds));
    assert.ok(Array.isArray(item.observedTraits));
    assert.ok(item.combatAdaptation.length > 30);
    assert.ok(item.reviewStatus && item.reviewScope.length > 30);
    for (const id of item.sourceIds) assert.ok(sourceIds.has(id), `unresolved primary source: ${id}`);
    if (item.reviewStatus === 'Épisode à revoir') assert.deepEqual(item.observedTraits, []);
    if (item.reviewStatus === 'Référence visuelle consultée') {
      assert.ok(item.observedTraits.length > 0);
      assert.ok(getFidelitySources(item.sourceIds).some(s => ['Visuel officiel', 'Vignettes de l’épisode officiel'].includes(s.kind)), `Unreviewed visual source: ${item.sourceIds.join(', ')}`);
    }
  }
  for (const move of Object.values(MOVE_FIDELITY)) {
    assert.equal(move.reviewStatus, 'Adaptation de combat');
    assert.match(move.reviewScope, /pas l’exécution du coup/);
  }
  assert.deepEqual(STAGE_FIDELITY.training.sourceIds, []);
  assert.equal(STAGE_FIDELITY.training.reviewStatus, 'Création originale');
  assert.equal(STAGE_FIDELITY.lake.reviewStatus, 'Référence visuelle consultée — comparaison partielle');
  assert.deepEqual(STAGE_FIDELITY.lake.sourceIds, ['ep1', 'glitch-pilot-locations-20261127']);
  assert.match(STAGE_FIDELITY.lake.reviewScope, /forme précise de la rive et les détails de la tour restent des adaptations/);
  assert.match(STAGE_FIDELITY.lake.reviewScope, /Aucune certification canonique 1:1 ni géographie mesurée/);
});

test('the forty promoted NPCs keep an open episode review with an individual atlas sprite record', () => {
  assert.equal(EXPANSION_DEFS.length, 40);
  for (const def of EXPANSION_DEFS) {
    const item = FIGHTER_FIDELITY[def.id];
    assert.ok(item, def.id);
    assert.equal(item.reviewStatus, 'Épisode à revoir', def.id);
    assert.deepEqual(item.observedTraits, [], def.id);
    assert.ok(item.sourceIds.includes(def.sourceId), def.id);
    const review = item.assetReview;
    assert.equal(review.status, 'Revue technique 0.7.0 effectuée', def.id);
    assert.equal(review.captureId, `expansion-sprites-0.7.0#${def.id}`, def.id);
    assert.match(review.sheet, /^cainos-pixel-cast-sheet.*\.png$/, def.id);
    assert.ok(review.cell.length > 5, def.id);
    assert.match(review.extractedSize, /^\d+ × \d+ px$/, def.id);
    assert.ok(review.visibleTraits.length >= 2 && review.visibleTraits.every(trait => trait.length > 20), def.id);
    for (const field of ['framing', 'transparency', 'proportions', 'identityEvidence']) assert.ok(review[field].length > 30, `${def.id}:${field}`);
    assert.ok(Array.isArray(review.issues), def.id);
    assert.match(review.proportions, new RegExp(`corps de simulation ${def.width} × ${def.height} px`), def.id);
    assert.ok(!/^Validé|^Certifié|^Conforme/.test(review.status), def.id);
  }
  assert.equal(Object.values(FIGHTER_FIDELITY).filter(item => item.assetReview).length, 40);
});

test('sprite reviews record identity contradictions and framing defects instead of smoothing them over', () => {
  assert.match(FIGHTER_FIDELITY.scratch.assetReview.identityEvidence, /chien/);
  assert.match(FIGHTER_FIDELITY.scratch.assetReview.issues.join(' '), /chat rayé/);
  assert.match(FIGHTER_FIDELITY.chineseroomnpc.assetReview.issues.join(' '), /diorama/);
  assert.match(FIGHTER_FIDELITY.barrelmonkey.assetReview.issues.join(' '), /Aucun tonneau/);
  assert.match(FIGHTER_FIDELITY.mildenhallsouls.assetReview.issues.join(' '), /deux entités/);
  assert.match(FIGHTER_FIDELITY.angel.assetReview.identityEvidence, /spectre du manoir/);
  for (const id of ['ghostly', 'committeemember', 'gummyworm', 'barrelmonkey', 'mildenhallsouls', 'orangemannequin', 'yellowmannequin', 'magentamannequin', 'wormo', 'bizco', 'pinkcyclops', 'bulbcreature', 'gummyelephant', 'abel', 'candyguardcyan', 'candyguardblue', 'candyguardpurple']) {
    assert.match(FIGHTER_FIDELITY[id].assetReview.framing, /reste|restent|traîne|apparaît|contient|touche|flotte|détaché/, id);
  }
  assert.deepEqual(FIGHTER_FIDELITY.angel.sourceIds, ['ep3']);
  assert.deepEqual(FIGHTER_FIDELITY.abel.sourceIds, ['ep1', 'ep7']);
  assert.deepEqual(FIGHTER_FIDELITY.blueai.sourceIds, ['ep1', 'ep9']);
  assert.deepEqual(FIGHTER_FIDELITY.magentamannequin.sourceIds, ['ep1', 'ep2']);
  assert.deepEqual(FIGHTER_FIDELITY.disappearingguy.sourceIds, ['ep1', 'ep5', 'ep6']);
  assert.match(FIGHTER_FIDELITY.disappearingguy.reviewScope, /épisodes 5 et 6/);
  assert.throws(() => FIGHTER_FIDELITY.scratch.assetReview.issues.push('mutation'), TypeError);
});

test('the nine episode references retain later costumes without claiming to have reviewed them', () => {
  for (let i = 1; i <= 9; i++) {
    const [source] = getFidelitySources([`ep${i}`]);
    assert.equal(source.kind, 'Épisode officiel');
    assert.match(source.url, /^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}$/);
  }
  assert.equal(VARIANTS.length, 52);
  for (const variant of VARIANTS) {
    assert.equal(variant.fidelity, getCostumeFidelity(variant.id));
    assert.notEqual(variant.fidelity, getFighterFidelity(variant.baseFighterId), 'a base appearance review must not certify its costumes');
    assert.ok(!/^Validé|^Certifié|^Conforme/.test(variant.fidelity.reviewStatus));
  }
  for (const id of ['baseballpomni', 'shadowcaine', 'maidjax', 'workgangle']) assert.ok(VARIANTS.some(v => v.id === id));
});

test('the Void, cellar and resident corridor cannot borrow an unrelated visual as proof', () => {
  assert.ok(STAGE_FIDELITY.void.sourceIds.includes('glitch-void'));
  assert.ok(!STAGE_FIDELITY.void.sourceIds.includes('glitch-undermap'));
  assert.ok(!STAGE_FIDELITY.void.sourceIds.includes('glitch-false-exit'));
  assert.ok(STAGE_FIDELITY.cellar.sourceIds.includes('glitch-cellar'));
  assert.ok(!STAGE_FIDELITY.backstage.sourceIds.includes('glitch-false-exit'));
  assert.deepEqual(STAGE_FIDELITY.backstage.sourceIds, ['ep1', 'glitch-pilot-locations-20261127']);
  assert.deepEqual(STAGE_FIDELITY.backstage.observedTraits, [
    'Couloir à bandes verticales roses, saumon et violettes, fines moulures claires et tapis rouge.',
    'Petites portes brunes à médaillons, images abstraites encadrées, plafonniers clairs et arche au fond.',
  ]);
  assert.match(STAGE_FIDELITY.backstage.reviewStatus, /comparaison partielle/);
  assert.match(STAGE_FIDELITY.backstage.reviewScope, /Deux cellules officielles du pilote/);
  assert.match(STAGE_FIDELITY.backstage.reviewScope, /Ordre et nombre des chambres.*ne sont pas certifiés/);
  const corridorSources = getFidelitySources(STAGE_FIDELITY.backstage.sourceIds);
  assert.equal(corridorSources.filter(source => source.kind === 'Copie sur un hébergement tiers').length, 0);
  const pilot = corridorSources.find(source => source.id === 'glitch-pilot-locations-20261127');
  assert.equal(pilot.url, 'https://www.youtube.com/watch?v=HwAPLk_sQ3w');
  assert.equal(pilot.kind, 'Vignettes de l’épisode officiel');
  assert.match(pilot.scope, /650\/740 s/);
  assert.match(pilot.scope, /Horodatages approximatifs/);
  assert.match(STAGES.find(s => s.id === 'cellar').description, /yeux multicolores/);
  assert.match(STAGES.find(s => s.id === 'void').description, /blanc et irisé/);
});

test('unknown IDs fail closed and shared review data cannot be mutated by a consumer', () => {
  for (const id of ['unknown', '__proto__', 'constructor', 'toString']) {
    assert.equal(getFighterFidelity(id), null);
    assert.equal(getStageFidelity(id), null);
    assert.equal(getMoveFidelity(id, 'specialBack'), null);
    assert.equal(getMoveFidelity('pomni', id), null);
    assert.equal(getCostumeFidelity(id), null);
    assert.deepEqual(getFidelitySources([id]), []);
  }
  assert.deepEqual(getFidelitySources(null), []);
  assert.equal(getFidelitySources(['ep1', 'ep1']).length, 1);
  assert.throws(() => FIGHTER_FIDELITY.pomni.observedTraits.push('unverified claim'), TypeError);
  assert.throws(() => MOVE_FIDELITY['pomni.specialBack'].sourceIds.push('unknown'), TypeError);
  assert.throws(() => COSTUME_FIDELITY.maidjax.assetReview.visibleTraits.push('unverified claim'), TypeError);
  assert.throws(() => COSTUME_FIDELITY.workgangle.assetReview.issues.push('mutation'), TypeError);
});

test('all 52 costumes have an individual technical review independent of canonical evidence', () => {
  assert.deepEqual(Object.keys(COSTUME_FIDELITY).sort(), VARIANTS.map(v => v.id).sort());
  for (const [id, item] of Object.entries(COSTUME_FIDELITY)) {
    assert.ok(Array.isArray(item.sourceIds) && Array.isArray(item.observedTraits), id);
    assert.equal(getFidelitySources(item.sourceIds).length, item.sourceIds.length, id);
    assert.ok(item.combatAdaptation.includes('mêmes dix techniques'), id);
    assert.ok(item.reviewStatus && item.reviewScope.length > 30, id);
    const review = item.assetReview;
    if (id === 'abstractedqueeniedark') {
      assert.equal(item.sourceKind, 'official-identity');
      assert.deepEqual(item.observedTraits, []);
      assert.match(item.reviewStatus, /comparaison visuelle ouverte/);
      assert.match(review.status, /^Revue technique (?:à reprendre|partielle)/);
      assert.ok(review.visibleTraits.length >= 1 && review.visibleTraits.every(t => t.length > 15));
      for (const field of ['identityEvidence', 'framing', 'transparency', 'proportions']) assert.ok(review[field].length > 35, id + ':' + field);
      assert.ok(Array.isArray(review.issues) && review.issues.length >= 2);
      continue;
    }
    assert.match(review.status, /^Revue technique (?:0\.6\.0 )?effectuée/, id);
    assert.ok(review.visibleTraits.length >= 2 && review.visibleTraits.every(t => t.length > 15), id);
    for (const field of ['identityEvidence', 'framing', 'transparency', 'proportions']) assert.ok(review[field].length > 35, `${id}:${field}`);
    assert.ok(Array.isArray(review.issues), id);
    assert.match(review.captureId, new RegExp(`^costumes-(?:0\\.4\\.0-page-[1-5]|0\\.6\\.0)#${id}$`));
    if (item.observedTraits.length) {
      assert.ok(item.sourceIds.length > 0, `${id}: no unsupported canonical observations`);
      assert.ok(item.reviewStatus.startsWith('Comparaison partielle —'), id);
    } else assert.ok(['Épisode à revoir', 'Référence de costume à identifier'].includes(item.reviewStatus));
  }
  assert.equal(Object.values(COSTUME_FIDELITY).filter(v => v.observedTraits.length).length, 7);
  assert.match(COSTUME_FIDELITY.gangletragedy.reviewScope, /masque triste entier/);
  assert.match(COSTUME_FIDELITY.maidjax.reviewScope, /cœur violet/);
  assert.match(COSTUME_FIDELITY.workgangle.reviewScope, /cravate pâle/);
  assert.match(COSTUME_FIDELITY.gloinkqueenscale.assetReview.issues.join(' '), /True Scale/);
  assert.match(COSTUME_FIDELITY.groundedcaine.assetReview.identityEvidence, /ne démontre pas une perte de pouvoirs/);
  assert.deepEqual(COSTUME_FIDELITY.inertbubble.observedTraits, []);
});

test('twenty presentation replacements keep their archive identity and do not invent canonical approval', () => {
  assert.equal(REFINED_COSTUME_IDS.length, 20);
  for (const id of REFINED_COSTUME_IDS) {
    const variant = VARIANTS.find(item => item.id === id);
    const refinement = COSTUME_REFINEMENTS[id];
    assert.ok(variant && variant.baseFighterId && variant.category === 'variant', id);
    assert.deepEqual(variant.sprite, { ...variant.sprite, ...refinement.sprite }, id);
    assert.equal(variant.sprite.matteMode, 'native-alpha');
    assert.ok(variant.fidelity.assetReview.resolvedIssues.length, id);
    assert.equal(variant.fidelity.assetReview.captureId, `costumes-0.6.0#${id}`);
    assert.ok(!/certifi[ée]e? conforme|fidélité totale|100\s*%|1:1/.test(variant.fidelity.reviewStatus));
    assert.equal(variant.sprite.paletteSwap, undefined, id);
  }
  assert.throws(() => COSTUME_REFINEMENTS.maidjax.sprite.sourceRect.width = 1, TypeError);
});

test('transparent repairs retain technical limits separately from observed canonical details', () => {
  const canonCompared = REFINED_COSTUME_IDS.filter(id => COSTUME_FIDELITY[id].observedTraits.length);
  assert.equal(canonCompared.length, 6);
  for (const id of REFINED_COSTUME_IDS.filter(id => !canonCompared.includes(id))) {
    assert.deepEqual(COSTUME_FIDELITY[id].observedTraits, [], id);
    assert.ok(!COSTUME_FIDELITY[id].reviewStatus.startsWith('Comparaison partielle'), id);
  }
  assert.match(COSTUME_FIDELITY.inertbubble.assetReview.transparency, /Alpha natif partiel/);
  assert.match(COSTUME_FIDELITY.gloinkqueenscale.assetReview.issues.join(' '), /ne constitue toujours pas une mesure canonique/);
  assert.equal(VARIANTS.find(item => item.id === 'gloinkqueenscale').sprite.component, 'largest');
  assert.equal(VARIANTS.find(item => item.id === 'gloinkqueenscale').sprite.nativeFacing, -1);
  const queen = getFighter('gloinkqueen');
  assert.equal(queen.id, 'gloinkqueen');
  assert.deepEqual(queen.sprite, VARIANTS.find(item => item.id === 'gloinkqueenscale').sprite, 'The original Queen also uses the isolated native-alpha artwork');
  assert.deepEqual(queen.visual, { width: 420, height: 150, profile: 'giant' });
  assert.deepEqual(queen.combat.simulationBody, { width: 420, height: 150, crouchHeight: 80 });
});

test('consulted references identify their exact scope rather than certifying poses or merchandise proportions', () => {
  const [interview] = getFidelitySources(['temmer-interview']);
  assert.equal(interview.kind, 'Entretien primaire');
  assert.match(interview.scope, /ne certifient aucune pose ni aucun costume/);
  for (const id of ['store-maid-jax', 'store-gangle-masks', 'store-gangle-figure', 'store-spudsy-gangle', 'store-costume-group', 'store-spudsy-ragatha']) {
    const [source] = getFidelitySources([id]);
    assert.equal(source.kind, 'Produit dérivé officiel');
    assert.match(source.url, /\/cdn\/shop\/files\//);
    assert.match(source.scope, /ne mesure pas les proportions/);
  }
  assert.match(FIGHTER_FIDELITY.jax.reviewScope, /peau violette/);
  assert.match(FIGHTER_FIDELITY.jax.reviewScope, /Aucun dessin de combat dédié/);
});

// Computed from the published e71b08c rules, not from getReplayFighter.
// 7a2bf03 (0.1.0) and d8c5c7b (0.2.0) have identical authored combat rules.
const LEGACY_RULES_SHA256 = 'd1e4b7fdfbc14ababedaa7d18118122edfabcd2d2bf5ad653db9528c5daddd6f';
const UNCHANGED_RULES_SHA256 = '879660d4a347385d1224ad09a1b6de2e9a1c0ac990356bc7b4e50e922e46f1be';
const canonical = value => Array.isArray(value) ? value.map(canonical) : value && typeof value === 'object'
  ? Object.fromEntries(Object.keys(value).filter(k => k !== 'fidelity').sort().map(k => [k, canonical(value[k])]))
  : value;
const rulesDigest = (fighters, omitRetreats = false) => {
  const rules = fighters.map(f => {
    const moves = { ...f.combat.moves };
    if (omitRetreats && ['pomni', 'abstractedkaufmo'].includes(f.id)) delete moves.specialBack;
    return { id: f.id, power: f.power, speed: f.speed, reach: f.reach, stats: f.stats, visual: f.visual, combat: { ...f.combat, moves } };
  });
  return createHash('sha256').update(JSON.stringify(canonical(rules))).digest('hex');
};

const ORIGINAL_FIGHTER_IDS = new Set(['pomni', 'jax', 'ragatha', 'gangle', 'zooble', 'kinger', 'caine', 'bubble', 'gummigoo', 'loolilalu', 'gloinkqueen', 'fudge', 'abstractedkaufmo', 'baronmildenhall']);
const originalFighters = FIGHTERS.filter(fighter => ORIGINAL_FIGHTER_IDS.has(fighter.id));

test('every old combat rule and body remains exact for 0.1.0 and 0.2.0 replays', () => {
  for (const version of ['0.1.0', '0.2.0']) {
    const fighters = originalFighters.map(f => getReplayFighter(f.id, version));
    assert.equal(rulesDigest(fighters), LEGACY_RULES_SHA256, version);
    for (const fighter of fighters) assert.equal(fighter.moves, fighter.combat.moves);
  }
  assert.equal(rulesDigest(originalFighters, true), UNCHANGED_RULES_SHA256, 'only the two retreat definitions may change in this pass');
  for (const fighter of FIGHTERS) assert.equal(getReplayFighter(fighter.id, '0.3.0'), fighter);
  assert.notEqual(getReplayFighter('pomni', '0.2.0').moves.specialBack, getFighter('pomni').moves.specialBack);
});

test('all fourteen kits and 140 techniques stay mechanically identical between published 0.3.0 and 0.4.0', () => {
  // Independently derived from git show 171f422:combat/data.mjs. Only presentation
  // fields (visual, sprite, animation, fidelity) are omitted; all authored combat,
  // body, resource, passive, move, power/speed/reach and health fields are included.
  const mechanics = originalFighters.map(f => ({ id: f.id, power: f.power, speed: f.speed, reach: f.reach, stats: f.stats, combat: f.combat }));
  const digest = createHash('sha256').update(JSON.stringify(canonical(mechanics))).digest('hex');
  assert.equal(digest, '8c074267273275cb52fa8da66c62dacf258f12d578949dc9f9423b4b62f4e608');
  for (const fighter of FIGHTERS) {
    assert.equal(getReplayFighter(fighter.id, '0.3.0'), fighter);
    assert.equal(getReplayFighter(fighter.id, '0.4.0'), fighter);
    assert.equal(Object.keys(fighter.combat.moves).length, 10);
  }
});

function retreatTrace(id, version, options = {}) {
  const e = new CombatEngine({ fighters: [getReplayFighter(id, version), getFighter('jax')], stage: STAGES[0], cpu: [false, false], skipIntro: true });
  e.state.a.x = options.start ?? 500;
  e.state.b.x = options.reverse ? 250 : 1000;
  const move = e.state.a.f.combat.moves.specialBack;
  const total = move.startup + move.active + move.recovery;
  const deltas = [], positions = [], busy = [];
  let previous = e.state.a.x;
  for (let frame = 0; frame <= total; frame++) {
    e.step(FIXED_DT, frame === 0 ? [{ specialBack: true }, {}] : [{}, {}]);
    deltas.push(e.state.a.x - previous);
    positions.push(e.state.a.x);
    busy.push(!!e.state.a.attack);
    previous = e.state.a.x;
  }
  return { e, move, deltas, positions, busy, total };
}

for (const [id, startup, distance, step, recovery] of [['pomni', 5, 150, 10, 10], ['abstractedkaufmo', 8, 135, 9, 13]]) {
  test(`${id}: the new retreat moves continuously during fifteen active frames`, () => {
    const { e, move, deltas, positions, busy, total } = retreatTrace(id, '0.3.0');
    assert.equal(move.kind, 'mobility');
    assert.equal(move.blink, undefined);
    assert.equal(move.startup, startup);
    assert.equal(move.active, 15);
    assert.equal(move.recovery, recovery);
    assert.deepEqual(deltas.slice(0, startup - 1), Array(startup - 1).fill(0));
    assert.deepEqual(deltas.slice(startup - 1, startup + 14), Array(15).fill(-step));
    assert.deepEqual(deltas.slice(startup + 14), Array(deltas.length - startup - 14).fill(0));
    assert.equal(positions.at(-1), 500 - distance);
    assert.equal(busy[total - 2], true);
    assert.equal(busy[total - 1], false);
    assert.equal(e.state.b.hp, 10000);
  });

  test(`${id}: both old replay versions retain the original instantaneous displacement`, () => {
    for (const version of ['0.1.0', '0.2.0']) {
      const old = retreatTrace(id, version);
      const current = retreatTrace(id, '0.3.0');
      assert.deepEqual(old.deltas.filter(Boolean), [-distance]);
      assert.equal(old.move.active, 1);
      assert.equal(old.move.blink, -distance);
      assert.equal(old.move.travel, undefined);
      assert.equal(old.deltas[startup - 1], -distance);
      assert.equal(old.positions.at(-1), current.positions.at(-1));
      assert.equal(old.total, current.total);
      assert.deepEqual(old.busy, current.busy);
    }
  });

  test(`${id}: a physical retreat respects ring bounds and the facing direction`, () => {
    const corner = retreatTrace(id, '0.3.0', { start: 90 });
    assert.ok(corner.positions.every(x => x >= STAGES[0].bounds.left));
    assert.ok(corner.deltas.every(x => x >= -step && x <= 0));
    const reversed = retreatTrace(id, '0.3.0', { start: 750, reverse: true });
    assert.equal(reversed.positions.at(-1), 750 + distance);
    assert.deepEqual(reversed.deltas.filter(Boolean), Array(15).fill(step));
  });
}
