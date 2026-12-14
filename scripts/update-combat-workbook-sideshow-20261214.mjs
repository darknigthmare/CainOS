/** Append the Sideshow evidence to the existing workbook without rebuilding it.
 * Run a copy in an OS temporary directory using CODEX_PRIMARY_RUNTIME_NODE and
 * a node_modules link to CODEX_PRIMARY_RUNTIME_NODE_MODULES. XLSX authoring is
 * performed only through the public artifact-tool API; native XML is read only.
 */
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';
import { FileBlob, SpreadsheetFile } from '@oai/artifact-tool';

const args = process.argv.slice(2);
const flag = (name, fallback) => args.includes(name) ? args[args.indexOf(name) + 1] : fallback;
const root = path.resolve(flag('--repo-root', process.cwd()));
const outputDir = path.resolve(flag('--output-dir', path.join(root, '../outputs/encore-sideshow-20261214')));
const renderDir = path.resolve(flag('--render-dir', outputDir));
const inputWorkbook = path.resolve(flag('--input-workbook', path.join(root, 'docs/DIGITAL_CIRCUS_COMBAT_TRACKER.xlsx')));
const packetFile = flag('--packet', 'docs/art-generation/sideshow-20261214/tracker-sideshow.json');
const evidenceDir = 'docs/verification/sideshow-workbook-20261214';
const reportName = 'combat-sideshow-workbook-verification.json';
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
  if (args.includes('--inspect-baseline')) { await inspectBaseline(); }
  else if (args.includes('--build')) { await build(); }
  else if (args.includes('--verify-staged')) { await verifyStaged(); }
  else if (args.includes('--render-staged')) { await renderStaged(); }
  else if (args.includes('--publish-staged')) { await publish(); }
  else throw new Error('Choose --inspect-baseline, --build, --verify-staged, --render-staged or --publish-staged');
} catch (error) {
  console.error(JSON.stringify({ status: 'failed', name: error.name, message: error.message, stack: error.stack?.split('\n').slice(-8) }));
  process.exitCode = 1;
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
  assert.equal(packet.schema, 'encore-tracker-sideshow/v1');
  assert.equal(packet.asOf, '2026-12-14');
  await checkEvidence(packet.sourceDigests || {});
  const baselineBytes = await fs.readFile(path.join(baselineDir, companionName));
  const before = JSON.parse(baselineBytes); data = structuredClone(before);
  for (const [key, value] of Object.entries(packet.baselineCounts)) assert.equal(before.counts[key], value, 'Baseline count: ' + key);
  assert.equal(before.sideshowIntegration, undefined, 'Sideshow already installed; do not append duplicate rows');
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
  data.qaSummaryScope = 'Historique intégral conservé ; nouvelles lignes Sideshow datées du 14 décembre 2026, sans transfert des anciens résultats à cette passe.';
  data.sideshowIntegration = { ...packet.integration, packet: packetFile, packetSHA256: sha(packetBytes), sourceDigests: packet.sourceDigests || {}, baselineCommit: packet.baselineCommit };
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
  renderRequests.push({ name: 'sideshow-summary.png', sheetName: 'Synthèse', range: 'A1:H18', scale: 1, format: 'png' });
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
    schema: 'encore-sideshow-workbook-export/v1', verified: false,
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
  const oldCount = data.sources.length, width = 5, oldEnd = oldCount + 5;
  const ids = new Set(data.sources.map(source => source.id));
  for (const row of rows) { assert.equal(row.length, width); assert(!ids.has(row[0]), 'Duplicate source ID: ' + row[0]); ids.add(row[0]); }
  // The original reference table is immediately followed by the user's status
  // legend. Append a separate table after it, keeping every historical address.
  const headerRow = sheet.getUsedRange().values.length + 2, firstRow = headerRow + 1, lastRow = headerRow + rows.length;
  const header = oldTable.getHeaderRowRange().values;
  sheet.getRange(`A${headerRow}:E${headerRow}`).copyFrom(sheet.getRange('A5:E5'), 'all');
  sheet.getRange(`A${headerRow}:E${headerRow}`).values = header;
  sheet.getRange(`A${headerRow}`).format.rowHeight = 28;
  for (let index = 0; index < rows.length; index++) {
    const number = firstRow + index, range = sheet.getRange(`A${number}:E${number}`);
    range.copyFrom(sheet.getRange(`A${oldEnd}:E${oldEnd}`), 'all'); range.values = [rows[index]];
    range.format.wrapText = true; range.format.fill = number % 2 === 0 ? '#F3F0F8' : '#FFFFFF';
    sheet.getRange(`A${number}`).format.rowHeight = Math.min(280, Math.max(72, ...rows[index].map(value => Math.ceil(String(value ?? '').length / 58) * 15 + 16)));
  }
  const tableName = 'EncoreSideshowSources20261214', address = `A${headerRow}:E${lastRow}`;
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
  assert.equal(state.schema, 'encore-sideshow-workbook-export/v1');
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
    schema: 'encore-sideshow-workbook-review/v1', asOf: '2026-12-14', ...state, verified: true,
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

async function compareNative(state) {
  const directory = await fs.mkdtemp(path.join(os.tmpdir(), 'encore-sideshow-native-'));
  try {
    // The historical inspector predates calcPr. Permit that supported workbook
    // metadata in this private read-only adapter; do not alter any XLSX/XML.
    const oldInspector = await fs.readFile(path.join(root, 'scripts/inspect-combat-workbook-native.py'), 'utf8');
    const needle = 'children(wb, ["sheets"])'; assert(oldInspector.includes(needle));
    const inspector = path.join(directory, 'inspect-native.py');
    await fs.writeFile(inspector, oldInspector.replace(needle, 'children(wb, ["sheets", "calcPr"])'));
    const oldDir = path.join(directory, 'before'), newDir = path.join(directory, 'after');
    for (const [file, destination] of [[path.join(outputDir, 'baseline', workbookName), oldDir], [path.join(outputDir, workbookName), newDir]]) execFileSync(process.env.CODEX_PRIMARY_RUNTIME_PYTHON, [inspector, 'extract', file, destination], { stdio: 'ignore' });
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
        else if (cell[4] && old.name === 'Synthèse') equal(cell[4], other[4], old.name + '/formula/' + cell.slice(0, 2));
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
  const tracker = await readJson(path.join(outputDir, companionName)); await checkEvidence(tracker.sideshowIntegration.sourceDigests);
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
  const renderNames = new Set(report.renderRequests.map(request => request.name));
  const proofPath = name => path.join(renderNames.has(name) ? renderDir : outputDir, name);
  const sourceDigests = { [packetFile]: report.packetSHA256, [`docs/${reportName}`]: sha(await fs.readFile(path.join(outputDir, reportName))), 'scripts/update-combat-workbook-sideshow-20261214.mjs': report.authoringScriptSHA256, ...tracker.sideshowIntegration.sourceDigests };
  for (const name of proofNames) sourceDigests[`${evidenceDir}/${name}`] = sha(await fs.readFile(proofPath(name)));
  const canonical = { schema: 'encore-sideshow-workbook-canonical/v1', createdAt: new Date().toISOString(), gameVersion: tracker.version,
    scope: 'Append-only Sideshow rows in existing sheets; historical notes, IDs and data preserved. Scoped summary formulas and counters updated.',
    workbookSHA256: report.workbookSHA256, trackerDataSHA256: report.trackerDataSHA256, counts: tracker.counts, sourceDigests,
    workbookReview: { path: `docs/${reportName}`, status: 'passed', preservedCells: report.nativePreservation.cellsChecked, existingSheetsPreserved: initialSheets.length, addedSheets: 0, formulasRecalculated: report.formulas.after, formulaErrors: 0 },
    historicalEvidence: { path: `${evidenceDir}/previous-workbook-verification.json`, sha256: sha(previous), scope: 'Previous workbook review preserved without changing the historical test scope.' },
    currentQa: tracker.currentQa, workbookQa: { campaign: 'sideshow-workbook-2026-12-14', complete: true, gameTestsExecuted: false, evidence: `docs/${reportName}` },
    releaseReviewed: false, fullCiExecutedByWorkbookUpdate: false, canonicalVisualApproval: false, limitations: report.limitations };
  await writeJson(path.join(outputDir, canonicalName), canonical);
  const { publishWorkbookArtifacts } = await import(pathToFileURL(path.join(root, 'scripts/workbook-publication.mjs')));
  await fs.mkdir(path.join(root, evidenceDir), { recursive: true });
  await publishWorkbookArtifacts({ outputDirectory: path.join(root, evidenceDir), files: proofNames.map(name => ({ name, source: proofPath(name) })) });
  await publishWorkbookArtifacts({ outputDirectory: path.join(root, 'docs'), files: [workbookName, companionName, canonicalName, reportName].map(name => ({ name, source: path.join(outputDir, name) })) });
  console.log(JSON.stringify({ status: 'installed', workbookSHA256: report.workbookSHA256, trackerDataSHA256: report.trackerDataSHA256, releaseReviewed: false }));
}
