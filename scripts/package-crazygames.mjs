import { existsSync, renameSync } from 'node:fs';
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
execFileSync('zip', ['-r', archive, '.'], { cwd: outputDir, stdio: 'inherit' });
console.log('Created fruit-slice-arcade-crazygames.zip');
