const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const crypto = require('node:crypto');
const validator = require('../scripts/package-validation.cjs');
const root = fs.mkdtempSync(path.join(os.tmpdir(), 'mada-package-test-'));
const dirs = [];
function mkdir(dir) { fs.mkdirSync(dir); dirs.push(dir); }
function zip(version, id = '463de0da-72eb-497a-b535-a9d41f8c3c0a') {
  const name = Buffer.from('AppManifest.xml'), data = Buffer.from(`<App ProductID="${id}" Version="${version}"></App>`);
  const local = Buffer.alloc(30), central = Buffer.alloc(46), end = Buffer.alloc(22);
  local.writeUInt32LE(0x04034b50); local.writeUInt16LE(20, 4); local.writeUInt32LE(data.length, 18); local.writeUInt32LE(data.length, 22); local.writeUInt16LE(name.length, 26);
  central.writeUInt32LE(0x02014b50); central.writeUInt16LE(20, 4); central.writeUInt16LE(20, 6); central.writeUInt32LE(data.length, 20); central.writeUInt32LE(data.length, 24); central.writeUInt16LE(name.length, 28);
  const offset = local.length + name.length + data.length;
  end.writeUInt32LE(0x06054b50); end.writeUInt16LE(1, 8); end.writeUInt16LE(1, 10); end.writeUInt32LE(central.length + name.length, 12); end.writeUInt32LE(offset, 16);
  return Buffer.concat([local, name, data, central, name, end]);
}
try {
  mkdir(path.join(root, 'config')); mkdir(path.join(root, 'sharepoint')); mkdir(path.join(root, 'sharepoint', 'solution'));
  const configPath = path.join(root, 'config', 'package-solution.json');
  const config = { solution: { id: '463de0da-72eb-497a-b535-a9d41f8c3c0a', features: [{id:'a5f7fb1c-1b63-477c-9543-d36f978afeeb'}], version: '1.0.0.27' }, paths: { zippedPackage: 'solution/mada-central-search.sppkg' } };
  const save = () => fs.writeFileSync(configPath, JSON.stringify(config));
  save(); const canonical = validator.configuration(root); assert.equal(canonical.filename, 'mada-central-search.sppkg');
  for (const version of ['1.0.0.27', '1.0.0.28', '1.1.0.0', '1.2.0.0']) {
    config.solution.version = version; save(); const current = validator.configuration(root);
    fs.writeFileSync(current.output, zip(version)); assert.equal(validator.validateOutput(root, current).length, 64);
  }
  const unexpected = path.join(root, 'sharepoint', 'solution', 'mada-central-search_1.2.0.0.sppkg');
  fs.writeFileSync(unexpected, zip('1.2.0.0')); assert.throws(() => validator.checkOutputNames(validator.configuration(root))); fs.unlinkSync(unexpected);
  config.paths.zippedPackage = 'solution/mada-central-search_1.2.0.0.sppkg'; save(); assert.throws(() => validator.configuration(root));
  config.paths.zippedPackage = 'solution/mada-central-search.sppkg'; config.solution.id = '00000000-0000-0000-0000-000000000000'; save(); assert.throws(() => validator.configuration(root));
  config.solution.id = '463de0da-72eb-497a-b535-a9d41f8c3c0a'; config.solution.version = 'invalid'; save(); assert.throws(() => validator.configuration(root));
  config.solution.version = '1.2.0.0'; save();
  const archive = path.join(root, '1.2.0.0'); validator.assertArchiveAvailable(archive); mkdir(archive); assert.throws(() => validator.assertArchiveAvailable(archive));
  const file = path.join(archive, canonical.filename), data = zip('1.2.0.0'); fs.writeFileSync(file, data);
  const hash = crypto.createHash('sha256').update(data).digest('hex');
  const manifest = { packageFileName: canonical.filename, productionVersion: '1.2.0.0', packageSha256: hash, artifactLocation: `releases/production/1.2.0.0/${canonical.filename}` };
  fs.writeFileSync(path.join(archive, 'release-manifest.json'), JSON.stringify(manifest)); fs.writeFileSync(path.join(archive, 'SHA256.txt'), `${hash}  ${canonical.filename}\n`);
  assert.equal(validator.validateArchive(root, archive, '1.2.0.0'), hash);
  assert.throws(() => validator.validateArchive(root, archive, '1.1.0.0'));
  manifest.packageFileName = 'wrong.sppkg'; fs.writeFileSync(path.join(archive, 'release-manifest.json'), JSON.stringify(manifest)); assert.throws(() => validator.validateArchive(root, archive, '1.2.0.0'));
  manifest.packageFileName = canonical.filename; fs.writeFileSync(path.join(archive, 'release-manifest.json'), JSON.stringify(manifest)); fs.writeFileSync(path.join(archive, 'SHA256.txt'), `wrong  ${canonical.filename}\n`); assert.throws(() => validator.validateArchive(root, archive, '1.2.0.0'));
  const css = Buffer.from('example stylesheet'); const cssHash = crypto.createHash('sha256').update(css).digest('hex');
  fs.writeFileSync(path.join(archive, 'mada-search.css'), css);
  const legacy = {version:'1.2.0.0',package:canonical.filename,sha256:hash,stylesheet:'mada-search.css',stylesheetSha256:cssHash};
  fs.writeFileSync(path.join(archive, 'release-manifest.json'), JSON.stringify(legacy));
  fs.writeFileSync(path.join(archive, 'SHA256.txt'), `${hash}  ${canonical.filename}\r\n${cssHash}  mada-search.css\r\n`);
  assert.equal(validator.validateArchive(root, archive, '1.2.0.0'), hash);
  fs.writeFileSync(path.join(archive, 'mada-search.css'), 'modified'); assert.throws(() => validator.validateArchive(root, archive, '1.2.0.0'), /stylesheet checksum mismatch/);
  fs.writeFileSync(path.join(archive, 'mada-search.css'), css); legacy.stylesheetSha256='0'.repeat(64); fs.writeFileSync(path.join(archive, 'release-manifest.json'), JSON.stringify(legacy)); assert.throws(() => validator.validateArchive(root, archive, '1.2.0.0'), /stylesheet checksum mismatch/);
  legacy.stylesheetSha256=cssHash;legacy.package='other.sppkg';fs.writeFileSync(path.join(archive, 'release-manifest.json'), JSON.stringify(legacy));assert.throws(() => validator.validateArchive(root, archive, '1.2.0.0'), /manifest mismatch/);
  const compatibility = path.join(root, 'compatibility'); mkdir(compatibility);
  const result = validator.prepareCompatibilityCopy(file, compatibility, 'mada-central-search_1.1.0.0.sppkg', '1.2.0.0', hash); assert.equal(result.hash, hash);
  assert.throws(() => validator.prepareCompatibilityCopy(file, compatibility, 'mada-central-search_1.1.0.0.sppkg', '1.2.0.0', hash));
  assert.throws(() => validator.prepareCompatibilityCopy(file, compatibility, '../evil.sppkg', '1.2.0.0', hash));
  assert.throws(() => validator.prepareCompatibilityCopy(file, compatibility, 'wrong.sppkg', '1.2.0.0', '0'.repeat(64)));
  fs.writeFileSync(file, zip('1.2.0.0', '00000000-0000-0000-0000-000000000000')); assert.throws(() => validator.inspect(file, '1.2.0.0', canonical.filename));
  console.log('Package naming, internal version/identity, archive, checksum, collision and compatibility checks passed.');
} finally {
  for (const dir of dirs.reverse()) { for (const name of fs.readdirSync(dir)) { const target = path.join(dir, name); if (fs.statSync(target).isFile()) fs.unlinkSync(target); } fs.rmdirSync(dir); }
  fs.rmdirSync(root);
}
