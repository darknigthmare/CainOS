import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import vm from 'node:vm';
import { createRequire } from 'node:module';
import { pathToFileURL, fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const { validateOutput, safeChain, absent, within } = require('./preload.cjs');
const ROOT_FILES = ['index.html', 'index.css', 'app.js', 'episodes.js', 'cloud-account.js', 'favicon.png'];
const BUILD_FILES = ['scripts/build-combat.mjs', 'scripts/build-static.js', 'scripts/build-output.cjs',
  'scripts/build-combat-offline.mjs', 'package.json'];
const buffer = Buffer.allocUnsafe(1024 * 1024);
const sha = data => crypto.createHash('sha256').update(data).digest('hex');
const slash = value => value.split(path.sep).join('/');

export function fileRecord(file) {
  safeChain(file, { leafFile: true });
  const before = fs.lstatSync(file), hash = crypto.createHash('sha256');
  const fd = fs.openSync(file, fs.constants.O_RDONLY | (fs.constants.O_NOFOLLOW || 0));
  try {
    let count;
    while ((count = fs.readSync(fd, buffer, 0, buffer.length, null)) > 0) hash.update(buffer.subarray(0, count));
  } finally { fs.closeSync(fd); }
  const after = fs.lstatSync(file);
  if (after.ino !== before.ino || after.dev !== before.dev || after.size !== before.size || after.mtimeMs !== before.mtimeMs) {
    throw new Error('File changed while it was being hashed: ' + file);
  }
  return { bytes: after.size, sha256: hash.digest('hex'), mode: after.mode & 0o7777,
    dev: after.dev, ino: after.ino, mtimeMs: after.mtimeMs, nlink: after.nlink };
}

function tree(root, directory) {
  const files = [], directories = [];
  const visit = dir => {
    safeChain(dir);
    const relative = slash(path.relative(root, dir));
    if (relative) directories.push(relative);
    for (const entry of fs.readdirSync(dir, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
      const current = path.join(dir, entry.name);
      if (entry.isDirectory()) visit(current);
      else if (entry.isFile()) files.push(slash(path.relative(root, current)));
      else throw new Error('Non-regular tree entry: ' + current);
    }
  };
  visit(directory);
  return { files: files.sort(), directories: directories.sort() };
}

function sourceInventory(root) {
  const assets = tree(root, path.join(root, 'assets')), combat = tree(root, path.join(root, 'combat'));
  return { files: [...new Set([...assets.files, ...combat.files, ...ROOT_FILES, ...BUILD_FILES])].sort(),
    directories: [...assets.directories, ...combat.directories].sort() };
}

function equalList(actual, expected, label) {
  const a = [...actual].sort(), e = [...expected].sort();
  if (JSON.stringify(a) !== JSON.stringify(e)) {
    const actualSet = new Set(a), expectedSet = new Set(e);
    throw new Error(label + ': missing=' + JSON.stringify(e.filter(item => !actualSet.has(item)).slice(0, 10))
      + ', unexpected=' + JSON.stringify(a.filter(item => !expectedSet.has(item)).slice(0, 10)));
  }
}

function parents(files) {
  const result = new Set();
  for (const file of files) {
    let parent = path.posix.dirname(file);
    while (parent !== '.') { result.add(parent); parent = path.posix.dirname(parent); }
  }
  return result;
}

function generatedEntries(source, gameVersion) {
  // These two inspected writeFileSync calls are single-line string expressions.
  // Evaluate only their values, with no filesystem or process exposed.
  const result = {};
  const regex = /^fs\.writeFileSync\(path\.join\(output, '(index\.html|README\.txt)'\), (.*)\);$/gm;
  for (const match of source.matchAll(regex)) {
    const value = vm.runInNewContext(match[2], { GAME: Object.freeze({ version: gameVersion }) },
      { timeout: 1000, contextCodeGeneration: { strings: false, wasm: false } });
    if (typeof value !== 'string') throw new Error('The standalone generated entry is no longer a string');
    result[match[1]] = value;
  }
  equalList(Object.keys(result), ['index.html', 'README.txt'], 'Standalone generated entries');
  return result;
}

export async function prepare({ source, standalone, full, planFile }) {
  const root = path.resolve(source), planPath = path.resolve(planFile);
  safeChain(root);
  const outputs = { standalone: validateOutput(root, path.resolve(standalone)), full: validateOutput(root, path.resolve(full)) };
  if (within(outputs.standalone, outputs.full) || within(outputs.full, outputs.standalone)) throw new Error('QA outputs overlap');
  if (within(planPath, root) || Object.values(outputs).some(output => within(planPath, output))) {
    throw new Error('The QA snapshot must stay outside the source and build outputs');
  }
  safeChain(path.dirname(planPath)); absent(planPath);
  const inventory = sourceInventory(root), sources = {};
  console.log('Snapshot: hashing ' + inventory.files.length + ' source files; no build is being run.');
  for (const [index, relative] of inventory.files.entries()) {
    sources[relative] = fileRecord(path.join(root, relative));
    if ((index + 1) % 1000 === 0) console.log('Snapshot hashed ' + (index + 1) + '/' + inventory.files.length);
  }
  const manifest = await import(pathToFileURL(path.join(root, 'combat/offline-manifest.mjs')).href + '?qa-plan=' + Date.now());
  const { GAME } = await import(pathToFileURL(path.join(root, 'combat/data.mjs')).href);
  const art = manifest.ART_FILES.map(item => slash(path.normalize(path.join('combat', item))));
  if (new Set(art).size !== art.length || art.some(item => !item.startsWith('assets/') || !sources[item])) {
    throw new Error('Manifest art is not a unique set of snapshotted regular assets');
  }
  const artBytes = art.reduce((total, item) => total + sources[item].bytes, 0);
  if (artBytes !== manifest.ART_BYTES) throw new Error('Manifest ART_BYTES differs from the native files');
  const combat = inventory.files.filter(item => item.startsWith('combat/'));
  const expectedSources = {
    standalone: [...combat, ...art].sort(),
    full: inventory.files.filter(item => item.startsWith('assets/') || item.startsWith('combat/') || ROOT_FILES.includes(item)),
  };
  const plan = {
    schema: 'cainos-hardlink-qa-plan/1', createdAt: new Date().toISOString(), sourceRoot: root, outputs,
    purpose: 'Validate the unchanged builders with native asset hard links; code is copied into independent files.',
    limitations: ['Output assets share source inodes during QA; these are not independent physical asset copies.',
      'Do not edit linked output assets. Generated files and runtime code are ordinary independent copies.'],
    manifest: { offlineVersion: manifest.OFFLINE_VERSION, artVersion: manifest.ART_VERSION, artCount: art.length, artBytes },
    sources, sourceDirectories: inventory.directories, expectedSources,
    generatedStandalone: generatedEntries(fs.readFileSync(path.join(root, 'scripts/build-combat.mjs'), 'utf8'), GAME.version),
    scriptHashes: Object.fromEntries(BUILD_FILES.map(item => [item, sources[item].sha256])),
  };
  fs.writeFileSync(planPath, JSON.stringify(plan, null, 2) + '\n', { flag: 'wx' });
  console.log('QA_PLAN_READY ' + JSON.stringify({ planFile: planPath, outputs, sources: inventory.files.length, ...plan.manifest }));
  return plan;
}

export function verify({ planFile, reportFile }) {
  const planPath = path.resolve(planFile), reportPath = path.resolve(reportFile);
  safeChain(planPath, { leafFile: true }); safeChain(path.dirname(reportPath)); absent(reportPath);
  const plan = JSON.parse(fs.readFileSync(planPath, 'utf8'));
  if (plan.schema !== 'cainos-hardlink-qa-plan/1') throw new Error('Unexpected QA plan');
  if (within(reportPath, plan.sourceRoot) || Object.values(plan.outputs).some(output => within(reportPath, output))) {
    throw new Error('Keep the verification report outside the source and products');
  }
  const report = { schema: 'cainos-hardlink-qa-verification/1', createdAt: new Date().toISOString(),
    planFile: planPath, sourceRoot: plan.sourceRoot, manifest: plan.manifest,
    modality: 'Original build scripts; asset copying replaced by exclusive hard links; runtime and HTML copied normally.',
    limitations: plan.limitations, sourceUnchanged: false, builds: {}, pass: false };
  try {
    const inventory = sourceInventory(plan.sourceRoot);
    equalList(inventory.files, Object.keys(plan.sources), 'Source file inventory');
    equalList(inventory.directories, plan.sourceDirectories, 'Source directory inventory');
    console.log('Verification: rehashing all source files.');
    for (const [index, relative] of inventory.files.entries()) {
      const actual = fileRecord(path.join(plan.sourceRoot, relative)), before = plan.sources[relative];
      if (actual.bytes !== before.bytes || actual.sha256 !== before.sha256 || actual.mode !== before.mode) {
        throw new Error('Source bytes or permissions changed: ' + relative);
      }
      if (relative.startsWith('assets/') && (actual.ino !== before.ino || actual.dev !== before.dev || actual.mtimeMs !== before.mtimeMs)) {
        throw new Error('Source asset changed identity or mtime: ' + relative);
      }
      if ((index + 1) % 1000 === 0) console.log('Source verified ' + (index + 1) + '/' + inventory.files.length);
    }
    report.sourceUnchanged = true;
    report.originalScriptHashes = plan.scriptHashes;
    report.checkedSourceFiles = inventory.files.length;
    for (const mode of ['standalone', 'full']) {
      const output = plan.outputs[mode], copiedSources = plan.expectedSources[mode];
      const generated = mode === 'standalone' ? plan.generatedStandalone : {};
      safeChain(output);
      const actualTree = tree(output, output), expectedFiles = [...copiedSources, ...Object.keys(generated)];
      const expectedDirectories = parents(expectedFiles);
      for (const directory of plan.sourceDirectories) {
        if (directory === 'combat' || directory.startsWith('combat/') || mode === 'full') expectedDirectories.add(directory);
      }
      equalList(actualTree.files, expectedFiles, mode + ' files');
      equalList(actualTree.directories, [...expectedDirectories], mode + ' directories');
      let linkedAssets = 0, independentCodeFiles = 0, bytes = 0;
      const outputHashes = {};
      console.log('Verification: hashing every file in ' + mode + ' (' + expectedFiles.length + ').');
      for (const [index, relative] of actualTree.files.entries()) {
        const actual = fileRecord(path.join(output, relative));
        bytes += actual.bytes; outputHashes[relative] = actual.sha256;
        if (Object.hasOwn(generated, relative)) {
          if (actual.sha256 !== sha(generated[relative]) || actual.bytes !== Buffer.byteLength(generated[relative])) {
            throw new Error(mode + ' generated entry differs from its original builder: ' + relative);
          }
          independentCodeFiles++;
        } else {
          const expected = plan.sources[relative];
          if (actual.sha256 !== expected.sha256 || actual.bytes !== expected.bytes || actual.mode !== expected.mode) {
            throw new Error(mode + ' file bytes or permissions differ: ' + relative);
          }
          const sharesInode = actual.dev === expected.dev && actual.ino === expected.ino;
          if (relative.startsWith('assets/')) {
            if (!sharesInode || actual.mtimeMs !== expected.mtimeMs) throw new Error(mode + ' asset is not the expected native hard link: ' + relative);
            linkedAssets++;
          } else {
            if (sharesInode) throw new Error(mode + ' runtime unexpectedly shares its source inode: ' + relative);
            independentCodeFiles++;
          }
        }
        if ((index + 1) % 1000 === 0) console.log(mode + ' verified ' + (index + 1) + '/' + expectedFiles.length);
      }
      const copyPath = planPath + '.' + mode + '-copy.json';
      safeChain(copyPath, { leafFile: true });
      const copy = JSON.parse(fs.readFileSync(copyPath, 'utf8'));
      const linkedBytes = copiedSources.filter(item => item.startsWith('assets/')).reduce((n, item) => n + plan.sources[item].bytes, 0);
      if (copy.schema !== 'cainos-hardlink-qa-copy/1' || copy.exitCode !== 0 || copy.output !== output
        || copy.linkedFiles !== linkedAssets || copy.linkedBytes !== linkedBytes) throw new Error(mode + ' copy receipt does not agree with the files');
      report.builds[mode] = { output, files: actualTree.files.length, directories: actualTree.directories.length,
        bytes, linkedAssets, independentCodeFiles, everyFileRehashed: true,
        outputHashesSHA256: sha(JSON.stringify(outputHashes)), copyReceipt: copyPath, pass: true };
    }
    report.pass = true;
  } catch (error) {
    report.failure = error.stack || String(error);
  }
  report.completedAt = new Date().toISOString();
  fs.writeFileSync(reportPath, JSON.stringify(report, null, 2) + '\n', { flag: 'wx' });
  console.log('QA_BUILD_VERIFICATION ' + JSON.stringify({ pass: report.pass, sourceUnchanged: report.sourceUnchanged, builds: report.builds, reportFile: reportPath }));
  if (!report.pass) throw new Error(report.failure);
  return report;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const [command, ...args] = process.argv.slice(2), options = {};
  if (args.length % 2 !== 0) throw new Error('Arguments must be --name value pairs');
  for (let i = 0; i < args.length; i += 2) {
    if (!args[i].startsWith('--')) throw new Error('Expected an option: ' + args[i]);
    options[args[i].slice(2)] = args[i + 1];
  }
  try {
    if (command === 'prepare') {
      if (!options.source || !options.standalone || !options.full || !options.plan) throw new Error('prepare requires --source --standalone --full --plan');
      await prepare({ source: options.source, standalone: options.standalone, full: options.full, planFile: options.plan });
    } else if (command === 'verify') {
      if (!options.plan || !options.report) throw new Error('verify requires --plan --report');
      verify({ planFile: options.plan, reportFile: options.report });
    } else throw new Error('Use prepare or verify');
  } catch (error) { console.error(error.stack || String(error)); process.exitCode = 1; }
}
