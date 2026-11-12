import { OG_LOCALE } from '@/i18n/site';
import type { HeadData } from './head';

const esc = (v: string) => v.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** The <head> tags of a page as HTML, for the prerendered files. */
export function renderHeadTags(head: HeadData) {
  const tags = [
    `<title>${esc(head.title)}</title>`,
    `<meta name="description" content="${esc(head.description)}" />`,
    `<link rel="canonical" href="${head.canonical}" />`,
    ...head.alternates.map((a) => `<link rel="alternate" hreflang="${a.hreflang}" href="${a.href}" />`),
    `<meta property="og:type" content="${head.type}" />`,
    `<meta property="og:site_name" content="UNIQ" />`,
    `<meta property="og:locale" content="${OG_LOCALE[head.lang]}" />`,
    `<meta property="og:title" content="${esc(head.title)}" />`,
    `<meta property="og:description" content="${esc(head.description)}" />`,
    `<meta property="og:url" content="${head.canonical}" />`,
    `<meta property="og:image" content="${head.image}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
  ];
  if (!head.found) tags.push('<meta name="robots" content="noindex" />');
  if (head.jsonLd.length) {
    tags.push(`<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': head.jsonLd }).replace(/</g, '\\u003c')}</script>`);
  }
  return tags.join('\n    ');
}
