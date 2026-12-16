// npm run deploy            -> publish with the message "Update website"
// npm run deploy -- "text"  -> publish with your own message
// Builds first, so a broken site is never published. Pushing to main makes
// GitHub Actions rebuild the live website (.github/workflows/deploy.yml).
import { execFileSync, execSync } from 'node:child_process';

const git = (...args) => execFileSync('git', args, { stdio: 'inherit' });
const read = (...args) => execFileSync('git', args, { encoding: 'utf8' }).trim();

try {
  const branch = read('branch', '--show-current');
  if (branch !== 'main') throw new Error(`You are on "${branch}". Switch to main first: git switch main`);

  execSync('npm run build', { stdio: 'inherit' });

  if (read('status', '--porcelain')) {
    git('add', '-A');
    git('commit', '-m', process.argv[2] || 'Update website');
  } else {
    console.log('No new changes to save.');
  }
  git('push', 'origin', 'main');
  console.log('\nDone. The live site updates in a minute or two:\nhttps://atik0172870.github.io/DrAbdurRashid/');
} catch (err) {
  console.error(`\nNot published. ${err.message}`);
  process.exit(1);
}
