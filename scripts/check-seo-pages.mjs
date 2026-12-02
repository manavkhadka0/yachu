// Run after a production build: node scripts/check-seo-pages.mjs
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const root = '.next/server/app';
const site = 'https://www.yachunepal.com';
const sitemap = readFileSync(`${root}/sitemap.xml.body`, 'utf8');
const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(match => match[1]);
assert.equal(new Set(urls).size, urls.length, 'Duplicate sitemap URLs');
for (const url of urls) assert(url.startsWith(`${site}/`), `Noncanonical host: ${url}`);
for (const path of ['/info', '/price-guess']) assert(!urls.includes(site + path), `${path} is noindex`);
for (const path of ['/faq', '/order-from-abroad', '/reviews']) assert(urls.includes(site + path));
const manifest = JSON.parse(readFileSync('.next/prerender-manifest.json', 'utf8'));
const blogPaths = Object.keys(manifest.routes).filter(path => path.startsWith('/blog/'));
assert(blogPaths.length > 0);
for (const path of [...blogPaths, '/faq', '/order-from-abroad', '/reviews']) {
  const html = readFileSync(`${root}${path}.html`, 'utf8');
  assert.equal([...html.matchAll(/<h1(?:\s|>)/g)].length, 1, `${path}: H1 count`);
  assert(html.includes(`rel="canonical" href="${site}${path}"`), `${path}: canonical`);
  assert(!/<meta name="robots" content="[^"]*noindex/.test(html), `${path}: noindex`);
  assert(/<meta name="description" content="[^"]+"/.test(html), `${path}: description`);
  const schemas = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(match => JSON.parse(match[1]));
  if (path.startsWith('/blog/')) {
    assert(schemas.some(schema => schema['@type'] === 'Article'));
    assert(schemas.some(schema => schema['@type'] === 'BreadcrumbList'));
    assert(html.includes('href="/products/yachu-hair-oil"'), `${path}: product link`);
    assert(html.includes('aria-label="Related products and guides"'), `${path}: guide links`);
    assert(html.includes('<time dateTime='), `${path}: publication date`);
  }
  if (path === '/faq' || path === '/order-from-abroad') assert(schemas.some(schema => schema['@type'] === 'FAQPage'));
}
const redirects = JSON.parse(readFileSync('.next/routes-manifest.json', 'utf8')).redirects;
for (const source of ['/blog/benifits-of-using-yachu-hair-oil', '/blog/benefits-ofyachu-hair-oil', '/hair-oil-for-hair-fall', '/products/1']) {
  const redirect = redirects.find(rule => rule.source === source);
  assert.equal(redirect?.statusCode, 301, source);
  assert(urls.includes(site + redirect.destination), `Redirect target absent: ${source}`);
}
const reviews = readFileSync(`${root}/reviews.html`, 'utf8');
assert(!reviews.includes('Garima Rokaha'));
assert(!reviews.includes('Rabina Thapa Magar'));
console.log(`Passed: ${blogPaths.length} blog pages, new guides, reviews, canonical sitemap and legacy redirects.`);
