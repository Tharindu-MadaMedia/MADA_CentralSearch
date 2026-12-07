const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const zlib = require('node:zlib');

const EXPECTED_ID = '463de0da-72eb-497a-b535-a9d41f8c3c0a';
function configuration(root) {
  const config = JSON.parse(fs.readFileSync(path.join(root, 'config/package-solution.json'), 'utf8'));
  const relative = config.paths?.zippedPackage;
  if (typeof relative !== 'string' || !/^solution\/[a-z0-9][a-z0-9-]*\.sppkg$/.test(relative) || /(?:^|[-_])v?\d+(?:[.-]\d+)*\.sppkg$/i.test(relative)) throw new Error('Invalid or version-specific package output path');
  if (config.solution?.id?.toLowerCase() !== EXPECTED_ID) throw new Error('Solution Product ID changed');
  if (!Array.isArray(config.solution?.features) || !config.solution.features.some(feature => feature.id?.toLowerCase() === 'a5f7fb1c-1b63-477c-9543-d36f978afeeb')) throw new Error('Feature ID changed');
  if (!/^\d+\.\d+\.\d+\.\d+$/.test(config.solution?.version || '')) throw new Error('Invalid four-part solution version');
  return { filename: path.posix.basename(relative), output: path.join(root, 'sharepoint', ...relative.split('/')), version: config.solution.version };
}
function manifestFromZip(file) {
  const zip = fs.readFileSync(file);
  let end = -1;
  for (let i = zip.length - 22; i >= Math.max(0, zip.length - 65557); i--) if (zip.readUInt32LE(i) === 0x06054b50 && i + 22 + zip.readUInt16LE(i + 20) === zip.length) { end = i; break; }
  if (end < 0) throw new Error('Invalid ZIP end record');
  const count = zip.readUInt16LE(end + 10); let pos = zip.readUInt32LE(end + 16);
  for (let i = 0; i < count; i++) {
    if (zip.readUInt32LE(pos) !== 0x02014b50) throw new Error('Invalid ZIP directory');
    const method = zip.readUInt16LE(pos + 10), size = zip.readUInt32LE(pos + 20), nameLen = zip.readUInt16LE(pos + 28), extraLen = zip.readUInt16LE(pos + 30), commentLen = zip.readUInt16LE(pos + 32), offset = zip.readUInt32LE(pos + 42);
    const name = zip.subarray(pos + 46, pos + 46 + nameLen).toString('utf8');
    if (name === 'AppManifest.xml') {
      if (zip.readUInt32LE(offset) !== 0x04034b50) throw new Error('Invalid ZIP entry');
      const start = offset + 30 + zip.readUInt16LE(offset + 26) + zip.readUInt16LE(offset + 28);
      const data = zip.subarray(start, start + size);
      if (method !== 0 && method !== 8) throw new Error('Unsupported ZIP compression');
      return (method === 8 ? zlib.inflateRawSync(data) : data).toString('utf8');
    }
    pos += 46 + nameLen + extraLen + commentLen;
  }
  throw new Error('AppManifest.xml missing');
}
function inspect(file, version, filename) {
  if (path.basename(file) !== filename) throw new Error('Package filename does not match canonical name');
  const xml = manifestFromZip(file);
  const tag = xml.match(/<App\s[^>]*>/)?.[0] || '';
  const attribute = key => tag.match(new RegExp('\\b' + key + '="([^"]+)"'))?.[1];
  if (attribute('Version') !== version || attribute('ProductID')?.toLowerCase() !== EXPECTED_ID) throw new Error('Package version or Product ID mismatch');
  return crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex');
}
function checkOutputNames(config) {
  const dir = path.dirname(config.output);
  if (!fs.existsSync(dir)) return;
  const extra = fs.readdirSync(dir).filter(name => name.toLowerCase().endsWith('.sppkg') && name !== config.filename);
  if (extra.length) throw new Error('Unexpected package filenames in build output: ' + extra.join(', '));
}
function validateOutput(root, config) {
  checkOutputNames(config);
  return inspect(config.output, config.version, config.filename);
}
function validateArchive(root, dir, version) {
  const config = configuration(root), file = path.join(dir, config.filename);
  const hash = inspect(file, version, config.filename);
  const manifest = JSON.parse(fs.readFileSync(path.join(dir, 'release-manifest.json'), 'utf8'));
  const legacy = manifest.packageFileName === undefined && manifest.productionVersion === undefined && manifest.packageSha256 === undefined && manifest.artifactLocation === undefined;
  if (legacy ? manifest.package !== config.filename || manifest.version !== version || manifest.sha256?.toLowerCase() !== hash : manifest.packageFileName !== config.filename || manifest.productionVersion !== version || manifest.packageSha256?.toLowerCase() !== hash || path.basename(manifest.artifactLocation || '') !== config.filename) throw new Error('Archive manifest mismatch');
  const checksums = [`${hash}  ${config.filename}`];
  if (manifest.stylesheet !== undefined || manifest.stylesheetSha256 !== undefined) {
    if (manifest.stylesheet !== 'mada-search.css' || !/^[a-f0-9]{64}$/i.test(manifest.stylesheetSha256 || '')) throw new Error('Archive stylesheet manifest mismatch');
    const stylesheetHash = crypto.createHash('sha256').update(fs.readFileSync(path.join(dir, manifest.stylesheet))).digest('hex');
    if (stylesheetHash !== manifest.stylesheetSha256.toLowerCase()) throw new Error('Archive stylesheet checksum mismatch');
    checksums.push(`${stylesheetHash}  ${manifest.stylesheet}`);
  }
  if (fs.readFileSync(path.join(dir, 'SHA256.txt'), 'utf8').trim().split(/\r?\n/).join('\n') !== checksums.join('\n')) throw new Error('Archive checksum mismatch');
  if (fs.readdirSync(dir).some(name => name.toLowerCase().endsWith('.sppkg') && name !== config.filename)) throw new Error('Unexpected package in archive');
  return hash;
}
function assertArchiveAvailable(dir) {
  if (fs.existsSync(dir)) throw new Error('Archive already exists; never overwrite a release');
}
function prepareCompatibilityCopy(source, dest, catalogName, version, expectedHash) {
  if (path.basename(catalogName) !== catalogName || !/^[a-z0-9][a-z0-9_.-]*\.sppkg$/i.test(catalogName)) throw new Error('Invalid catalog filename');
  const hash = inspect(source, version, path.basename(source));
  if (hash !== expectedHash.toLowerCase()) throw new Error('Source checksum mismatch');
  const destination = path.join(dest, catalogName);
  fs.copyFileSync(source, destination, fs.constants.COPYFILE_EXCL);
  if (inspect(destination, version, catalogName) !== hash) throw new Error('Compatibility copy verification failed');
  return { destination, hash };
}
module.exports = { configuration, inspect, checkOutputNames, validateOutput, validateArchive, assertArchiveAvailable, prepareCompatibilityCopy };
if (require.main === module) {
  try {
    const [mode, dir, version] = process.argv.slice(2), root = path.resolve(__dirname, '..'), config = configuration(root);
    if (mode === 'pre') { checkOutputNames(config); console.log(`Validated ${config.filename}, version ${config.version}`); }
    else if (mode === 'post') console.log(`Validated output SHA-256 ${validateOutput(root, config)}`);
    else if (mode === 'archive' && dir && version) console.log(`Validated archive SHA-256 ${validateArchive(root, path.resolve(dir), version)}`);
    else throw new Error('Usage: package-validation.cjs pre|post|archive <directory> <version>');
  } catch (error) { console.error(error.message); process.exitCode = 1; }
}
