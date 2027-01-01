import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { FIGHTERS, COMBAT_FIGHTERS, COSTUMES, COMBAT_COSTUMES, STAGES,
  equipCostume, getFighter } from '../combat/data.mjs';
import { INITIAL_SIDESHOW_STAGE_IDS } from '../combat/catalog-history.mjs';
import { ART_FILES } from '../combat/offline-manifest.mjs';
import { BASE_SPRITE_DEFINITIONS, baseSpriteFiles, createBaseSpriteCostumes } from '../combat/base-sprite-content.mjs';
import { CONTINUATION_20261214_BASE_DEFINITIONS, CONTINUATION_ARCHIVE_APPEARANCES,
  continuationArchiveIllustrationOverride } from '../combat/continuation-base-content-20261214-b.mjs';
import { CONTINUATION_20261214_STAGE_DEFINITIONS, CONTINUATION_20261214_STAGES,
  publishedContinuationStages } from '../combat/continuation-stages-20261214-b.mjs';
import { createProgram, validateProgram, recordProgramResult, retryProgram, PROGRAM_MODES } from '../combat/progression.mjs';
import { emptyProfile, validateProfile, GAME_VERSION, validateReplay } from '../combat/session.mjs';
import { loadFighterIllustration } from '../combat/illustrations.mjs';
import { paintRosterThumbnail } from '../combat/selection-thumbnails.mjs';
import { getFidelitySources } from '../combat/fidelity.mjs';
import { frameGeometry } from '../combat/render-poses.mjs';

const sha = value => createHash('sha256').update(JSON.stringify(value)).digest('hex');
const bytesHash = value => createHash('sha256').update(value).digest('hex');
const clone = value => JSON.parse(JSON.stringify(value));
const baseline = JSON.parse(readFileSync(new URL('./fixtures/combat-pre-continuation-20261214.json', import.meta.url), 'utf8'));
const current = new Set(ART_FILES);

test('the continuation preserves the published 592-appearance prefix including the Bazooble guest', () => {
  assert.equal(sha(baseline), 'a36f1122f81c127918d5478fb741242fda015825088cb13db75bfebaa3fe3f06');
  assert.equal(baseline.costumeCount, 579); assert.equal(baseline.freeCostumeCount, 592);
  assert.deepEqual(INITIAL_SIDESHOW_STAGE_IDS, baseline.stageIds);
  assert.equal(sha(FIGHTERS), baseline.fightersSHA256);
  assert.equal(sha(COMBAT_FIGHTERS), baseline.freeFightersSHA256);
  assert.equal(sha(COSTUMES.slice(0, baseline.costumeCount)), baseline.costumesSHA256);
  assert.equal(sha(COMBAT_COSTUMES.slice(0, baseline.freeCostumeCount)), baseline.freeCostumesSHA256);
  assert.deepEqual(COMBAT_COSTUMES.slice(0, baseline.freeCostumeCount).map(item => item.id), baseline.freeCostumeIds);
  assert.equal(COMBAT_COSTUMES[591].id, 'sideshow-bazooble');
  assert.equal(sha(STAGES.slice(0, baseline.stageIds.length)), baseline.stagesSHA256);
  assert.equal(new Set(COMBAT_COSTUMES.map(item => item.id)).size, COMBAT_COSTUMES.length);
});

test('the 29-stage train release retains saved draws, results, profiles and retries', () => {
  for (const fixture of baseline.fixtures) {
    for (const phase of ['start', 'firstWin', 'secondWin', 'defeated', 'retried', 'completion']) {
      assert.deepEqual(validateProgram(clone(fixture[phase])), fixture[phase], `${fixture.player}/${fixture.mode}/${phase}`);
      const profile = validateProfile({ ...emptyProfile(), program: clone(fixture[phase]) });
      assert.deepEqual(profile.program, fixture[phase].status === 'active' ? fixture[phase] : null);
    }
    assert.deepEqual(recordProgramResult(clone(fixture.firstWin), { won: true, health: 6419 }), fixture.secondWin);
    assert.deepEqual(retryProgram(clone(fixture.defeated)), fixture.retried);
    let completed = clone(fixture.start);
    while (completed.status === 'active') completed = recordProgramResult(completed, { won: true, health: 7823 });
    assert.deepEqual(completed, fixture.completion);
    const changed = clone(fixture.firstWin);
    changed.stages[1] = 'pomniroom';
    assert.throws(() => validateProgram(changed), /reprise|introuvable/);
  }
});

test('each new interior requires its own inspected scene, never a borrowed theatre fallback', () => {
  assert.deepEqual(CONTINUATION_20261214_STAGE_DEFINITIONS.map(item => item.id), ['pomniroom', 'therapyroom', 'caoffice']);
  for (const definition of CONTINUATION_20261214_STAGE_DEFINITIONS) {
    const review = { status: 'verified-scene-file', sha256: 'a'.repeat(64), visibleTraits: ['Reviewed fixture'] };
    assert.deepEqual(publishedContinuationStages([definition.path], {}), []);
    assert.deepEqual(publishedContinuationStages([], { [definition.id]: review }), []);
    for (const invalid of [{ ...review, status: 'pending' }, { ...review, sha256: '' }, { ...review, visibleTraits: [] }]) {
      assert.deepEqual(publishedContinuationStages([definition.path], { [definition.id]: invalid }), []);
    }
    const [stage] = publishedContinuationStages([definition.path], { [definition.id]: review });
    assert.equal(stage.scene.path, definition.path);
    assert.ok(stage.fidelity.sourceIds.every(id => getFidelitySources([id]).length === 1));
  }
  for (const stage of CONTINUATION_20261214_STAGES) {
    const bytes = readFileSync(new URL('../combat/' + stage.path, import.meta.url));
    assert.equal(bytes.subarray(0, 8).toString('hex'), '89504e470d0a1a0a');
    assert.equal(bytesHash(bytes), stage.artReview.sha256);
    assert.ok(STAGES.some(item => item.id === stage.id));
    for (const mode of PROGRAM_MODES) {
      const run = createProgram(mode, 'pomni', FIGHTERS, STAGES, { seed: 20261214, stage: stage.id });
      assert.deepEqual(validateProgram(clone(run)), run);
      if (mode !== 'story') assert.equal(run.stages[0], stage.id);
    }
  }
});

test('corrected rivals and Kinger keep their existing owners, kits and separately authored bases', async () => {
  assert.deepEqual(Object.fromEntries(CONTINUATION_20261214_BASE_DEFINITIONS.map(item => [item.id, item.fighterId])), {
    'sideshow-eviljax': 'eviljax', 'sideshow-evilragatha': 'evilragatha',
    'sideshow-kingerhammerrope': 'kinger', 'sideshow-evilragatharifle': 'evilragatha',
  });
  for (const raw of CONTINUATION_20261214_BASE_DEFINITIONS) {
    const definition = BASE_SPRITE_DEFINITIONS.find(item => item.id === raw.id);
    const paths = baseSpriteFiles(definition);
    assert.equal(definition.baseOnly, true); assert.equal(definition.canonicalCostumeClaim, false);
    assert.equal(getFidelitySources([definition.sourceId]).length, 1);
    assert.deepEqual(createBaseSpriteCostumes(COMBAT_FIGHTERS, [{ ...definition, assetReview: null }], paths), []);
    const appearance = COMBAT_COSTUMES.find(item => item.id === definition.id);
    if (!appearance) continue; // Definitions alone must not publish planned art.
    const owner = getFighter(raw.fighterId), actor = equipCostume(owner, raw.id);
    assert.equal(actor.id, owner.id); assert.equal(actor.moves, owner.moves); assert.equal(actor.combat, owner.combat);
    assert.equal(await loadFighterIllustration('poses', actor, 'attack'), null);
    assert.equal(COSTUMES.some(item => item.id === raw.id), raw.fighterId === 'kinger');
    const hashes = paths.map((path, index) => {
      const bytes = readFileSync(new URL('../combat/' + path, import.meta.url));
      assert.equal(bytes.subarray(0, 8).toString('hex'), '89504e470d0a1a0a');
      assert.equal(bytes[25], 6, 'The static bases retain native RGBA');
      const hash = bytesHash(bytes);
      assert.equal(hash, appearance.assetReview.sha256[index ? 'stance' : 'selection']);
      return hash;
    });
    assert.notEqual(hashes[0], hashes[1]);
    const config = { fighters: [owner.id, 'pomni'], variants: [appearance.id, ''], stage: STAGES[0].id,
      cpu: [false, true], difficulty: 'normal', seed: 88, roundTime: 90, roundsToWin: 1 };
    const replay = validateReplay({ format: 'circus-encore-replay', version: GAME_VERSION, config, runs: [[1, 0, 0]] },
      COMBAT_FIGHTERS.map(item => item.id), STAGES.map(item => item.id));
    assert.deepEqual(replay.config.variants, [appearance.id, '']);
  }
});

test('an archive correction requires the complete reviewed pair for both portrait and stance', () => {
  for (const [archiveId, appearanceId] of Object.entries(CONTINUATION_ARCHIVE_APPEARANCES)) {
    const definition = BASE_SPRITE_DEFINITIONS.find(item => item.id === appearanceId);
    const paths = baseSpriteFiles(definition);
    const review = { status: 'verified-base-files', sha256: { selection: 'a'.repeat(64), stance: 'b'.repeat(64) } };
    for (const kind of ['selection', 'stance']) {
      assert.equal(continuationArchiveIllustrationOverride(archiveId, kind, paths, {}), null);
      assert.equal(continuationArchiveIllustrationOverride(archiveId, kind, paths.slice(0, 1), { [appearanceId]: review }), null);
      assert.equal(continuationArchiveIllustrationOverride(archiveId, kind, paths, { [appearanceId]: { ...review, status: 'pending' } }), null);
      assert.equal(continuationArchiveIllustrationOverride(archiveId, kind, paths, { [appearanceId]: { ...review, sha256: { selection: 'a'.repeat(64) } } }), null);
      const override = continuationArchiveIllustrationOverride(archiveId, kind, paths, { [appearanceId]: review });
      assert.equal(override.path, `${definition.directory}/${kind}.png`);
      assert.equal(override.appearanceId, definition.id);
      assert.equal(override.nativeFacing, definition.nativeFacing);
    }
    assert.equal(continuationArchiveIllustrationOverride(archiveId, 'poses', paths, { [appearanceId]: review }), null);
  }
  for (const id of ['jax', 'ragatha', 'zooble', 'sideshow-evilragatharifle', '__proto__', null]) {
    assert.equal(continuationArchiveIllustrationOverride(id, 'selection', current), null);
  }
});

test('published corrections replace old default, baseball and archive drawings while other costumes keep their art', async t => {
  const requested = new Set(), expected = new Set();
  const source = new URL('../combat/', import.meta.url);
  const oldImage = globalThis.Image, oldDocument = globalThis.document;
  globalThis.Image = class {
    naturalWidth = 1; naturalHeight = 1;
    async decode() { assert.ok(existsSync(new URL(this.src))); requested.add(this.src); }
    removeAttribute() {}
  };
  globalThis.document = { createElement: () => ({ getContext: () => ({
    drawImage() {}, getImageData: () => ({ data: new Uint8ClampedArray([255, 255, 255, 255]) }),
  }) }) };
  t.after(() => {
    if (oldImage === undefined) delete globalThis.Image; else globalThis.Image = oldImage;
    if (oldDocument === undefined) delete globalThis.document; else globalThis.document = oldDocument;
  });
  for (const [archiveId, appearanceId] of Object.entries(CONTINUATION_ARCHIVE_APPEARANCES)) {
    const selection = continuationArchiveIllustrationOverride(archiveId, 'selection', current);
    if (!selection) continue;
    assert.equal(await paintRosterThumbnail({}, archiveId), false, 'A corrected portrait bypasses the stale roster atlas');
    const costume = COMBAT_COSTUMES.find(item => item.id === archiveId);
    const actor = costume ? equipCostume(getFighter(costume.fighterId), costume.id)
      : { ...getFighter(archiveId), id: archiveId };
    for (const kind of ['selection', 'stance']) {
      const corrected = continuationArchiveIllustrationOverride(archiveId, kind, current);
      expected.add(new URL(corrected.path, source).href);
      const frame = await loadFighterIllustration(kind, actor);
      assert.ok(frame?.canvas, archiveId + '/' + kind);
      assert.equal(frame.nativeFacing, corrected.nativeFacing);
      assert.equal(frame.visual?.maxIllustratedWidth,
        COMBAT_COSTUMES.find(item => item.id === appearanceId).visual.maxIllustratedWidth);
    }
    assert.ok(COMBAT_COSTUMES.some(item => item.id === appearanceId));
  }
  assert.deepEqual(requested, expected, 'Only the reviewed corrected files are requested, never old archive PNGs');
  const armed = COMBAT_COSTUMES.find(item => item.id === 'sideshow-evilragatharifle');
  if (armed) {
    const actor = equipCostume(getFighter('evilragatha'), armed.id);
    const frame = await loadFighterIllustration('stance', actor);
    assert.ok(frame?.canvas);
    assert.ok(requested.has(new URL('../assets/encore/base-costumes/sideshow-evilragatharifle/stance.png', source).href),
      'Choosing the armed costume does not silently revert to the unarmed default');
  }
});

test('a corrected default and its reviewed costume keep equal scale without changing the historical fighter', () => {
  const owner = getFighter('evilzooble'), chosen = equipCostume(owner, 'sideshow-bazooble');
  const before = JSON.stringify([owner, chosen]);
  // The actual native Bazooble silhouette measured at alpha >= 12.
  const bounds = { x: 44, y: 14, width: 1113, height: 1279 };
  const frame = { bounds, nativeFacing: -1, visual: { maxIllustratedWidth: 290 } };
  const legacyFrame = { bounds, nativeFacing: -1 };
  for (const face of [-1, 1]) {
    const corrected = frameGeometry(owner, frame, frame, {}, face);
    const costume = frameGeometry(chosen, frame, frame, {}, face);
    assert.deepEqual(corrected, costume);
    assert.equal(corrected.scale * bounds.height, owner.visual.height);
    assert.ok(frameGeometry(owner, legacyFrame, legacyFrame, {}, face).scale < corrected.scale,
      'The reproduced old width cap made the corrected default too small');
  }
  assert.equal(JSON.stringify([owner, chosen]), before);
});

test('the long rifle keeps Ragatha’s body on the actor anchor at full height on both sides', () => {
  const owner = getFighter('evilragatha');
  const definition = CONTINUATION_20261214_BASE_DEFINITIONS.find(item => item.id === 'sideshow-evilragatharifle');
  const actor = { ...owner, visual: { ...owner.visual, ...definition.visual } };
  // Actual alpha >=12 limits of the final resting stance, SHA recorded in its review.
  const frame = { bounds: { x: 125, y: 0, width: 1307, height: 1016 }, nativeFacing: 1,
    visual: definition.visual };
  const before = JSON.stringify([owner, actor, frame]);
  for (const face of [-1, 1]) {
    const geometry = frameGeometry(actor, frame, frame, {}, face);
    assert.ok(Math.abs(geometry.anchor.x - 416) < 1, 'Anchor lies under the inspected body, not the accessory midpoint');
    assert.equal(geometry.scale * frame.bounds.height, owner.visual.height);
    assert.ok(geometry.scale * frame.bounds.width <= 440);
    assert.equal(geometry.flip, face);
    assert.equal(geometry.support, 0);
    assert.ok(Math.abs((416 - geometry.anchor.x) * geometry.scale) < 1);
  }
  assert.equal(actor.combat, owner.combat); assert.equal(actor.moves, owner.moves);
  assert.equal(JSON.stringify([owner, actor, frame]), before);
});
