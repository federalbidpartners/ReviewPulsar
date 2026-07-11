import { readdir, readFile, stat } from 'node:fs/promises';
import path from 'node:path';

const root = process.cwd();
const ignored = new Set(['.git', 'node_modules', 'dist', 'qa']);
const forbidden = [
  ['Bid', 'Pulsar'].join(''),
  ['bid', 'pulsar'].join(''),
  ['Tax', 'Pulsar'].join(''),
  ['tax', 'pulsar'].join(''),
  ['Ta', 'wk'].join(''),
  ['ta', 'wk'].join(''),
  ['Texas', 'ESBD'].join(' '),
  ['Federal', 'Bid', 'Partners'].join(' ')
];

async function collectFiles(dir) {
  const entries = await readdir(dir);
  const files = [];

  for (const entry of entries) {
    if (ignored.has(entry)) continue;

    const fullPath = path.join(dir, entry);
    const info = await stat(fullPath);

    if (info.isDirectory()) {
      files.push(...await collectFiles(fullPath));
    } else {
      files.push(fullPath);
    }
  }

  return files;
}

const files = await collectFiles(root);
const textFiles = files.filter((file) => /\.(html|js|jsx|json|md|css|yml|yaml|example|gitignore)$/i.test(file));
const violations = [];

for (const file of textFiles) {
  const contents = await readFile(file, 'utf8');
  for (const term of forbidden) {
    if (contents.includes(term)) {
      violations.push(`${path.relative(root, file)} contains forbidden term: ${term}`);
    }
  }
}

const mainSource = await readFile(path.join(root, 'src/main.jsx'), 'utf8');
const required = [
  'Get more Google reviews without paying $400/month.',
  'More reviews. More calls. Less software.',
  'Reply STOP to opt out',
  'AI replies are draft-only',
  'Free Google Review Gap Report'
];

for (const phrase of required) {
  if (!mainSource.includes(phrase) && !(await readFile(path.join(root, 'README.md'), 'utf8')).includes(phrase)) {
    violations.push(`Missing required phrase: ${phrase}`);
  }
}

if (violations.length > 0) {
  console.error(violations.join('\n'));
  process.exit(1);
}

console.log('ReviewPulsar content check passed.');
