import test from 'node:test';
import assert from 'node:assert/strict';
import { COMBAT_FIGHTERS } from '../combat/data.mjs';
import { ART_FILES } from '../combat/offline-manifest.mjs';
import { GUEST_PROJECTILE_ART, PROJECTILE_ART, projectileArtSpec } from '../combat/projectile-art.mjs';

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

 test('every exhibition guest has an explicit published projectile mapping', () => {
  const guests = COMBAT_FIGHTERS.filter(f => f.guest);
  assert.equal(guests.length, 46);
  assert.deepEqual(Object.keys(GUEST_PROJECTILE_ART).sort(), guests.map(f => f.id).sort());
  for (const f of guests) {
    const spec = PROJECTILE_ART[GUEST_PROJECTILE_ART[f.id]];
    assert.ok(spec && ART_FILES.includes(spec.src), f.id);
    for (const [slot, def] of Object.entries(f.moves)) {
      if (def.kind !== 'projectile') continue;
      assert.equal(projectileArtSpec({ slot }, { f }), spec, f.id);
    }
  }
});

import { projectilePresentation } from '../combat/render-presentation.mjs';

test('guest fallback motif matches the published texture motif', () => {
  for (const f of COMBAT_FIGHTERS.filter(f => f.guest)) {
    for (const [slot, def] of Object.entries(f.moves)) {
      if (def.kind !== 'projectile') continue;
      const motif = GUEST_PROJECTILE_ART[f.id];
      assert.equal(projectilePresentation({ def }, { f }), motif, f.id);
      assert.equal(projectilePresentation({ def }, { f: COMBAT_FIGHTERS[0] }), motif, f.id);
      assert.equal(projectilePresentation({ slot }, { f }), motif, f.id);
    }
  }
});
