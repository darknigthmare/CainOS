/** Focused third December continuation check. Normal selection and wardrobe actions;
 * read-only runtime inspection plus isolated renderer canvases for mirroring.
 * No production hook, saved profile injection or combat-state assignment.
 */
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import http from 'node:http';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { pathToFileURL } from 'node:url';
import { CONTINUATION_20261214_C_BASE_DEFINITIONS } from '../combat/continuation-base-content-20261214-c.mjs';
import { CONTINUATION_20261214_C_STAGES } from '../combat/continuation-stages-20261214-c.mjs';
import { COMBAT_COSTUMES } from '../combat/data.mjs';

let playwright;
try { playwright = await import('playwright'); }
catch (error) {
  if (!process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES) throw error;
  playwright = await import(pathToFileURL(path.join(process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES, 'playwright/index.mjs')));
}
let sourceServer;
const base = process.env.COMBAT_TEST_URL?.replace(/\/$/, '') || await (async () => {
  const root = process.cwd();
  const mime = { '.html': 'text/html', '.mjs': 'text/javascript', '.js': 'text/javascript', '.css': 'text/css',
    '.png': 'image/png', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.ttf': 'font/ttf', '.webmanifest': 'application/manifest+json' };
  sourceServer = http.createServer(async (req, res) => {
    try {
      const pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
      const target = path.resolve(root, '.' + (pathname.endsWith('/') ? pathname + 'index.html' : pathname));
      if (!target.startsWith(root + path.sep)) { res.writeHead(403); res.end(); return; }
      res.setHeader('Content-Type', mime[path.extname(target)] || 'application/octet-stream');
      res.end(await fs.readFile(target));
    } catch { res.writeHead(404); res.end(); }
  });
  await new Promise(resolve => sourceServer.listen(0, '127.0.0.1', resolve));
  return 'http://127.0.0.1:' + sourceServer.address().port;
})();
const output = path.resolve(process.env.COMBAT_CONTINUATION_OUTPUT || '/tmp/cainos-continuation-c-browser-final');
await fs.mkdir(output, { recursive: true });
const sources = ['combat/app.mjs', 'combat/data.mjs', 'combat/base-sprite-content.mjs',
  'combat/continuation-base-content-20261214-c.mjs', 'combat/continuation-stages-20261214-c.mjs', 'combat/continuation-art-reviews-20261214-c.mjs',
  'combat/render.mjs', 'combat/render-stage-scenery.mjs', 'combat/render-stage-motion.mjs', 'combat/render-poses.mjs',
  'combat/illustrations.mjs', 'combat/selection-thumbnails.mjs', 'combat/sideshow-base-content-20261214.mjs', 'combat/sideshow-art-reviews-20261214.mjs', 'combat/stage-parallax.mjs', 'combat/stage-scenes-20261127.mjs',
  'combat/selection-show.css', 'combat/offline-manifest.mjs', 'tests/combat-continuation-20261214-c-browser.mjs'];
const hashes = () => Promise.all(sources.map(async file => [file, createHash('sha256').update(await fs.readFile(file)).digest('hex')])).then(Object.fromEntries);
const report = {
  schema: 'encore-continuation-browser/1', createdAt: new Date().toISOString(), base,
  scope: 'Three reviewed portrait/stance pairs, three full location paintings, corrected rival defaults and archives, stable ownership, native mirroring and width limits.',
  limitations: ['Desktop headless Chromium; no physical device session.', 'Static drawings and composition checks do not certify every canonical view or action.'],
  sourceHashes: await hashes(), checks: [], errors: [], appearances: [], stages: [], pass: false,
};
const checked = (name, detail) => { report.checks.push({ name, pass: true, detail }); console.log('PASS ' + name); };
const press = async (page, selector) => { await page.locator(selector).focus(); await page.keyboard.press('Enter'); };
const home = page => press(page, '.masthead nav [data-nav="home"]');
const waitPortrait = (page, id) => page.waitForFunction(id => {
  const card = document.querySelector('[data-selection-artist="0"]');
  return card?.dataset.appearanceId === id && card.dataset.portraitState === 'ready';
}, id);
let browser;
try {
  assert.equal(CONTINUATION_20261214_C_BASE_DEFINITIONS.length, 3);
  for (const definition of CONTINUATION_20261214_C_BASE_DEFINITIONS) assert.ok(COMBAT_COSTUMES.some(item => item.id === definition.id), definition.id + ': reviewed pair not yet published');
  assert.deepEqual(CONTINUATION_20261214_C_STAGES.map(item => item.id), ['pillowfort', 'presidentoffice', 'traincanyon']);
  browser = await playwright.chromium.launch({ headless: true,
    executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH || '/tmp/chromium',
    args: ['--no-sandbox', '--disable-dev-shm-usage', '--single-process', '--no-zygote'] });
  report.browserVersion = browser.version();
  const context = await browser.newContext({ viewport: { width: 1440, height: 1100 }, reducedMotion: 'reduce', serviceWorkers: 'block' });
  const page = await context.newPage();
  page.on('pageerror', error => report.errors.push(error.message));
  const artRequests = new Set();
  page.on('request', request => { if (/\/base-costumes\//.test(request.url())) artRequests.add(new URL(request.url()).pathname); });
  await page.goto(base + '/combat/', { waitUntil: 'networkidle' });
  await page.waitForFunction(() => window.Encore?.screen === 'home');
  await press(page, '.mode-card[data-mode="training"]');
  for (const definition of CONTINUATION_20261214_C_BASE_DEFINITIONS) {
    await press(page, '[data-side="0"]');
    await press(page, `[data-fighter="${definition.fighterId}"]`);
    const filter = page.locator('[data-costume-picker="variant-0"] .costume-filters');
    if (await filter.getAttribute('open') === null) await filter.locator('summary').click();
    await filter.locator('[data-costume-filter="series"]').selectOption('circus');
    assert.equal(await filter.locator('[data-costume-filter="style"]').isDisabled(), true);
    await page.locator('#variant-0').selectOption(definition.id);
    await waitPortrait(page, definition.id);
    assert.equal(await page.locator('[data-selection-artist="0"] .selected-costume').textContent(), definition.name);
    await page.locator('[data-selection-artist="0"]').screenshot({ path: path.join(output, definition.id + '-selection.png') });
    await press(page, `[data-selection-artist="0"] [data-appearance="${definition.id}"]`);
    await page.waitForFunction(id => document.querySelector('#wardrobe-preview')?.dataset.appearanceId === id
      && document.querySelector('#wardrobe-load')?.textContent === '', definition.id);
    assert.equal(await page.locator('#wardrobe-variant').inputValue(), definition.id);
    await page.locator('#wardrobe-preview').screenshot({ path: path.join(output, definition.id + '-wardrobe.png') });
    await press(page, '#modal [data-action="close-modal"]');
    checked(definition.id + ': own portrait, circus filter and wardrobe comparison');
  }
  for (const id of ['evilkinger', 'evilorbsman']) {
    await press(page, '[data-side="0"]');
    await press(page, `[data-fighter="${id}"]`);
    await page.locator('#variant-0').selectOption('');
    await waitPortrait(page, id);
    await page.locator('[data-selection-artist="0"]').screenshot({ path: path.join(output, id + '-default-selection.png') });
  }
  const defaults = await page.evaluate(async () => {
    const { getFighter, equipCostume, ARCHIVE } = await import('/combat/data.mjs');
    const { loadFighterIllustration } = await import('/combat/illustrations.mjs');
    const { frameGeometry } = await import('/combat/render-poses.mjs');
    const rows = [];
    for (const [id, appearanceId, alias] of [
      ['evilkinger', 'series-20261214-coachdictatorer', 'rivalbaseballkinger'],
      ['evilorbsman', 'series-20261214-evilorbsman', 'rivalbaseballpinkgiant'],
    ]) {
      const actor = getFighter(id), chosen = equipCostume(actor, appearanceId), oldAppearance = equipCostume(actor, alias);
      const record = { id, appearanceId, checks: [] };
      for (const kind of ['selection', 'stance']) {
        const expected = await loadFighterIllustration(kind, chosen);
        if (!expected) throw new Error('Missing corrected frame: ' + appearanceId + '/' + kind);
        record.checks.push({ kind, default: await loadFighterIllustration(kind, actor) === expected,
          baseball: await loadFighterIllustration(kind, oldAppearance) === expected,
          archive: await loadFighterIllustration(kind, ARCHIVE.find(item => item.id === alias)) === expected });
        if (kind === 'stance') {
          record.geometry = [-1, 1].map(face => {
            const current = frameGeometry(actor, expected, expected, {}, face);
            const equipped = frameGeometry(chosen, expected, expected, {}, face);
            const historical = frameGeometry(oldAppearance, expected, expected, {}, face);
            return { face, matches: JSON.stringify(current) === JSON.stringify(equipped)
              && JSON.stringify(current) === JSON.stringify(historical),
              width: expected.bounds.width * current.scale, height: expected.bounds.height * current.scale,
              maxWidth: expected.visual?.maxIllustratedWidth, anchor: current.anchor };
          });
        }
      }
      rows.push(record);
    }
    return rows;
  });
  for (const row of defaults) for (const item of row.checks) assert.ok(item.default && item.baseball && item.archive, row.id + '/' + item.kind);
  for (const row of defaults) for (const geometry of row.geometry) assert.equal(geometry.matches, true, row.id + ': identical default, alias and costume geometry');
  for (const term of ['Evil Kinger', 'Coach Dictatorer', 'evilkinger']) {
    await page.locator('#roster-search').fill(term);
    assert.equal(await page.locator('[data-fighter="evilkinger"]').isVisible(), true);
  }
  assert.equal(await page.locator('[data-fighter="evilkinger"] strong').textContent(), 'Evil Kinger — Coach Dictatorer');
  await page.locator('#roster-search').fill('');
  await press(page, '.masthead nav [data-nav="archives"]');
  for (const [id, label] of [['rivalbaseballkinger', 'Evil Kinger — Coach Dictatorer'], ['rivalbaseballpinkgiant', 'Evil Orbsman']]) {
    await page.locator('#archive-search').fill(id);
    await page.waitForFunction(id => document.querySelector(`[data-archive-id="${id}"]`), id);
    assert.equal(await page.locator(`[data-archive-id="${id}"] h3`).textContent(), label);
  }
  await page.screenshot({ path: path.join(output, 'corrected-archive-label.png'), fullPage: true });
  checked('Official identity names and historical IDs remain searchable without changing archive ownership');
  report.defaultCorrections = defaults;
  checked('Default rivals, their baseball aliases and archive cards use the reviewed corrected pair', defaults);
  await home(page); await press(page, '.mode-card[data-mode="arcade"]');
  for (const id of ['evilkinger', 'evilorbsman']) assert.equal(await page.locator(`[data-fighter="${id}"]`).count(), 0);
  await press(page, '[data-fighter="gangle"]');
  assert.equal(await page.locator('#variant-0 option[value="sideshow-ganglebroom"]').count(), 1);
  checked('Gangle remains a campaign costume; the Evil appearances stay with existing free-match rivals');

  // Real textures through the production renderer on a separate canvas. These
  // fixtures cannot mutate the current menu or running match.
  const illustrated = await page.evaluate(async definitions => {
    const { getFighter, equipCostume } = await import('/combat/data.mjs');
    const { CombatRenderer } = await import('/combat/render.mjs');
    const { loadFighterIllustration } = await import('/combat/illustrations.mjs');
    const sheet = document.createElement('canvas'); sheet.width = 1440; sheet.height = definitions.length * 420;
    const sheetContext = sheet.getContext('2d');
    const records = [];
    for (const [index, definition] of definitions.entries()) {
      const fighter = equipCostume(getFighter(definition.fighterId), definition.id);
      const stance = await loadFighterIllustration('stance', fighter);
      if (!stance) throw new Error('Missing stance: ' + definition.id);
      const target = document.createElement('canvas'), renderer = new CombatRenderer(target), ctx = renderer.ctx;
      const draw = ctx.drawImage.bind(ctx), matrices = [];
      ctx.drawImage = (source, ...args) => {
        if (source === stance.canvas) { const m = ctx.getTransform(); matrices.push([m.a, m.b, m.c, m.d, m.e, m.f]); }
        return draw(source, ...args);
      };
      const cases = [];
      for (const face of [-1, 1]) for (const state of ['idle', 'guard', 'crouch']) {
        const actor = { f: fighter, slot: 0, x: 640, y: 568, face, state, onGround: true };
        ctx.clearRect(0, 0, 1280, 720); const before = JSON.stringify(actor);
        renderer.drawActor(actor, 0, true, { phase: 'fight', presentationFrame: 0 });
        cases.push({ face, state, matrix: matrices.at(-1), unchanged: JSON.stringify(actor) === before });
        if (state === 'idle') {
          const x = face === -1 ? 0 : 720, y = index * 420;
          sheetContext.fillStyle = '#262538'; sheetContext.fillRect(x, y, 720, 420);
          // Keep the complete accessories visible around the measured performer anchor.
          sheetContext.drawImage(target, 280, 180, 720, 420, x, y, 720, 420);
          sheetContext.fillStyle = '#f1eadf'; sheetContext.font = '17px system-ui';
          sheetContext.fillText(definition.name + (face === -1 ? ' · gauche' : ' · droite'), x + 20, y + 415);
        }
      }
      const scale = Math.abs(cases[0].matrix[0]);
      records.push({ id: definition.id, nativeFacing: stance.nativeFacing, width: stance.bounds.width * scale,
        height: stance.bounds.height * scale, maxWidth: fighter.visual.maxIllustratedWidth,
        bounds: stance.bounds, anchorX: fighter.visual.anchorX ?? 0.5,
        bodyX: Number.isFinite(definition.inspectedBodyAnchorX) ? cases.map(({ face, state, matrix }) => ({ face, state,
          x: matrix[0] * (stance.bounds.x + stance.bounds.width * definition.inspectedBodyAnchorX) + matrix[4] })) : null,
        cases });
    }
    return { records, image: sheet.toDataURL('image/png') };
  }, CONTINUATION_20261214_C_BASE_DEFINITIONS.map(({ id, fighterId, name }) => ({ id, fighterId, name,
    ...({ inspectedBodyAnchorX: CONTINUATION_20261214_C_BASE_DEFINITIONS.find(item => item.id === id).visual.anchorX }) })));
  await fs.writeFile(path.join(output, 'static-stances-both-sides.png'), Buffer.from(illustrated.image.split(',')[1], 'base64'));
  for (const record of illustrated.records) {
    assert.ok(record.width > 0 && record.height > 0 && record.width <= record.maxWidth + 0.001, record.id + ': width cap');
    assert.equal(record.nativeFacing, 1);
    if (record.bodyX) {
      for (const point of record.bodyX) assert.ok(Math.abs(point.x - 640) < 0.01, 'The body remains on the actor anchor on each side');
    }
    for (const item of record.cases) {
      assert.equal(item.unchanged, true);
      assert.equal(Math.sign(item.matrix[0]), item.face * record.nativeFacing);
      assert.equal(Math.abs(item.matrix[0]), item.matrix[3]);
      assert.deepEqual(item.matrix, record.cases.find(other => other.face === item.face).matrix);
    }
  }
  report.appearances = illustrated.records;
  checked('Three native stances keep uniform scale, static states and correct mirroring on both sides', illustrated.records.map(({ id, width, height }) => ({ id, width, height })));

  for (const [index, stage] of CONTINUATION_20261214_C_STAGES.entries()) {
    await home(page); await press(page, '.mode-card[data-mode="training"]');
    const pairs = [
      [['evilkinger', ''], ['evilorbsman', '']],
      [['gangle', 'sideshow-ganglebroom'], ['evilkinger', 'series-20261214-coachdictatorer']],
      [['gangle', 'sideshow-ganglebroom'], ['evilorbsman', 'series-20261214-evilorbsman']],
    ];
    for (const [side, [fighterId, appearanceId]] of pairs[index].entries()) {
      await press(page, `[data-side="${side}"]`); await press(page, `[data-fighter="${fighterId}"]`);
      await page.locator('#variant-' + side).selectOption(appearanceId);
    }
    await press(page, '[data-action="choose-stage"]');
    await press(page, `[data-stage="${stage.id}"]`);
    await page.waitForFunction(async id => {
      const { getStage } = await import('/combat/data.mjs');
      const { loadStagePlanes } = await import('/combat/stage-parallax.mjs');
      const art = await loadStagePlanes(getStage(id));
      const canvas = document.querySelector('#stage-preview');
      return art?.fullScene && art.layers.length === 1 && canvas?.dataset.stagePreview === id && canvas.toDataURL() === art.still.toDataURL();
    }, stage.id);
    assert.ok((await page.locator(`[data-theme="${stage.id}"]`).evaluate(element => getComputedStyle(element).backgroundImage)).includes(stage.id + '/scene-20261214-c.png'));
    await page.locator('#stage-preview').screenshot({ path: path.join(output, stage.id + '-preview.png') });
    await press(page, '[data-action="start"]');
    await page.waitForFunction(() => window.Encore?.ready && window.Encore.snapshot?.phase === 'fight');
    assert.ok((await page.locator('.fight-caption').textContent()).includes(stage.name));
    const readHud = () => page.locator('.hud').evaluate(hud => {
      const box = element => { const r = element.getBoundingClientRect(); return { x: r.x, y: r.y, right: r.right, bottom: r.bottom, width: r.width, height: r.height }; };
      return { viewport: innerWidth, hud: box(hud), timer: box(hud.querySelector('.hud-timer')),
        rows: [...hud.querySelectorAll('.hud-player')].map(player => ({
          label: player.querySelector('.hud-name > span').textContent,
          player: box(player), name: box(player.querySelector('.hud-name > span')),
          identity: box(player.querySelector('.hud-player-id')),
        })) };
    });
    const hudSamples = [await readHud()];
    await page.locator('.arena-wrap').screenshot({ path: path.join(output, stage.id + '-hud-desktop.png') });
    if (index < 2) {
      await page.setViewportSize({ width: 390, height: 844 });
      hudSamples.push(await readHud());
      await page.locator('.arena-wrap').screenshot({ path: path.join(output, stage.id + '-hud-mobile.png') });
      await page.setViewportSize({ width: 1440, height: 1100 });
    }
    const overlaps = (a, b) => Math.min(a.right, b.right) - Math.max(a.x, b.x) > 0.5
      && Math.min(a.bottom, b.bottom) - Math.max(a.y, b.y) > 0.5;
    for (const sample of hudSamples) for (const row of sample.rows) {
      assert.equal(overlaps(row.name, row.identity), false, row.label + ': name and player ID remain separate');
      assert.equal(overlaps(row.name, sample.timer), false, row.label + ': name and timer remain separate');
      assert.ok(row.name.x >= sample.hud.x - 1 && row.name.right <= sample.hud.right + 1);
    }
    report.hudSamples ||= []; report.hudSamples.push({ stage: stage.id, samples: hudSamples });
    await press(page, '[data-action="pause"]');
    // Export the frozen game canvas itself; the pause dialog and its backdrop
    // would otherwise blur and cover an element screenshot of the arena.
    const duel = await page.locator('#arena').evaluate(canvas => canvas.toDataURL('image/png'));
    await fs.writeFile(path.join(output, stage.id + '-duel.png'), Buffer.from(duel.split(',')[1], 'base64'));
    report.stages.push({ id: stage.id, fullScene: true, playable: true, hudWidths: hudSamples.map(item => item.viewport) });
    await press(page, '#modal [data-action="home"]');
    checked(stage.id + ': native thumbnail, complete selector painting and playable training duel');
  }

  // A fresh cache lets one missing scene exercise the neutral fallback and retry.
  const failureContext = await browser.newContext({ viewport: { width: 1440, height: 1100 }, reducedMotion: 'reduce', serviceWorkers: 'block' });
  const failurePage = await failureContext.newPage();
  failurePage.on('pageerror', error => report.errors.push(error.message));
  const missing = '**/stages/pillowfort/scene-20261214-c.png';
  await failurePage.route(missing, route => route.abort('failed'));
  await failurePage.goto(base + '/combat/', { waitUntil: 'networkidle' });
  await press(failurePage, '.mode-card[data-mode="training"]');
  await press(failurePage, '[data-action="choose-stage"]');
  await press(failurePage, '[data-stage="pillowfort"]');
  await failurePage.waitForFunction(async () => {
    const { getStage } = await import('/combat/data.mjs');
    const { loadStagePlanes } = await import('/combat/stage-parallax.mjs');
    return !await loadStagePlanes(getStage('pillowfort'));
  });
  const unavailable = await failurePage.locator('#stage-preview').evaluate(canvas => canvas.toDataURL());
  await failurePage.locator('#stage-preview').screenshot({ path: path.join(output, 'pillowfort-unavailable.png') });
  await failurePage.unroute(missing);
  await press(failurePage, '[data-stage="pillowfort"]');
  await failurePage.waitForFunction(async () => {
    const { getStage } = await import('/combat/data.mjs');
    const { loadStagePlanes } = await import('/combat/stage-parallax.mjs');
    const art = await loadStagePlanes(getStage('pillowfort'));
    return art?.fullScene && document.querySelector('#stage-preview')?.toDataURL() === art.still.toDataURL();
  });
  assert.notEqual(await failurePage.locator('#stage-preview').evaluate(canvas => canvas.toDataURL()), unavailable);
  // The lightweight single-process Chromium closes all contexts together.
  // Defer this context's disposal to the final browser.close() below.
  checked('An unavailable location painting keeps a labelled neutral surface and returns on a normal retry');
  for (const definition of CONTINUATION_20261214_C_BASE_DEFINITIONS) for (const slot of ['selection', 'stance']) {
    assert.ok(artRequests.has(`/assets/encore/base-costumes/${definition.id}/${slot}.png`), definition.id + '/' + slot + ': requested native texture');
  }
  assert.ok([...artRequests].every(url => /\/(selection|stance)\.png$/.test(url)));
  assert.deepEqual(report.errors, []);
  assert.deepEqual(await hashes(), report.sourceHashes, 'The inspected runtime and manifest must not change during this journey');
  report.artRequests = [...artRequests].sort();
  report.pass = true;
} catch (error) {
  report.failure = error.stack || String(error); process.exitCode = 1; console.error(report.failure);
} finally {
  await browser?.close();
  if (sourceServer) await new Promise(resolve => sourceServer.close(resolve));
  report.completedAt = new Date().toISOString();
  await fs.writeFile(path.join(output, 'browser-report.json'), JSON.stringify(report, null, 2) + '\n');
  console.log('ENCORE_CONTINUATION_SUMMARY ' + JSON.stringify({ pass: report.pass, checks: report.checks.length }));
}
