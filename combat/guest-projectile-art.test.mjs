import test from 'node:test';
import assert from 'node:assert/strict';
import { COMBAT_FIGHTERS } from './data.mjs';
import { ART_FILES } from './offline-manifest.mjs';
import { GUEST_PROJECTILE_ART, PROJECTILE_ART, projectileArtSpec } from './projectile-art.mjs';

test('mapped exhibition projectiles resolve to published art and preserve named art on reflection', () => {
  for (const [id, motif] of Object.entries(GUEST_PROJECTILE_ART)) {
    const fighter = COMBAT_FIGHTERS.find(f => f.id === id);
    assert.ok(fighter?.guest, id);
    const moves = Object.values(fighter.moves).filter(m => m.kind === 'projectile');
    assert.ok(moves.length, id);
    assert.ok(ART_FILES.includes(PROJECTILE_ART[motif].src), id);
    for (const def of moves) {
      assert.equal(projectileArtSpec({ def }, { f: fighter }), PROJECTILE_ART[motif], id);
      assert.equal(projectileArtSpec({ def }, { f: COMBAT_FIGHTERS[0] }), PROJECTILE_ART[motif], id);
    }
  }
});
