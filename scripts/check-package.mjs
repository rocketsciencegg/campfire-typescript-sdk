// Offline proof that both builds in dist/ load the way consumers load them. Runs in CI.
//
//   node scripts/check-package.mjs
//
// The package imports itself by name here, so this goes through "exports" in package.json.

import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const name = require('../package.json').name;
const failures = [];

const cjs = require(name);
const esm = await import(name);
const keys = (module) => Object.keys(module).filter((key) => key !== 'default' && key !== '__esModule').sort();
if (keys(cjs).length === 0) failures.push('require() found no exports');
if (keys(cjs).join() !== keys(esm).join()) failures.push('import and require() export different names');
if (!import.meta.resolve(name).endsWith('/dist/esm/index.js')) failures.push(`import resolves to ${import.meta.resolve(name)}`);
if (!/[\\/]dist[\\/]index\.js$/.test(require.resolve(name))) failures.push(`require() resolves to ${require.resolve(name)}`);

// Paths that worked before the package had "exports".
for (const path of ['dist', 'dist/index', 'dist/index.js', 'dist/api', 'dist/api.js', 'dist/base', 'dist/common', 'dist/configuration', 'package.json']) {
  try {
    require(`${name}/${path}`);
  } catch (error) {
    failures.push(`require('${name}/${path}') fails: ${error.code ?? error}`);
  }
}

if (failures.length) {
  for (const failure of failures) console.error(`check-package: ${failure}`);
  process.exit(1);
}
console.log(`check-package: require() and import both give ${keys(esm).length} exports.`);
