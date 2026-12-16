// Prepares dist/ for GitHub Pages (static hosting, no server rewrites).
//
// nginx used to send unknown paths to each surface's index.html. Pages can't, so:
// - every marketing route gets its own copy of the site's index.html (served with a 200);
// - 404.html loads the right surface for anything else (e.g. /vendor/complete/<token>),
//   keeping the URL, so the app's own router takes over;
// - CNAME and .nojekyll make Pages serve the custom domain and the files as they are.
import { copyFileSync, mkdirSync, writeFileSync, existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const dist = new URL('../dist/', import.meta.url).pathname;
const domain = process.env.PAGES_DOMAIN || 'wheez.co';

// Client-side routes of the marketing site (src/apps/website/logic.js ROUTES and LEGAL).
const ROUTES = [
  'how-it-works', 'sell', 'sell/apply', 'riders', 'riders/apply', 'status', 'about', 'faq', 'contact',
  'legal', 'legal/terms', 'legal/privacy', 'legal/refunds', 'legal/vendor-terms', 'legal/rider-terms',
];
for (const r of ROUTES) {
  mkdirSync(join(dist, r), { recursive: true });
  copyFileSync(join(dist, 'index.html'), join(dist, r, 'index.html'));
}

// SEO: each route's own title, description and canonical, baked into its copy of index.html
// (crawlers and link previews read the HTML before any script runs). Keep titles in step with
// TITLES in src/apps/website/logic.js.
const SITE = `https://${domain}`;
// Titles and descriptions come from the same file the app uses for in-app navigation.
const { PAGE_SEO, LEGAL_SEO } = await import('../src/apps/website/seo.js');
const PAGES = Object.fromEntries([
  ...Object.values(PAGE_SEO).map((v) => [v.path.replace(/^\/|\/$/g, ''), [v.title, v.desc, v.noindex]]),
  ['legal', [LEGAL_SEO['Terms of Service'].title, LEGAL_SEO['Terms of Service'].desc]],
  ...Object.values(LEGAL_SEO).map((v) => [`legal/${v.slug}`, [v.title, v.desc]]),
]);
const esc = (t) => t.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const base = readFileSync(join(dist, 'index.html'), 'utf8');
for (const [route, [title, desc, noindex]] of Object.entries(PAGES)) {
  const url = `${SITE}/${route ? route + '/' : ''}`;
  let html = base
    .replace(/<title>[^<]*<\/title>/, `<title>${esc(title)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*/, `$1${esc(desc)}`)
    .replace(/(<meta property="og:title" content=")[^"]*/, `$1${esc(title)}`)
    .replace(/(<meta property="og:description" content=")[^"]*/, `$1${esc(desc)}`)
    .replace(/(<meta name="twitter:title" content=")[^"]*/, `$1${esc(title)}`)
    .replace(/(<meta name="twitter:description" content=")[^"]*/, `$1${esc(desc)}`)
    .replace(/(<meta property="og:url" content=")[^"]*/, `$1${url}`)
    .replace(/(<link rel="canonical" href=")[^"]*/, `$1${url}`);
  if (noindex) html = html.replace('<head>', '<head>\n    <meta name="robots" content="noindex" />');
  writeFileSync(join(dist, route, 'index.html'), html);
}

// sitemap.xml: every indexable marketing route plus the waitlist.
const today = new Date().toISOString().slice(0, 10);
const urls = [...Object.entries(PAGES).filter(([r, v]) => !v[2] && r !== 'legal').map(([r]) => `${SITE}/${r ? r + '/' : ''}`), `${SITE}/waitlist/`];
writeFileSync(
  join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    urls.map((u) => `  <url><loc>${u}</loc><lastmod>${today}</lastmod></url>`).join('\n') +
    `\n</urlset>\n`,
);

// Any other path: send the browser to the surface that owns it, carrying the path in ?__p=.
// The site's index.html puts the path back (history.replaceState) before the app starts,
// so its router sees the real URL. The apps don't route on the path, so they just open.
const notFound = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><title>Wheez</title><meta name="robots" content="noindex">
<script>
(function () {
  var p = location.pathname;
  var base = /^\\/vendor\\/complete\\//.test(p) ? '/'
    : /^\\/app(\\/|$)/.test(p) ? '/app/'
    : /^\\/vendor(\\/|$)/.test(p) ? '/vendor/'
    : /^\\/admin(\\/|$)/.test(p) ? '/admin/'
    : /^\\/waitlist(\\/|$)/.test(p) ? '/waitlist/'
    : '/';
  location.replace(base === '/' ? '/?__p=' + encodeURIComponent(p + location.search + location.hash) : base + location.search);
})();
</script></head><body></body></html>
`;
writeFileSync(join(dist, '404.html'), notFound);
writeFileSync(join(dist, 'CNAME'), domain + '\n');
writeFileSync(join(dist, '.nojekyll'), '');
if (!existsSync(join(dist, 'waitlist', 'index.html'))) throw new Error('waitlist page missing from the build');
console.log(`pages: ${ROUTES.length} route copies, ${Object.keys(PAGES).length} with own meta, sitemap ${urls.length} urls, 404.html, CNAME ${domain}`);
