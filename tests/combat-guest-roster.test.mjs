import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { ARCHIVE, COMBAT_FIGHTERS, COMBAT_COSTUMES, COSTUMES, FIGHTERS, STAGES,
  MOVE_SLOTS, archiveCombatAppearance, costumesForMode, equipCostume, getFighter,
  getReplayFighter, rosterForMode } from '../combat/data.mjs';
import { CombatEngine } from '../combat/engine.mjs';
import { GAME_VERSION, validateReplay } from '../combat/session.mjs';
import { ART_FILES } from '../combat/offline-manifest.mjs';
import { SIDESHOW_BASE_REVIEWS } from '../combat/sideshow-art-reviews-20261214.mjs';
import { CONTINUATION_20261214_BASE_REVIEWS } from '../combat/continuation-art-reviews-20261214-b.mjs';
import { CONTINUATION_20261214_C_BASE_REVIEWS } from '../combat/continuation-art-reviews-20261214-c.mjs';

const guests = COMBAT_FIGHTERS.filter(fighter => fighter.guest);
const published = new Set(ART_FILES);
const source = new URL('../combat/', import.meta.url);

test('free-match guests do not alter saved programme rosters or opponent pools', () => {
  for (const mode of ['versus', 'local', 'training']) {
    assert.equal(rosterForMode(mode), COMBAT_FIGHTERS);
    assert.equal(costumesForMode(mode), COMBAT_COSTUMES);
  }
  for (const mode of ['arcade', 'boss', 'survival', 'story', 'tournament', 'challenge']) {
    assert.equal(rosterForMode(mode), FIGHTERS);
    assert.equal(costumesForMode(mode), COSTUMES);
  }
  const ids = COMBAT_FIGHTERS.map(f => f.id);
  assert.equal(new Set(ids).size, ids.length);
  assert.deepEqual(COMBAT_FIGHTERS.slice(0, FIGHTERS.length), FIGHTERS);
  assert.equal(guests.length, 46);
  for (const guest of guests) {
    assert.deepEqual(Object.keys(guest.moves), MOVE_SLOTS);
    assert.equal(getFighter(guest.id), guest);
    const engine = new CombatEngine({ fighters: [guest, getFighter('jax')], stage: STAGES[0], seed: 42 });
    assert.equal(engine.state.fighters[0].f.id, guest.id);
    assert.equal(engine.state.fighters[0].f.combat.simulationBody.width, guest.combat.simulationBody.width);
  }
});

test('every selectable appearance has a published native portrait and standing source', () => {
  const equipped = COMBAT_COSTUMES.map(c => {
    const actor = equipCostume(getFighter(c.fighterId), c.id);
    assert.equal(actor.costume, c.id);
    return actor;
  });
  for (const actor of [...COMBAT_FIGHTERS, ...equipped]) {
    const id = actor.costume || actor.id;
    const directory = actor.sprite.crossoverDirectory;
    for (const slot of ['selection', 'stance']) {
      const explicit = actor.sprite[slot + 'Art'];
      const stem = directory ? directory + '/' + slot : '../assets/encore/' + slot + '/' + id;
      const file = explicit || [stem + '.webp', stem + '.png'].find(path => published.has(path));
      assert.ok(published.has(file) && existsSync(new URL(file, source)), id + '/' + slot);
    }
  }
  const onlyArchives = ARCHIVE.filter(item => !archiveCombatAppearance(item.id));
  assert.ok(onlyArchives.every(item => ['prop', 'effect'].includes(item.archiveKind)
    || ['whatifragatha', 'whatifgangle'].includes(item.id)));
  assert.equal(archiveCombatAppearance('rivalbaseballpomni'), getFighter('evilpomni'));
  assert.equal(getFighter('evilpomni').sprite.src, equipCostume(getFighter('pomni'), 'evilpomni-pendantz').sprite.src);
  assert.notEqual(getFighter('evilpomni'), getFighter('pomni'));
});

test('free-match guest identities and their own appearances round-trip through replays', () => {
  const ids = COMBAT_FIGHTERS.map(f => f.id), stages = STAGES.map(s => s.id);
  for (const fighter of guests) {
    const variant = COMBAT_COSTUMES.find(c => c.fighterId === fighter.id)?.id || '';
    const config = { fighters: [fighter.id, 'abel'], variants: [variant, 'abelfullbody'],
      stage: stages[0], seed: 22, roundsToWin: 1, roundTime: 60, difficulty: 'normal', cpu: [false, true] };
    const recording = { format: 'circus-encore-replay', version: GAME_VERSION, config, runs: [[3, 0, 0]] };
    const replay = validateReplay(recording, ids, stages);
    const actors = replay.config.fighters.map((id, index) => equipCostume(getReplayFighter(id, replay.version), replay.config.variants[index]));
    assert.deepEqual(actors.map(actor => actor.id), config.fighters);
    assert.deepEqual(actors.map(actor => actor.costume || ''), config.variants);
    assert.throws(() => validateReplay({ ...recording, config: { ...config, variants: ['abelfullbody', ''] } }, ids, stages));
  }
});

test('every published action drawing resolves from a selectable appearance and its real combat pose', async t => {
  const { ACTION_ART, loadFighterIllustration, actionIllustration } = await import('../combat/illustrations.mjs');
  const requested = new Set();
  const image = class {
    naturalWidth = 1;
    naturalHeight = 1;
    async decode() {
      assert.ok(existsSync(new URL(this.src)), this.src);
      requested.add(this.src);
    }
    removeAttribute() {}
  };
  const document = { createElement: () => ({getContext: () => ({
    drawImage() {}, getImageData: () => ({ data: new Uint8ClampedArray([255, 255, 255, 255]) }),
  })}) };
  const oldImage = globalThis.Image, oldDocument = globalThis.document;
  t.after(() => {
    if (oldImage === undefined) delete globalThis.Image; else globalThis.Image = oldImage;
    if (oldDocument === undefined) delete globalThis.document; else globalThis.document = oldDocument;
  });
  globalThis.Image = image;
  globalThis.document = document;
  const appearances = [...COMBAT_FIGHTERS, ...COMBAT_COSTUMES.map(c => equipCostume(getFighter(c.fighterId), c.id))];
  let staticCount = 0;
  for (const actor of appearances) {
    if (actor.sprite.baseOnly) staticCount++;
    for (const pose of [...ACTION_ART, 'heavy']) {
      const frame = await loadFighterIllustration('poses', actor, pose);
      const resolved = actionIllustration(actor, pose);
      if (actor.sprite.baseOnly) assert.equal(resolved, null);
      else if (pose === 'heavy' && !frame) assert.equal(resolved, actionIllustration(actor, 'attack'));
      else assert.ok(frame && resolved === frame, (actor.costume || actor.id) + '/' + pose);
    }
  }
  const actionFiles = ART_FILES.filter(file => /\/(poses|crossovers|abstractions)\//.test(file)
    && [...ACTION_ART, 'heavy'].some(pose => file.endsWith('/' + pose + '.png') || file.endsWith('/' + pose + '.webp')));
  assert.deepEqual(requested, new Set(actionFiles.map(file => new URL(file, source).href)));
  const reviewedSideshow = Object.values(SIDESHOW_BASE_REVIEWS).filter(review => review.status === 'verified-base-files').length;
  const reviewedContinuation = Object.values(CONTINUATION_20261214_BASE_REVIEWS).filter(review => review.status === 'verified-base-files').length;
  const reviewedContinuationC = Object.values(CONTINUATION_20261214_C_BASE_REVIEWS).filter(review => review.status === 'verified-base-files').length;
  assert.equal(staticCount, 149 + reviewedSideshow + reviewedContinuation + reviewedContinuationC, 'Every reviewed static pair must be selectable without inventing action drawings');
  assert.equal(requested.size, 4555);
});
