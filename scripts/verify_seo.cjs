/**
 * verify_seo.cjs
 * Static verification of all Phase 3 SEO assets.
 * Run with:  node scripts/verify_seo.cjs
 */

const fs   = require('fs');
const path = require('path');

const ROOT   = path.join(__dirname, '..');
const PUBLIC = path.join(ROOT, 'public');

let errors   = 0;
let warnings = 0;

function ok(msg)   { console.log('  \u2705  ' + msg); }
function warn(msg) { console.warn('  \u26A0\uFE0F  ' + msg); warnings++; }
function fail(msg) { console.error('  \u274C  ' + msg); errors++; }

function fileExists(rel) {
  const full = path.join(ROOT, rel);
  if (fs.existsSync(full)) {
    const kb = Math.round(fs.statSync(full).size / 1024);
    ok(`${rel}  (${kb} KB)`);
    return full;
  }
  fail(`MISSING: ${rel}`);
  return null;
}

// ── 1. Required files ────────────────────────────────────────────────────────
console.log('\n[1] Required files');
fileExists('index.html');
fileExists('public/robots.txt');
fileExists('public/sitemap.xml');
fileExists('public/favicon.svg');
fileExists('public/favicon.ico');
fileExists('public/og-image.webp');
fileExists('public/profile-420.webp');
fileExists('public/Ankit_Resume.pdf');

// ── 2. index.html — meta tags ────────────────────────────────────────────────
console.log('\n[2] index.html — meta tags');
const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf-8');

const checks = [
  ['<title>',                           /<title>[^<]+<\/title>/],
  ['meta description',                  /<meta name="description"/],
  ['meta author',                       /<meta name="author"/],
  ['meta robots',                       /<meta name="robots"/],
  ['meta keywords',                     /<meta name="keywords"/],
  ['canonical link',                    /<link rel="canonical"/],
  ['og:type',                           /property="og:type"/],
  ['og:title',                          /property="og:title"/],
  ['og:description',                    /property="og:description"/],
  ['og:url',                            /property="og:url"/],
  ['og:image (absolute)',               /og:image.*https:\/\/ankit5\.netlify\.app\/og-image\.webp/],
  ['og:image:width',                    /property="og:image:width"/],
  ['og:image:height',                   /property="og:image:height"/],
  ['og:image:alt',                      /property="og:image:alt"/],
  ['og:site_name',                      /property="og:site_name"/],
  ['og:locale',                         /property="og:locale"/],
  ['twitter:card summary_large_image',  /twitter:card.*summary_large_image/],
  ['twitter:site',                      /twitter:site/],
  ['twitter:creator',                   /twitter:creator/],
  ['twitter:title',                     /twitter:title/],
  ['twitter:description',               /twitter:description/],
  ['twitter:image (absolute)',          /twitter:image.*https:\/\/ankit5\.netlify\.app\/og-image\.webp/],
  ['twitter:image:alt',                 /twitter:image:alt/],
  ['JSON-LD script tag',                /<script type="application\/ld\+json">/],
  ['favicon SVG link',                  /favicon\.svg.*svg\+xml/],
  ['favicon ICO link',                  /favicon\.ico/],
  ['apple-touch-icon',                  /apple-touch-icon/],
];

checks.forEach(([label, pattern]) => {
  if (pattern.test(html)) ok(label);
  else fail(`MISSING: ${label}`);
});

// ── 3. JSON-LD syntax and content ────────────────────────────────────────────
console.log('\n[3] JSON-LD structured data');
const ldMatch = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
if (!ldMatch) {
  fail('No JSON-LD block found in index.html');
} else {
  let parsed;
  try {
    parsed = JSON.parse(ldMatch[1]);
    ok('JSON-LD parses without errors');
  } catch (e) {
    fail('JSON-LD PARSE ERROR: ' + e.message);
    parsed = null;
  }

  if (parsed) {
    const graph = parsed['@graph'] || [];
    ok('@graph array present, length: ' + graph.length);

    const person = graph.find(n => n['@type'] === 'Person');
    const site   = graph.find(n => n['@type'] === 'WebSite');
    const page   = graph.find(n => n['@type'] === 'ProfilePage');

    if (person) {
      ok('Person schema present');
      if (person.name)        ok('  Person.name: ' + person.name);
      else                    fail('  Person.name missing');
      if (person.jobTitle)    ok('  Person.jobTitle: ' + person.jobTitle);
      else                    fail('  Person.jobTitle missing');
      if (person.url)         ok('  Person.url: ' + person.url);
      else                    fail('  Person.url missing');

      // Current student: must use affiliation, not alumniOf
      if (person.affiliation) {
        ok('  Person.affiliation (current student): ' + (person.affiliation.name || '(set)'));
      } else {
        fail('  Person.affiliation missing — required for current educational enrollment');
      }
      if (person.alumniOf) {
        warn('  Person.alumniOf present — should be affiliation for a current student, not alumniOf');
      }

      if (Array.isArray(person.sameAs) && person.sameAs.length >= 2) {
        ok('  Person.sameAs (' + person.sameAs.length + ' profiles):');
        person.sameAs.forEach(u => ok('    ' + u));
        // Verify expected profiles are present
        const expected = ['github.com/itsankit52', 'linkedin.com/in/ankit-thakur'];
        expected.forEach(exp => {
          if (person.sameAs.some(u => u.includes(exp))) ok('    confirmed: ' + exp);
          else warn('    expected profile not found in sameAs: ' + exp);
        });
      } else {
        fail('  Person.sameAs missing or fewer than 2 entries');
      }

      if (Array.isArray(person.knowsAbout) && person.knowsAbout.length > 0)
        ok('  Person.knowsAbout: ' + person.knowsAbout.length + ' topics');
      else
        warn('  Person.knowsAbout missing');

      // Check no fabricated fields
      const forbidden = ['award', 'rating', 'worksFor', 'hasOccupation', 'memberOf',
                         'numberOfEmployees', 'foundingDate'];
      forbidden.forEach(field => {
        if (person[field] !== undefined)
          warn('  Unexpected field Person.' + field + ' — verify this is intentional');
      });

    } else {
      fail('Person schema NOT found in @graph');
    }

    if (site) {
      ok('WebSite schema present');
      if (site.url) ok('  WebSite.url: ' + site.url);
      else          fail('  WebSite.url missing');
      if (site.author) ok('  WebSite.author linked to Person via @id');
      else             warn('  WebSite.author not linked');
    } else {
      fail('WebSite schema NOT found in @graph');
    }

    if (page) {
      ok('ProfilePage schema present');
      if (page.mainEntity) ok('  ProfilePage.mainEntity linked to Person');
      else                 warn('  ProfilePage.mainEntity not linked');
      if (page.about)      ok('  ProfilePage.about linked');
      if (page.isPartOf)   ok('  ProfilePage.isPartOf linked to WebSite');
    } else {
      fail('ProfilePage schema NOT found in @graph');
    }

    // No duplicate @type entries
    const types = graph.map(n => n['@type']);
    const dupes = types.filter((t, i) => types.indexOf(t) !== i);
    if (dupes.length === 0) ok('No duplicate @type entries in @graph');
    else warn('Duplicate @type entries: ' + dupes.join(', '));

    // All URLs use canonical domain
    const allUrls = [];
    graph.forEach(n => { if (n.url) allUrls.push(n.url); });
    const wrongUrls = allUrls.filter(u => !u.startsWith('https://ankit5.netlify.app/'));
    if (wrongUrls.length === 0) ok('All schema URLs use canonical domain');
    else fail('Non-canonical URL(s) in schema: ' + wrongUrls.join(', '));
  }
}

// ── 4. robots.txt ────────────────────────────────────────────────────────────
console.log('\n[4] robots.txt');
const robotsPath = path.join(PUBLIC, 'robots.txt');
if (fs.existsSync(robotsPath)) {
  const robots = fs.readFileSync(robotsPath, 'utf-8');
  if (/User-agent:\s*\*/i.test(robots))                  ok('User-agent: * present');
  else                                                    fail('User-agent: * missing');
  if (/Allow:\s*\//i.test(robots))                       ok('Allow: / present');
  else                                                    warn('Allow: / not explicitly set');
  if (/Sitemap:\s*https:\/\//i.test(robots))             ok('Sitemap directive with absolute HTTPS URL');
  else                                                    fail('Sitemap directive missing or not absolute');
  if (/ankit5\.netlify\.app\/sitemap\.xml/.test(robots)) ok('Sitemap URL matches canonical domain');
  else                                                    fail('Sitemap URL does not match canonical domain');
  if (/Disallow:\s*$/m.test(robots) || !(/^Disallow:/m.test(robots)))
                                                          ok('No Disallow rules — full site is indexable');
} else {
  fail('robots.txt not found');
}

// ── 5. sitemap.xml ───────────────────────────────────────────────────────────
console.log('\n[5] sitemap.xml');
const sitemapPath = path.join(PUBLIC, 'sitemap.xml');
if (fs.existsSync(sitemapPath)) {
  const sitemap = fs.readFileSync(sitemapPath, 'utf-8');

  if (/<\?xml/.test(sitemap))                               ok('XML declaration present');
  else                                                      fail('XML declaration missing');
  if (/sitemaps\.org\/schemas\/sitemap/.test(sitemap))      ok('Correct sitemap namespace');
  else                                                      fail('Sitemap namespace missing or incorrect');

  // Extract all <loc> values and check them
  const locs = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1]);
  ok('Total <loc> entries: ' + locs.length);
  locs.forEach(loc => {
    if (!loc.startsWith('https://ankit5.netlify.app/'))
      fail('<loc> not using canonical domain: ' + loc);
    else
      ok('  ' + loc);
    if (loc.includes('#'))
      fail('  Fragment URL in <loc> — Google does not index fragments: ' + loc);
  });

  // Image sitemap entries
  const imgLocs = [...sitemap.matchAll(/<image:loc>(.*?)<\/image:loc>/g)].map(m => m[1]);
  ok('Image sitemap entries: ' + imgLocs.length);
  imgLocs.forEach(il => {
    // Check image file actually exists in public/
    const filename = il.replace('https://ankit5.netlify.app/', '');
    const localPath = path.join(PUBLIC, filename);
    if (fs.existsSync(localPath)) ok('  image exists locally: ' + filename);
    else                          fail('  image NOT found locally: ' + filename + ' — remove from sitemap');
  });

  // lastmod — must be a valid ISO date and not in the future relative to current date
  const lastmodMatch = sitemap.match(/<lastmod>(.*?)<\/lastmod>/);
  if (lastmodMatch) {
    const lm = lastmodMatch[1].trim();
    const lmDate = new Date(lm);
    const now    = new Date();
    if (isNaN(lmDate.getTime()))   fail('<lastmod> is not a valid date: ' + lm);
    else if (lmDate > now)         warn('<lastmod> is in the future: ' + lm + ' — set to today or earlier');
    else                           ok('<lastmod> is valid: ' + lm);
  } else {
    warn('<lastmod> missing');
  }

  if (/changefreq/.test(sitemap)) ok('<changefreq> present');
  if (/priority/.test(sitemap))   ok('<priority> present');
} else {
  fail('sitemap.xml not found');
}

// ── 6. OG image ─────────────────────────────────────────────────────────────
console.log('\n[6] OG image');
const ogPath = path.join(PUBLIC, 'og-image.webp');
if (fs.existsSync(ogPath)) {
  const kb = Math.round(fs.statSync(ogPath).size / 1024);
  if (kb <= 300) ok('og-image.webp size: ' + kb + ' KB (under 300 KB ✓)');
  else           warn('og-image.webp is ' + kb + ' KB — recommended under 300 KB');
} else {
  fail('og-image.webp not found in public/');
}

// ── 7. netlify.toml ──────────────────────────────────────────────────────────
console.log('\n[7] netlify.toml');
const tomlPath = path.join(ROOT, 'netlify.toml');
if (fs.existsSync(tomlPath)) {
  const toml = fs.readFileSync(tomlPath, 'utf-8');
  if (/for = "\/robots\.txt"/.test(toml))    ok('robots.txt header rule present');
  else                                        warn('No explicit header rule for robots.txt');
  if (/for = "\/sitemap\.xml"/.test(toml))   ok('sitemap.xml header rule present');
  else                                        warn('No explicit header rule for sitemap.xml');
  if (/for = "\/og-image\.webp"/.test(toml)) ok('og-image.webp header rule present');
  else                                        warn('No explicit header rule for og-image.webp');
  // CORS on og-image should NOT be present (social crawlers don't need it)
  if (/Access-Control-Allow-Origin/.test(toml))
    warn('Access-Control-Allow-Origin found — social crawlers do not use CORS; consider removing');
  else
    ok('No unnecessary CORS header on og-image (correct)');
  if (/Content-Type.*text\/plain/.test(toml))        ok('robots.txt Content-Type set to text/plain');
  if (/Content-Type.*application\/xml/.test(toml))   ok('sitemap.xml Content-Type set to application/xml');
  if (/Strict-Transport-Security/.test(toml))        ok('HSTS header present');
  if (/X-Content-Type-Options/.test(toml))           ok('X-Content-Type-Options header present');
  if (/X-Frame-Options/.test(toml))                  ok('X-Frame-Options header present');
  if (/Content-Security-Policy/.test(toml))          ok('CSP header present');
} else {
  fail('netlify.toml not found');
}

// ── Summary ───────────────────────────────────────────────────────────────────
console.log('\n' + '\u2500'.repeat(60));
console.log('Result: ' + errors + ' error(s), ' + warnings + ' warning(s)');
if (errors === 0 && warnings === 0) {
  console.log('All checks passed.');
} else if (errors === 0) {
  console.log('No errors. Review warnings above.');
} else {
  console.log('Fix errors before deploying.');
}
console.log('\u2500'.repeat(60) + '\n');
process.exit(errors > 0 ? 1 : 0);
