/**
 * Which language a URL is in, and the canonical address of every page.
 *
 * - uniqvietnam.com serves Vietnamese only, without a prefix: uniqvietnam.com/products/falcon-q5
 * - uniq-home.com serves English without a prefix and Japanese under /ja:
 *   uniq-home.com/products/falcon-q5, uniq-home.com/ja/products/falcon-q5
 * - Anywhere else (local preview, staging) Vietnamese is reachable under /vi.
 */
import type { LanguageCode } from './domainLocale';

export const VIETNAM_ORIGIN = 'https://uniqvietnam.com';
export const INTERNATIONAL_ORIGIN = 'https://uniq-home.com';
export const LANGS: LanguageCode[] = ['vi', 'en', 'ja'];

const HTML_LANG: Record<LanguageCode, string> = { vi: 'vi', en: 'en', ja: 'ja' };
export const OG_LOCALE: Record<LanguageCode, string> = { vi: 'vi_VN', en: 'en_US', ja: 'ja_JP' };
export const htmlLang = (lang: LanguageCode) => HTML_LANG[lang];

export interface SiteContext {
  lang: LanguageCode;
  /** Language prefix of the URL ('' or '/ja', '/vi'); becomes the router basename. */
  prefix: string;
}

const normalize = (hostname: string) => hostname.toLowerCase().replace(/^www\./, '');
export const isVietnamHost = (hostname: string) => normalize(hostname) === 'uniqvietnam.com';
const isProductionHost = (hostname: string) =>
  isVietnamHost(hostname) || normalize(hostname) === 'uniq-home.com';

/** `pathname` is relative to the app base (without import.meta.env.BASE_URL). */
export function detectSite(hostname: string, pathname: string): SiteContext {
  if (isVietnamHost(hostname)) return { lang: 'vi', prefix: '' };
  const match = pathname.match(/^\/(vi|ja)(?=\/|$)/);
  if (match) return { lang: match[1] as LanguageCode, prefix: `/${match[1]}` };
  return { lang: 'en', prefix: '' };
}

/** Removes the language prefix: '/ja/products' → '/products'. */
export function stripPrefix(pathname: string, site: SiteContext) {
  return site.prefix && pathname.startsWith(site.prefix) ? pathname.slice(site.prefix.length) || '/' : pathname;
}

/** Canonical absolute URL of a page (path without prefix) in a language. */
export function canonicalUrl(path: string, lang: LanguageCode) {
  const clean = path === '/' ? '/' : path.replace(/\/+$/, '');
  if (lang === 'vi') return `${VIETNAM_ORIGIN}${clean}`;
  if (lang === 'ja') return `${INTERNATIONAL_ORIGIN}/ja${clean === '/' ? '/' : clean}`;
  return `${INTERNATIONAL_ORIGIN}${clean}`;
}

/** Link for the language switcher: canonical URL on the real domains, a prefixed path elsewhere. */
export function languageHref(path: string, lang: LanguageCode, hostname: string, base: string) {
  if (isProductionHost(hostname)) return canonicalUrl(path, lang);
  const prefix = lang === 'en' ? '' : `/${lang}`;
  return `${base.replace(/\/$/, '')}${prefix}${path === '/' && prefix ? '/' : path}`;
}
