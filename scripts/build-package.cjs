const path = require('node:path');
const { spawnSync } = require('node:child_process');
const { configuration, checkOutputNames, validateOutput } = require('./package-validation.cjs');
try {
  const root = path.resolve(__dirname, '..'), config = configuration(root);
  checkOutputNames(config);
  const heft = path.join(root, 'node_modules', '@rushstack', 'heft', 'bin', 'heft');
  for (const args of [['test', '--clean', '--production'], ['package-solution', '--production']]) {
    const run = spawnSync(process.execPath, [heft, ...args], { cwd: root, stdio: 'inherit' });
    if (run.error || run.status !== 0) throw run.error || new Error(`Heft failed: ${args.join(' ')}`);
  }
  console.log(`Validated ${config.filename}: ${validateOutput(root, config)}`);
} catch (error) { console.error(error.message); process.exitCode = 1; }
