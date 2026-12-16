// Prepares dist/ for GitHub Pages (static hosting, no server rewrites).
//
// nginx used to send unknown paths to each surface's index.html. Pages can't, so:
// - every marketing route gets its own copy of the site's index.html (served with a 200);
// - 404.html loads the right surface for anything else (e.g. /vendor/complete/<token>),
//   keeping the URL, so the app's own router takes over;
// - CNAME and .nojekyll make Pages serve the custom domain and the files as they are.
import { copyFileSync, mkdirSync, writeFileSync, existsSync } from 'node:fs';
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
console.log(`pages: ${ROUTES.length} route copies, 404.html, CNAME ${domain}`);
