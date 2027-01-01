/** Append the third 14 December continuation evidence to the existing workbook without rebuilding it.
 * Run a copy in an OS temporary directory using CODEX_PRIMARY_RUNTIME_NODE and
 * a node_modules link to CODEX_PRIMARY_RUNTIME_NODE_MODULES. XLSX authoring is
 * performed through the public artifact-tool API. Freeze the complete packet
 * before export. Reuse verified baseline views, then import once to edit/export
 * and reimport once to verify/render every changed range in one session.
 * If the complete import is killed, --bounded-build/--bounded-verify author
 * only the changes and all formula inputs with Artifact Tool. A constrained
 * native transporter preserves the original XLSX and copies exported cells.
 */
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';
let FileBlob, SpreadsheetFile, Workbook;

const args = process.argv.slice(2);
const flag = (name, fallback) => args.includes(name) ? args[args.indexOf(name) + 1] : fallback;
const root = path.resolve(flag('--repo-root', process.cwd()));
const outputDir = path.resolve(flag('--output-dir', '/tmp/cainos-continuation-c-workbook'));
const bounded = args.includes('--bounded-build') || args.includes('--bounded-verify');
if (args.includes('--build') || args.includes('--verify-staged') || args.includes('--repair-reference-anchor') || bounded) ({ FileBlob, SpreadsheetFile, Workbook } = await import('@oai/artifact-tool'));
const renderDir = path.resolve(flag('--render-dir', outputDir));
const inputWorkbook = path.resolve(flag('--input-workbook', path.join(root, 'docs/DIGITAL_CIRCUS_COMBAT_TRACKER.xlsx')));
const packetFile = flag('--packet', 'docs/art-generation/continuation-20261214-c/tracker-continuation.json');
const evidenceDir = 'docs/verification/continuation-workbook-20261214-c';
const reportName = 'combat-continuation-20261214-c-workbook-verification.json';
const workbookName = 'DIGITAL_CIRCUS_COMBAT_TRACKER.xlsx';
const companionName = 'combat-tracker-data.json';
const canonicalName = 'combat-workbook-verification.json';
const sha = bytes => createHash('sha256').update(bytes).digest('hex');
const readJson = async file => JSON.parse(await fs.readFile(file, 'utf8'));
const writeJson = async (file, value) => fs.writeFile(file, JSON.stringify(value, null, 2) + '\n');
const normalize = rows => rows.map(row => row.map(value => value === '' || value === undefined ? null : value));
const col = n => { let value = ''; while (n) { n--; value = String.fromCharCode(65 + n % 26) + value; n = Math.floor(n / 26); } return value; };
const sheetKeys = { Fonctionnalités: 'features', Combattants: 'roster', Techniques: 'moves', Arènes: 'stages', Atlas: 'atlas', Production: 'production', Scénarios: 'scenarios', QA: 'qa' };
const initialSheets = ['Synthèse', 'Fonctionnalités', 'Combattants', 'Techniques', 'Arènes', 'Atlas', 'Production', 'Scénarios', 'Extension PNJ', 'QA', 'Références', 'Guide combat', 'Extensions combat', 'Fiches extensions'];
const appended = {}, appendedControls = {}, allowedChanges = [], renderRequests = [];
let wb, data, beforeSummaryValues, beforeSummaryFormulas, projectionSource;
await fs.mkdir(outputDir, { recursive: true });

try {
  if (args.includes('--prepare-packet')) { await preparePacket(); }
  else if (args.includes('--reuse-baseline-review')) { await reuseBaselineReview(); }
  else if (args.includes('--build') || args.includes('--bounded-build')) { await build(); }
  else if (args.includes('--verify-staged') || args.includes('--bounded-verify')) { await verifyStaged(); }
  else if (args.includes('--repair-reference-anchor')) { await repairReferenceAnchor(); }
  else if (args.includes('--publish-staged')) { await publish(); }
  else throw new Error('Choose --prepare-packet, --reuse-baseline-review, --build, --verify-staged, --bounded-build, --bounded-verify or --publish-staged');
} catch (error) {
  console.error(JSON.stringify({ status: 'failed', name: error.name, message: error.message, stack: error.stack?.split('\n').slice(-8) }));
  process.exitCode = 1;
}

/** Prepare only a small, reviewable packet. No workbook is imported here.
 * Publication requires native hashes, runtime counts and an explicit current
 * QA input. A pending packet is useful for review but cannot be built.
 */
/** H14 records checks, never interprets them as a count of build launches. */
function browserSummary(qaInput) {
  if (!qaInput) return 'Navigateur : contrôles courants en attente';
  const label = qaInput.summaryCells?.H14;
  if (label) {
    assert(!/lancements? de builds/i.test(label), 'H14 must describe checks, not build launch count');
    return label;
  }
  const browser = qaInput.currentQa?.browser, builds = qaInput.currentQa?.builtLaunches;
  const count = browser?.checks ?? browser?.passed ?? browser?.total;
  const builtCount = builds?.checks ?? builds?.passed ?? builds?.total;
  if (Number.isInteger(count) && Number.isInteger(builtCount)) return `Chromium : ${count} contrôles art · ${builtCount} contrôles builds`;
  return 'Navigateur : contrôles courants en attente';
}

async function preparePacket() {
  const baseline = await readJson(path.join(root, 'docs', companionName));
  assert.equal(baseline.continuation20261214CIntegration, undefined, 'Continuation already installed');
  const baseModule = 'combat/continuation-base-content-20261214-c.mjs';
  const stageModule = 'combat/continuation-stages-20261214-c.mjs';
  const reviewModule = 'combat/continuation-art-reviews-20261214-c.mjs';
  const moduleAt = file => import(pathToFileURL(path.join(root, file)));
  const [base, stages, reviews, runtime, manifest, audio, ambience] = await Promise.all([
    moduleAt(baseModule), moduleAt(stageModule), moduleAt(reviewModule), moduleAt('combat/data.mjs'),
    moduleAt('combat/offline-manifest.mjs'), moduleAt('combat/audio.mjs'), moduleAt('combat/audio-ambiences.mjs'),
  ]);
  const definitions = base.CONTINUATION_20261214_C_BASE_DEFINITIONS;
  const stageDefinitions = stages.CONTINUATION_20261214_C_STAGE_DEFINITIONS;
  assert.deepEqual(definitions.map(item => item.id), ['series-20261214-coachdictatorer', 'series-20261214-evilorbsman', 'sideshow-ganglebroom']);
  assert.deepEqual(definitions.map(item => item.fighterId), ['evilkinger', 'evilorbsman', 'gangle'], 'Preserve the three existing owners');
  assert.deepEqual(stageDefinitions.map(item => item.id).sort(), ['pillowfort', 'presidentoffice', 'traincanyon'].sort());
  const docDir = 'docs/art-generation/continuation-20261214-c';
  const qaInputFile = flag('--qa-input', null);
  const qaInput = qaInputFile ? await readJson(path.resolve(root, qaInputFile)) : null;
  const sourceIndex = qaInput?.sourceIndex || `${docDir}/sources.json`;
  const storyboardIndex = qaInput?.storyboardIndex || `${docDir}/references/storyboard-sources.json`;
  const published = new Set(manifest.ART_FILES), assets = [], unavailable = [];
  const fileAt = new Map(), completeFamilies = new Set(), completeStages = new Set();
  async function nativeFile(file, id, role, expectedHash) {
    let bytes;
    try { bytes = await fs.readFile(path.join(root, file)); }
    catch (error) { if (error.code !== 'ENOENT') throw error; unavailable.push(file); return null; }
    assert.equal(bytes.subarray(0, 8).toString('hex'), '89504e470d0a1a0a', 'PNG signature: ' + file);
    const item = { id, role, file, bytes: bytes.length, sha256: sha(bytes), width: bytes.readUInt32BE(16), height: bytes.readUInt32BE(20) };
    if (!expectedHash || item.sha256 !== expectedHash || !published.has('../' + file)) unavailable.push(file + ' (review/hash/manifest pending)');
    assets.push(item); fileAt.set(file, item); return item;
  }
  for (const definition of definitions) {
    const review = reviews.CONTINUATION_20261214_C_BASE_REVIEWS[definition.id];
    const files = [];
    for (const role of ['selection', 'stance']) files.push(await nativeFile(`${definition.directory.replace(/^\.\.\//, '')}/${role}.png`, definition.id, role, review?.sha256?.[role]));
    if (review?.status === 'verified-base-files' && files.every(item => item && review.sha256[item.role] === item.sha256 && published.has('../' + item.file))) completeFamilies.add(definition.id);
  }
  for (const definition of stageDefinitions) {
    const review = reviews.CONTINUATION_20261214_C_STAGE_REVIEWS[definition.id];
    const item = await nativeFile(definition.path.replace(/^\.\.\//, ''), definition.id, 'scene', review?.sha256);
    if (review?.status === 'verified-scene-file' && item && review.sha256 === item.sha256 && published.has('../' + item.file)) completeStages.add(definition.id);
  }
  const actual = { fighters: runtime.FIGHTERS.length, combatFighters: runtime.COMBAT_FIGHTERS.length, variants: runtime.COSTUMES.length,
    combatVariants: runtime.COMBAT_COSTUMES.length, stages: runtime.STAGES.length, offlineImages: manifest.ART_FILES.length, offlineBytes: manifest.ART_BYTES };
  const target = { fighters: 64, combatFighters: 110, variants: 581, combatVariants: 599, stages: 35, offlineImages: 6347 };
  const runtimeReady = Object.entries(target).every(([key, value]) => actual[key] === value);
  assert.deepEqual(runtime.STAGES.slice(0, baseline.stages.length).map(item => item.id), baseline.stages.map(row => row[0]), 'Historical stage prefix');
  const allNativeReady = completeFamilies.size === 3 && completeStages.size === 3 && unavailable.length === 0;
  const baselineCommit = flag('--baseline-commit', qaInput?.baselineCommit || null);
  const baselineCommitReady = /^[a-f0-9]{40}$/.test(baselineCommit || '');
  const ready = allNativeReady && runtimeReady && qaInput?.currentQa?.complete === true && baselineCommitReady;
  const stateFor = id => completeFamilies.has(id) || completeStages.has(id) ? 'Implémenté' : 'Prévu';
  const describeFile = file => {
    const item = fileAt.get(file);
    return item ? `PNG natif ${item.width} × ${item.height} ; ${item.bytes} octets ; SHA-256 ${item.sha256}.` : 'Fichier natif attendu ; dimensions, octets et empreinte non établis.';
  };
  const productionRows = [], stageRows = [];
  const ownerNames = { evilkinger: 'Coach Dictatorer', evilorbsman: 'Evil Orbsman', gangle: 'Gangle' };
  for (const definition of definitions) {
    for (const role of ['selection', 'stance']) {
      const file = `${definition.directory.replace(/^\.\.\//, '')}/${role}.png`;
      productionRows.push([`CONT14C-asset-${definition.id}-${role}`, 'Dessin de base', ownerNames[definition.fighterId], `${definition.name} · ${role === 'selection' ? 'portrait' : 'garde'}`,
        stateFor(definition.id), 'P1', file, describeFile(file), `${definition.sourceKind}. ${definition.scope} ${definition.staticConstraint}`, '']);
    }
    productionRows.push([`COST-${definition.id}`, runtime.FIGHTERS.some(fighter => fighter.id === definition.fighterId) ? 'Tenue Circus' : 'Tenue invité', ownerNames[definition.fighterId], definition.name,
      stateFor(definition.id), 'P1', `${baseModule} · ${definition.directory.replace(/^\.\.\//, '')}`,
      'Portrait et garde séparés. Tous les états sans dessin spécifique conservent la garde de cette même famille.', definition.sourceScope, '']);
  }
  for (const [id, name, appearance, aliases] of [
    ['evilkinger', 'Coach Dictatorer', 'series-20261214-coachdictatorer', 'evilkinger ; rivalbaseballkinger'],
    ['evilorbsman', 'Evil Orbsman', 'series-20261214-evilorbsman', 'evilorbsman ; rivalbaseballpinkgiant'],
  ]) productionRows.push([`CONT14C-presentation-${id}`, 'Correction de présentation', name, 'Dessin par défaut et alias des archives',
    ready ? 'Implémenté' : 'À vérifier', 'P1', 'combat/guest-roster.mjs · combat/illustrations.mjs · combat/render-poses.mjs · ' + baseModule,
    `${aliases} → ${appearance}. Même plafond de largeur et même ancrage entre le dessin par défaut, les alias des archives et la tenue sélectionnée ; les métadonnées de la frame gardent leur priorité.`,
    'Les identifiants historiques, techniques, statistiques et corps de simulation sont préservés. Aucun combattant ni copie de fichier supplémentaires.', '']);
  const adaptation = 'Peinture complète pour la caméra latérale 1280 × 720, piste horizontale à y568. Le cadrage, le dégagement du sol et les surfaces masquées restent une recomposition Encore. Aucun faux découpage de cette image en plans de parallaxe.';
  const scope = 'Les aperçus officiels consultés font 320 × 180 pixels par case et sont espacés de cinq ou dix secondes selon la vidéo. Les éléments observés sont documentés séparément ; la géométrie complète, les dimensions et la continuité hors champ ne sont pas certifiées. Le décor ne modifie pas les collisions ni les règles de combat.';
  for (const definition of stageDefinitions) {
    const review = reviews.CONTINUATION_20261214_C_STAGE_REVIEWS[definition.id];
    const theme = audio.AUDIO_THEMES[definition.id], sound = ambience.AUDIO_AMBIENCES[definition.id];
    const file = definition.path.replace(/^\.\.\//, ''), status = stateFor(definition.id);
    const source = stages.CONTINUATION_20261214_C_STAGE_SOURCES.find(item => item.id === definition.referenceId);
    stageRows.push([definition.id, definition.name, status, status, definition.id, 1280, 568, 65, 1215, 'Aucune collision de décor', 'Prévu', definition.sourceId,
      definition.description + (theme ? `\nMusique : ${theme.title} · ${theme.bpm} BPM.` : '\nMusique prévue ; publication du thème à vérifier.'),
      `${describeFile(file)}\n${file}`, `${source.title} : ${source.url}\nObservations et limites : ${storyboardIndex}`,
      (review?.visibleTraits || []).join('\n') || 'Traits à consigner après comparaison de la peinture native aux références officielles.',
      adaptation, review?.visibleTraits?.length ? 'Référence visuelle consultée — comparaison partielle' : 'À vérifier — génération et comparaison en attente', scope, '']);
    productionRows.push([`CONT14C-stage-${definition.id}`, 'Arène', definition.name, 'Peinture complète', status, 'P1', file, describeFile(file), `${adaptation} ${scope}`, '']);
    productionRows.push([`CONT14C-music-${definition.id}`, 'Arène', definition.name, 'Musique de l’arène', theme ? 'Implémenté' : 'Prévu', 'P1', 'combat/audio.mjs',
      theme ? `${theme.title} · ${theme.bpm} BPM ; arrangement synthétique spécifique.` : 'Arrangement spécifique en attente de publication.', 'Composition originale Encore ; aucun extrait audio de la série.', '']);
    productionRows.push([`CONT14C-ambience-${definition.id}`, 'Arène', definition.name, 'Ambiance sonore', sound ? 'Implémenté' : 'Prévu', 'P1', 'combat/audio-ambiences.mjs',
      sound ? `${sound.title}. ${sound.description}` : 'Ambiance spécifique en attente de publication.', 'Ambiance originale du jeu, indépendante de la musique et réglable par le moteur.', '']);
    productionRows.push([`CONT14C-motion-${definition.id}`, 'Repli d’arène', definition.name, 'Ambiance visuelle de repli', status, 'P1', 'combat/render-stage-motion.mjs',
      definition.ambience, 'Motif de repli lorsque la peinture est indisponible. Masqué sous la scène complète ; aucune animation de personnage ni collision ajoutée.', '']);
  }
  const pendingQa = [
    ['NATIVE', 'Fichiers natifs', 'Neuf PNG et leurs empreintes', 'Vérifier six dessins de personnage et trois scènes, avec dimensions, alpha et copies natives.', 'native-files.json', 'Aucune transformation des pixels après génération ; chaque fichier mesuré et haché.'],
    ['VISUAL', 'Revue visuelle', 'Trois paires et trois lieux', 'Comparer les formes, couleurs, accessoires, transparence, cadrage et repères du sol aux références disponibles.', 'visual-review.md', 'Revue des images natives distincte du contrôle technique ; parties hors champ non certifiées.'],
    ['CATALOGUE', 'Catalogue', 'Publication et préfixes historiques', 'Vérifier les compteurs cibles et les préfixes de 580 tenues campagne, 596 tenues libres et 32 arènes.', 'catalogue-check.json', '64/110 combattants, 581/599 tenues, 35 arènes et 6347 images ; aucun nouveau combattant.'],
    ['ALIASES', 'Présentation', 'Rivaux par défaut et alias d’archives', 'Vérifier les paires revues de Coach Dictatorer et Evil Orbsman, avec largeur et ancrage identiques entre défaut, alias d’archives et tenue sélectionnée ; vérifier la priorité de frame.visual.anchorX.', 'catalogue-check.json', 'Identifiants, kits et corps de simulation préservés ; aucun nouveau combattant. La présentation de la même frame conserve son plafond de largeur et son ancre dans les trois chemins.'],
    ['SOURCES', 'Provenance', 'Références officielles et limites des plans', 'Relier les six définitions aux produits, photogrammes ou planches d’épisodes effectivement consultés.', 'sources.json', 'Aucun épisode inédit supposé ; les planches de 320 × 180 ne prouvent pas la géométrie complète.'],
    ['NODE', 'Tests Node', 'Campagne courante du runtime', 'Tests de cette continuation non encore consignés.', 'qa.log', 'Conserver les nombres réels et les erreurs éventuelles, sans réutiliser les 503 passes de la continuation B.'],
    ['BROWSER', 'Navigateur', 'Chargement, modes, tailles et repli', 'Contrôles du navigateur de cette continuation non encore consignés.', 'browser/browser-report.json', 'Rapport daté lié aux fichiers courants ; aucune session physique déclarée sans exécution.'],
    ['BUILD', 'Build', 'Builds autonome et CainOS', 'Builds et intégrité des images de cette continuation non encore consignés.', 'qa-summary.json', 'Résultats et empreintes réels ; historique du précédent lot conservé séparément.'],
    ['CANONICAL', 'Fidélité', 'Portée de la comparaison 1:1', 'Les références documentent les vues observées ; l’équivalence intégrale des formes, mesures et vues masquées reste à vérifier.', 'visual-review.md', 'Ne pas déduire une certification canonique 1:1 des tests, empreintes ou résultats du build.'],
  ].map(([id, category, title, description, file, acceptance]) => [`CONT14C-${id}`, category, title, 'Non exécuté', 'Haute', description, `${docDir}/${file}`, acceptance, '']);
  const qaRows = qaInput?.qaRows || pendingQa;
  assert(qaRows.length >= pendingQa.length, 'Nine explicit current QA rows required');
  assert.deepEqual(qaRows.slice(0, pendingQa.length).map(row => row[0]), pendingQa.map(row => row[0]), 'Stable QA IDs and order');
  assert.equal(new Set(qaRows.map(row => row[0])).size, qaRows.length, 'Unique QA IDs');
  for (const row of qaRows.slice(pendingQa.length)) assert(row[0].startsWith('CONT14C-'), 'Historical attempts must have a scoped continuation C ID');
  for (const row of qaRows) { assert.equal(row.length, 9); assert(['Réussi', 'Échec', 'Non exécuté', 'À vérifier', 'Partiel'].includes(row[3])); }
  const currentQa = qaInput?.currentQa || { campaign: 'continuation-c-2026-12-14', asOf: '2026-12-14', complete: false,
    scope: 'Continuation en préparation : aucun résultat technique de ce lot n’est encore déclaré comme réussi. La campagne Sideshow précédente reste dans l’historique.',
    node: { status: 'not-executed' }, browser: { status: 'not-executed' }, build: { status: 'not-executed' } };
  assert.equal(currentQa.campaign, 'continuation-c-2026-12-14'); assert.equal(currentQa.asOf, '2026-12-14');
  if (currentQa.complete) {
    assert(qaInput?.evidenceFiles?.length, 'Completed QA requires current evidence');
    assert(!qaRows.some(row => row[3] === 'Non exécuté'), 'Completed campaign contains unexecuted QA');
  }
  const sources = [...definitions.map(definition => ({ id: definition.sourceId, title: definition.sourceTitle, kind: definition.sourceKind,
    url: definition.sourceUrl, scope: definition.sourceScope + ((definition.sourceUrls || []).length > 1 ? '\nAutres vues officielles : ' + definition.sourceUrls.slice(1).join(' ; ') : '') })),
    ...stages.CONTINUATION_20261214_C_STAGE_SOURCES,
    { id: 'continuation-reference-index-20261214-c', title: 'Continuation C — références officielles et empreintes', kind: 'Index de provenance du lot', url: sourceIndex,
      scope: 'Références de trois familles de personnages et trois lieux ; vues de produits, photogrammes et planches d’épisodes distingués. L’index doit décrire les fichiers réellement consultés.' },
    { id: 'continuation-stage-storyboards-20261214-c', title: 'GLITCH — planches des épisodes 5, 8 et Sideshow 1', kind: 'Planches officielles et relevé des plans', url: storyboardIndex,
      scope: 'Planches officielles ; cases de 320 × 180 pixels espacées de cinq ou dix secondes selon la vidéo. Mobilier et couleurs visibles documentés ; hors champ et continuité architecturale non vérifiés.' },
  ];
  const existingSources = new Set(baseline.sources.map(source => source.id));
  for (const source of sources) assert(!existingSources.has(source.id), 'Existing source ID: ' + source.id);
  const sourceDigests = {}, evidenceFiles = [...new Set([baseModule, stageModule, reviewModule, 'combat/data.mjs', 'combat/base-sprite-content.mjs',
    'combat/guest-roster.mjs', 'combat/illustrations.mjs', 'combat/render.mjs', 'combat/render-poses.mjs', 'combat/audio.mjs', 'combat/audio-ambiences.mjs',
    'combat/render-stage-motion.mjs', 'combat/offline-manifest.mjs', `${docDir}/baseline-publication.json`, sourceIndex, storyboardIndex, ...qaRows.map(row => row[6]),
    ...(qaInput?.evidenceFiles || []), ...assets.map(item => item.file)])];
  const missingEvidence = [];
  for (const file of evidenceFiles) {
    assert(!path.isAbsolute(file) && !file.split('/').includes('..'), 'Repository evidence path required');
    try { sourceDigests[file] = sha(await fs.readFile(path.join(root, file))); }
    catch (error) { if (error.code !== 'ENOENT') throw error; missingEvidence.push(file); }
  }
  if (ready) assert.equal(missingEvidence.length, 0, 'Missing evidence: ' + missingEvidence.join(', '));
  const counts = { variants: 581, combatVariants: 599, combatFighters: 110, stages: 35, totalStages: 35, sharedStages: 26, rebuiltStages: 21,
    musicThemes: 35, audioAmbiences: 35, animatedStages: 14, baseOnlyCostumes: 97, baseOnlyOfficialCostumes: 19, baseOnlyGuestCostumes: 6,
    baseOnlyFamiliesAcrossModes: 103, costumeAdditions: 64, offlineImages: 6347,
    production: baseline.production.length + productionRows.length, qa: baseline.qa.length + qaRows.length };
  if (allNativeReady && runtimeReady) {
    assert.equal(manifest.ART_BYTES, baseline.counts.offlineBytes + assets.reduce((sum, item) => sum + item.bytes, 0), 'New native files must explain the offline byte delta');
    counts.offlineBytes = manifest.ART_BYTES;
    assert.equal(runtime.COSTUME_ADDITIONS.length, 45, 'Historical Circus appearance families');
    assert.equal(runtime.BASE_SPRITE_COSTUMES.filter(costume => !costume.crossover).length, counts.baseOnlyOfficialCostumes, 'Official static Circus families');
    assert.equal(runtime.COSTUME_ADDITIONS.length + counts.baseOnlyOfficialCostumes, counts.costumeAdditions, 'Circus appearances: 45 + 19 = 64');
    assert.equal(runtime.VARIANTS.length, baseline.counts.archiveVariants, 'Archive category unchanged');
    assert.equal(runtime.CROSSOVER_COSTUMES.length, baseline.counts.crossovers, 'Crossover category unchanged');
    assert.equal(runtime.VARIANTS.length + counts.costumeAdditions + runtime.CROSSOVER_COSTUMES.length, counts.variants, 'Campaign total: archives + Circus + crossovers');
  }
  assert.equal([...baseline.production, ...productionRows].filter(row => row[1] === 'Tenue Circus').length, counts.costumeAdditions, 'Production Circus category matches counter');
  const firstProduction = baseline.production.length + 6, firstQa = baseline.qa.length + 6;
  const packet = { schema: 'encore-tracker-continuation-20261214-c/v1', asOf: '2026-12-14', baselineCommit,
    baselineWorkbookSHA256: sha(await fs.readFile(inputWorkbook)), baselineTrackerSHA256: sha(await fs.readFile(path.join(root, 'docs', companionName))),
    baselineCounts: { fighters: 64, combatFighters: 110, variants: 580, combatVariants: 596, stages: 32, offlineImages: 6338, offlineBytes: 3695767581 },
    readiness: { status: ready ? 'ready' : 'pending', nativeFilesPresent: assets.length, completeFamilies: completeFamilies.size, completeStages: completeStages.size,
      runtimeReady, explicitQaInput: Boolean(qaInput), baselineCommitReady, unavailable, missingEvidence, actualCounts: actual, plannedCounts: target },
    counts, productionRows, stageRows, qaRows, sources, sourceDigests,
    integration: { campaignAppearanceFamilies: 1, guestAppearanceFamilies: 2, newFighters: 0, staticCharacterFiles: 6, stageSceneFiles: 3, newStages: 3,
      addedBytes: assets.reduce((sum, item) => sum + item.bytes, 0), assets, productionRowCount: productionRows.length,
      identity: 'Coach Dictatorer et Evil Orbsman conservent leur identité invitée. Gangle ajoute une composition avec balai ; aucun combattant, vol ou nouvelle mécanique créé.',
      historicalPrefixes: { campaignCostumes: 580, combatCostumes: 596, stages: 32 }, qaScope: currentQa.scope, evidenceFiles },
    currentQa,
    summaryCells: { H2: 'Version 0.7.0 · continuation C · 14 décembre 2026', H9: '35 arènes : 26 hors crossover · 9 crossovers',
      H13: qaInput?.summaryCells?.H13 || 'Continuation C : tests et builds en attente', H14: browserSummary(qaInput),
      H16: '6 dessins de personnage · 3 nouveaux lieux', H17: '1 tenue de campagne + 2 tenues pour invités existants',
      H30: '97 familles campagne + 6 invités · bases statiques', H34: '35 arènes : 21 peintures complètes · 64 arrangements' },
    renderRanges: [
      { name: 'production-guest-fixes.png', sheetName: 'Production', range: `A${firstProduction + 9}:F${firstProduction + 10}` },
      { name: 'production-guest-fixes-detail.png', sheetName: 'Production', range: `G${firstProduction + 9}:J${firstProduction + 10}` },
      { name: 'production-orbsman.png', sheetName: 'Production', range: `A${firstProduction + 3}:F${firstProduction + 5}` },
      { name: 'production-orbsman-detail.png', sheetName: 'Production', range: `G${firstProduction + 3}:J${firstProduction + 5}` },
      { name: 'production-gangle.png', sheetName: 'Production', range: `A${firstProduction + 6}:F${firstProduction + 8}` },
      { name: 'qa-aliases-sources.png', sheetName: 'QA', range: `A${firstQa + 3}:F${firstQa + 4}` },
      { name: 'qa-aliases-sources-detail.png', sheetName: 'QA', range: `G${firstQa + 3}:I${firstQa + 4}` },
      { name: 'qa-current.png', sheetName: 'QA', range: `A${firstQa + 5}:F${firstQa + qaRows.length - 1}` },
      { name: 'qa-current-detail.png', sheetName: 'QA', range: `G${firstQa + 5}:I${firstQa + qaRows.length - 1}` },
    ],
  };
  assert.equal(productionRows.length, 23); assert.equal(stageRows.length, 3); assert.equal(sources.length, 8);
  const destination = path.resolve(root, packetFile); await fs.mkdir(path.dirname(destination), { recursive: true });
  await writeJson(destination, packet);
  console.log(JSON.stringify({ status: 'packet-prepared', file: destination, readiness: packet.readiness,
    additions: { production: productionRows.length, stages: stageRows.length, qa: qaRows.length, sources: sources.length } }));
}

async function reuseBaselineReview() {
  const canonicalBytes = await fs.readFile(path.join(root, 'docs', canonicalName));
  const canonical = JSON.parse(canonicalBytes);
  const workbookSHA256 = sha(await fs.readFile(inputWorkbook));
  assert.equal(canonical.workbookSHA256, workbookSHA256, 'Current canonical baseline required');
  assert.equal(canonical.trackerDataSHA256, sha(await fs.readFile(path.join(root, 'docs', companionName))));
  const reviewPath = canonical.workbookReview.path, reviewBytes = await fs.readFile(path.join(root, reviewPath)), review = JSON.parse(reviewBytes);
  assert.equal(canonical.sourceDigests[reviewPath], sha(reviewBytes), 'Canonical review digest');
  assert.equal(review.workbookSHA256, workbookSHA256); assert.equal(review.verified, true);
  assert.equal(review.nativePreservation.status, 'passed'); assert.equal(review.visualReview.status, 'passed');
  const sourceDir = path.posix.dirname(canonical.historicalEvidence.path);
  const views = [
    ['continuation-summary.png', 'baseline-summary.png'],
    ['production-guest-fixes.png', 'baseline-production.png'],
    ['stages-added.png', 'baseline-stages.png'],
  ];
  const copied = [];
  for (const [source, destination] of views) {
    const record = review.renderRecords[source], sourceFile = path.posix.join(sourceDir, source);
    assert(record, 'Current baseline render missing: ' + source);
    assert.equal(record.workbookSHA256, workbookSHA256);
    const bytes = await fs.readFile(path.join(root, sourceFile)); assert.equal(sha(bytes), record.sha256);
    assert.equal(canonical.sourceDigests[sourceFile], record.sha256);
    await fs.writeFile(path.join(outputDir, destination), bytes);
    copied.push({ name: destination, source: sourceFile, ...record });
  }
  await writeJson(path.join(outputDir, 'baseline-views.json'), { workbookSHA256, views: copied.map(item => item.name),
    mode: 'verified-prior-views-bound-to-current-workbook-with-explicit-render-provenance', canonicalReviewSHA256: sha(canonicalBytes), sourceReview: reviewPath, sourceReviewSHA256: sha(reviewBytes), records: copied });
  await fs.writeFile(path.join(outputDir, 'baseline-inspection.ndjson'), JSON.stringify({ kind: 'verified-baseline-provenance',
    workbookSHA256, sourceReview: reviewPath, nativePreservation: review.nativePreservation.status,
    formulas: review.formulas, counts: canonical.counts, renderMode: 'Prior verified views bound to this unchanged workbook; individual records retain any explicit projection/reuse method. No new rendering or full import claimed.' }) + '\n');
  console.log(JSON.stringify({ status: 'baseline-review-reused', workbookSHA256, views: copied.map(item => item.name) }));
}

async function build() {
  const baselineDir = path.join(outputDir, 'baseline');
  await fs.mkdir(baselineDir, { recursive: true });
  const originals = [[workbookName, inputWorkbook], [companionName, path.join(root, 'docs', companionName)], [canonicalName, path.join(root, 'docs', canonicalName)]];
  for (const [name, source] of originals) {
    const bytes = await fs.readFile(source), target = path.join(baselineDir, name);
    try { assert.equal(sha(await fs.readFile(target)), sha(bytes), 'Baseline changed: ' + name); }
    catch (error) { if (error.code !== 'ENOENT') throw error; await fs.writeFile(target, bytes); }
  }
  const packetBytes = await fs.readFile(path.resolve(root, packetFile)), packet = JSON.parse(packetBytes);
  assert.equal(packet.schema, 'encore-tracker-continuation-20261214-c/v1');
  assert.equal(packet.asOf, '2026-12-14');
  assert.equal(packet.currentQa.complete, true, 'Current QA must be complete before export');
  assert(/^[a-f0-9]{40}$/.test(packet.baselineCommit || ''), 'Exact published baseline commit required');
  assert(!/lancements? de builds/i.test(packet.summaryCells.H14), 'H14 describes checks, not launch count');
  assert.equal(packet.readiness.status, 'ready', 'Native files, runtime publication and exact current QA packet must be ready before workbook export');
  assert.equal(packet.baselineWorkbookSHA256, sha(await fs.readFile(inputWorkbook)), 'Prepared baseline workbook changed');
  assert.equal(packet.baselineTrackerSHA256, sha(await fs.readFile(path.join(root, 'docs', companionName))), 'Prepared baseline tracker changed');
  await checkEvidence(packet.sourceDigests || {});
  const baselineBytes = await fs.readFile(path.join(baselineDir, companionName));
  const before = JSON.parse(baselineBytes); data = structuredClone(before);
  for (const [key, value] of Object.entries(packet.baselineCounts)) assert.equal(before.counts[key], value, 'Baseline count: ' + key);
  assert.equal(before.continuation20261214CIntegration, undefined, 'Continuation already installed; do not append duplicate rows');
  const baselineViews = await readJson(path.join(outputDir, 'baseline-views.json'));
  assert.equal(baselineViews.workbookSHA256, sha(await fs.readFile(inputWorkbook)), 'Render the current baseline before editing');
  wb = bounded ? await createProjection() : await SpreadsheetFile.importXlsx(await FileBlob.load(inputWorkbook));
  if (!bounded) verifyTables(wb, before);
  beforeSummaryValues = wb.worksheets.getItem('Synthèse').getUsedRange().values;
  beforeSummaryFormulas = wb.worksheets.getItem('Synthèse').getUsedRange().formulas;
  console.log(JSON.stringify({ step: bounded ? 'bounded-projection-created-no-full-import' : 'baseline-imported' }));

  for (const [sheetName, key, rows] of [['Production', 'production', packet.productionRows], ['Arènes', 'stages', packet.stageRows], ['QA', 'qa', packet.qaRows]]) {
    appendRows(sheetName, key, rows || []);
  }
  if (packet.sources?.length) {
    const sourceRows = packet.sources.map(source => [source.id, source.title, source.kind, source.url, source.scope]);
    appendSources(sourceRows, packet.sources);
  }
  for (const [key, value] of Object.entries(packet.counts || {})) {
    assert.equal(typeof value, 'number', 'Numeric count required: ' + key);
    data.counts[key] = value;
  }
  for (const key of ['production', 'stages', 'qa']) assert.equal(data.counts[key], data[key].length, 'Companion count: ' + key);
  const summaryCells = packet.summaryCells || {};
  for (const [address, value] of Object.entries(summaryCells)) {
    assert(/^H(?:2|9|13|14|16|17|30|34)$/.test(address), 'Unscoped historical summary edit: ' + address);
    assert(!wb.worksheets.getItem('Synthèse').getRange(address).formulas[0][0], 'Preserve formula cell: ' + address);
    setSummary(address, value, false);
  }
  data.asOf = data.contentAsOf = packet.asOf;
  data.qaSummary = Object.fromEntries(Object.keys(before.qaSummary).map(key => [key, 0]));
  for (const row of data.qa) data.qaSummary[row[3]] = (data.qaSummary[row[3]] || 0) + 1;
  data.qaSummaryScope = 'Historique intégral conservé ; nouvelles lignes de continuation C datées du 14 décembre 2026, sans transfert des anciens résultats à cette passe.';
  data.continuation20261214CIntegration = { ...packet.integration, packet: packetFile, packetSHA256: sha(packetBytes), sourceDigests: packet.sourceDigests || {}, baselineCommit: packet.baselineCommit };
  if (packet.currentQa) {
    data.historicalCurrentQa = [...(data.historicalCurrentQa || []), before.currentQa].filter(Boolean);
    data.currentQa = packet.currentQa;
    data.historicalQaRows = before.qa.length;
    data.qaCampaigns = [...(data.qaCampaigns || []), packet.currentQa];
  }
  wb.recalculate();
  const independentResults = verifyAllSummaryResults(wb, data);
  if (bounded) {
    const first = appended.Production.before + 6;
    const cell = wb.worksheets.getItem('Production').getRange(`E${first}`), original = cell.values[0][0];
    assert.equal(original, 'Implémenté');
    const summary = wb.worksheets.getItem('Synthèse'), implemented = summary.getRange('B16').values[0][0], partial = summary.getRange('C16').values[0][0];
    cell.values = [['Partiel']]; wb.recalculate();
    assert.equal(summary.getRange('B16').values[0][0], implemented - 1);
    assert.equal(summary.getRange('C16').values[0][0], partial + 1);
    cell.values = [[original]]; wb.recalculate(); verifyAllSummaryResults(wb, data);
    await writeJson(path.join(outputDir, 'independent-formula-results.json'), { status: 'passed', source: 'Complete companion tables, independent JS counting of all 42 summary results', results: independentResults, representativeEditableStatus: { cell: `Production!E${first}`, from: original, to: 'Partiel', implementedDelta: -1, partialDelta: 1, restored: true } });
  }
  const expected = { B7: data.counts.fighters, B8: data.counts.moves, B9: data.counts.stages, B10: data.counts.atlas, B11: data.counts.variants, B12: data.counts.dedicatedStages, F16: data.production.length, F22: data.qa.length,
    H27: `${data.counts.fighters + data.counts.moves + data.counts.stages + data.counts.archiveVariants + data.counts.costumeAdditions} fiches, hors tenues crossover` };
  for (const [address, value] of Object.entries(expected)) assert.equal(wb.worksheets.getItem('Synthèse').getRange(address).values[0][0], value, 'Independent total: ' + address);
  assert.equal(wb.worksheets.getItem('Synthèse').getUsedRange().formulas.flat().filter(Boolean).length, beforeSummaryFormulas.flat().filter(Boolean).length, 'Preserve formula count');
  for (const change of allowedChanges) change.after = wb.worksheets.getItem('Synthèse').getCell(change.row - 1, change.column - 1).values[0][0];
  if (bounded) verifyAuthoredRows(wb, data); else verifyTables(wb, data);
  await scanFormulas(wb, 'formula-scan.ndjson');
  renderRequests.push({ name: 'continuation-summary.png', sheetName: 'Synthèse', range: 'A1:H18', scale: 1, format: 'png' });
  for (const [sheetName, info] of Object.entries(appended)) {
    const first = info.firstRow || info.before + 6, end = Math.min(first + info.rows - 1, first + 2);
    const width = sheetName === 'Arènes' ? 20 : sheetName === 'Production' ? 10 : sheetName === 'QA' ? 9 : 5;
    renderRequests.push({ name: `${info.key}-added.png`, sheetName, range: `A${first}:${col(Math.min(width, 6))}${end}`, scale: 1, format: 'png' });
    if (sheetName === 'Arènes') {
      for (const [label, left, right] of [['geometry', 'G', 'L'], ['sources', 'M', 'P'], ['review', 'Q', 'T']]) renderRequests.push({ name: `stages-${label}.png`, sheetName, range: `${left}${first}:${right}${end}`, scale: 1, format: 'png' });
    } else if (width > 6) renderRequests.push({ name: `${info.key}-detail.png`, sheetName, range: `G${first}:${col(width)}${end}`, scale: 1, format: 'png' });
  }
  for (const request of packet.renderRanges || []) { assert(initialSheets.includes(request.sheetName)); renderRequests.push({ ...request, scale: 1, format: 'png' }); }
  const outputWorkbook = path.join(outputDir, workbookName);
  const authoredWorkbook = bounded ? path.join(outputDir, 'artifact-authored-projection.xlsx') : outputWorkbook;
  await (await SpreadsheetFile.exportXlsx(wb)).save(authoredWorkbook);
  // The exporter emits a large diagnostic dump; compact verification reports
  // below contain the reviewed evidence and do not depend on this sidecar.
  await fs.rm(authoredWorkbook + '.inspect.ndjson', { force: true });
  const skillRoot = flag('--spreadsheet-skill-root', '/home/agent/.codex/skills/builtins/spreadsheets');
  assert(process.env.CODEX_PRIMARY_RUNTIME_PYTHON, 'Primary runtime Python required');
  execFileSync(process.env.CODEX_PRIMARY_RUNTIME_PYTHON, [path.join(skillRoot, 'container_tools/set_default_font.py'), authoredWorkbook, '--calculation-only'], { stdio: 'inherit' });
  await writeJson(path.join(outputDir, 'tracker-unverified.json'), data);
  const exportState = {
    schema: 'encore-continuation-20261214-c-workbook-export/v1', verified: false,
    inputWorkbookSHA256: sha(await fs.readFile(inputWorkbook)), inputTrackerSHA256: sha(baselineBytes),
    workbookSHA256: bounded ? null : sha(await fs.readFile(outputWorkbook)), trackerDataSHA256: sha(await fs.readFile(path.join(outputDir, 'tracker-unverified.json'))),
    packetSHA256: sha(packetBytes), authoringScriptSHA256: sha(await fs.readFile(new URL(import.meta.url))),
    summaryFormulas: wb.worksheets.getItem('Synthèse').getUsedRange().formulas, allowedChanges, appended, appendedControls, renderRequests,
    authoringMode: bounded ? 'artifact-authored-projection-and-bounded-native-transport' : 'full-workbook-import-export',
  };
  if (bounded) {
    exportState.artifactProjectionSHA256 = sha(await fs.readFile(authoredWorkbook));
    exportState.nativeTransportScriptSHA256 = sha(await fs.readFile(path.join(root, 'scripts/assemble-combat-workbook-continuation-20261214-c.py')));
    exportState.priorAttempt = { mode: 'full-workbook-import', exitCode: 137, stage: 'before-baseline-imported', exported: false, canonicalFilesChanged: false, log: 'full-import-attempt.log', cause: 'Process killed during complete XLSX import under memory pressure; separate from game QA.' };
    await fs.copyFile(path.join(outputDir, 'build.log'), path.join(outputDir, 'full-import-attempt.log'));
    await writeJson(path.join(outputDir, 'export-unverified.json'), exportState);
    execFileSync(process.env.CODEX_PRIMARY_RUNTIME_PYTHON, [path.join(root, 'scripts/assemble-combat-workbook-continuation-20261214-c.py'), '--repo-root', root, 'assemble',
      '--baseline', inputWorkbook, '--donor', authoredWorkbook, '--state', path.join(outputDir, 'export-unverified.json'), '--projection-input', path.join(outputDir, 'projection-input.json'),
      '--output', outputWorkbook, '--receipt', path.join(outputDir, 'native-transport.json')], { stdio: 'inherit' });
    exportState.workbookSHA256 = sha(await fs.readFile(outputWorkbook));
  }
  await writeJson(path.join(outputDir, 'export-unverified.json'), exportState);
  console.log(JSON.stringify({ status: 'exported-awaiting-verification', outputWorkbook, appended }));
}

function appendRows(sheetName, key, rows, companionRows = rows) {
  if (!rows.length) return;
  const sheet = wb.worksheets.getItem(sheetName), table = bounded ? null : sheet.tables.items[0];
  const oldCount = data[key].length, oldEnd = oldCount + 5, width = bounded ? data[key][0].length : table.getHeaderRowRange().values[0].length;
  const ids = new Set(data[key].map(row => key === 'sources' ? row.id : row[0]));
  for (const row of rows) { assert.equal(row.length, width, 'Row width: ' + sheetName); assert(!ids.has(row[0]), 'Duplicate ID: ' + row[0]); ids.add(row[0]); }
  if (table) table.rows.add(null, rows);
  for (let index = 0; index < rows.length; index++) {
    const number = oldEnd + index + 1, target = sheet.getRange(`A${number}:${col(width)}${number}`);
    target.copyFrom(sheet.getRange(`A${oldEnd}:${col(width)}${oldEnd}`), 'all');
    target.values = [rows[index]];
    target.format.wrapText = true;
    sheet.getRange(`A${number}:${col(key === 'sources' ? width : width - 1)}${number}`).format.fill = number % 2 === 0 ? '#F3F0F8' : '#FFFFFF';
    sheet.getRange(`A${number}`).format.rowHeight = Math.min(280, Math.max(72, ...rows[index].map(value => String(value ?? '').split('\n').reduce((n, line) => n + Math.max(1, Math.ceil(line.length / 58)), 0) * 15 + 16)));
  }
  data[key].push(...companionRows);
  appended[sheetName] = { key, before: oldCount, after: data[key].length, rows: rows.length };
  if (key !== 'sources') data.counts[key] = data[key].length;
  if (key !== 'sources') {
    const values = sheetName === 'QA' ? ['Réussi', 'Échec', 'Non exécuté', 'À vérifier', 'Partiel'] : ['Implémenté', 'Partiel', 'Prévu', 'À vérifier', 'Hors périmètre'];
    const columns = sheetName === 'Arènes' ? ['C', 'D', 'K'] : sheetName === 'QA' ? ['D'] : ['E'];
    const colors = [['Implémenté', '#23513D', '#E4F1E9'], ['Partiel', '#79501D', '#FCEED8'], ['Prévu', '#56496D', '#EAE7F1'], ['À vérifier', '#805B00', '#FFF1C9'], ['Réussi', '#23513D', '#E4F1E9'], ['Échec', '#A12A2A', '#FBE0E0'], ['Non exécuté', '#56496D', '#EAE7F1']];
    const controls = { validations: [], rules: [] };
    for (const column of columns) {
      const range = `${column}${oldEnd + 1}:${column}${data[key].length + 5}`;
      sheet.getRange(range).dataValidation = { rule: { type: 'list', values } };
      controls.validations.push({ range, values });
      for (const [text, color, fill] of colors) {
        const format = { font: { color }, fill };
        sheet.getRange(range).conditionalFormats.add('containsText', { text, format });
        controls.rules.push({ range, text, format });
      }
    }
    appendedControls[sheetName] = controls;
  }
  const formulas = wb.worksheets.getItem('Synthèse').getUsedRange().formulas;
  for (let row = 0; row < formulas.length; row++) for (let column = 0; column < formulas[row].length; column++) {
    const formula = formulas[row][column];
    if (typeof formula !== 'string' || !formula.includes(sheetName)) continue;
    const pattern = new RegExp(`((?:'${sheetName}'|${sheetName})!\\$?[A-Z]+\\$?\\d+:\\$?[A-Z]+\\$?)${oldEnd}(?!\\d)`, 'g');
    const next = formula.replace(pattern, (_, prefix) => prefix + (data[key].length + 5));
    if (next !== formula) setSummary(`${col(column + 1)}${row + 1}`, next, true);
  }
}

function appendSources(rows, records) {
  const sheet = wb.worksheets.getItem('Références'), oldTable = bounded ? null : sheet.tables.items[0];
  const oldCount = data.sources.length, width = 5;
  const ids = new Set(data.sources.map(source => source.id));
  for (const row of rows) { assert.equal(row.length, width); assert(!ids.has(row[0]), 'Duplicate source ID: ' + row[0]); ids.add(row[0]); }
  // Earlier reference tables and the user's status legend retain their exact
  // addresses. Add the continuation table after the complete existing sheet.
  // A6 is the original source-row style template, independent of later tables.
  // A sparse projection may start at row 5. Its matrix height is not its last
  // absolute row; retain the maximum native row instead.
  const absoluteLastRow = bounded ? Math.max(...projectionSource.sheets.find(item => item.name === 'Références').styledCells.map(cell => cell[0])) : sheet.getUsedRange().values.length;
  const headerRow = absoluteLastRow + 2, firstRow = headerRow + 1, lastRow = headerRow + rows.length;
  const header = bounded ? sheet.getRange('A5:E5').values : oldTable.getHeaderRowRange().values;
  sheet.getRange(`A${headerRow}:E${headerRow}`).copyFrom(sheet.getRange('A5:E5'), 'all');
  sheet.getRange(`A${headerRow}:E${headerRow}`).values = header;
  sheet.getRange(`A${headerRow}`).format.rowHeight = 28;
  for (let index = 0; index < rows.length; index++) {
    const number = firstRow + index, range = sheet.getRange(`A${number}:E${number}`);
    range.copyFrom(sheet.getRange('A6:E6'), 'all'); range.values = [rows[index]];
    range.format.wrapText = true; range.format.fill = number % 2 === 0 ? '#F3F0F8' : '#FFFFFF';
    sheet.getRange(`A${number}`).format.rowHeight = Math.min(280, Math.max(72, ...rows[index].map(value => Math.ceil(String(value ?? '').length / 58) * 15 + 16)));
  }
  const tableName = 'EncoreContinuationSources20261214C', address = `A${headerRow}:E${lastRow}`;
  const table = sheet.tables.add(address, true, tableName); table.style = 'TableStyleLight1'; table.showFilterButton = true;
  data.sources.push(...records);
  appended['Références'] = { key: 'sources', before: oldCount, after: data.sources.length, rows: rows.length, firstRow, headerRow, newTable: true, tableName, tableAddress: address, columns: header[0] };
}

function setSummary(address, value, formula) {
  const cell = wb.worksheets.getItem('Synthèse').getRange(address), match = /^([A-Z]+)(\d+)$/.exec(address);
  const column = [...match[1]].reduce((n, letter) => n * 26 + letter.charCodeAt(0) - 64, 0), row = Number(match[2]);
  if (formula) cell.formulas = [[value]]; else cell.values = [[value]];
  let change = allowedChanges.find(item => item.row === row && item.column === column);
  if (!change) { change = { sheet: 'Synthèse', row, column, before: beforeSummaryValues[row - 1][column - 1], beforeFormula: beforeSummaryFormulas[row - 1][column - 1] || null }; allowedChanges.push(change); }
  change.after = cell.values[0][0]; change.afterFormula = formula ? value : null;
}

async function createProjection() {
  const projectionPath = path.join(outputDir, 'projection-input.json');
  execFileSync(process.env.CODEX_PRIMARY_RUNTIME_PYTHON, [path.join(root, 'scripts/assemble-combat-workbook-continuation-20261214-c.py'), '--repo-root', root, 'project', '--baseline', inputWorkbook, '--output', projectionPath], { stdio: 'inherit' });
  const projection = await readJson(projectionPath);
  projectionSource = projection;
  assert.equal(projection.baselineSHA256, sha(await fs.readFile(inputWorkbook)));
  const book = Workbook.create();
  for (const info of projection.sheets) book.worksheets.add(info.name);
  for (const info of projection.sheets) {
    const sheet = book.worksheets.getItem(info.name);
    sheet.showGridLines = info.gridLines;
    if (info.tabColor) sheet.tabColor = info.tabColor;
    if (info.freeze.rows) sheet.freezePanes.freezeRows(info.freeze.rows);
    if (info.freeze.columns) sheet.freezePanes.freezeColumns(info.freeze.columns);
    for (const [number, width] of Object.entries(info.widths)) sheet.getRange(`${col(Number(number))}1`).format.columnWidth = width;
    for (const [number, height] of Object.entries(info.heights)) sheet.getRange(`A${number}`).format.rowHeight = height;
    for (const dependency of info.columns) sheet.getRange(dependency.range).values = dependency.values;
    for (const cell of info.styledCells) {
      const range = sheet.getCell(cell[0] - 1, cell[1] - 1), style = projection.styles[cell[5]];
      if (!cell[4]) range.values = [[typeof cell[3] === 'string' && cell[3].startsWith('=') ? "'" + cell[3] : cell[3]]];
      const format = { font: Object.fromEntries(Object.entries(style.font).filter(([, value]) => value !== null)), wrapText: style.wrapText };
      if (style.fill) format.fill = style.fill;
      if (style.numberFormat !== 'General') format.numberFormat = style.numberFormat;
      if (style.horizontalAlignment !== 'general') format.horizontalAlignment = style.horizontalAlignment;
      if (style.verticalAlignment !== 'bottom') format.verticalAlignment = style.verticalAlignment;
      if (Object.keys(style.borders).length) format.borders = style.borders;
      range.format = format;
    }
  }
  // All sheets and dependency values exist before any formula is written.
  for (const info of projection.sheets) for (const cell of info.styledCells) if (cell[4]) book.worksheets.getItem(info.name).getCell(cell[0] - 1, cell[1] - 1).formulas = [[cell[4]]];
  book.recalculate();
  console.log(JSON.stringify({ step: 'artifact-projection-authored', dependencyCells: projection.dependencyCellCount, formulas: projection.formulaCount }));
  return book;
}

function verifyAuthoredRows(book, tracker, state = { appended }) {
  for (const [sheetName, info] of Object.entries(state.appended)) {
    const first = info.firstRow || info.before + 6;
    const records = tracker[info.key].slice(info.before);
    const rows = info.key === 'sources' ? records.map(source => [source.id, source.title, source.kind, source.url, source.scope]) : records;
    assert.equal(rows.length, info.rows);
    assert.deepEqual(normalize(book.worksheets.getItem(sheetName).getRange(`A${first}:${col(rows[0].length)}${first + info.rows - 1}`).values), normalize(rows), 'Authored projection rows: ' + sheetName);
  }
}

function verifyAllSummaryResults(book, tracker) {
  const count = (rows, ...pairs) => rows.filter(row => pairs.every(([index, value]) => row[index] === value)).length;
  const p = tracker.production, q = tracker.qa, a = tracker.atlas, s = tracker.scenarios;
  const expected = {
    B7: tracker.roster.length, B8: tracker.moves.length, B9: tracker.stages.length, B10: a.length,
    B11: count(a, [2, 'Variante visuelle']) + count(p, [1, 'Costume crossover']) + count(p, [1, 'Tenue Circus']),
    B12: count(p, [1, 'Arrangement d’arène']),
    F15: tracker.features.length, F16: p.length, F17: s.length, F18: a.length, F22: q.length,
    H19: `${count(s, [1, 'Route individuelle'])} routes et ${count(p, [1, 'Tableau d’histoire'])} tableaux`,
    H20: `${count(p, [1, 'Briefing illustré'])} briefings de rencontre`,
    H21: `${count(p, [1, 'Arène'], [3, 'Musique de l’arène'])} thèmes musicaux d’arènes`,
    H22: `${count(p, [1, 'Motif sonore'])} motifs sonores synthétiques`,
    H23: `${count(p, [1, 'Présentation individuelle'])} séquences de présentation`,
    H24: `${count(p, [1, 'Animation d’arène'], [4, 'Implémenté'])} ambiances visuelles procédurales actives`,
    H25: `${count(p, [1, 'Costume'])} costumes historiques redessinés`,
    H27: `${tracker.roster.length + tracker.moves.length + tracker.stages.length + count(a, [2, 'Variante visuelle']) + count(p, [1, 'Tenue Circus'])} fiches, hors tenues crossover`,
    H31: `${count(p, [1, 'Finition visuelle'])} présentations de KO`,
    H32: `${count(p, [1, 'Arène'], [3, 'Ambiance sonore'], [4, 'Implémenté'])} ambiances sonores originales`,
    B23: count(q, [3, 'Partiel']),
  };
  const summary = book.worksheets.getItem('Synthèse');
  for (const [row, records, index] of [[15, tracker.features, 3], [16, p, 4], [17, s, 7], [18, a, 4]]) {
    for (const column of ['B', 'C', 'D', 'E']) expected[`${column}${row}`] = count(records, [index, summary.getRange(`${column}14`).values[0][0]]);
  }
  for (const column of ['B', 'C', 'D', 'E']) expected[`${column}22`] = count(q, [3, summary.getRange(`${column}21`).values[0][0]]);
  assert.equal(Object.keys(expected).length, 42, 'Independent results cover all 42 formulas');
  for (const [address, value] of Object.entries(expected)) {
    assert(summary.getRange(address).formulas[0][0], 'Active formula required: ' + address);
    assert.equal(summary.getRange(address).values[0][0], value, 'Complete-data independent result: ' + address);
  }
  return expected;
}

/** Recover only the incorrectly anchored source block in the saved donor.
 * No complete workbook import or rebuild is performed. The native assembler
 * rejected the overlap before writing a candidate, preserving the baseline.
 */
async function repairReferenceAnchor() {
  const statePath = path.join(outputDir, 'export-unverified.json'), state = await readJson(statePath);
  const projection = await readJson(path.join(outputDir, 'projection-input.json'));
  const info = state.appended['Références'], oldHeader = info.headerRow;
  const header = Math.max(...projection.sheets.find(item => item.name === 'Références').styledCells.map(cell => cell[0])) + 2;
  assert.equal(oldHeader, 251); assert.equal(header, 255);
  const file = path.join(outputDir, 'artifact-authored-projection.xlsx');
  assert.equal(sha(await fs.readFile(file)), state.artifactProjectionSHA256);
  const book = await SpreadsheetFile.importXlsx(await FileBlob.load(file));
  const sheet = book.worksheets.getItem('Références'), rows = sheet.getRange(`A${oldHeader}:E${oldHeader + info.rows}`).values;
  assert.equal(rows[1][0], 'glitch-series-20261214-coachdictatorer-c');
  sheet.tables.items[0].delete();
  for (let index = info.rows; index >= 0; index--) {
    sheet.getRange(`A${header + index}:E${header + index}`).copyFrom(sheet.getRange(`A${oldHeader + index}:E${oldHeader + index}`), 'all');
    sheet.getRange(`A${header + index}`).format.rowHeight = index === 0 ? 28 : Math.min(280, Math.max(72, ...rows[index].map(value => Math.ceil(String(value ?? '').length / 58) * 15 + 16)));
  }
  sheet.getRange(`A${oldHeader}:E${header - 1}`).clear({ applyTo: 'all' });
  info.headerRow = header; info.firstRow = header + 1; info.tableAddress = `A${header}:E${header + info.rows}`;
  const table = sheet.tables.add(info.tableAddress, true, info.tableName); table.style = 'TableStyleLight1'; table.showFilterButton = true;
  assert.deepEqual(normalize(sheet.getRange(info.tableAddress).values), normalize(rows));
  const offset = header - oldHeader;
  for (const request of state.renderRequests) if (request.sheetName === 'Références') request.range = request.range.replace(/\d+/g, number => String(Number(number) + offset));
  book.recalculate();
  const tracker = await readJson(path.join(outputDir, 'tracker-unverified.json'));
  verifyAuthoredRows(book, tracker, state); verifyAllSummaryResults(book, tracker);
  const repaired = path.join(outputDir, 'artifact-authored-projection-repaired.tmp.xlsx');
  await (await SpreadsheetFile.exportXlsx(book)).save(repaired);
  await fs.rm(repaired + '.inspect.ndjson', { force: true });
  execFileSync(process.env.CODEX_PRIMARY_RUNTIME_PYTHON, ['/home/agent/.codex/skills/builtins/spreadsheets/container_tools/set_default_font.py', repaired, '--calculation-only'], { stdio: 'inherit' });
  await fs.rename(repaired, file);
  state.artifactProjectionSHA256 = sha(await fs.readFile(file));
  state.authoringScriptSHA256 = sha(await fs.readFile(new URL(import.meta.url)));
  state.nativeTransportScriptSHA256 = sha(await fs.readFile(path.join(root, 'scripts/assemble-combat-workbook-continuation-20261214-c.py')));
  state.boundedRecovery = { reason: 'Source used range began at row 5; its height was initially treated as the last absolute row. The native guard refused overlap before any final XLSX write.', repair: 'Only saved Artifact projection source block moved from A251:E259 to A255:E263 with Artifact Tool; all 42 formulas recalculated and independently rechecked.', noHistoricalRowsOverwritten: true };
  await writeJson(statePath, state);
  console.log(JSON.stringify({ status: 'saved-projection-reference-anchor-repaired', artifactProjectionSHA256: state.artifactProjectionSHA256, sourceRange: info.tableAddress }));
}

function verifyTables(book, tracker) {
  for (const sheetName of initialSheets) assert(book.worksheets.getItem(sheetName), 'Historical sheet: ' + sheetName);
  for (const [sheetName, key] of Object.entries(sheetKeys)) assert.deepEqual(normalize(book.worksheets.getItem(sheetName).tables.items[0].getDataRows()), normalize(tracker[key]), 'Table contents: ' + sheetName);
  assert.deepEqual(normalize(book.worksheets.getItem('Références').tables.items.flatMap(table => table.getDataRows())), normalize(tracker.sources.map(source => [source.id, source.title, source.kind, source.url, source.scope])), 'Source tables');
}

async function scanFormulas(book, filename) {
  const result = await book.inspect({ kind: 'match', searchTerm: '#REF!|#DIV/0!|#VALUE!|#NAME\\?|#N/A|#NUM!|#NULL!|#SPILL!|#CALC!', options: { useRegex: true, maxResults: 30 }, maxChars: 3000 });
  await fs.writeFile(path.join(outputDir, filename), result.ndjson);
  assert(result.ndjson.includes('Cell search matched 0 entries.'), 'Unexpected formula error');
}

async function checkEvidence(digests) {
  for (const [file, digest] of Object.entries(digests)) {
    assert(!path.isAbsolute(file) && !file.split('/').includes('..'), 'Repository evidence path required');
    assert.equal(sha(await fs.readFile(path.join(root, file))), digest, 'Evidence changed: ' + file);
  }
}

async function verifyStaged() {
  const state = await readJson(path.join(outputDir, 'export-unverified.json'));
  assert.equal(state.schema, 'encore-continuation-20261214-c-workbook-export/v1');
  assert.equal(state.authoringScriptSHA256, sha(await fs.readFile(new URL(import.meta.url))), 'Script changed after export');
  assert.equal(state.packetSHA256, sha(await fs.readFile(path.resolve(root, packetFile))), 'Packet changed after export');
  const outputWorkbook = path.join(outputDir, workbookName);
  assert.equal(state.workbookSHA256, sha(await fs.readFile(outputWorkbook)));
  const trackerBytes = await fs.readFile(path.join(outputDir, 'tracker-unverified.json'));
  assert.equal(state.trackerDataSHA256, sha(trackerBytes));
  const tracker = JSON.parse(trackerBytes), packet = await readJson(path.resolve(root, packetFile));
  await checkEvidence(packet.sourceDigests || {});
  assert.equal(bounded, state.authoringMode === 'artifact-authored-projection-and-bounded-native-transport', 'Verification mode must match export method');
  const reimportPath = bounded ? path.join(outputDir, 'artifact-authored-projection.xlsx') : outputWorkbook;
  if (bounded) {
    assert.equal(state.artifactProjectionSHA256, sha(await fs.readFile(reimportPath)));
    assert.equal(state.nativeTransportScriptSHA256, sha(await fs.readFile(path.join(root, 'scripts/assemble-combat-workbook-continuation-20261214-c.py'))));
  }
  const book = await SpreadsheetFile.importXlsx(await FileBlob.load(reimportPath));
  if (bounded) verifyAuthoredRows(book, tracker, state); else verifyTables(book, tracker);
  assert.deepEqual(book.worksheets.getItem('Synthèse').getUsedRange().formulas, state.summaryFormulas);
  const independent = verifyAllSummaryResults(book, tracker);
  if (bounded) {
    const prior = await readJson(path.join(outputDir, 'independent-formula-results.json'));
    assert.deepEqual(prior.results, independent);
    const externalReview = await readJson(path.join(outputDir, 'independent-review-results.json'));
    assert.equal(externalReview.inputs.xlsx.sha256, state.inputWorkbookSHA256);
    assert.equal(externalReview.inputs.data.sha256, state.inputTrackerSHA256);
    assert.equal(externalReview.inputs.packet.sha256, state.packetSHA256);
    assert.equal(externalReview.formulaCount, 42); assert.equal(externalReview.inconsistencies.length, 0);
    for (const result of externalReview.results) {
      assert.equal(independent[result.cell], result.expected, 'Independent reviewer: ' + result.cell);
      assert.equal(book.worksheets.getItem('Synthèse').getRange(result.cell).formulas[0][0], '=' + result.formulaExpected, 'Independent reviewer formula: ' + result.cell);
    }
    prior.savedProjectionReimportChecked = true;
    prior.nativeFinalFormulaAndCachedValueIdentityChecked = true;
    prior.finalFullWorkbookReimportPerformed = false;
    prior.independentReviewerSHA256 = sha(await fs.readFile(path.join(outputDir, 'independent-review-results.json')));
    await writeJson(path.join(outputDir, 'independent-formula-results.json'), prior);
  }
  await scanFormulas(book, 'reimport-formula-scan.ndjson');
  const skillRoot = flag('--spreadsheet-skill-root', '/home/agent/.codex/skills/builtins/spreadsheets');
  const formulaCheck = execFileSync(process.env.CODEX_PRIMARY_RUNTIME_PYTHON, [
    path.join(skillRoot, 'container_tools/check_formulas.py'), outputWorkbook,
    '--scope', 'Synthèse!A1:H34',
    '--business-rule', 'Synthèse!B7:B12', 'Existing tracker counts inventoried fighters, techniques, stages and costume categories.',
    '--business-rule', 'Synthèse!B15:F18', 'Existing production summary counts recorded statuses in the corresponding source tables.',
    '--business-rule', 'Synthèse!B22:F23', 'Existing QA summary counts dated result statuses without transferring old passes to the new campaign.',
    '--business-rule', 'Synthèse!H19:H32', 'Existing content summaries count source rows by the documented category labels.',
  ], { encoding: 'utf8' });
  await fs.writeFile(path.join(outputDir, 'scoped-formula-check.log'), formulaCheck);
  const native = await compareNative(state);
  assert.equal(native.differences.length, 0, JSON.stringify(native.differences.slice(0, 5)));
  await writeJson(path.join(outputDir, 'native-preservation.json'), native);
  await fs.writeFile(path.join(outputDir, companionName), trackerBytes);
  await fs.copyFile(path.join(outputDir, 'baseline', canonicalName), path.join(outputDir, 'previous-workbook-verification.json'));
  const report = {
    schema: 'encore-continuation-20261214-c-workbook-review/v1', asOf: '2026-12-14', ...state, verified: true,
    nativePreservation: native, existingSheets: initialSheets, addedSheets: [],
    formulas: { before: 42, after: state.summaryFormulas.flat().filter(Boolean).length, recalculated: true, errorMatches: 0, exportReimportChecked: !bounded,
      artifactProjectionExportReimportChecked: bounded, finalFullWorkbookReimportPerformed: !bounded, allResultsIndependentlyCheckedFromCompleteTables: true, desktopExcelOpened: false },
    renderRecords: {}, visualReview: { status: 'awaiting-renders-and-review' },
    gameTestsExecutedByWorkbookUpdate: false, releaseReviewed: false,
    limitations: ['Les contrôles du classeur ne remplacent pas les preuves de rendu du jeu.', 'Les notes, valeurs et résultats historiques restent datés à leur campagne.', 'La fidélité canonique 1:1 et les vues hors champ ne sont pas certifiées par les empreintes des fichiers.',
      ...(bounded ? ['La tentative initiale d’importation complète a été interrompue (code 137) avant écriture. Aucun contrôle de QA jeu n’en découle.', 'La relecture et les rendus Artifact Tool portent sur une projection bornée contenant tous les ajouts et toutes les dépendances des 42 formules. Le fichier final a subi une comparaison native exhaustive, mais aucune réimportation intégrale finale ni ouverture Excel de bureau.'] : [])],
  };
  if (bounded) report.nativeTransport = await readJson(path.join(outputDir, 'native-transport.json'));
  await writeJson(path.join(outputDir, reportName), report);
  console.log(JSON.stringify({ status: 'staged-verified', cellsCompared: native.cellsChecked, appended: state.appended }));
  await renderWithBook(book, report, report.renderRequests);
}

async function compareNative(state, baselineWorkbook = path.join(outputDir, 'baseline', workbookName), candidateWorkbook = path.join(outputDir, workbookName), checkFormulaValues = false) {
  const directory = await fs.mkdtemp(path.join(os.tmpdir(), 'encore-continuation-c-native-'));
  try {
    // The historical inspector predates calcPr. Permit that supported workbook
    // metadata in this private read-only adapter; do not alter any XLSX/XML.
    const oldInspector = await fs.readFile(path.join(root, 'scripts/inspect-combat-workbook-native.py'), 'utf8');
    const needle = 'children(wb, ["sheets"])'; assert(oldInspector.includes(needle));
    const inspector = path.join(directory, 'inspect-native.py');
    await fs.writeFile(inspector, oldInspector.replace(needle, 'children(wb, ["sheets", "calcPr"])'));
    const oldDir = path.join(directory, 'before'), newDir = path.join(directory, 'after');
    for (const [file, destination] of [[baselineWorkbook, oldDir], [candidateWorkbook, newDir]]) execFileSync(process.env.CODEX_PRIMARY_RUNTIME_PYTHON, [inspector, 'extract', file, destination], { stdio: 'ignore' });
    const before = await readJson(path.join(oldDir, 'manifest.json')), after = await readJson(path.join(newDir, 'manifest.json'));
    const differences = []; let cellsChecked = 0;
    const equal = (expected, actual, at) => { if (JSON.stringify(expected) !== JSON.stringify(actual) && differences.length < 50) differences.push({ at, expected, actual }); };
    equal(before.sheets.map(sheet => sheet.name), initialSheets, 'baseline-sheet-order'); equal(after.sheets.map(sheet => sheet.name), initialSheets, 'sheet-order'); equal(before.theme, after.theme, 'theme');
    for (let index = 0; index < before.sheets.length; index++) {
      const old = await readJson(path.join(oldDir, before.sheets[index].file)), now = await readJson(path.join(newDir, after.sheets[index].file));
      for (const key of ['widths', 'gridLines', 'freeze', 'tabColor', 'margins']) equal(old[key], now[key], old.name + '/' + key);
      const controls = state.appendedControls[old.name];
      if (controls) {
        equal(old.validations, now.validations.slice(0, old.validations.length), old.name + '/historical-validations');
        equal(controls.validations, now.validations.slice(old.validations.length), old.name + '/added-validations');
        equal(old.rules, now.rules.slice(0, old.rules.length), old.name + '/historical-rules');
        const priority = Math.max(0, ...old.rules.map(rule => rule.priority));
        equal(controls.rules.map((rule, index) => ({ ...rule, priority: priority + index + 1 })), now.rules.slice(old.rules.length), old.name + '/added-rules');
      } else {
        equal(old.validations, now.validations, old.name + '/validations');
        equal(old.rules, now.rules, old.name + '/rules');
      }
      for (const [row, height] of Object.entries(old.heights)) equal(height, now.heights[row], old.name + '/height/' + row);
      const addition = state.appended[old.name];
      const expectedTables = structuredClone(old.tables);
      if (addition?.newTable) {
        equal(expectedTables, now.tables.slice(0, old.tables.length), old.name + '/historical-tables');
        equal(now.tables.length, old.tables.length + 1, old.name + '/table-count');
        const addedTable = now.tables.at(-1);
        for (const [key, value] of Object.entries({ name: addition.tableName, range: addition.tableAddress, columns: addition.columns, filter: true, style: 'TableStyleLight1' })) equal(value, addedTable[key], old.name + '/added-table/' + key);
      } else {
        if (addition) for (const table of expectedTables) table.range = table.range.replace(/\d+$/, String(addition.after + 5));
        equal(expectedTables, now.tables, old.name + '/tables');
      }
      if (!addition) equal(old.cells.map(cell => cell.slice(0, 2)), now.cells.map(cell => cell.slice(0, 2)), old.name + '/addresses');
      const cells = new Map(now.cells.map(cell => [cell[0] + ':' + cell[1], cell]));
      for (const cell of old.cells) {
        const other = cells.get(cell[0] + ':' + cell[1]);
        if (!other) { differences.push({ at: old.name, missing: cell.slice(0, 2) }); continue; }
        cellsChecked++;
        const change = state.allowedChanges.find(edit => edit.sheet === old.name && edit.row === cell[0] && edit.column === cell[1]);
        if (change) { equal(change.before, cell[3], old.name + '/before/' + cell.slice(0, 2)); equal(change.after, other[3], old.name + '/after/' + cell.slice(0, 2)); equal(change.afterFormula, other[4], old.name + '/formula/' + cell.slice(0, 2)); }
        else if (cell[4] && old.name === 'Synthèse' && !checkFormulaValues) equal(cell[4], other[4], old.name + '/formula/' + cell.slice(0, 2));
        else equal(cell.slice(2, 5), other.slice(2, 5), old.name + '/cell/' + cell.slice(0, 2));
        equal(before.styles[cell[5]], after.styles[other[5]], old.name + '/style/' + cell.slice(0, 2));
      }
    }
    return { status: differences.length ? 'failed' : 'passed', cellsChecked, sheetsChecked: initialSheets.length, approvedSummaryChanges: state.allowedChanges.length, differences,
      checked: ['Historical values, IDs, order and user notes', 'Existing formulas and effective cell styles', 'Dimensions, panes, table columns, filters, validations, conditional formats, margins and theme'],
      calculationSettings: 'Automatic except tables; iteration enabled, 100 iterations, 0.001 tolerance; exported by the spreadsheet skill calculation-only helper' };
  } finally { await fs.rm(directory, { recursive: true, force: true }); }
}

async function renderWithBook(book, report, requests) {
  await fs.mkdir(renderDir, { recursive: true });
  for (const request of requests) {
    const { name, ...options } = request;
    const bytes = new Uint8Array(await (await book.render(options)).arrayBuffer());
    await fs.writeFile(path.join(renderDir, name), bytes);
    report.renderRecords[name] = { sha256: sha(bytes), workbookSHA256: report.workbookSHA256, sheetName: request.sheetName, range: request.range,
      ...(bounded ? { mode: 'reimported-artifact-projection', artifactProjectionSHA256: report.artifactProjectionSHA256,
        scope: 'Authored cells, effective styles and all 42 formula values matched to the final native XLSX; this is a bounded projection render, not a full-file reimport render.' } : {}) };
    await writeJson(path.join(outputDir, reportName), report);
    console.log(JSON.stringify({ status: 'rendered', name, bytes: bytes.length }));
  }
  report.visualReview = { status: 'awaiting-agent-review' };
  await writeJson(path.join(outputDir, reportName), report);
  console.log(JSON.stringify({ status: 'renders-ready', rendered: requests.map(request => request.name), count: Object.keys(report.renderRecords).length, total: report.renderRequests.length }));
}

async function publish() {
  const report = await readJson(path.join(outputDir, reportName));
  assert.equal(report.verified, true); assert.equal(report.nativePreservation.status, 'passed'); assert.equal(report.visualReview.status, 'passed');
  assert.equal(sha(await fs.readFile(path.resolve(root, packetFile))), report.packetSHA256);
  const tracker = await readJson(path.join(outputDir, companionName)); await checkEvidence(tracker.continuation20261214CIntegration.sourceDigests);
  for (const request of report.renderRequests) {
    const record = report.renderRecords[request.name]; assert(record && record.workbookSHA256 === report.workbookSHA256);
    assert.equal(sha(await fs.readFile(path.join(renderDir, request.name))), record.sha256);
  }
  assert.equal(sha(await fs.readFile(path.join(outputDir, workbookName))), report.workbookSHA256);
  assert.equal(sha(await fs.readFile(path.join(outputDir, companionName))), report.trackerDataSHA256);
  assert.equal(sha(await fs.readFile(inputWorkbook)), report.inputWorkbookSHA256);
  try { assert.equal(sha(await fs.readFile(path.join(root, 'docs', workbookName))), report.inputWorkbookSHA256, 'Concurrent installed workbook change'); }
  catch (error) { if (error.code !== 'ENOENT') throw error; }
  assert.equal(sha(await fs.readFile(path.join(root, 'docs', companionName))), report.inputTrackerSHA256);
  const previous = await fs.readFile(path.join(outputDir, 'previous-workbook-verification.json'));
  assert.equal(sha(await fs.readFile(path.join(root, 'docs', canonicalName))), sha(previous));
  const wasBounded = report.authoringMode === 'artifact-authored-projection-and-bounded-native-transport';
  const proofNames = ['previous-workbook-verification.json', 'native-preservation.json', 'formula-scan.ndjson', 'reimport-formula-scan.ndjson', 'scoped-formula-check.log', 'baseline-views.json', 'baseline-inspection.ndjson', 'baseline-summary.png', 'baseline-production.png', 'baseline-stages.png',
    ...(wasBounded ? ['native-transport.json', 'projection-input.json', 'artifact-authored-projection.xlsx', 'independent-formula-results.json', 'independent-review-results.json', 'full-import-attempt.log', 'recovery-method.md'] : []), ...report.renderRequests.map(request => request.name)];
  const renderNames = new Set(report.renderRequests.map(request => request.name));
  const proofPath = name => path.join(renderNames.has(name) ? renderDir : outputDir, name);
  const sourceDigests = { [packetFile]: report.packetSHA256, [`docs/${reportName}`]: sha(await fs.readFile(path.join(outputDir, reportName))), 'scripts/update-combat-workbook-continuation-20261214-c.mjs': report.authoringScriptSHA256, ...tracker.continuation20261214CIntegration.sourceDigests };
  if (wasBounded) sourceDigests['scripts/assemble-combat-workbook-continuation-20261214-c.py'] = report.nativeTransportScriptSHA256;
  for (const name of proofNames) sourceDigests[`${evidenceDir}/${name}`] = sha(await fs.readFile(proofPath(name)));
  const canonical = { schema: 'encore-continuation-20261214-c-workbook-canonical/v1', createdAt: new Date().toISOString(), gameVersion: tracker.version,
    scope: 'Append-only continuation C rows in existing sheets; historical notes, IDs and data preserved. Scoped summary formulas and counters updated.',
    workbookSHA256: report.workbookSHA256, trackerDataSHA256: report.trackerDataSHA256, counts: tracker.counts, sourceDigests,
    workbookReview: { path: `docs/${reportName}`, status: 'passed', preservedCells: report.nativePreservation.cellsChecked, existingSheetsPreserved: initialSheets.length, addedSheets: 0, formulasRecalculated: report.formulas.after,
      formulasRecalculatedScope: wasBounded ? 'All 42 active formulas recalculated and reimport-verified in an Artifact Tool projection with complete dependencies; all results independently checked against full data and transported identically to the final native XLSX. No complete final reimport.' : 'Current complete C export, subsequently fully reimported and verified.', formulaErrors: 0 },
    historicalEvidence: { path: `${evidenceDir}/previous-workbook-verification.json`, sha256: sha(previous), scope: 'Previous workbook review preserved without changing the historical test scope.' },
    currentQa: tracker.currentQa, workbookQa: { campaign: 'continuation-c-workbook-2026-12-14', complete: true, gameTestsExecuted: false, evidence: `docs/${reportName}` },
    releaseReviewed: false, fullCiExecutedByWorkbookUpdate: false, canonicalVisualApproval: false, limitations: report.limitations };
  await writeJson(path.join(outputDir, canonicalName), canonical);
  const { publishWorkbookArtifacts } = await import(pathToFileURL(path.join(root, 'scripts/workbook-publication.mjs')));
  await fs.mkdir(path.join(root, evidenceDir), { recursive: true });
  await publishWorkbookArtifacts({ outputDirectory: path.join(root, evidenceDir), files: proofNames.map(name => ({ name, source: proofPath(name) })) });
  await publishWorkbookArtifacts({ outputDirectory: path.join(root, 'docs'), files: [workbookName, companionName, canonicalName, reportName].map(name => ({ name, source: path.join(outputDir, name) })) });
  console.log(JSON.stringify({ status: 'installed', workbookSHA256: report.workbookSHA256, trackerDataSHA256: report.trackerDataSHA256, releaseReviewed: false }));
}
