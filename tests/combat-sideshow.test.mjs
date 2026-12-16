import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { FIGHTERS, COMBAT_FIGHTERS, COSTUMES, COMBAT_COSTUMES, BASE_SPRITE_GUEST_COSTUMES,
  STAGES, equipCostume, archiveCombatAppearance } from '../combat/data.mjs';
import { PRE_SIDESHOW_FIGHTER_IDS, PRE_SIDESHOW_STAGE_IDS } from '../combat/catalog-history.mjs';
import { SIDESHOW_BASE_DEFINITIONS } from '../combat/sideshow-base-content-20261214.mjs';
import { SIDESHOW_STAGE_DEFINITIONS, SIDESHOW_STAGES, publishedSideshowStages } from '../combat/sideshow-stages-20261214.mjs';
import { baseSpriteFiles, createBaseSpriteCostumes, BASE_SPRITE_DEFINITIONS } from '../combat/base-sprite-content.mjs';
import { createProgram, validateProgram, recordProgramResult, retryProgram, PROGRAM_MODES } from '../combat/progression.mjs';
import { emptyProfile, validateProfile, GAME_VERSION, validateReplay } from '../combat/session.mjs';
import { matchesCostumeFilter } from '../combat/crossovers.mjs';
import { loadFighterIllustration } from '../combat/illustrations.mjs';
import { getFidelitySources } from '../combat/fidelity.mjs';

const sha = value => createHash('sha256').update(JSON.stringify(value)).digest('hex');
const clone = value => JSON.parse(JSON.stringify(value));
const baseline = JSON.parse(readFileSync(new URL('./fixtures/combat-pre-sideshow.json', import.meta.url), 'utf8'));

test('Sideshow preserves the full published campaign and free-match catalogue prefixes', () => {
  assert.equal(sha(baseline), '385f26f063ea8c9ddc13bf5c37639e81e863ca8340ecfd0ca1b489ded267b496');
  assert.deepEqual(PRE_SIDESHOW_FIGHTER_IDS, baseline.fighterIds);
  assert.deepEqual(PRE_SIDESHOW_STAGE_IDS, baseline.stageIds);
  assert.equal(sha(FIGHTERS), baseline.fightersSHA256);
  assert.equal(sha(COMBAT_FIGHTERS), baseline.freeFightersSHA256);
  assert.equal(sha(COSTUMES.slice(0, baseline.costumeCount)), baseline.costumesSHA256);
  assert.equal(sha(COMBAT_COSTUMES.slice(0, baseline.freeCostumeCount)), baseline.freeCostumesSHA256);
  assert.equal(sha(STAGES.slice(0, baseline.stageIds.length)), baseline.stagesSHA256);
  assert.equal(new Set(COMBAT_COSTUMES.map(item => item.id)).size, COMBAT_COSTUMES.length);
});

test('the 27-stage release keeps its saved schedules, results, profiles and retries', () => {
  for (const fixture of baseline.fixtures) {
    for (const state of ['start', 'firstWin', 'secondWin', 'defeated', 'retried', 'completion']) {
      assert.deepEqual(validateProgram(clone(fixture[state])), fixture[state], `${fixture.player}/${fixture.mode}/${state}`);
      const profile = validateProfile({ ...emptyProfile(), program: clone(fixture[state]) });
      assert.deepEqual(profile.program, fixture[state].status === 'active' ? fixture[state] : null);
    }
    assert.deepEqual(recordProgramResult(clone(fixture.firstWin), { won: true, health: 6419 }), fixture.secondWin);
    assert.deepEqual(retryProgram(clone(fixture.defeated)), fixture.retried);
    let completed = clone(fixture.start);
    while (completed.status === 'active') completed = recordProgramResult(completed, { won: true, health: 7823 });
    assert.deepEqual(completed, fixture.completion);
    const changed = clone(fixture.start);
    changed.stages[1] = 'sideshowroof';
    assert.throws(() => validateProgram(changed), /reprise|introuvable/);
  }
});

test('a Sideshow location needs its own complete, reviewed scene before becoming selectable', () => {
  const [definition] = SIDESHOW_STAGE_DEFINITIONS;
  const review = { status: 'verified-scene-file', sha256: 'a'.repeat(64), visibleTraits: ['Reviewed fixture scene'] };
  assert.deepEqual(publishedSideshowStages([definition.path], {}), []);
  assert.deepEqual(publishedSideshowStages([], { [definition.id]: review }), []);
  for (const invalid of [{ ...review, status: 'pending' }, { ...review, sha256: '' }, { ...review, visibleTraits: [] }]) {
    assert.deepEqual(publishedSideshowStages([definition.path], { [definition.id]: invalid }), []);
  }
  const [published] = publishedSideshowStages([definition.path], { [definition.id]: review });
  assert.equal(published.id, 'sideshowtrain');
  assert.equal(published.scene.path, definition.path);
  assert.deepEqual(published.fidelity.observedTraits, review.visibleTraits);
  assert.ok(published.fidelity.sourceIds.every(id => getFidelitySources([id]).length === 1));
  for (const stage of SIDESHOW_STAGES) {
    const bytes = readFileSync(new URL('../combat/' + stage.path, import.meta.url));
    assert.equal(bytes.subarray(0, 8).toString('hex'), '89504e470d0a1a0a');
    assert.equal(createHash('sha256').update(bytes).digest('hex'), stage.artReview.sha256);
    for (const mode of PROGRAM_MODES) {
      const run = createProgram(mode, 'pomni', FIGHTERS, STAGES, { seed: 20261214, stage: stage.id });
      assert.deepEqual(validateProgram(clone(run)), run);
      if (mode !== 'story') assert.equal(run.stages[0], stage.id);
    }
  }
});

test('Bazooble belongs to the existing exhibition rival while the four other appearances keep their campaign owners', async () => {
  const owners = {
    'sideshow-magicaljax': 'jax', 'sideshow-carpomni': 'pomni',
    'sideshow-balloongangle': 'gangle', 'sideshow-bazooble': 'evilzooble',
    'sideshow-horsewhispererragatha': 'ragatha',
  };
  assert.deepEqual(Object.fromEntries(SIDESHOW_BASE_DEFINITIONS.map(item => [item.id, item.fighterId])), owners);
  for (const raw of SIDESHOW_BASE_DEFINITIONS) {
    const definition = BASE_SPRITE_DEFINITIONS.find(item => item.id === raw.id);
    assert.equal(definition.baseOnly, true);
    assert.equal(definition.canonicalCostumeClaim, false);
    assert.equal(matchesCostumeFilter(definition, 'circus'), true);
    assert.equal(definition.crossover, undefined);
    assert.equal(getFidelitySources([definition.sourceId]).length, 1);
    assert.equal(baseSpriteFiles(definition).length, 2);
    const pending = { ...definition, assetReview: null };
    assert.deepEqual(createBaseSpriteCostumes(COMBAT_FIGHTERS, [pending], baseSpriteFiles(pending)), []);
  }
  assert.ok(!COSTUMES.some(item => item.id === 'sideshow-bazooble'));
  assert.equal(FIGHTERS.some(item => item.id === 'evilzooble'), false);
  const appearance = BASE_SPRITE_GUEST_COSTUMES.find(item => item.id === 'sideshow-bazooble');
  assert.equal(archiveCombatAppearance('bazooble'), appearance || null);
  if (!appearance) return; // A source definition alone does not publish an image.
  const owner = COMBAT_FIGHTERS.find(item => item.id === 'evilzooble');
  const actor = equipCostume(owner, appearance.id);
  assert.equal(actor.id, owner.id); assert.equal(actor.moves, owner.moves); assert.equal(actor.combat, owner.combat);
  assert.equal(actor.sprite.baseOnly, true);
  assert.equal(await loadFighterIllustration('poses', actor, 'attack'), null);
  assert.equal(equipCostume(FIGHTERS.find(item => item.id === 'zooble'), appearance.id).costume, undefined);
  const paths = baseSpriteFiles(BASE_SPRITE_DEFINITIONS.find(item => item.id === appearance.id));
  const hashes = paths.map((path, index) => {
    const bytes = readFileSync(new URL('../combat/' + path, import.meta.url));
    assert.equal(bytes.subarray(0, 8).toString('hex'), '89504e470d0a1a0a');
    assert.equal(bytes[25], 6, 'The guest appearance retains native RGBA');
    const hash = createHash('sha256').update(bytes).digest('hex');
    assert.equal(hash, appearance.assetReview.sha256[index ? 'stance' : 'selection']);
    return hash;
  });
  assert.notEqual(hashes[0], hashes[1], 'The guest keeps its separately authored portrait and stance');
  const config = { fighters: ['evilzooble', 'zooble'], variants: [appearance.id, ''], stage: STAGES[0].id,
    cpu: [false, true], difficulty: 'normal', seed: 88, roundTime: 90, roundsToWin: 1 };
  const replay = validateReplay({ format: 'circus-encore-replay', version: GAME_VERSION, config, runs: [[1, 0, 0]] },
    COMBAT_FIGHTERS.map(item => item.id), STAGES.map(item => item.id));
  assert.deepEqual(replay.config.variants, [appearance.id, '']);
});
