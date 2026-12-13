/**
 * verify_branding.cjs
 * Confirms all branding / identity changes are correct and nothing was broken.
 * Run with:  node scripts/verify_branding.cjs
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
let pass = 0, fail = 0;

function ok(label)   { console.log('  OK   ' + label); pass++; }
function bad(label)  { console.error(' FAIL  ' + label); fail++; }
function check(label, result) { result ? ok(label) : bad(label); }

// ── index.html ────────────────────────────────────────────────────────────────
const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf-8');

console.log('\n[index.html]');
check('title = "Ankit Thakur | Full Stack Developer"',
      html.includes('<title>Ankit Thakur | Full Stack Developer</title>'));
check('no "AI Engineer" in title',
      !html.includes('AI Engineer</title>'));
check('meta description starts with "Ankit Thakur is a Full Stack Developer"',
      html.includes('Ankit Thakur is a Full Stack Developer building modern web'));
check('meta description does not contain "CSE student"',
      !html.includes('CSE student'));
check('meta description does not lead with pursuing B.Tech',
      !html.includes('Currently pursuing B.Tech'));
check('og:title = "Ankit Thakur | Full Stack Developer"',
      html.includes('"Ankit Thakur | Full Stack Developer"'));
check('og:description leads with Full Stack Developer',
      html.includes('Full Stack Developer building modern web applications'));
check('og:image:alt updated',
      html.includes('Ankit Thakur \u2014 Full Stack Developer"'));
check('twitter:title correct',
      html.includes('twitter:title') && html.includes('"Ankit Thakur | Full Stack Developer"'));
check('twitter:image:alt updated',
      html.includes('Ankit Thakur \u2014 Full Stack Developer"'));
check('ProfilePage.name updated',
      html.includes('"Ankit Thakur | Full Stack Developer"'));
check('Person.jobTitle = "Full Stack Developer"',
      html.includes('"jobTitle": "Full Stack Developer"'));
check('Person.description leads with Full Stack Developer',
      html.includes('"Full Stack Developer building modern web applications'));
check('WebSite.description updated',
      html.includes('"Official portfolio of Ankit Thakur, Full Stack Developer."'));
check('JSON-LD parses cleanly', (() => {
  try {
    const m = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
    JSON.parse(m[1]);
    return true;
  } catch (e) { return false; }
})());
check('canonical URL intact',
      html.includes('<link rel="canonical" href="https://ankit5.netlify.app/"'));
check('og:image URL intact',
      html.includes('https://ankit5.netlify.app/og-image.webp'));
check('favicon links intact',
      html.includes('/favicon.svg') && html.includes('/favicon.ico'));

// ── Hero.jsx ──────────────────────────────────────────────────────────────────
const hero = fs.readFileSync(path.join(ROOT, 'src/sections/Hero.jsx'), 'utf-8');

console.log('\n[Hero.jsx]');
check('description leads with "I build full-stack web applications"',
      hero.includes('I build full-stack web applications'));
check('description names DocuMind',   hero.includes('DocuMind'));
check('description names AcadIn',     hero.includes('AcadIn'));
check('description names Orbit.ai',   hero.includes('Orbit.ai'));
check('no "pursuing B.Tech" in hero description',
      !hero.includes('pursuing B.Tech'));
check('no "CSE student" in hero',
      !hero.includes('CSE student'));
check('H1 still contains "Ankit Thakur"',
      hero.includes('Ankit Thakur'));
check('typewriter component unchanged',
      hero.includes('TypedRole'));
check('CTA buttons unchanged',
      hero.includes('View Projects') && hero.includes('Resume'));

// ── portfolioData.js ──────────────────────────────────────────────────────────
const data = fs.readFileSync(path.join(ROOT, 'src/data/portfolioData.js'), 'utf-8');

console.log('\n[portfolioData.js]');
check('meta.title = "Ankit Thakur | Full Stack Developer"',
      data.includes("'Ankit Thakur | Full Stack Developer'"));
check('meta.description leads with "Full Stack Developer building"',
      data.includes('Full Stack Developer building modern web'));
check('meta.description contains no "CSE student"',
      !data.includes('CSE student'));
check('education data untouched (B.Tech entry present)',
      data.includes('B.Tech in Computer Science'));
check('DocuMind project data untouched',
      data.includes("id: 'documind'"));
check('AcadIn project data untouched',
      data.includes("id: 'acadin'"));
check('social URLs untouched',
      data.includes('https://github.com/itsankit52') &&
      data.includes('https://www.linkedin.com/in/ankit-thakur-b75783310'));

// ── About.jsx ─────────────────────────────────────────────────────────────────
const about = fs.readFileSync(path.join(ROOT, 'src/sections/About.jsx'), 'utf-8');

console.log('\n[About.jsx]');
check('opening sentence leads with "Full Stack Developer"',
      about.includes('I&rsquo;m a Full Stack Developer'));
check('no longer leads with "Computer Science student at VVIT"',
      !about.includes('Computer Science student at VVIT'));
check('education fact row still shows "B.Tech CSE, VVIT Purnea"',
      about.includes('B.Tech CSE, VVIT Purnea'));
check('DocuMind still named in fourth paragraph',
      about.includes('DocuMind'));
check('section structure intact (about-section id)',
      about.includes('id="about"'));
check('profile image unchanged',
      about.includes('profile-280.webp'));

// ── Summary ───────────────────────────────────────────────────────────────────
console.log('\n' + '-'.repeat(55));
console.log('Result: ' + pass + ' passed, ' + fail + ' failed');
if (fail === 0) console.log('All checks passed.');
else            console.log('Fix failures before committing.');
console.log('-'.repeat(55) + '\n');
process.exit(fail > 0 ? 1 : 0);
