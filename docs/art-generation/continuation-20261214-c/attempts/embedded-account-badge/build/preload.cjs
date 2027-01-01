'use strict';

// Temporary QA helper. The production builders are not edited. Only their
// asset copies become hard links; code and generated entry files remain copies.
const fs = require('node:fs');
const path = require('node:path');
const { syncBuiltinESMExports } = require('node:module');

const originals = { copyFileSync: fs.copyFileSync.bind(fs), cpSync: fs.cpSync.bind(fs) };
const within = (value, parent) => value === parent || value.startsWith(parent + path.sep);
const fileMode = stat => stat.mode & 0o7777;

function safeChain(value, { leafFile = false, missing = false } = {}) {
  const absolute = path.resolve(value), parts = absolute.split(path.sep).filter(Boolean);
  let current = path.parse(absolute).root;
  for (const [index, part] of parts.entries()) {
    current = path.join(current, part);
    let stat;
    try { stat = fs.lstatSync(current); }
    catch (error) {
      if (missing && error.code === 'ENOENT') return current;
      throw error;
    }
    if (stat.isSymbolicLink()) throw new Error('QA refuses symbolic links: ' + current);
    const last = index === parts.length - 1;
    if (!(last && leafFile ? stat.isFile() : stat.isDirectory())) {
      throw new Error('QA refuses a non-regular path: ' + current);
    }
  }
  return absolute;
}

function absent(value) {
  try { fs.lstatSync(value); }
  catch (error) { if (error.code === 'ENOENT') return; throw error; }
  throw new Error('QA refuses an existing destination: ' + value);
}

function validateOutput(sourceRoot, output) {
  if (!path.isAbsolute(sourceRoot) || !path.isAbsolute(output)) throw new Error('QA requires absolute paths');
  const source = path.resolve(sourceRoot), destination = path.resolve(output);
  safeChain(source);
  if (within(source, destination) || within(destination, source)) throw new Error('QA output overlaps the source checkout');
  safeChain(path.dirname(destination), { missing: true });
  absent(destination);
  let ancestor = path.dirname(destination);
  while (!fs.existsSync(ancestor)) ancestor = path.dirname(ancestor);
  if (fs.statSync(ancestor).dev !== fs.statSync(path.join(source, 'assets')).dev) {
    throw new Error('QA hard links require the output on the asset filesystem');
  }
  return destination;
}

function createAssetCopier(plan, output) {
  if (plan.schema !== 'cainos-hardlink-qa-plan/1') throw new Error('Unexpected QA plan');
  const root = path.resolve(plan.sourceRoot), assets = path.join(root, 'assets');
  const destinationRoot = validateOutput(root, output), destinationAssets = path.join(destinationRoot, 'assets');
  safeChain(assets);
  const summary = { schema: 'cainos-hardlink-qa-copy/1', sourceRoot: root, output: destinationRoot,
    assetsShareInodes: true, linkedFiles: 0, linkedBytes: 0, copiedFiles: 0, copiedTrees: 0 };

  function argumentsFor(source, destination) {
    if (typeof source !== 'string' || typeof destination !== 'string') throw new Error('QA expects string copy paths');
    const src = path.resolve(source), dst = path.resolve(destination);
    if (!within(dst, destinationRoot) || within(dst, root)) throw new Error('QA copy destination is outside its new output');
    if (within(src, destinationRoot)) throw new Error('QA refuses output-to-output copies');
    safeChain(path.dirname(dst), { missing: true });
    return { src, dst };
  }

  function assetMapping(src, dst) {
    const relative = path.relative(root, src);
    if (!within(src, assets) || dst !== path.join(destinationRoot, relative)) {
      throw new Error('QA asset destination does not match the source-relative path');
    }
    return relative.split(path.sep).join('/');
  }

  function linkOne(src, dst) {
    const relative = assetMapping(src, dst), expected = plan.sources[relative];
    if (!expected) throw new Error('QA refuses an asset absent from the source snapshot: ' + relative);
    safeChain(src, { leafFile: true });
    safeChain(path.dirname(dst));
    absent(dst);
    const stat = fs.lstatSync(src);
    if (stat.size !== expected.bytes || stat.dev !== expected.dev || stat.ino !== expected.ino
      || stat.mtimeMs !== expected.mtimeMs || fileMode(stat) !== expected.mode) {
      throw new Error('QA asset changed after the snapshot: ' + relative);
    }
    if (stat.dev !== fs.statSync(path.dirname(dst)).dev) throw new Error('QA asset destination changed filesystem');
    // linkSync is exclusive: it cannot overwrite an existing file or the source.
    // Mode and mtime are preserved automatically because the inode is shared.
    fs.linkSync(src, dst);
    const linked = fs.lstatSync(dst);
    if (!linked.isFile() || linked.ino !== stat.ino || linked.dev !== stat.dev) throw new Error('QA link verification failed');
    summary.linkedFiles++; summary.linkedBytes += stat.size;
  }

  function copyFileSync(source, destination, mode = 0) {
    const { src, dst } = argumentsFor(source, destination);
    if (within(src, assets) || within(dst, destinationAssets)) {
      if (mode !== 0 && mode !== fs.constants.COPYFILE_EXCL) throw new Error('QA refuses an unexpected asset copy mode');
      linkOne(src, dst);
      return;
    }
    safeChain(src, { leafFile: true });
    absent(dst);
    summary.copiedFiles++;
    return originals.copyFileSync(source, destination, mode);
  }

  function cpSync(source, destination, options) {
    const { src, dst } = argumentsFor(source, destination);
    if (!(within(src, assets) || within(dst, destinationAssets))) {
      safeChain(src); absent(dst); summary.copiedTrees++;
      return originals.cpSync(source, destination, options);
    }
    assetMapping(src, dst);
    if (!options || options.recursive !== true || Object.keys(options).some(key => key !== 'recursive')) {
      throw new Error('QA refuses unexpected asset tree copy options');
    }
    safeChain(src); absent(dst);
    const visit = (from, to) => {
      safeChain(from); safeChain(path.dirname(to)); absent(to);
      fs.mkdirSync(to, { mode: fileMode(fs.lstatSync(from)) });
      for (const entry of fs.readdirSync(from, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
        const childSource = path.join(from, entry.name), childDestination = path.join(to, entry.name);
        if (entry.isDirectory()) visit(childSource, childDestination);
        else if (entry.isFile()) linkOne(childSource, childDestination);
        else throw new Error('QA refuses a non-regular asset entry: ' + childSource);
      }
    };
    visit(src, dst);
  }
  return { copyFileSync, cpSync, summary };
}

function activateForBuilder() {
  const entry = process.argv[1] && path.resolve(process.argv[1]);
  const basename = entry && path.basename(entry);
  if (!['build-combat.mjs', 'build-static.js'].includes(basename)) return;
  const planPath = process.env.CAINOS_QA_PLAN;
  if (!planPath) throw new Error('The temporary QA build preload requires CAINOS_QA_PLAN');
  safeChain(planPath, { leafFile: true });
  const plan = JSON.parse(fs.readFileSync(planPath, 'utf8'));
  const mode = basename === 'build-combat.mjs' ? 'standalone' : 'full';
  if (entry !== path.join(plan.sourceRoot, 'scripts', basename)) throw new Error('QA preload received a different build entry');
  if (mode === 'full' && path.resolve(process.cwd()) !== plan.sourceRoot) throw new Error('CainOS build cwd differs from its source snapshot');
  const variable = mode === 'standalone' ? 'ENCORE_BUILD_OUTPUT' : 'CAINOS_BUILD_OUTPUT';
  if (!process.env[variable] || path.resolve(process.env[variable]) !== plan.outputs[mode]) {
    throw new Error(variable + ' does not match the prepared QA output');
  }
  const reportPath = path.resolve(planPath) + '.' + mode + '-copy.json';
  safeChain(path.dirname(reportPath)); absent(reportPath);
  const copier = createAssetCopier(plan, plan.outputs[mode]);
  fs.copyFileSync = copier.copyFileSync;
  fs.cpSync = copier.cpSync;
  syncBuiltinESMExports();
  process.on('exit', code => {
    const report = { ...copier.summary, exitCode: code, completedAt: new Date().toISOString() };
    fs.writeFileSync(reportPath, JSON.stringify(report, null, 2) + '\n', { flag: 'wx' });
    console.log('QA_HARDLINK_COPY ' + JSON.stringify(report));
  });
}

module.exports = { createAssetCopier, validateOutput, safeChain, absent, within };
activateForBuilder();
