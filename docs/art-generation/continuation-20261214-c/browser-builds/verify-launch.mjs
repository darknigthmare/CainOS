/** Short reuse of the actual launch/lifecycle journeys in tests/combat-browser.mjs
 * and the independent static server in tests/combat-progression-browser.mjs.
 * No production hook, storage injection, game-state mutation or runtime edit.
 */
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import http from 'node:http';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { pathToFileURL, fileURLToPath } from 'node:url';

const output = path.dirname(fileURLToPath(import.meta.url));
const products = {
  standalone: process.env.COMBAT_BUILT_STANDALONE || '/workspace/scratch/5febf2385680/cainos-qa-20261214-c-fixed/standalone',
  full: process.env.COMBAT_BUILT_CAINOS || '/workspace/scratch/5febf2385680/cainos-qa-20261214-c-fixed/full',
};
const pairs = [
  ['evilkinger', 'series-20261214-coachdictatorer'], ['evilorbsman', 'series-20261214-evilorbsman'],
  ['gangle', 'sideshow-ganglebroom'],
];
const stages = ['pillowfort', 'presidentoffice', 'traincanyon'];
const nativePaths = [...pairs.flatMap(([, id]) => ['selection', 'stance'].map(slot => `assets/encore/base-costumes/${id}/${slot}.png`)),
  ...stages.map(id => `assets/encore/stages/${id}/scene-20261214-c.png`)];
const monitored = ['combat/app.mjs', 'combat/data.mjs', 'combat/illustrations.mjs', 'combat/render-poses.mjs',
  'combat/continuation-base-content-20261214-c.mjs', 'combat/continuation-art-reviews-20261214-c.mjs',
  'combat/continuation-stages-20261214-c.mjs', 'combat/offline-manifest.mjs', ...nativePaths];
const sha = bytes => createHash('sha256').update(bytes).digest('hex');
const hashes = async root => Object.fromEntries(await Promise.all(monitored.map(async file => [file, sha(await fs.readFile(path.join(root, file)))])));
const hostHash = async () => sha(await fs.readFile(path.join(products.full, 'index.css')));
const report = { schema: 'encore-built-launch-continuation/1', createdAt: new Date().toISOString(), products,
  reusedJourneys: ['tests/combat-browser.mjs: actual CainOS boot, desktop launcher and return/resume',
    'tests/combat-progression-browser.mjs: independent built standalone origin'],
  scope: 'Two built entry paths, nine new native files through real runtime loaders, two playable training launches and one embedded pause/return/resume cycle.',
  limitations: ['Desktop headless Chromium; no physical device or complete offline-download test.',
    'QA build assets share source inodes; code and generated entry pages are separate copies.'],
  checks: [], errors: [], httpErrors: [], pass: false };
const checked = (name, detail) => { report.checks.push({ name, detail, pass: true }); console.log('PASS ' + name); };
const mime = { '.html': 'text/html', '.mjs': 'text/javascript', '.js': 'text/javascript', '.css': 'text/css',
  '.png': 'image/png', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.ttf': 'font/ttf', '.webmanifest': 'application/manifest+json' };
async function serve(root) {
  const server = http.createServer(async (req, res) => {
    try {
      const pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
      const target = path.resolve(root, '.' + (pathname.endsWith('/') ? pathname + 'index.html' : pathname));
      if (!target.startsWith(root + path.sep)) { res.writeHead(403); res.end(); return; }
      res.setHeader('Content-Type', mime[path.extname(target)] || 'application/octet-stream');
      res.end(await fs.readFile(target));
    } catch { res.writeHead(404); res.end(); }
  });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  return { server, origin: 'http://127.0.0.1:' + server.address().port };
}
async function training(surface, choices, stage) {
  await surface.locator('.mode-card[data-mode="training"]').click();
  for (const [side, [fighter, appearance]] of choices.entries()) {
    await surface.locator(`[data-side="${side}"]`).click();
    await surface.locator(`[data-fighter="${fighter}"]`).click();
    await surface.locator('#variant-' + side).selectOption(appearance);
  }
  await surface.locator('[data-action="choose-stage"]').click();
  await surface.locator(`[data-stage="${stage}"]`).click();
  await surface.locator('[data-action="start"]').click();
  await surface.waitForFunction(() => window.Encore?.ready && window.Encore.snapshot?.phase === 'fight');
}
let browser;
const servers = [];
try {
  report.before = Object.fromEntries(await Promise.all(Object.entries(products).map(async ([name, root]) => [name, await hashes(root)])));
  assert.deepEqual(report.before.standalone, report.before.full);
  report.hostStyleBefore = await hostHash();
  const playwright = await import(pathToFileURL(path.join(process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES, 'playwright/index.mjs')));
  browser = await playwright.chromium.launch({ headless: true, executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH || '/tmp/chromium',
    args: ['--no-sandbox', '--disable-dev-shm-usage', '--single-process', '--no-zygote'] });
  report.browserVersion = browser.version();
  const context = await browser.newContext({ viewport: { width: 1440, height: 1000 }, reducedMotion: 'reduce', serviceWorkers: 'block' });
  const standalone = await serve(products.standalone), full = await serve(products.full);
  servers.push(standalone.server, full.server);
  report.origins = { standalone: standalone.origin, full: full.origin };
  function watch(page, name, origin) {
    const responses = new Map();
    page.on('pageerror', error => report.errors.push(name + ': ' + error.message));
    page.on('response', response => {
      if (!response.url().startsWith(origin)) return;
      const pathname = new URL(response.url()).pathname;
      responses.set(pathname, response.status());
      if (response.status() >= 400) report.httpErrors.push(name + ': ' + response.status() + ' ' + pathname);
    });
    return responses;
  }
  const page = await context.newPage(), requests = watch(page, 'standalone', standalone.origin);
  await page.goto(standalone.origin + '/', { waitUntil: 'networkidle' });
  await page.waitForFunction(() => window.Encore?.screen === 'home');
  assert.match(page.url(), /\/combat\/index\.html\?standalone=1/);
  assert.equal(await page.locator('#os-link').isVisible(), false);
  assert.equal(await page.locator('.mode-card[data-mode]').count(), 9);
  assert.equal(requests.has('/app.js'), false);
  await page.screenshot({ path: path.join(output, 'standalone-home.png'), fullPage: true });
  checked('Built standalone root redirects to the shared game without loading CainOS', { url: page.url() });
  report.nativeLoads = await page.evaluate(async ({ pairs, stages }) => {
    const { getFighter, equipCostume, getStage } = await import('/combat/data.mjs');
    const { loadFighterIllustration } = await import('/combat/illustrations.mjs');
    const { loadStagePlanes } = await import('/combat/stage-parallax.mjs');
    const rows = [];
    for (const [owner, id] of pairs) for (const slot of ['selection', 'stance']) {
      const frame = await loadFighterIllustration(slot, equipCostume(getFighter(owner), id));
      if (!frame?.canvas) throw new Error('Built native drawing unavailable: ' + id + '/' + slot);
      rows.push({ id, slot, decoded: true, width: frame.width, height: frame.height });
    }
    for (const id of stages) {
      const scene = await loadStagePlanes(getStage(id));
      if (!scene?.fullScene || scene.layers.length !== 1) throw new Error('Built full scene unavailable: ' + id);
      rows.push({ id, slot: 'scene', decoded: true, width: scene.still.width, height: scene.still.height });
    }
    return rows;
  }, { pairs, stages });
  assert.equal(report.nativeLoads.length, 9);
  for (const file of nativePaths) assert.equal(requests.get('/' + file), 200, file);
  checked('All nine new native files decode through loaders in the built standalone', report.nativeLoads);
  await training(page, [pairs[2], pairs[0]], 'pillowfort');
  await page.locator('#arena').focus(); await page.keyboard.press('KeyJ');
  await page.waitForFunction(() => window.Encore.snapshot.fighters[0].stats.starts > 0);
  await page.locator('main [data-action="pause"]').click();
  await page.screenshot({ path: path.join(output, 'standalone-fight.png'), fullPage: true });
  checked('Built standalone starts a playable new-costume duel beside the pillow fort');
  await page.close();

  const os = await context.newPage(); watch(os, 'CainOS', full.origin);
  await os.goto(full.origin + '/', { waitUntil: 'domcontentloaded' });
  await os.locator('#boot-init-button').waitFor({ state: 'visible', timeout: 15000 });
  await os.locator('#boot-init-button').click();
  await os.locator('#btn-start-simulation').click();
  await os.locator('#btn-story-skip').click();
  await os.locator('#ep0-canvas').waitFor({ state: 'visible' });
  await os.keyboard.press('Enter'); await os.keyboard.press('Enter'); await os.keyboard.press('Enter');
  await os.waitForFunction(() => !document.querySelector('#power-led').classList.contains('active'), null, { timeout: 20000 });
  await os.locator('#power-button').click();
  await os.locator('.desktop-icon[data-window="combat"]').waitFor({ state: 'visible', timeout: 15000 });
  assert.equal(await os.locator('#cloudAccountWidget .cloud-account-toggle').isVisible(), true);
  report.accountWidget = { availableOnDesktop: true };
  await os.locator('.desktop-icon[data-window="combat"]').dblclick();
  assert.equal(await os.locator('#cloudAccountWidget').isVisible(), false);
  report.accountWidget.hiddenDuringCombat = true;
  await os.frameLocator('#circus-combat-frame').locator('.mode-card[data-mode="training"]').waitFor();
  const embedded = os.frames().find(frame => frame.url().includes('embedded=1'));
  assert.ok(embedded);
  await training(embedded, [pairs[1], ['evilkinger', '']], 'presidentoffice');
  assert.ok((await embedded.locator('.fight-caption').textContent()).includes('Le bureau présidentiel'));
  await os.screenshot({ path: path.join(output, 'cainos-fight.png'), fullPage: true });
  checked('Built CainOS completes its actual boot and desktop launcher opens CircusCombat', { frame: embedded.url() });
  await embedded.locator('main [data-action="pause"]').click();
  await embedded.locator('#modal [data-action="return-os"]').click();
  await os.locator('.desktop-icon[data-window="combat"]').waitFor({ state: 'visible' });
  assert.equal(await embedded.evaluate(() => window.Encore.paused), true);
  const accountToggle = os.locator('#cloudAccountWidget .cloud-account-toggle');
  assert.equal(await accountToggle.isVisible(), true);
  await accountToggle.click();
  assert.equal(await os.locator('.cloud-account-panel').isVisible(), true);
  await accountToggle.click();
  assert.equal(await os.locator('.cloud-account-panel').isVisible(), false);
  report.accountWidget.availableAfterReturn = true;
  const stopped = await embedded.evaluate(() => window.Encore.snapshot.frame);
  await os.waitForTimeout(180);
  assert.equal(await embedded.evaluate(() => window.Encore.snapshot.frame), stopped);
  await os.locator('.desktop-icon[data-window="combat"]').dblclick();
  assert.equal(await embedded.evaluate(() => window.Encore.snapshot.frame), stopped);
  assert.equal(await os.locator('#cloudAccountWidget').isVisible(), false);
  report.accountWidget.hiddenAfterReopen = true;
  await embedded.locator('#modal [data-action="resume"]').click();
  await embedded.waitForFunction(frame => window.Encore.snapshot.frame > frame, stopped);
  checked('Built CainOS return and reopen preserve the paused frame until explicit resume', { stopped });
  checked('The account widget remains usable on the desktop and cannot cover the embedded HUD', report.accountWidget);
  assert.deepEqual(report.errors, []); assert.deepEqual(report.httpErrors, []);
  report.after = Object.fromEntries(await Promise.all(Object.entries(products).map(async ([name, root]) => [name, await hashes(root)])));
  assert.deepEqual(report.after, report.before);
  report.hostStyleAfter = await hostHash();
  assert.equal(report.hostStyleAfter, report.hostStyleBefore);
  report.pass = true;
} catch (error) {
  report.failure = error.stack || String(error); process.exitCode = 1; console.error(report.failure);
} finally {
  await browser?.close();
  for (const server of servers) await new Promise(resolve => server.close(resolve));
  report.serversStopped = true;
  report.completedAt = new Date().toISOString();
  await fs.writeFile(path.join(output, 'browser-builds-report.json'), JSON.stringify(report, null, 2) + '\n');
  console.log('ENCORE_BUILT_LAUNCH_SUMMARY ' + JSON.stringify({ pass: report.pass, checks: report.checks.length, errors: report.errors }));
}
