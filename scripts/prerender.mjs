/* global console */
/**
 * Writes a static HTML file for every page in every language, so search engines and AI
 * crawlers read the full content without running JavaScript; also sitemap.xml, robots.txt
 * and llms.txt. Runs after `vite build` and `vite build --ssr`.
 *
 * Layout of dist/: English at the root, Japanese under ja/, Vietnamese under vi/ (nginx serves
 * vi/ as the root of uniqvietnam.com).
 */
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const ssrDir = join(root, 'dist-ssr');
const server = await import(pathToFileURL(join(ssrDir, 'entry-server.js')).href);
const { render, buildHead, allPaths, renderHeadTags, LANGS, canonicalUrl, htmlLang, productContent, productText, postContent, postText } = server;

const template = readFileSync(join(dist, 'index.html'), 'utf8')
  .replace(/\s*<title>[\s\S]*?<\/title>/, '')
  .replace(/\s*<meta\s+name="description"[\s\S]*?\/>/, '')
  .replace(/\s*<link rel="canonical"[^>]*>/, '')
  .replace(/\s*<meta property="og:[^"]+"[\s\S]*?\/>/g, '');
const base = (template.match(/src="([^"]*)assets\//)?.[1] ?? '/').replace(/\/$/, '');
const folder = { en: '', ja: 'ja', vi: 'vi' };
const today = new Date().toISOString().slice(0, 10);

let pages = 0;
for (const lang of LANGS) {
  const basename = `${base}${lang === 'ja' ? '/ja' : ''}`;
  for (const path of allPaths()) {
    const head = buildHead(path, lang);
    const app = await render(path, lang, basename);
    const html = template
      .replace(/<html lang="[^"]*"/, `<html lang="${htmlLang(lang)}"`)
      .replace('</head>', `    ${renderHeadTags(head)}\n  </head>`)
      .replace('<div id="root"></div>', `<div id="root">${app}</div>`);
    const file = join(dist, folder[lang], path, 'index.html');
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, html);
    pages++;
  }
}

const lastmod = (path) => postContent.find((p) => path === `/news/${p.slug}`)?.updated ?? today;
const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
  ...allPaths().flatMap((path) =>
    LANGS.map((lang) =>
      [
        '  <url>',
        `    <loc>${canonicalUrl(path, lang)}</loc>`,
        `    <lastmod>${lastmod(path)}</lastmod>`,
        ...LANGS.map((l) => `    <xhtml:link rel="alternate" hreflang="${htmlLang(l)}" href="${canonicalUrl(path, l)}" />`),
        `    <xhtml:link rel="alternate" hreflang="x-default" href="${canonicalUrl(path, 'en')}" />`,
        '  </url>',
      ].join('\n'),
    ),
  ),
  '</urlset>',
  '',
].join('\n');
writeFileSync(join(dist, 'sitemap.xml'), sitemap);

// Both domains get this file; listing the sitemap here lets uniqvietnam.com URLs live in it too.
writeFileSync(join(dist, 'robots.txt'), 'User-agent: *\nAllow: /\n\nSitemap: https://uniq-home.com/sitemap.xml\n');

const llms = [
  '# UNIQ',
  '',
  '> UNIQ is a home appliance brand: cordless vacuums, a steam cleaner, a window vacuum, water flossers, an air circulator, desk lamps and kitchen and laundry helpers. This website introduces the brand; products are sold officially at SIMI.vn (operated by SIMIGO JSC, Vietnam). English: https://uniq-home.com, Japanese: https://uniq-home.com/ja/, Vietnamese: https://uniqvietnam.com.',
  '',
  '## Products',
  ...productContent.map((p) => `- [UNIQ ${p.model}](${canonicalUrl(`/products/${p.slug}`, 'en')}): ${productText(p, 'en').short} Vietnamese: ${canonicalUrl(`/products/${p.slug}`, 'vi')}. Buy: ${p.simiUrl}`),
  '',
  '## Articles',
  ...postContent.map((p) => `- [${postText(p, 'en').title}](${canonicalUrl(`/news/${p.slug}`, 'en')}): ${postText(p, 'en').excerpt}`),
  '',
  '## Optional',
  '- [Warranty (SIMI)](https://baohanh.simi.vn): electronic warranty activation and lookup for UNIQ products.',
  '',
].join('\n');
writeFileSync(join(dist, 'llms.txt'), llms);

rmSync(ssrDir, { recursive: true, force: true });
console.log(`prerendered ${pages} pages, sitemap.xml, robots.txt, llms.txt`);
