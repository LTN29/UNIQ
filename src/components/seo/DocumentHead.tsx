import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useLocation } from 'react-router-dom';
import { isLanguageCode } from '@/i18n/domainLocale';
import { htmlLang, OG_LOCALE } from '@/i18n/site';
import { buildHead } from '@/seo/head';

function setMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

/** Keeps the document head in sync with the page while navigating in the browser. */
export function DocumentHead() {
  const { pathname } = useLocation();
  const { i18n } = useTranslation();
  const lang = isLanguageCode(i18n.language) ? i18n.language : 'en';

  useEffect(() => {
    const head = buildHead(pathname, lang);
    document.documentElement.lang = htmlLang(lang);
    document.title = head.title;
    setMeta('name', 'description', head.description);
    setMeta('property', 'og:type', head.type);
    setMeta('property', 'og:site_name', 'UNIQ');
    setMeta('property', 'og:locale', OG_LOCALE[lang]);
    setMeta('property', 'og:title', head.title);
    setMeta('property', 'og:description', head.description);
    setMeta('property', 'og:url', head.canonical);
    setMeta('property', 'og:image', head.image);

    document.head
      .querySelectorAll('link[rel="canonical"], link[rel="alternate"][hreflang], script[type="application/ld+json"]')
      .forEach((el) => el.remove());
    const canonical = document.createElement('link');
    canonical.rel = 'canonical';
    canonical.href = head.canonical;
    document.head.appendChild(canonical);
    head.alternates.forEach((a) => {
      const link = document.createElement('link');
      link.rel = 'alternate';
      link.hreflang = a.hreflang;
      link.href = a.href;
      document.head.appendChild(link);
    });
    if (head.jsonLd.length) {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.text = JSON.stringify({ '@context': 'https://schema.org', '@graph': head.jsonLd });
      document.head.appendChild(script);
    }
  }, [pathname, lang]);

  return null;
}
