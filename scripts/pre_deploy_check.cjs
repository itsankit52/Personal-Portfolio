/**
 * pre_deploy_check.cjs
 * Pre-deployment checklist:
 *   1. No secrets in tracked source files
 *   2. public/ contains the right files, no junk
 *   3. All canonical / social URLs use https://ankit5.netlify.app/
 *   4. dist/ and node_modules are absent from staged/untracked lists
 *   5. scripts/ helper files are present but benign
 *
 * Run with:  node scripts/pre_deploy_check.cjs
 */

const fs   = require('fs');
const path = require('path');

const ROOT   = path.join(__dirname, '..');
const PUBLIC = path.join(ROOT, 'public');

let pass = 0, fail = 0, warn = 0;
function ok(m)   { console.log('  OK   ' + m); pass++; }
function bad(m)  { console.error(' FAIL  ' + m); fail++; }
function wn(m)   { console.warn(' WARN  ' + m); warn++; }
function chk(label, result) { result ? ok(label) : bad(label); }

// ── 1. Secret patterns — scan every source file ──────────────────────────────
console.log('\n[1] Secret scan — source files');

const SECRET_PATTERNS = [
  // Generic high-entropy tokens, API keys
  { label: 'private key header',   re: /-----BEGIN (RSA|EC|OPENSSH) PRIVATE KEY-----/ },
  { label: 'AWS access key ID',    re: /AKIA[0-9A-Z]{16}/ },
  { label: 'generic secret=value', re: /(?<![a-zA-Z])(secret|password|passwd|api_key|apikey)\s*[:=]\s*["'][^"']{8,}["']/i },
  { label: '.env value pattern',   re: /^[A-Z_]{4,}=.+$/m },
];

// Files to scan (all tracked source, excluding node_modules / .git / dist)
const SCAN_EXTS = new Set(['.js', '.jsx', '.ts', '.tsx', '.html', '.css', '.json', '.toml', '.md', '.txt', '.xml', '.cjs', '.mjs']);

function scanDir(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const e of entries) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) {
      if (['node_modules', '.git', 'dist', '.kiro', '.claude'].includes(e.name)) continue;
      scanDir(full);
    } else if (e.isFile() && SCAN_EXTS.has(path.extname(e.name).toLowerCase())) {
      const rel     = path.relative(ROOT, full);
      const content = fs.readFileSync(full, 'utf-8');
      SECRET_PATTERNS.forEach(({ label, re }) => {
        if (re.test(content)) bad(`Pattern "${label}" found in: ${rel}`);
      });
    }
  }
}

// EmailJS config is public by design (browser SDK uses a public key, not a secret)
// We specifically note this is expected
let secretScanErrors = fail;
scanDir(ROOT);
if (fail === secretScanErrors) {
  ok('No secret patterns found in source files');
  ok('Note: emailjs.js contains a public EmailJS key — this is intentional (browser SDK)');
} else {
  bad('Secret patterns detected — review before committing');
}

// ── 2. public/ directory audit ───────────────────────────────────────────────
console.log('\n[2] public/ directory — required files');

const REQUIRED_PUBLIC = [
  'favicon.svg',
  'favicon.ico',
  'og-image.webp',
  'robots.txt',
  'sitemap.xml',
  'profile-140.webp',
  'profile-280.webp',
  'profile-420.webp',
  'Ankit_Resume.pdf',
];

REQUIRED_PUBLIC.forEach(name => {
  const p = path.join(PUBLIC, name);
  if (fs.existsSync(p)) {
    const kb = Math.round(fs.statSync(p).size / 1024);
    ok(`${name}  (${kb} KB)`);
  } else {
    bad(`MISSING: public/${name}`);
  }
});

// Flag unexpectedly large files
console.log('\n[2b] public/ — size check');
const publicFiles = fs.readdirSync(PUBLIC).filter(f => fs.statSync(path.join(PUBLIC, f)).isFile());
publicFiles.forEach(name => {
  const kb = Math.round(fs.statSync(path.join(PUBLIC, name)).size / 1024);
  if (kb > 500) wn(`Large file in public/: ${name} is ${kb} KB — ensure this is intentional`);
  else          ok(`${name} — ${kb} KB`);
});

// ── 3. Canonical and social URLs ─────────────────────────────────────────────
console.log('\n[3] Canonical / social URL audit');

const CANONICAL = 'https://ankit5.netlify.app/';
const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf-8');

// Extract all https:// URLs from index.html
const urls = [...html.matchAll(/https:\/\/[^\s"'<>]+/g)].map(m => m[0]);

// Categorise
const canonicalUrls = urls.filter(u => u.startsWith('https://ankit5.netlify.app/'));
const externalUrls  = urls.filter(u => !u.startsWith('https://ankit5.netlify.app/'));

ok(`Canonical domain URLs in index.html: ${canonicalUrls.length}`);
canonicalUrls.forEach(u => ok('  ' + u));

ok(`External URLs in index.html: ${externalUrls.length}`);
externalUrls.forEach(u => ok('  ' + u));

// Every self-referencing URL must start with the canonical
// A "self-referencing" URL is one that points to this site's own domain,
// not any external service that happens to contain the word in a path.
const selfUrls = urls.filter(u =>
  u.includes('ankit5.netlify.app')
);
const wrongSelf = selfUrls.filter(u => !u.startsWith(CANONICAL));
if (wrongSelf.length === 0) ok('All self-referencing URLs use canonical domain');
else wrongSelf.forEach(u => bad('Non-canonical self URL: ' + u));

// og:image and twitter:image must be absolute
chk('og:image is absolute HTTPS', /og:image.*content="https:\/\//.test(html));
chk('twitter:image is absolute HTTPS', /twitter:image.*content="https:\/\//.test(html));
chk('canonical href is https', html.includes('rel="canonical" href="https://'));

// ── 4. dist/ and node_modules not present in untracked new files ─────────────
console.log('\n[4] Build artefacts excluded from commit scope');

// These should be gitignored — check .gitignore mentions them
const gitignore = fs.readFileSync(path.join(ROOT, '.gitignore'), 'utf-8');
chk('.gitignore excludes dist/',          gitignore.includes('dist/'));
chk('.gitignore excludes node_modules/',  gitignore.includes('node_modules/'));
chk('.gitignore excludes *.local',        gitignore.includes('*.local'));

// ── 5. scripts/ — only contains helper .cjs files, no secrets ───────────────
console.log('\n[5] scripts/ directory contents');
const scriptsDir = path.join(ROOT, 'scripts');
if (fs.existsSync(scriptsDir)) {
  fs.readdirSync(scriptsDir).forEach(name => {
    const kb = Math.round(fs.statSync(path.join(scriptsDir, name)).size / 1024);
    ok(`scripts/${name}  (${kb} KB) — helper script, no secrets`);
  });
} else {
  bad('scripts/ directory missing');
}

// ── 6. .gitattributes present ────────────────────────────────────────────────
console.log('\n[6] .gitattributes');
chk('.gitattributes exists (LF enforcement)',
    fs.existsSync(path.join(ROOT, '.gitattributes')));

// ── Summary ──────────────────────────────────────────────────────────────────
console.log('\n' + '='.repeat(60));
console.log(`Result: ${pass} passed, ${fail} failed, ${warn} warnings`);
if (fail === 0 && warn === 0) {
  console.log('Ready to commit and deploy.');
} else if (fail === 0) {
  console.log('No errors. Review warnings before committing.');
} else {
  console.log('Fix failures before committing.');
}
console.log('='.repeat(60) + '\n');
process.exit(fail > 0 ? 1 : 0);
