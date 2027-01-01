/** Append the second 14 December continuation evidence to the existing workbook without rebuilding it.
 * Run a copy in an OS temporary directory using CODEX_PRIMARY_RUNTIME_NODE and
 * a node_modules link to CODEX_PRIMARY_RUNTIME_NODE_MODULES. XLSX authoring is
 * performed through the public artifact-tool API. The recovery command can
 * transplant only the Artifact-authored H14 string into the verified package;
 * all other ZIP members and cell attributes are preserved and compared.
 */
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';
let FileBlob, SpreadsheetFile;

const args = process.argv.slice(2);
const flag = (name, fallback) => args.includes(name) ? args[args.indexOf(name) + 1] : fallback;
const root = path.resolve(flag('--repo-root', process.cwd()));
const outputDir = path.resolve(flag('--output-dir', '/tmp/cainos-continuation-workbook'));
if (!args.includes('--prepare-packet') && !args.includes('--reuse-baseline-review') && !args.includes('--finalize-summary-revision')) ({ FileBlob, SpreadsheetFile } = await import('@oai/artifact-tool'));
const renderDir = path.resolve(flag('--render-dir', outputDir));
const inputWorkbook = path.resolve(flag('--input-workbook', path.join(root, 'docs/DIGITAL_CIRCUS_COMBAT_TRACKER.xlsx')));
const packetFile = flag('--packet', 'docs/art-generation/continuation-20261214-b/tracker-continuation.json');
const evidenceDir = 'docs/verification/continuation-workbook-20261214-b';
const reportName = 'combat-continuation-20261214-b-workbook-verification.json';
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
let wb, data, beforeSummaryValues, beforeSummaryFormulas;
await fs.mkdir(outputDir, { recursive: true });

try {
  if (args.includes('--prepare-packet')) { await preparePacket(); }
  else if (args.includes('--reuse-baseline-review')) { await reuseBaselineReview(); }
  else if (args.includes('--revise-staged-summary')) { await reviseStagedSummary(); }
  else if (args.includes('--native-summary-revision')) { await nativeSummaryRevision(); }
  else if (args.includes('--finalize-summary-revision')) { await finalizeSummaryRevision(); }
  else if (args.includes('--inspect-baseline')) { await inspectBaseline(); }
  else if (args.includes('--build')) { await build(); }
  else if (args.includes('--verify-staged')) { await verifyStaged(); }
  else if (args.includes('--render-staged')) { await renderStaged(); }
  else if (args.includes('--publish-staged')) { await publish(); }
  else throw new Error('Choose --prepare-packet, --reuse-baseline-review, --inspect-baseline, --build, --verify-staged, --render-staged or --publish-staged');
} catch (error) {
  console.error(JSON.stringify({ status: 'failed', name: error.name, message: error.message, stack: error.stack?.split('\n').slice(-8) }));
  process.exitCode = 1;
}

/** Prepare only a small, reviewable packet. No workbook is imported here.
 * Publication requires native hashes, runtime counts and an explicit current
 * QA input. A pending packet is useful for review but cannot be built.
 */
async function preparePacket() {
  const baseline = await readJson(path.join(root, 'docs', companionName));
  assert.equal(baseline.continuation20261214BIntegration, undefined, 'Continuation already installed');
  const baseModule = 'combat/continuation-base-content-20261214-b.mjs';
  const stageModule = 'combat/continuation-stages-20261214-b.mjs';
  const reviewModule = 'combat/continuation-art-reviews-20261214-b.mjs';
  const moduleAt = file => import(pathToFileURL(path.join(root, file)));
  const [base, stages, reviews, runtime, manifest, audio, ambience] = await Promise.all([
    moduleAt(baseModule), moduleAt(stageModule), moduleAt(reviewModule), moduleAt('combat/data.mjs'),
    moduleAt('combat/offline-manifest.mjs'), moduleAt('combat/audio.mjs'), moduleAt('combat/audio-ambiences.mjs'),
  ]);
  const definitions = base.CONTINUATION_20261214_BASE_DEFINITIONS;
  const stageDefinitions = stages.CONTINUATION_20261214_STAGE_DEFINITIONS;
  assert.deepEqual(definitions.map(item => item.id), ['sideshow-eviljax', 'sideshow-evilragatha', 'sideshow-kingerhammerrope', 'sideshow-evilragatharifle']);
  assert.deepEqual(stageDefinitions.map(item => item.id), ['pomniroom', 'therapyroom', 'caoffice']);
  const docDir = 'docs/art-generation/continuation-20261214-b';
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
    const review = reviews.CONTINUATION_20261214_BASE_REVIEWS[definition.id];
    const files = [];
    for (const role of ['selection', 'stance']) files.push(await nativeFile(`${definition.directory.replace(/^\.\.\//, '')}/${role}.png`, definition.id, role, review?.sha256?.[role]));
    if (review?.status === 'verified-base-files' && files.every(item => item && review.sha256[item.role] === item.sha256 && published.has('../' + item.file))) completeFamilies.add(definition.id);
  }
  for (const definition of stageDefinitions) {
    const review = reviews.CONTINUATION_20261214_STAGE_REVIEWS[definition.id];
    const item = await nativeFile(definition.path.replace(/^\.\.\//, ''), definition.id, 'scene', review?.sha256);
    if (review?.status === 'verified-scene-file' && item && review.sha256 === item.sha256 && published.has('../' + item.file)) completeStages.add(definition.id);
  }
  const actual = { fighters: runtime.FIGHTERS.length, combatFighters: runtime.COMBAT_FIGHTERS.length, variants: runtime.COSTUMES.length,
    combatVariants: runtime.COMBAT_COSTUMES.length, stages: runtime.STAGES.length, offlineImages: manifest.ART_FILES.length, offlineBytes: manifest.ART_BYTES };
  const target = { fighters: 64, combatFighters: 110, variants: 580, combatVariants: 596, stages: 32, offlineImages: 6338 };
  const runtimeReady = Object.entries(target).every(([key, value]) => actual[key] === value);
  assert.deepEqual(runtime.STAGES.slice(0, baseline.stages.length).map(item => item.id), baseline.stages.map(row => row[0]), 'Historical stage prefix');
  const allNativeReady = completeFamilies.size === 4 && completeStages.size === 3 && unavailable.length === 0;
  const ready = allNativeReady && runtimeReady && Boolean(qaInput);
  const stateFor = id => completeFamilies.has(id) || completeStages.has(id) ? 'Implémenté' : 'Prévu';
  const describeFile = file => {
    const item = fileAt.get(file);
    return item ? `PNG natif ${item.width} × ${item.height} ; ${item.bytes} octets ; SHA-256 ${item.sha256}.` : 'Fichier natif attendu ; dimensions, octets et empreinte non établis.';
  };
  const productionRows = [], stageRows = [];
  const ownerNames = { eviljax: 'Evil Jax', evilragatha: 'Evil Ragatha', kinger: 'Kinger' };
  for (const definition of definitions) {
    for (const role of ['selection', 'stance']) {
      const file = `${definition.directory.replace(/^\.\.\//, '')}/${role}.png`;
      productionRows.push([`CONT14B-asset-${definition.id}-${role}`, 'Dessin de base', ownerNames[definition.fighterId], `${definition.name} · ${role === 'selection' ? 'portrait' : 'garde'}`,
        stateFor(definition.id), 'P1', file, describeFile(file), `${definition.sourceKind}. ${definition.scope} ${definition.staticConstraint}`, '']);
    }
    productionRows.push([`COST-${definition.id}`, definition.identityId ? 'Tenue invité' : 'Tenue Circus', ownerNames[definition.fighterId], definition.name,
      stateFor(definition.id), 'P1', `${baseModule} · ${definition.directory.replace(/^\.\.\//, '')}`,
      'Portrait et garde séparés. Tous les états sans dessin spécifique conservent la garde de cette même famille.', definition.sourceScope, '']);
  }
  for (const [id, name, appearance, aliases] of [
    ['eviljax', 'Evil Jax', 'sideshow-eviljax', 'eviljax ; rivalbaseballjax'],
    ['evilragatha', 'Evil Ragatha', 'sideshow-evilragatha', 'evilragatha ; rivalbaseballragatha'],
    ['evilzooble', 'Bazooble / Evil Zooble', 'sideshow-bazooble', 'evilzooble ; rivalbaseballzooble ; bazooble'],
  ]) productionRows.push([`CONT14B-presentation-${id}`, 'Correction de présentation', name, 'Dessin par défaut et alias des archives',
    ready ? 'Implémenté' : 'À vérifier', 'P1', 'combat/guest-roster.mjs · combat/illustrations.mjs · ' + baseModule,
    `${aliases} → ${appearance}. Même plafond de largeur pour le dessin par défaut et la tenue sélectionnée.`,
    'Les identifiants historiques, techniques, statistiques et corps de simulation sont préservés. Aucun combattant ni copie de fichier supplémentaires ; Bazooble réutilise la paire déjà publiée dans le lot précédent.', '']);
  const adaptation = 'Peinture complète pour la caméra latérale 1280 × 720, piste horizontale à y568. Le cadrage, le dégagement du sol et les surfaces masquées restent une recomposition Encore. Aucun faux découpage de cette image en plans de parallaxe.';
  const scope = 'Les aperçus officiels consultés font 320 × 180 pixels par case et sont espacés de dix secondes. Les éléments observés sont documentés séparément ; la géométrie complète, les dimensions et la continuité hors champ ne sont pas certifiées. Le décor ne modifie pas les collisions ni les règles de combat.';
  for (const definition of stageDefinitions) {
    const review = reviews.CONTINUATION_20261214_STAGE_REVIEWS[definition.id];
    const theme = audio.AUDIO_THEMES[definition.id], sound = ambience.AUDIO_AMBIENCES[definition.id];
    const file = definition.path.replace(/^\.\.\//, ''), status = stateFor(definition.id);
    const source = stages.CONTINUATION_20261214_STAGE_SOURCES.find(item => item.id === definition.referenceId);
    stageRows.push([definition.id, definition.name, status, status, definition.id, 1280, 568, 65, 1215, 'Aucune collision de décor', 'Prévu', definition.sourceId,
      definition.description + (theme ? `\nMusique : ${theme.title} · ${theme.bpm} BPM.` : '\nMusique prévue ; publication du thème à vérifier.'),
      `${describeFile(file)}\n${file}`, `${source.title} : ${source.url}\nObservations et limites : ${storyboardIndex}`,
      (review?.visibleTraits || []).join('\n') || 'Traits à consigner après comparaison de la peinture native aux références officielles.',
      adaptation, review ? 'Référence visuelle consultée — comparaison partielle' : 'À vérifier — génération et comparaison en attente', scope, '']);
    productionRows.push([`CONT14B-stage-${definition.id}`, 'Arène', definition.name, 'Peinture complète', status, 'P1', file, describeFile(file), `${adaptation} ${scope}`, '']);
    productionRows.push([`CONT14B-music-${definition.id}`, 'Arène', definition.name, 'Musique de l’arène', theme ? 'Implémenté' : 'Prévu', 'P1', 'combat/audio.mjs',
      theme ? `${theme.title} · ${theme.bpm} BPM ; arrangement synthétique spécifique.` : 'Arrangement spécifique en attente de publication.', 'Composition originale Encore ; aucun extrait audio de la série.', '']);
    productionRows.push([`CONT14B-ambience-${definition.id}`, 'Arène', definition.name, 'Ambiance sonore', sound ? 'Implémenté' : 'Prévu', 'P1', 'combat/audio-ambiences.mjs',
      sound ? `${sound.title}. ${sound.description}` : 'Ambiance spécifique en attente de publication.', 'Ambiance originale du jeu, indépendante de la musique et réglable par le moteur.', '']);
    productionRows.push([`CONT14B-motion-${definition.id}`, 'Repli d’arène', definition.name, 'Ambiance visuelle de repli', status, 'P1', 'combat/render-stage-motion.mjs',
      definition.ambience, 'Motif de repli lorsque la peinture est indisponible. Masqué sous la scène complète ; aucune animation de personnage ni collision ajoutée.', '']);
  }
  const pendingQa = [
    ['NATIVE', 'Fichiers natifs', 'Onze PNG et leurs empreintes', 'Vérifier huit dessins de personnage et trois scènes, avec dimensions, alpha et copies natives.', 'native-files.json', 'Aucune transformation des pixels après génération ; chaque fichier mesuré et haché.'],
    ['VISUAL', 'Revue visuelle', 'Quatre paires et trois lieux', 'Comparer les formes, couleurs, accessoires, transparence, cadrage et repères du sol aux références disponibles.', 'visual-review.md', 'Revue des images natives distincte du contrôle technique ; parties hors champ non certifiées.'],
    ['CATALOGUE', 'Catalogue', 'Publication et préfixes historiques', 'Vérifier les compteurs cibles et les préfixes de 579 tenues campagne, 592 tenues libres et 29 arènes.', 'catalogue-check.json', '64/110 combattants, 580/596 tenues, 32 arènes et 6338 images ; aucun nouveau combattant.'],
    ['ALIASES', 'Présentation', 'Rivaux par défaut et alias d’archives', 'Vérifier les paires revues de Jax, Ragatha et Bazooble ainsi que le même plafond de largeur par défaut/tenue.', 'catalogue-check.json', 'Identifiants, kits et corps de simulation préservés ; aucune nouvelle famille Bazooble.'],
    ['SOURCES', 'Provenance', 'Références officielles et limites des plans', 'Relier les sept définitions aux produits, photogrammes ou planches d’épisodes effectivement consultés.', 'sources.json', 'Aucun épisode inédit supposé ; les planches de 320 × 180 ne prouvent pas la géométrie complète.'],
    ['NODE', 'Tests Node', 'Campagne courante du runtime', 'Tests de cette continuation non encore consignés.', 'qa.log', 'Conserver les nombres réels et les erreurs éventuelles, sans réutiliser les 495 passes historiques.'],
    ['BROWSER', 'Navigateur', 'Chargement, modes, tailles et repli', 'Contrôles du navigateur de cette continuation non encore consignés.', 'browser/browser-report.json', 'Rapport daté lié aux fichiers courants ; aucune session physique déclarée sans exécution.'],
    ['BUILD', 'Build', 'Builds autonome et CainOS', 'Builds et intégrité des images de cette continuation non encore consignés.', 'qa-summary.json', 'Résultats et empreintes réels ; historique du précédent lot conservé séparément.'],
    ['CANONICAL', 'Fidélité', 'Portée de la comparaison 1:1', 'Les références documentent les vues observées ; l’équivalence intégrale des formes, mesures et vues masquées reste à vérifier.', 'visual-review.md', 'Ne pas déduire une certification canonique 1:1 des tests, empreintes ou résultats du build.'],
    ['NODE-FIRST-ATTEMPT', 'Historique des tests Node', 'Premier essai — fixture d’import isolée', 'Le premier essai de cette continuation doit être conservé séparément du dernier résultat.', 'qa-first-attempt-fixture-imports.log', 'Conserver les nombres et la cause réels de cet essai historique, sans les confondre avec la relance finale.'],
  ].map(([id, category, title, description, file, acceptance]) => [`CONT14B-${id}`, category, title, 'Non exécuté', 'Haute', description, `${docDir}/${file}`, acceptance, '']);
  const qaRows = qaInput?.qaRows || pendingQa;
  assert.equal(qaRows.length, pendingQa.length, 'Ten explicit QA rows required, including the first attempt');
  assert.deepEqual(qaRows.map(row => row[0]), pendingQa.map(row => row[0]), 'Stable QA IDs and order');
  for (const row of qaRows) { assert.equal(row.length, 9); assert(['Réussi', 'Échec', 'Non exécuté', 'À vérifier', 'Partiel'].includes(row[3])); }
  const currentQa = qaInput?.currentQa || { campaign: 'continuation-b-2026-12-14', asOf: '2026-12-14', complete: false,
    scope: 'Continuation en préparation : aucun résultat technique de ce lot n’est encore déclaré comme réussi. La campagne Sideshow précédente reste dans l’historique.',
    node: { status: 'not-executed' }, browser: { status: 'not-executed' }, build: { status: 'not-executed' } };
  assert.equal(currentQa.campaign, 'continuation-b-2026-12-14'); assert.equal(currentQa.asOf, '2026-12-14');
  if (currentQa.complete) {
    assert(qaInput?.evidenceFiles?.length, 'Completed QA requires current evidence');
    assert(!qaRows.some(row => row[3] === 'Non exécuté'), 'Completed campaign contains unexecuted QA');
  }
  const sources = [...definitions.map(definition => ({ id: definition.sourceId, title: definition.sourceTitle, kind: definition.sourceKind,
    url: definition.sourceUrl, scope: definition.sourceScope + (definition.sourceUrls.length > 1 ? '\nAutres vues officielles : ' + definition.sourceUrls.slice(1).join(' ; ') : '') })),
    ...stages.CONTINUATION_20261214_STAGE_SOURCES,
    { id: 'continuation-reference-index-20261214-b', title: 'Continuation B — références officielles et empreintes', kind: 'Index de provenance du lot', url: sourceIndex,
      scope: 'Références de quatre familles de personnages et trois lieux ; vues de produits, photogrammes et planches d’épisodes distingués. L’index doit décrire les fichiers réellement consultés.' },
    { id: 'continuation-stage-storyboards-20261214-b', title: 'GLITCH — planches des épisodes 2, 3 et 8', kind: 'Planches officielles et relevé des plans', url: storyboardIndex,
      scope: 'Six planches officielles ; cases de 320 × 180 pixels espacées de dix secondes. Mobilier et couleurs visibles documentés ; hors champ et continuité architecturale non vérifiés.' },
  ];
  const existingSources = new Set(baseline.sources.map(source => source.id));
  for (const source of sources) assert(!existingSources.has(source.id), 'Existing source ID: ' + source.id);
  const sourceDigests = {}, evidenceFiles = [...new Set([baseModule, stageModule, reviewModule, 'combat/data.mjs', 'combat/base-sprite-content.mjs',
    'combat/guest-roster.mjs', 'combat/illustrations.mjs', 'combat/render.mjs', 'combat/audio.mjs', 'combat/audio-ambiences.mjs',
    'combat/render-stage-motion.mjs', 'combat/offline-manifest.mjs', sourceIndex, storyboardIndex, ...qaRows.map(row => row[6]),
    ...(qaInput?.evidenceFiles || []), ...assets.map(item => item.file)])];
  const missingEvidence = [];
  for (const file of evidenceFiles) {
    assert(!path.isAbsolute(file) && !file.split('/').includes('..'), 'Repository evidence path required');
    try { sourceDigests[file] = sha(await fs.readFile(path.join(root, file))); }
    catch (error) { if (error.code !== 'ENOENT') throw error; missingEvidence.push(file); }
  }
  if (ready) assert.equal(missingEvidence.length, 0, 'Missing evidence: ' + missingEvidence.join(', '));
  const counts = { variants: 580, combatVariants: 596, combatFighters: 110, stages: 32, totalStages: 32, sharedStages: 23, rebuiltStages: 18,
    musicThemes: 32, audioAmbiences: 32, animatedStages: 14, baseOnlyCostumes: 96, baseOnlyOfficialCostumes: 18, baseOnlyGuestCostumes: 4,
    baseOnlyFamiliesAcrossModes: 100, costumeAdditions: 63, offlineImages: 6338,
    production: baseline.production.length + productionRows.length, qa: baseline.qa.length + qaRows.length };
  if (allNativeReady && runtimeReady) {
    assert.equal(manifest.ART_BYTES, baseline.counts.offlineBytes + assets.reduce((sum, item) => sum + item.bytes, 0), 'New native files must explain the offline byte delta');
    counts.offlineBytes = manifest.ART_BYTES;
  }
  const firstProduction = baseline.production.length + 6, firstQa = baseline.qa.length + 6;
  const packet = { schema: 'encore-tracker-continuation-20261214-b/v1', asOf: '2026-12-14', baselineCommit: '3fa88720e2fd6681dce9364fec3ef4af1f5aa376',
    baselineWorkbookSHA256: sha(await fs.readFile(inputWorkbook)), baselineTrackerSHA256: sha(await fs.readFile(path.join(root, 'docs', companionName))),
    baselineCounts: { fighters: 64, combatFighters: 110, variants: 579, combatVariants: 592, stages: 29, offlineImages: 6327, offlineBytes: 3678241666 },
    readiness: { status: ready ? 'ready' : 'pending', nativeFilesPresent: assets.length, completeFamilies: completeFamilies.size, completeStages: completeStages.size,
      runtimeReady, explicitQaInput: Boolean(qaInput), unavailable, missingEvidence, actualCounts: actual, plannedCounts: target },
    counts, productionRows, stageRows, qaRows, sources, sourceDigests,
    integration: { campaignAppearanceFamilies: 1, guestAppearanceFamilies: 3, newFighters: 0, staticCharacterFiles: 8, stageSceneFiles: 3, newStages: 3,
      addedBytes: assets.reduce((sum, item) => sum + item.bytes, 0), assets, productionRowCount: productionRows.length,
      identity: 'Evil Jax et Evil Ragatha conservent leur identité invitée. Bazooble réutilise sa paire publiée. Kinger ajoute une seule tenue de campagne ; aucun combattant créé.',
      historicalPrefixes: { campaignCostumes: 579, combatCostumes: 592, stages: 29 }, qaScope: currentQa.scope, evidenceFiles },
    currentQa,
    summaryCells: { H2: 'Version 0.7.0 · continuation B · 14 décembre 2026', H9: '32 arènes : 23 partagées et 9 crossovers',
      H13: qaInput?.summaryCells?.H13 || 'Continuation B : tests et builds en attente', H14: qaInput?.summaryCells?.H14 || 'Navigateur : contrôles courants en attente',
      H16: '8 dessins de personnage · 3 nouveaux lieux', H17: '1 tenue de campagne + 3 tenues pour invités existants',
      H30: '96 familles campagne + 4 invités · bases statiques', H34: '32 arènes : 18 peintures complètes · 64 arrangements' },
    renderRanges: [
      { name: 'production-guest-fixes.png', sheetName: 'Production', range: `A${firstProduction + 12}:F${firstProduction + 14}` },
      { name: 'production-guest-fixes-detail.png', sheetName: 'Production', range: `G${firstProduction + 12}:J${firstProduction + 14}` },
      { name: 'production-kinger.png', sheetName: 'Production', range: `A${firstProduction + 6}:F${firstProduction + 8}` },
      { name: 'production-rifle.png', sheetName: 'Production', range: `A${firstProduction + 9}:F${firstProduction + 11}` },
      { name: 'qa-aliases-sources.png', sheetName: 'QA', range: `A${firstQa + 3}:F${firstQa + 4}` },
      { name: 'qa-aliases-sources-detail.png', sheetName: 'QA', range: `G${firstQa + 3}:I${firstQa + 4}` },
      { name: 'qa-current.png', sheetName: 'QA', range: `A${firstQa + 5}:F${firstQa + 9}` },
      { name: 'qa-current-detail.png', sheetName: 'QA', range: `G${firstQa + 5}:I${firstQa + 9}` },
    ],
  };
  assert.equal(productionRows.length, 27); assert.equal(stageRows.length, 3); assert.equal(sources.length, 9);
  const destination = path.resolve(root, packetFile); await fs.mkdir(path.dirname(destination), { recursive: true });
  await writeJson(destination, packet);
  console.log(JSON.stringify({ status: 'packet-prepared', file: destination, readiness: packet.readiness,
    additions: { production: productionRows.length, stages: stageRows.length, qa: qaRows.length, sources: sources.length } }));
}

async function inspectBaseline() {
  const book = await SpreadsheetFile.importXlsx(await FileBlob.load(inputWorkbook));
  const tracker = await readJson(path.join(root, 'docs', companionName));
  const views = [
    ['Synthèse', 'A1:H18', 'baseline-summary.png'],
    ['Production', `A${tracker.production.length + 3}:F${tracker.production.length + 5}`, 'baseline-production.png'],
    ['Arènes', `A${tracker.stages.length + 4}:L${tracker.stages.length + 5}`, 'baseline-stages.png'],
  ];
  for (const [sheetName, range, name] of views) {
    const blob = await book.render({ sheetName, range, scale: 1, format: 'png' });
    await fs.writeFile(path.join(outputDir, name), new Uint8Array(await blob.arrayBuffer()));
  }
  const inspection = await book.inspect({ kind: 'table', range: "'Synthèse'!A6:H18", include: 'values,formulas', tableMaxRows: 13, tableMaxCols: 8, maxChars: 6000 });
  await fs.writeFile(path.join(outputDir, 'baseline-inspection.ndjson'), inspection.ndjson);
  await writeJson(path.join(outputDir, 'baseline-views.json'), { workbookSHA256: sha(await fs.readFile(inputWorkbook)), views: views.map(view => view[2]) });
  console.log(JSON.stringify({ status: 'baseline-rendered', views: views.map(view => view[2]) }));
}

/** Minimal recovery for a literal summary-label correction after a complete,
 * verified export. Artifact Tool changes H14 only; tables are not re-appended.
 * Read-only native comparison in the next process authorizes render reuse.
 */
async function reviseStagedSummary() {
  const firstDir = path.join(outputDir, 'first-verified-export');
  const firstReport = await readJson(path.join(firstDir, reportName));
  const state = await readJson(path.join(firstDir, 'export-unverified.json'));
  const firstBook = path.join(firstDir, workbookName), firstHash = sha(await fs.readFile(firstBook));
  assert.equal(firstReport.verified, true); assert.equal(firstReport.nativePreservation.status, 'passed');
  assert.equal(firstHash, state.workbookSHA256); assert.equal(firstHash, firstReport.workbookSHA256);
  const packetBytes = await fs.readFile(path.resolve(root, packetFile)), packet = JSON.parse(packetBytes);
  assert.equal(packet.readiness.status, 'ready'); await checkEvidence(packet.sourceDigests);
  const tracker = await readJson(path.join(firstDir, companionName));
  for (const [key, rows] of [['production', packet.productionRows], ['stages', packet.stageRows], ['qa', packet.qaRows]]) assert.deepEqual(tracker[key].slice(-rows.length), rows, 'Unchanged appended rows: ' + key);
  assert.deepEqual(tracker.sources.slice(-packet.sources.length), packet.sources);
  assert.deepEqual(tracker.currentQa, packet.currentQa);
  assert.deepEqual(tracker.continuation20261214BIntegration.sourceDigests, packet.sourceDigests);
  for (const [key, value] of Object.entries(packet.counts)) assert.equal(tracker.counts[key], value);
  const book = await SpreadsheetFile.importXlsx(await FileBlob.load(firstBook));
  const sheet = book.worksheets.getItem('Synthèse'), before = sheet.getRange('H14').values[0][0];
  const edit = state.allowedChanges.find(item => item.sheet === 'Synthèse' && item.row === 14 && item.column === 8);
  assert(edit && edit.after === before); assert(!sheet.getRange('H14').formulas[0][0]);
  sheet.getRange('H14').values = [[packet.summaryCells.H14]];
  book.recalculate();
  assert.deepEqual(sheet.getUsedRange().formulas, state.summaryFormulas);
  for (const [address, value] of Object.entries({ B7: 64, B9: 32, B11: 580, F16: 4114, F22: 2562 })) assert.equal(sheet.getRange(address).values[0][0], value);
  await scanFormulas(book, 'formula-scan.ndjson');
  console.log(JSON.stringify({ step: 'single-label-revised', before, after: packet.summaryCells.H14, ...process.memoryUsage() }));
  globalThis.gc?.();
  const candidate = path.join(outputDir, 'summary-revision.xlsx');
  await (await SpreadsheetFile.exportXlsx(book)).save(candidate);
  await fs.rm(candidate + '.inspect.ndjson', { force: true });
  const skillRoot = flag('--spreadsheet-skill-root', '/home/agent/.codex/skills/builtins/spreadsheets');
  execFileSync(process.env.CODEX_PRIMARY_RUNTIME_PYTHON, [path.join(skillRoot, 'container_tools/set_default_font.py'), candidate, '--calculation-only'], { stdio: 'inherit' });
  globalThis.gc?.();
  edit.after = packet.summaryCells.H14;
  tracker.continuation20261214BIntegration.packetSHA256 = sha(packetBytes);
  await writeJson(path.join(outputDir, 'summary-revision-tracker.json'), tracker);
  state.workbookSHA256 = sha(await fs.readFile(candidate));
  state.trackerDataSHA256 = sha(await fs.readFile(path.join(outputDir, 'summary-revision-tracker.json')));
  state.packetSHA256 = sha(packetBytes); state.authoringScriptSHA256 = sha(await fs.readFile(new URL(import.meta.url)));
  const requests = new Map(state.renderRequests.map(request => [request.name, request]));
  for (const request of packet.renderRanges) requests.set(request.name, { ...request, scale: 1, format: 'png' });
  state.renderRequests = [...requests.values()];
  const proof = { schema: 'encore-summary-label-revision/v1', status: 'exported-awaiting-native-comparison',
    method: 'Artifact Tool import of the first verified export, literal H14 edit, recalculate and export. No table rebuilding or alternate XLSX writer.',
    firstWorkbookSHA256: firstHash, firstReportSHA256: sha(await fs.readFile(path.join(firstDir, reportName))),
    before, after: packet.summaryCells.H14, changedAddress: 'Synthèse!H14', state, rendered: {} };
  const revisedRenders = path.join(outputDir, 'summary-revision-renders'); await fs.mkdir(revisedRenders, { recursive: true });
  const toRender = state.renderRequests.filter(request => request.name === 'continuation-summary.png' || !firstReport.renderRecords[request.name]);
  for (const request of toRender) {
    const { name, ...options } = request;
    const bytes = new Uint8Array(await (await book.render(options)).arrayBuffer());
    await fs.writeFile(path.join(revisedRenders, name), bytes);
    proof.rendered[name] = { sha256: sha(bytes), workbookSHA256: state.workbookSHA256, sheetName: request.sheetName, range: request.range };
    globalThis.gc?.();
  }
  await writeJson(path.join(outputDir, 'summary-revision-export.json'), proof);
  console.log(JSON.stringify({ status: 'summary-revision-exported', workbookSHA256: state.workbookSHA256, rendered: Object.keys(proof.rendered) }));
}

async function finalizeSummaryRevision() {
  const firstDir = path.join(outputDir, 'first-verified-export'), proof = await readJson(path.join(outputDir, 'summary-revision-export.json'));
  const state = proof.state, firstReport = await readJson(path.join(firstDir, reportName));
  assert.equal(state.authoringScriptSHA256, sha(await fs.readFile(new URL(import.meta.url))));
  assert.equal(state.packetSHA256, sha(await fs.readFile(path.resolve(root, packetFile))));
  assert.equal(proof.firstWorkbookSHA256, sha(await fs.readFile(path.join(firstDir, workbookName))));
  assert.equal(state.workbookSHA256, sha(await fs.readFile(path.join(outputDir, 'summary-revision.xlsx'))));
  assert.equal(state.trackerDataSHA256, sha(await fs.readFile(path.join(outputDir, 'summary-revision-tracker.json'))));
  const native = await compareNative({ appended: {}, appendedControls: {}, allowedChanges: [
    { sheet: 'Synthèse', row: 14, column: 8, before: proof.before, after: proof.after, afterFormula: null },
  ] }, path.join(firstDir, workbookName), path.join(outputDir, 'summary-revision.xlsx'), true);
  assert.equal(native.differences.length, 0, JSON.stringify(native.differences.slice(0, 5)));
  const revision = { schema: 'encore-summary-label-native-review/v1', status: 'passed', method: proof.method,
    firstWorkbookSHA256: proof.firstWorkbookSHA256, workbookSHA256: state.workbookSHA256,
    changedAddress: proof.changedAddress, before: proof.before, after: proof.after, nativeComparison: native,
    reuse: 'Every value, formula, cached formula result, effective style, table, validation, conditional format, dimension and view setting is identical to the first verified export except the literal H14 label. Unchanged renders and formula checks are reused explicitly.',
    workbookOnlyAttempts: [{ exitCode: 137, completedStep: 'baseline-imported', newExportCompleted: false }, { exitCode: 137, completedStep: 'baseline-imported', newExportCompleted: false }],
    gameQaRerun: false, ...(proof.nativeTransplant ? { nativeTransplant: proof.nativeTransplant } : {}) };
  await writeJson(path.join(outputDir, 'summary-label-revision.json'), revision);
  const records = {};
  for (const request of state.renderRequests) {
    const fresh = proof.rendered[request.name], old = firstReport.renderRecords[request.name];
    assert(fresh || old, 'Missing render: ' + request.name);
    const source = path.join(fresh ? path.join(outputDir, 'summary-revision-renders') : firstDir, request.name);
    const bytes = await fs.readFile(source), record = fresh || old;
    assert.equal(sha(bytes), record.sha256);
    await fs.writeFile(path.join(renderDir, request.name), bytes);
    records[request.name] = fresh || { ...old, workbookSHA256: state.workbookSHA256,
      reusedFromWorkbookSHA256: proof.firstWorkbookSHA256, reuseProof: `${evidenceDir}/summary-label-revision.json`, renderedAgain: false };
  }
  await fs.copyFile(path.join(outputDir, 'summary-revision.xlsx'), path.join(outputDir, workbookName));
  await fs.copyFile(path.join(outputDir, 'summary-revision-tracker.json'), path.join(outputDir, 'tracker-unverified.json'));
  await fs.copyFile(path.join(outputDir, 'summary-revision-tracker.json'), path.join(outputDir, companionName));
  await writeJson(path.join(outputDir, 'export-unverified.json'), state);
  const preservation = { ...firstReport.nativePreservation, summaryLabelRevision: revision, unchangedHistoricalVerificationReused: true };
  await writeJson(path.join(outputDir, 'native-preservation.json'), preservation);
  await fs.copyFile(path.join(firstDir, reportName), path.join(outputDir, 'first-export-review.json'));
  const report = { ...firstReport, ...state, verified: true, nativePreservation: preservation,
    renderRecords: records, visualReview: { status: 'awaiting-agent-review' }, summaryLabelRevision: revision,
    formulas: { ...firstReport.formulas, exportReimportChecked: false, initialExportReimportChecked: true,
      currentExportNativeCompared: true, unchangedFormulaChecksReused: true,
      reuseSourceWorkbookSHA256: proof.firstWorkbookSHA256, recalculated: Boolean(proof.fullWorkbookRecalculated),
      initialExportRecalculated: true, recalculatedForSummaryLabelRevision: Boolean(proof.fullWorkbookRecalculated),
      unchangedCalculatedCachesReused: !proof.fullWorkbookRecalculated } };
  await writeJson(path.join(outputDir, reportName), report);
  console.log(JSON.stringify({ status: 'summary-revision-verified', changedCell: proof.changedAddress,
    comparedCells: native.cellsChecked, reusedRenders: Object.keys(records).length - Object.keys(proof.rendered).length, freshRenders: Object.keys(proof.rendered) }));
}

/** Resource-bounded recovery: Artifact Tool authors and exports the new literal
 * and renders a small native-value/style projection. The ZIP operation copies
 * that authored value into the single existing H14 value node, never rebuilds
 * another cell, and checks all other member contents byte for byte.
 */
async function nativeSummaryRevision() {
  const firstDir = path.join(outputDir, 'first-verified-export'), firstBook = path.join(firstDir, workbookName);
  const firstReport = await readJson(path.join(firstDir, reportName)), state = await readJson(path.join(firstDir, 'export-unverified.json'));
  assert.equal(firstReport.verified, true); assert.equal(firstReport.nativePreservation.status, 'passed');
  assert.equal(sha(await fs.readFile(firstBook)), firstReport.workbookSHA256);
  const packetBytes = await fs.readFile(path.resolve(root, packetFile)), packet = JSON.parse(packetBytes);
  await checkEvidence(packet.sourceDigests); assert.equal(packet.readiness.status, 'ready');
  const tracker = await readJson(path.join(firstDir, companionName));
  for (const [key, rows] of [['production', packet.productionRows], ['stages', packet.stageRows], ['qa', packet.qaRows]]) assert.deepEqual(tracker[key].slice(-rows.length), rows);
  assert.deepEqual(tracker.sources.slice(-packet.sources.length), packet.sources);
  assert.deepEqual(tracker.currentQa, packet.currentQa);
  assert.deepEqual(tracker.continuation20261214BIntegration.sourceDigests, packet.sourceDigests);
  for (const [key, value] of Object.entries(packet.counts)) assert.equal(tracker.counts[key], value);
  const nativeDir = path.join(outputDir, 'first-native-projection');
  const inspectorText = (await fs.readFile(path.join(root, 'scripts/inspect-combat-workbook-native.py'), 'utf8')).replace('children(wb, ["sheets"])', 'children(wb, ["sheets", "calcPr"])');
  const inspector = path.join(outputDir, 'projection-inspector.py'); await fs.writeFile(inspector, inspectorText);
  execFileSync(process.env.CODEX_PRIMARY_RUNTIME_PYTHON, [inspector, 'extract', firstBook, nativeDir], { stdio: 'ignore' });
  const manifest = await readJson(path.join(nativeDir, 'manifest.json'));
  const summary = await readJson(path.join(nativeDir, manifest.sheets.find(item => item.name === 'Synthèse').file));
  const qa = await readJson(path.join(nativeDir, manifest.sheets.find(item => item.name === 'QA').file));
  const before = summary.cells.find(cell => cell[0] === 14 && cell[1] === 8)[3];
  const edit = state.allowedChanges.find(item => item.sheet === 'Synthèse' && item.row === 14 && item.column === 8);
  assert.equal(edit.after, before);
  const { Workbook } = await import('@oai/artifact-tool');
  const projection = Workbook.create();
  const buildView = (source, rows) => {
    const sheet = projection.worksheets.add(source.name); sheet.showGridLines = source.gridLines;
    for (const [number, width] of Object.entries(source.widths)) sheet.getRange(`${col(Number(number))}1`).format.columnWidth = width;
    for (const [number, height] of Object.entries(source.heights)) if (!rows || rows.has(Number(number))) sheet.getRange(`A${number}`).format.rowHeight = height;
    for (const cell of source.cells) {
      if (rows && !rows.has(cell[0])) continue;
      const range = sheet.getCell(cell[0] - 1, cell[1] - 1), style = manifest.styles[cell[5]];
      range.values = [[cell[3]]];
      const format = { font: Object.fromEntries(Object.entries(style.font).filter(([, value]) => value !== null)) };
      for (const key of ['fill', 'numberFormat', 'horizontalAlignment', 'verticalAlignment', 'wrapText']) if (style[key] !== null && style[key] !== undefined) format[key] = style[key];
      range.format = format;
      if (Object.keys(style.borders).length) range.format.borders = style.borders;
    }
    for (const rule of source.rules) sheet.getRange(rule.range).conditionalFormats.add('containsText', { text: rule.text, format: rule.format });
    for (const rule of source.validations) sheet.getRange(rule.range).dataValidation = { rule: { type: 'list', values: rule.values } };
    return sheet;
  };
  const summarySheet = buildView(summary); summarySheet.getRange('H14').values = [[packet.summaryCells.H14]];
  buildView(qa, new Set([2561, 2562]));
  const donor = path.join(outputDir, 'summary-label-author.xlsx');
  await (await SpreadsheetFile.exportXlsx(projection)).save(donor); await fs.rm(donor + '.inspect.ndjson', { force: true });
  await writeJson(path.join(outputDir, 'summary-projection.json'), { sourceWorkbookSHA256: firstReport.workbookSHA256,
    scope: 'Native cached values and effective styles projected into small Artifact Tool sheets for rendering; this is not a full-workbook reimport.',
    summary, qaRows: qa.cells.filter(cell => [2561, 2562].includes(cell[0])), styles: manifest.styles,
    correctedAddress: 'Synthèse!H14', before, after: packet.summaryCells.H14 });
  const helper = path.join(outputDir, 'transplant-authored-label.py');
  await fs.writeFile(helper, String.raw`import sys,json,re,hashlib,copy
from pathlib import Path
from zipfile import ZipFile
import xml.etree.ElementTree as ET
source,donor,target,proof,expected=sys.argv[1:]
ns={'m':'http://schemas.openxmlformats.org/spreadsheetml/2006/main'}
sha=lambda b:hashlib.sha256(b).hexdigest()
with ZipFile(source) as a, ZipFile(donor) as d:
 original=a.read('xl/worksheets/sheet1.xml'); authored=d.read('xl/worksheets/sheet1.xml')
 old=ET.fromstring(original).find('.//m:c[@r="H14"]',ns); new=ET.fromstring(authored).find('.//m:c[@r="H14"]',ns)
 assert old is not None and new is not None and old.get('t')=='str' and new.get('t')=='str'
 assert old.find('m:f',ns) is None and new.find('m:f',ns) is None
 value=new.find('m:v',ns).text; assert value==expected
 pattern=rb'<(?:[A-Za-z0-9_]+:)?c\b[^>]*\br="H14"[^>]*>.*?</(?:[A-Za-z0-9_]+:)?c>'
 oldcell=re.findall(pattern,original); newcell=re.findall(pattern,authored); assert len(oldcell)==len(newcell)==1
 vpattern=rb'(<(?:[A-Za-z0-9_]+:)?v>)(.*?)(</(?:[A-Za-z0-9_]+:)?v>)'
 authoredvalue=re.search(vpattern,newcell[0]).group(2)
 replacement=re.sub(vpattern,lambda m:m.group(1)+authoredvalue+m.group(3),oldcell[0],count=1)
 changed=original.replace(oldcell[0],replacement,1); assert changed!=original
 updated=ET.fromstring(changed).find('.//m:c[@r="H14"]',ns)
 assert updated.attrib==old.attrib and updated.find('m:v',ns).text==value
 with ZipFile(target,'w') as out:
  for item in a.infolist():out.writestr(copy.copy(item),changed if item.filename=='xl/worksheets/sheet1.xml' else a.read(item.filename))
 with ZipFile(target) as b:
  assert a.namelist()==b.namelist(); differences=[n for n in a.namelist() if a.read(n)!=b.read(n)]
  assert differences==['xl/worksheets/sheet1.xml']
  assert b.read('xl/worksheets/sheet1.xml').replace(replacement,oldcell[0],1)==original
  records={n:sha(b.read(n)) for n in b.namelist()}
Path(proof).write_text(json.dumps({'status':'passed','method':'Single H14 value-node transplant from Artifact Tool donor; cell attributes retained. Every other ZIP member content byte-identical.', 'sourceSHA256':sha(Path(source).read_bytes()),'donorSHA256':sha(Path(donor).read_bytes()),'resultSHA256':sha(Path(target).read_bytes()),'changedMembers':differences,'unchangedMembers':len(records)-1,'memberSHA256':records,'cell':'Synthèse!H14','before':old.find('m:v',ns).text,'after':value},ensure_ascii=False,indent=2)+'\n')
`);
  const candidate = path.join(outputDir, 'summary-revision.xlsx'), transplantFile = path.join(outputDir, 'native-transplant-proof.json');
  execFileSync(process.env.CODEX_PRIMARY_RUNTIME_PYTHON, [helper, firstBook, donor, candidate, transplantFile, packet.summaryCells.H14], { stdio: 'inherit' });
  const transplant = await readJson(transplantFile);
  edit.after = packet.summaryCells.H14; tracker.continuation20261214BIntegration.packetSHA256 = sha(packetBytes);
  await writeJson(path.join(outputDir, 'summary-revision-tracker.json'), tracker);
  state.workbookSHA256 = sha(await fs.readFile(candidate)); state.trackerDataSHA256 = sha(await fs.readFile(path.join(outputDir, 'summary-revision-tracker.json')));
  state.packetSHA256 = sha(packetBytes); state.authoringScriptSHA256 = sha(await fs.readFile(new URL(import.meta.url)));
  const requests = new Map(state.renderRequests.map(request => [request.name, request]));
  for (const request of packet.renderRanges) requests.set(request.name, { ...request, scale: 1, format: 'png' }); state.renderRequests = [...requests.values()];
  const proof = { schema: 'encore-summary-label-revision/v1', status: 'exported-awaiting-native-comparison',
    method: 'Artifact Tool authored/exported the corrected H14 string in a small native-value/style projection; only that existing value node was transplanted. No full-workbook reimport or recalculation after this literal correction.',
    firstWorkbookSHA256: firstReport.workbookSHA256, firstReportSHA256: sha(await fs.readFile(path.join(firstDir, reportName))),
    before, after: packet.summaryCells.H14, changedAddress: 'Synthèse!H14', fullWorkbookRecalculated: false, nativeTransplant: transplant, state, rendered: {} };
  const revisedRenders = path.join(outputDir, 'summary-revision-renders'); await fs.mkdir(revisedRenders, { recursive: true });
  for (const request of state.renderRequests.filter(request => request.name === 'continuation-summary.png' || !firstReport.renderRecords[request.name])) {
    const { name, ...options } = request, bytes = new Uint8Array(await (await projection.render(options)).arrayBuffer());
    await fs.writeFile(path.join(revisedRenders, name), bytes);
    proof.rendered[name] = { sha256: sha(bytes), workbookSHA256: state.workbookSHA256, sheetName: request.sheetName, range: request.range,
      method: 'Artifact Tool rendering of a small native cached-value/style projection; not a full-workbook reimport.' };
  }
  await writeJson(path.join(outputDir, 'summary-revision-export.json'), proof);
  console.log(JSON.stringify({ status: 'native-summary-revision-ready', changedMembers: transplant.changedMembers, unchangedMembers: transplant.unchangedMembers, freshRenders: Object.keys(proof.rendered) }));
}

/** Reuse current-baseline renders only when the previous canonical report,
 * workbook and image bytes all match. This avoids an unnecessary import under
 * resource pressure and records that these are prior renders of the same file.
 */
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
    ['sideshow-summary.png', 'baseline-summary.png'],
    ['production-guest.png', 'baseline-production.png'],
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
    mode: 'verified-prior-renders-of-identical-workbook', canonicalReviewSHA256: sha(canonicalBytes), sourceReview: reviewPath, sourceReviewSHA256: sha(reviewBytes), records: copied });
  await fs.writeFile(path.join(outputDir, 'baseline-inspection.ndjson'), JSON.stringify({ kind: 'verified-baseline-provenance',
    workbookSHA256, sourceReview: reviewPath, nativePreservation: review.nativePreservation.status,
    formulas: review.formulas, counts: canonical.counts, renderMode: 'Prior renders of this exact unchanged workbook; no new render claimed.' }) + '\n');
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
  assert.equal(packet.schema, 'encore-tracker-continuation-20261214-b/v1');
  assert.equal(packet.asOf, '2026-12-14');
  assert.equal(packet.readiness.status, 'ready', 'Native files, runtime publication and exact current QA packet must be ready before workbook export');
  assert.equal(packet.baselineWorkbookSHA256, sha(await fs.readFile(inputWorkbook)), 'Prepared baseline workbook changed');
  assert.equal(packet.baselineTrackerSHA256, sha(await fs.readFile(path.join(root, 'docs', companionName))), 'Prepared baseline tracker changed');
  await checkEvidence(packet.sourceDigests || {});
  const baselineBytes = await fs.readFile(path.join(baselineDir, companionName));
  const before = JSON.parse(baselineBytes); data = structuredClone(before);
  for (const [key, value] of Object.entries(packet.baselineCounts)) assert.equal(before.counts[key], value, 'Baseline count: ' + key);
  assert.equal(before.continuation20261214BIntegration, undefined, 'Continuation already installed; do not append duplicate rows');
  const baselineViews = await readJson(path.join(outputDir, 'baseline-views.json'));
  assert.equal(baselineViews.workbookSHA256, sha(await fs.readFile(inputWorkbook)), 'Render the current baseline before editing');
  wb = await SpreadsheetFile.importXlsx(await FileBlob.load(inputWorkbook));
  verifyTables(wb, before);
  beforeSummaryValues = wb.worksheets.getItem('Synthèse').getUsedRange().values;
  beforeSummaryFormulas = wb.worksheets.getItem('Synthèse').getUsedRange().formulas;
  console.log(JSON.stringify({ step: 'baseline-imported' }));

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
  data.qaSummaryScope = 'Historique intégral conservé ; nouvelles lignes de continuation B datées du 14 décembre 2026, sans transfert des anciens résultats à cette passe.';
  data.continuation20261214BIntegration = { ...packet.integration, packet: packetFile, packetSHA256: sha(packetBytes), sourceDigests: packet.sourceDigests || {}, baselineCommit: packet.baselineCommit };
  if (packet.currentQa) {
    data.historicalCurrentQa = [...(data.historicalCurrentQa || []), before.currentQa].filter(Boolean);
    data.currentQa = packet.currentQa;
    data.historicalQaRows = before.qa.length;
    data.qaCampaigns = [...(data.qaCampaigns || []), packet.currentQa];
  }
  wb.recalculate();
  const expected = { B7: data.counts.fighters, B8: data.counts.moves, B9: data.counts.stages, B10: data.counts.atlas, B11: data.counts.variants, B12: data.counts.dedicatedStages, F16: data.production.length, F22: data.qa.length };
  for (const [address, value] of Object.entries(expected)) assert.equal(wb.worksheets.getItem('Synthèse').getRange(address).values[0][0], value, 'Independent total: ' + address);
  assert.equal(wb.worksheets.getItem('Synthèse').getUsedRange().formulas.flat().filter(Boolean).length, beforeSummaryFormulas.flat().filter(Boolean).length, 'Preserve formula count');
  for (const change of allowedChanges) change.after = wb.worksheets.getItem('Synthèse').getCell(change.row - 1, change.column - 1).values[0][0];
  verifyTables(wb, data);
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
  await (await SpreadsheetFile.exportXlsx(wb)).save(outputWorkbook);
  // The exporter emits a large diagnostic dump; compact verification reports
  // below contain the reviewed evidence and do not depend on this sidecar.
  await fs.rm(outputWorkbook + '.inspect.ndjson', { force: true });
  const skillRoot = flag('--spreadsheet-skill-root', '/home/agent/.codex/skills/builtins/spreadsheets');
  assert(process.env.CODEX_PRIMARY_RUNTIME_PYTHON, 'Primary runtime Python required');
  execFileSync(process.env.CODEX_PRIMARY_RUNTIME_PYTHON, [path.join(skillRoot, 'container_tools/set_default_font.py'), outputWorkbook, '--calculation-only'], { stdio: 'inherit' });
  await writeJson(path.join(outputDir, 'tracker-unverified.json'), data);
  await writeJson(path.join(outputDir, 'export-unverified.json'), {
    schema: 'encore-continuation-20261214-b-workbook-export/v1', verified: false,
    inputWorkbookSHA256: sha(await fs.readFile(inputWorkbook)), inputTrackerSHA256: sha(baselineBytes),
    workbookSHA256: sha(await fs.readFile(outputWorkbook)), trackerDataSHA256: sha(await fs.readFile(path.join(outputDir, 'tracker-unverified.json'))),
    packetSHA256: sha(packetBytes), authoringScriptSHA256: sha(await fs.readFile(new URL(import.meta.url))),
    summaryFormulas: wb.worksheets.getItem('Synthèse').getUsedRange().formulas, allowedChanges, appended, appendedControls, renderRequests,
  });
  console.log(JSON.stringify({ status: 'exported-awaiting-verification', outputWorkbook, appended }));
}

function appendRows(sheetName, key, rows, companionRows = rows) {
  if (!rows.length) return;
  const sheet = wb.worksheets.getItem(sheetName), table = sheet.tables.items[0];
  const oldCount = data[key].length, oldEnd = oldCount + 5, width = table.getHeaderRowRange().values[0].length;
  const ids = new Set(data[key].map(row => key === 'sources' ? row.id : row[0]));
  for (const row of rows) { assert.equal(row.length, width, 'Row width: ' + sheetName); assert(!ids.has(row[0]), 'Duplicate ID: ' + row[0]); ids.add(row[0]); }
  table.rows.add(null, rows);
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
  const sheet = wb.worksheets.getItem('Références'), oldTable = sheet.tables.items[0];
  const oldCount = data.sources.length, width = 5;
  const ids = new Set(data.sources.map(source => source.id));
  for (const row of rows) { assert.equal(row.length, width); assert(!ids.has(row[0]), 'Duplicate source ID: ' + row[0]); ids.add(row[0]); }
  // Earlier reference tables and the user's status legend retain their exact
  // addresses. Add the continuation table after the complete existing sheet.
  // A6 is the original source-row style template, independent of later tables.
  const headerRow = sheet.getUsedRange().values.length + 2, firstRow = headerRow + 1, lastRow = headerRow + rows.length;
  const header = oldTable.getHeaderRowRange().values;
  sheet.getRange(`A${headerRow}:E${headerRow}`).copyFrom(sheet.getRange('A5:E5'), 'all');
  sheet.getRange(`A${headerRow}:E${headerRow}`).values = header;
  sheet.getRange(`A${headerRow}`).format.rowHeight = 28;
  for (let index = 0; index < rows.length; index++) {
    const number = firstRow + index, range = sheet.getRange(`A${number}:E${number}`);
    range.copyFrom(sheet.getRange('A6:E6'), 'all'); range.values = [rows[index]];
    range.format.wrapText = true; range.format.fill = number % 2 === 0 ? '#F3F0F8' : '#FFFFFF';
    sheet.getRange(`A${number}`).format.rowHeight = Math.min(280, Math.max(72, ...rows[index].map(value => Math.ceil(String(value ?? '').length / 58) * 15 + 16)));
  }
  const tableName = 'EncoreContinuationSources20261214B', address = `A${headerRow}:E${lastRow}`;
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
  assert.equal(state.schema, 'encore-continuation-20261214-b-workbook-export/v1');
  assert.equal(state.authoringScriptSHA256, sha(await fs.readFile(new URL(import.meta.url))), 'Script changed after export');
  assert.equal(state.packetSHA256, sha(await fs.readFile(path.resolve(root, packetFile))), 'Packet changed after export');
  const outputWorkbook = path.join(outputDir, workbookName);
  assert.equal(state.workbookSHA256, sha(await fs.readFile(outputWorkbook)));
  const trackerBytes = await fs.readFile(path.join(outputDir, 'tracker-unverified.json'));
  assert.equal(state.trackerDataSHA256, sha(trackerBytes));
  const tracker = JSON.parse(trackerBytes), packet = await readJson(path.resolve(root, packetFile));
  await checkEvidence(packet.sourceDigests || {});
  const book = await SpreadsheetFile.importXlsx(await FileBlob.load(outputWorkbook));
  verifyTables(book, tracker);
  assert.deepEqual(book.worksheets.getItem('Synthèse').getUsedRange().formulas, state.summaryFormulas);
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
    schema: 'encore-continuation-20261214-b-workbook-review/v1', asOf: '2026-12-14', ...state, verified: true,
    nativePreservation: native, existingSheets: initialSheets, addedSheets: [],
    formulas: { before: 42, after: state.summaryFormulas.flat().filter(Boolean).length, recalculated: true, errorMatches: 0, exportReimportChecked: true, desktopExcelOpened: false },
    renderRecords: {}, visualReview: { status: 'awaiting-renders-and-review' },
    gameTestsExecutedByWorkbookUpdate: false, releaseReviewed: false,
    limitations: ['Les contrôles du classeur ne remplacent pas les preuves de rendu du jeu.', 'Les notes, valeurs et résultats historiques restent datés à leur campagne.', 'La fidélité canonique 1:1 et les vues hors champ ne sont pas certifiées par les empreintes des fichiers.'],
  };
  await writeJson(path.join(outputDir, reportName), report);
  console.log(JSON.stringify({ status: 'staged-verified', cellsCompared: native.cellsChecked, appended: state.appended }));
  if (args.includes('--render-after-verification')) await renderWithBook(book, report, report.renderRequests);
}

async function compareNative(state, baselineWorkbook = path.join(outputDir, 'baseline', workbookName), candidateWorkbook = path.join(outputDir, workbookName), checkFormulaValues = false) {
  const directory = await fs.mkdtemp(path.join(os.tmpdir(), 'encore-continuation-b-native-'));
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

async function renderStaged() {
  const report = await readJson(path.join(outputDir, reportName));
  assert.equal(sha(await fs.readFile(path.join(outputDir, workbookName))), report.workbookSHA256);
  const first = Number(flag('--render-start', 0)), limit = Number(flag('--render-limit', 3));
  assert(Number.isInteger(first) && first >= 0 && Number.isInteger(limit) && limit > 0);
  const requests = report.renderRequests.slice(first, first + limit); assert(requests.length);
  const book = await SpreadsheetFile.importXlsx(await FileBlob.load(path.join(outputDir, workbookName)));
  await renderWithBook(book, report, requests);
}

async function renderWithBook(book, report, requests) {
  await fs.mkdir(renderDir, { recursive: true });
  for (const request of requests) {
    const { name, ...options } = request;
    const bytes = new Uint8Array(await (await book.render(options)).arrayBuffer());
    await fs.writeFile(path.join(renderDir, name), bytes);
    report.renderRecords[name] = { sha256: sha(bytes), workbookSHA256: report.workbookSHA256, sheetName: request.sheetName, range: request.range };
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
  const tracker = await readJson(path.join(outputDir, companionName)); await checkEvidence(tracker.continuation20261214BIntegration.sourceDigests);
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
  const proofNames = ['previous-workbook-verification.json', 'native-preservation.json', 'formula-scan.ndjson', 'reimport-formula-scan.ndjson', 'scoped-formula-check.log', 'baseline-views.json', 'baseline-inspection.ndjson', 'baseline-summary.png', 'baseline-production.png', 'baseline-stages.png', ...report.renderRequests.map(request => request.name)];
  if (report.summaryLabelRevision) proofNames.push('summary-label-revision.json', 'summary-revision-export.json', 'first-export-review.json', 'workbook-revision-attempt-137.json', 'workbook-revision-attempt-137.log', 'workbook-revision-retry-137.json', 'workbook-revision-retry-137.log');
  if (report.summaryLabelRevision?.nativeTransplant) proofNames.push('native-transplant-proof.json', 'summary-label-author.xlsx', 'summary-projection.json', 'transplant-authored-label.py', 'minimal-summary-revision.log');
  const renderNames = new Set(report.renderRequests.map(request => request.name));
  const proofPath = name => path.join(renderNames.has(name) ? renderDir : outputDir, name);
  const sourceDigests = { [packetFile]: report.packetSHA256, [`docs/${reportName}`]: sha(await fs.readFile(path.join(outputDir, reportName))), 'scripts/update-combat-workbook-continuation-20261214-b.mjs': report.authoringScriptSHA256, ...tracker.continuation20261214BIntegration.sourceDigests };
  for (const name of proofNames) sourceDigests[`${evidenceDir}/${name}`] = sha(await fs.readFile(proofPath(name)));
  const canonical = { schema: 'encore-continuation-20261214-b-workbook-canonical/v1', createdAt: new Date().toISOString(), gameVersion: tracker.version,
    scope: 'Append-only continuation B rows in existing sheets; historical notes, IDs and data preserved. Scoped summary formulas and counters updated.',
    workbookSHA256: report.workbookSHA256, trackerDataSHA256: report.trackerDataSHA256, counts: tracker.counts, sourceDigests,
    workbookReview: { path: `docs/${reportName}`, status: 'passed', preservedCells: report.nativePreservation.cellsChecked, existingSheetsPreserved: initialSheets.length, addedSheets: 0, formulasRecalculated: report.formulas.after, formulaErrors: 0 },
    historicalEvidence: { path: `${evidenceDir}/previous-workbook-verification.json`, sha256: sha(previous), scope: 'Previous workbook review preserved without changing the historical test scope.' },
    currentQa: tracker.currentQa, workbookQa: { campaign: 'continuation-b-workbook-2026-12-14', complete: true, gameTestsExecuted: false, evidence: `docs/${reportName}` },
    releaseReviewed: false, fullCiExecutedByWorkbookUpdate: false, canonicalVisualApproval: false, limitations: report.limitations };
  await writeJson(path.join(outputDir, canonicalName), canonical);
  const { publishWorkbookArtifacts } = await import(pathToFileURL(path.join(root, 'scripts/workbook-publication.mjs')));
  await fs.mkdir(path.join(root, evidenceDir), { recursive: true });
  await publishWorkbookArtifacts({ outputDirectory: path.join(root, evidenceDir), files: proofNames.map(name => ({ name, source: proofPath(name) })) });
  await publishWorkbookArtifacts({ outputDirectory: path.join(root, 'docs'), files: [workbookName, companionName, canonicalName, reportName].map(name => ({ name, source: path.join(outputDir, name) })) });
  console.log(JSON.stringify({ status: 'installed', workbookSHA256: report.workbookSHA256, trackerDataSHA256: report.trackerDataSHA256, releaseReviewed: false }));
}
