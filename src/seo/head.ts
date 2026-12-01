/**
 * Title, description, canonical/hreflang and JSON-LD of every page in every language.
 * Shared by the prerender script (static HTML) and <DocumentHead> in the browser.
 */
import type { LanguageCode } from '@/i18n/domainLocale';
import { canonicalUrl, htmlLang, INTERNATIONAL_ORIGIN, LANGS } from '@/i18n/site';
import { siteConfig } from '@/config/site';
import { categories, getProduct, productContent, productTextRaw as productText } from '@/content/products';
import { AUTHOR, getPost, postContent, postTextRaw as postText, sortedPosts } from '@/content/posts';
import vi from '@/i18n/locales/vi/translation.json';
import en from '@/i18n/locales/en/translation.json';
import ja from '@/i18n/locales/ja/translation.json';

const STRINGS = { vi, en, ja };
const BRAND = 'UNIQ';
const LOGO = 'https://pmcewuonkfurdnkzptsg.supabase.co/storage/v1/object/public/images/UNIQ_OPTIMIZED/uniq-logo---circle-with-color.webp';

export interface HeadData {
  lang: LanguageCode;
  title: string;
  description: string;
  canonical: string;
  alternates: { hreflang: string; href: string }[];
  image: string;
  type: 'website' | 'article';
  jsonLd: object[];
  found: boolean;
}

const HOME: Record<LanguageCode, { title: string; description: string }> = {
  vi: {
    title: 'UNIQ – Thiết bị gia dụng thông minh cho ngôi nhà hiện đại',
    description:
      'UNIQ là thương hiệu thiết bị gia dụng: máy hút bụi không dây Falcon Q5, Free A9 Pro, Free A7, máy làm sạch hơi nước Vortex X5, tăm nước Sonic S3, Sonic F4, quạt đối lưu Flow C6 Pro, đèn học Solar. Mua chính hãng tại SIMI.vn.',
  },
  en: {
    title: 'UNIQ – Smart home appliances for modern living',
    description:
      'UNIQ makes home appliances: the Falcon Q5, Free A9 Pro and Free A7 cordless vacuums, the Vortex X5 steam cleaner, Sonic S3 and Sonic F4 water flossers, the Flow C6 Pro air circulator and Solar desk lamps. Sold officially at SIMI.vn.',
  },
  ja: {
    title: 'UNIQ – 現代の暮らしのためのスマート家電',
    description:
      'UNIQは家電ブランドです。コードレス掃除機Falcon Q5・Free A9 Pro・Free A7、スチームクリーナーVortex X5、口腔洗浄器Sonic S3・Sonic F4、サーキュレーターFlow C6 Pro、デスクライトSolarを展開。正規販売はSIMI.vnです。',
  },
};

const organization = {
  '@type': 'Organization',
  '@id': `${INTERNATIONAL_ORIGIN}/#organization`,
  name: BRAND,
  url: INTERNATIONAL_ORIGIN,
  sameAs: ['https://uniqvietnam.com', ...Object.values(siteConfig.socialLinks)],
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'customer service',
    telephone: '+84849427333',
    email: siteConfig.contact.email,
    areaServed: 'VN',
    availableLanguage: ['Vietnamese'],
  },
  logo: LOGO,
  description: HOME.en.description,
  parentOrganization: { '@type': 'Organization', name: siteConfig.legalEntity.name, taxID: siteConfig.legalEntity.taxId },
};

const breadcrumb = (lang: LanguageCode, items: { name: string; path: string }[]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, i) => ({ '@type': 'ListItem', position: i + 1, name: item.name, item: canonicalUrl(item.path, lang) })),
});

const faqPage = (faq: { q: string; a: string }[]) => ({
  '@type': 'FAQPage',
  mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
});

const stripTags = (html: string) => html.replace(/<[^>]+>/g, '');
const absolute = (src: string) => (src.startsWith('http') ? src : `${INTERNATIONAL_ORIGIN}${src}`);

/** Every page path (without language prefix). */
export function allPaths() {
  return ['/', '/products', ...productContent.map((p) => `/products/${p.slug}`), '/news', ...postContent.map((p) => `/news/${p.slug}`)];
}

export function buildHead(rawPath: string, lang: LanguageCode): HeadData {
  const path = rawPath === '/' ? '/' : rawPath.replace(/\/+$/, '');
  const s = STRINGS[lang].pages;
  const alternates = [
    ...LANGS.map((l) => ({ hreflang: htmlLang(l), href: canonicalUrl(path, l) })),
    { hreflang: 'x-default', href: canonicalUrl(path, 'en') },
  ];
  const base = { lang, canonical: canonicalUrl(path, lang), alternates, found: true };
  const home = { name: BRAND, path: '/' };
  const productMatch = path.match(/^\/products\/([^/]+)$/);
  const postMatch = path.match(/^\/news\/([^/]+)$/);

  if (path === '/') {
    return {
      ...base,
      ...HOME[lang],
      image: absolute(productContent[0].cutouts[0]),
      type: 'website',
      jsonLd: [
        organization,
        { '@type': 'WebSite', name: BRAND, url: canonicalUrl('/', lang), inLanguage: htmlLang(lang), publisher: { '@id': organization['@id'] } },
      ],
    };
  }

  if (path === '/products') {
    return {
      ...base,
      title: `${s.productsTitle1} ${s.productsTitle2} | ${BRAND}`,
      description: s.productsIntro,
      image: absolute(productContent[0].cutouts[0]),
      type: 'website',
      jsonLd: [
        {
          '@type': 'ItemList',
          name: s.products,
          itemListElement: productContent.map((p, i) => ({ '@type': 'ListItem', position: i + 1, url: canonicalUrl(`/products/${p.slug}`, lang), name: productText(p, lang).name })),
        },
        breadcrumb(lang, [home, { name: s.products, path }]),
      ],
    };
  }

  if (productMatch) {
    const product = getProduct(productMatch[1]);
    if (product) {
      const text = productText(product, lang);
      return {
        ...base,
        title: `${text.name} | ${BRAND}`,
        description: `${text.short} ${text.desc}`.slice(0, 300),
        image: absolute(product.cutouts[0]),
        type: 'website',
        jsonLd: [
          {
            '@type': 'Product',
            name: text.name,
            description: text.desc,
            image: product.cutouts.map(absolute),
            brand: { '@type': 'Brand', name: BRAND },
            model: product.model,
            category: categories[product.category][lang],
            url: canonicalUrl(path, lang),
            additionalProperty: text.specs.map(([name, value]) => ({ '@type': 'PropertyValue', name, value })),
            subjectOf: product.video
              ? { '@type': 'VideoObject', name: s.video, embedUrl: `https://www.youtube.com/embed/${product.video}`, thumbnailUrl: `https://i.ytimg.com/vi/${product.video}/hqdefault.jpg` }
              : undefined,
            isRelatedTo: { '@type': 'WebPage', name: 'SIMI.vn', url: product.simiUrl },
          },
          faqPage(text.faq),
          breadcrumb(lang, [home, { name: s.products, path: '/products' }, { name: text.name, path }]),
        ],
      };
    }
  }

  if (path === '/news') {
    return {
      ...base,
      title: `${s.newsTitle1} ${s.newsTitle2} | ${BRAND}`,
      description: s.newsIntro,
      image: absolute(sortedPosts[0]?.image ?? productContent[0].cutouts[0]),
      type: 'website',
      jsonLd: [
        {
          '@type': 'Blog',
          name: `${BRAND} ${s.news}`,
          url: canonicalUrl(path, lang),
          inLanguage: htmlLang(lang),
          publisher: organization,
          blogPost: sortedPosts.map((p) => ({ '@type': 'BlogPosting', headline: postText(p, lang).title, url: canonicalUrl(`/news/${p.slug}`, lang), datePublished: p.published })),
        },
        breadcrumb(lang, [home, { name: s.news, path }]),
      ],
    };
  }

  if (postMatch) {
    const post = getPost(postMatch[1]);
    if (post) {
      const text = postText(post, lang);
      return {
        ...base,
        title: `${text.title} | ${BRAND}`,
        description: text.excerpt,
        image: absolute(post.image),
        type: 'article',
        jsonLd: [
          {
            '@type': 'BlogPosting',
            headline: text.title,
            description: text.excerpt,
            abstract: text.summary.map(stripTags).join(' '),
            image: absolute(post.image),
            datePublished: post.published,
            dateModified: post.updated,
            inLanguage: htmlLang(lang),
            author: { '@type': 'Organization', name: AUTHOR[lang], url: INTERNATIONAL_ORIGIN },
            publisher: organization,
            mainEntityOfPage: canonicalUrl(path, lang),
            about: post.products.map((slug) => {
              const p = getProduct(slug);
              return { '@type': 'Product', name: p ? productText(p, lang).name : slug, url: canonicalUrl(`/products/${slug}`, lang) };
            }),
          },
          faqPage(text.faq),
          breadcrumb(lang, [home, { name: s.news, path: '/news' }, { name: text.title, path }]),
        ],
      };
    }
  }

  return { ...base, ...HOME[lang], title: `${s.notFound} | ${BRAND}`, image: absolute(productContent[0].cutouts[0]), type: 'website', jsonLd: [], found: false };
}
