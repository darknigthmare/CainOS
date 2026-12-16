import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import * as data from '../../../combat/data.mjs';
import * as art from '../../../combat/offline-manifest.mjs';
import { CONTINUATION_C_ARCHIVE_APPEARANCES, continuationCArchiveIllustrationOverride } from '../../../combat/continuation-base-content-20261214-c.mjs';

const root = fileURLToPath(new URL('../../../', import.meta.url));
const evidence = fileURLToPath(new URL('./', import.meta.url));
const baselineCommit = 'fcaadcc495bf4f698bfd1431c0817445954ad772';
const sha = value => crypto.createHash('sha256').update(value).digest('hex');
const objectSha = value => sha(JSON.stringify(value));
const baseline = JSON.parse(fs.readFileSync(path.join(root, 'tests/fixtures/combat-pre-continuation-20261214-c.json')));
const nativeBytes = fs.readFileSync(path.join(evidence, 'native-files.json'));
const natives = JSON.parse(nativeBytes);
const previousText = execFileSync('git', ['show', `${baselineCommit}:combat/offline-manifest.mjs`], {
  cwd: root, env: { ...process.env, GIT_NO_LAZY_FETCH: '1' }, encoding: 'utf8',
});
const previous = await import('data:text/javascript;base64,' + Buffer.from(previousText).toString('base64'));

assert.equal(data.FIGHTERS.length, 64);
assert.equal(data.COMBAT_FIGHTERS.length, 110);
assert.equal(data.MOVES.length, 640);
assert.equal(data.COSTUMES.length, 581);
assert.equal(data.COMBAT_COSTUMES.length, 599);
assert.equal(data.STAGES.length, 35);
assert.equal(data.BASE_SPRITE_COSTUMES.length + data.BASE_SPRITE_GUEST_COSTUMES.length, 103);
assert.equal(objectSha(data.FIGHTERS), baseline.fightersSHA256);
assert.equal(objectSha(data.COMBAT_FIGHTERS), baseline.freeFightersSHA256);
assert.equal(objectSha(data.COSTUMES.slice(0, 580)), baseline.costumesSHA256);
assert.equal(objectSha(data.COMBAT_COSTUMES.slice(0, 596)), baseline.freeCostumesSHA256);
assert.equal(objectSha(data.STAGES.slice(0, 32)), baseline.stagesSHA256);
const priorPaths = new Set(previous.ART_FILES), currentPaths = new Set(art.ART_FILES);
assert.equal(previous.ART_FILES.length, 6338);
assert.equal(art.ART_FILES.length, 6347);
assert.ok(previous.ART_FILES.every(name => currentPaths.has(name)));
const added = art.ART_FILES.filter(name => !priorPaths.has(name));
assert.deepEqual(added, natives.files.map(file => '../' + file.projectPath).sort());
assert.equal(new Set(natives.files.map(file => file.sha256)).size, 9);

const allHash = crypto.createHash('sha256'), priorHash = crypto.createHash('sha256');
let totalBytes = 0, priorBytes = 0;
for (const name of art.ART_FILES) {
  const bytes = fs.readFileSync(path.resolve(root, 'combat', name));
  allHash.update(name).update(bytes); totalBytes += bytes.length;
  if (priorPaths.has(name)) { priorHash.update(name).update(bytes); priorBytes += bytes.length; }
}
const actualArtVersion = allHash.digest('hex').slice(0, 16);
const preservedArtVersion = priorHash.digest('hex').slice(0, 16);
assert.equal(actualArtVersion, art.ART_VERSION);
assert.equal(preservedArtVersion, previous.ART_VERSION);
assert.equal(totalBytes, art.ART_BYTES);
assert.equal(priorBytes, previous.ART_BYTES);
assert.equal(totalBytes - priorBytes, natives.totalBytes);
for (const file of natives.files) {
  const bytes = fs.readFileSync(path.join(root, file.projectPath));
  assert.equal(sha(bytes), file.sha256);
  assert.equal(bytes.length, file.bytes);
  assert.equal(bytes.subarray(0, 8).toString('hex'), '89504e470d0a1a0a');
  assert.deepEqual([bytes.readUInt32BE(16), bytes.readUInt32BE(20)], file.dimensions);
}
const aliases = Object.entries(CONTINUATION_C_ARCHIVE_APPEARANCES).map(([id, appearance]) => {
  const slots = Object.fromEntries(['selection', 'stance'].map(slot => {
    const result = continuationCArchiveIllustrationOverride(id, slot, currentPaths);
    assert.equal(result?.appearanceId, appearance);
    assert.ok(currentPaths.has(result.path));
    return [slot, result.path];
  }));
  return { id, appearance, ...slots };
});
const report = {
  schema: 'encore-continuation-catalogue/1', createdAt: new Date().toISOString(), baselineCommit,
  historicalArtworkPreserved: true,
  preservationMethod: 'The current bytes of every historical image reproduce the exact previous ART_VERSION digest over sorted paths plus file bytes.',
  previousArtFiles: previous.ART_FILES.length, artFiles: art.ART_FILES.length,
  previousArtBytes: priorBytes, artBytes: totalBytes, addedBytes: totalBytes - priorBytes,
  previousArtVersion: previous.ART_VERSION, recomputedPreviousArtVersion: preservedArtVersion,
  artVersion: art.ART_VERSION, offlineVersion: art.OFFLINE_VERSION,
  nativeReceiptSHA256: sha(nativeBytes), addedArt: added,
  counts: Object.fromEntries(Object.entries(data).filter(([, value]) => Array.isArray(value)).map(([key, value]) => [key, value.length])),
  historicalPrefixes: { campaignCostumes: 580, freeCostumes: 596, arenas: 32, fightersAndKitsUnchanged: true, exactObjectHashesMatched: true },
  archiveCorrections: aliases,
  visualFidelityScope: 'Technical presence and identity preservation only. Native visual review and reference limits are recorded separately.',
};
fs.writeFileSync(path.join(evidence, 'catalogue-check.json'), JSON.stringify(report, null, 2) + '\n');
console.log(JSON.stringify({ artFiles: report.artFiles, addedFiles: added.length, artBytes: totalBytes, preservedHistoricalImages: priorPaths.size, historicalDigest: preservedArtVersion, counts: report.counts }, null, 2));
