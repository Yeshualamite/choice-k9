// Publish the site to Cloudflare Pages with only the website files.
// `wrangler pages deploy` does not read .assetsignore, so this copies the
// committed files, minus the patterns in .assetsignore, into a temporary
// folder and deploys that folder.
// Usage (from the repo root): node tools/deploy.mjs [--branch main]
import { execFileSync } from 'node:child_process';
import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';

const root = process.cwd();
const branchArg = process.argv.indexOf('--branch');
const branch = branchArg > -1 ? process.argv[branchArg + 1] : 'main';

const patterns = readFileSync(join(root, '.assetsignore'), 'utf8')
  .split(/\r?\n/)
  .map((l) => l.trim())
  .filter((l) => l && !l.startsWith('#'));

const toRegex = (p) => {
  const body = p
    .replace(/\/$/, '')
    .replace(/[.+^${}()|[\]\\]/g, '\\$&')
    .replace(/\*/g, '[^/]*');
  // A pattern without a slash matches that name at any depth, as in .gitignore.
  return p.includes('/') && !p.endsWith('/')
    ? new RegExp(`^${body}(/|$)`)
    : new RegExp(`(^|/)${body}(/|$)`);
};
const ignored = patterns.map(toRegex);

const files = execFileSync('git', ['ls-files', '-z'], { cwd: root, encoding: 'utf8' })
  .split('\0')
  .filter(Boolean)
  .filter((f) => !ignored.some((re) => re.test(f)));

const out = mkdtempSync(join(tmpdir(), 'choicek9-deploy-'));
try {
  for (const f of files) {
    mkdirSync(dirname(join(out, f)), { recursive: true });
    cpSync(join(root, f), join(out, f));
  }
  console.log(`Deploying ${files.length} files from ${out}`);
  execFileSync(
    'npx',
    ['wrangler', 'pages', 'deploy', out, '--project-name', 'choicek9', '--branch', branch],
    { cwd: root, stdio: 'inherit', shell: process.platform === 'win32' }
  );
} finally {
  rmSync(out, { recursive: true, force: true });
}
