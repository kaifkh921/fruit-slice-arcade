import { existsSync, renameSync, rmSync } from 'node:fs';
import { resolve } from 'node:path';
import { execFileSync } from 'node:child_process';

const outputDir = resolve('dist-crazygames');
const builtEntry = resolve(outputDir, 'crazygames.html');
const finalEntry = resolve(outputDir, 'index.html');
const archive = resolve('fruit-slice-arcade-crazygames.zip');

if (!existsSync(builtEntry)) {
  throw new Error('CrazyGames HTML entry was not generated');
}
renameSync(builtEntry, finalEntry);

// Keep the portal upload focused on the playable game, not the main website's SEO files.
for (const filename of [
  'sitemap.xml',
  'robots.txt',
  'google09897c63ad2ac082.html',
  '_redirects',
  'ads.txt',
]) {
  const filePath = resolve(outputDir, filename);
  if (existsSync(filePath)) rmSync(filePath);
}

if (existsSync(archive)) rmSync(archive);
execFileSync('zip', ['-r', archive, '.'], { cwd: outputDir, stdio: 'inherit' });
console.log('Created fruit-slice-arcade-crazygames.zip');
