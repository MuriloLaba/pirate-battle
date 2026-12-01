// Copies the runtime subset of the read-only upstream assets/ folder to the served folder (D20).
// What is copied and where is defined once in src/content/assets/served-assets.json.
import { cpSync, existsSync, readFileSync, rmSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const configPath = join(repoRoot, 'src/content/assets/served-assets.json');
const config = JSON.parse(readFileSync(configPath, 'utf8'));

const sourceDir = join(repoRoot, config.sourceDir);
const targetDir = join(repoRoot, config.targetDir);

const missing = config.include.filter((entry) => !existsSync(join(sourceDir, entry)));
if (missing.length > 0) {
  console.error(`sync-assets: missing upstream entries: ${missing.join(', ')}`);
  process.exit(1);
}

rmSync(targetDir, { recursive: true, force: true });
for (const entry of config.include) {
  cpSync(join(sourceDir, entry), join(targetDir, entry), { recursive: true });
}

console.log(`sync-assets: copied ${config.include.length} entries to ${config.targetDir}`);
