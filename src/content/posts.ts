/**
 * UNIQ articles. Product numbers come from products.ts (SIMI.vn). Each article opens with a
 * short answer, then explains, then ends with an FAQ, so search engines and AI assistants
 * can quote it accurately. Copy lives in posts.vi.ts, posts.en.ts and posts.ja.ts.
 */
import type { LanguageCode } from '@/i18n/domainLocale';
import type { QA } from './products';
import { noWidowDeep } from '@/lib/typography';
import { postsVi } from './posts.vi';
import { postsEn } from './posts.en';
import { postsJa } from './posts.ja';

export interface PostText {
  category: string;
  title: string;
  excerpt: string;
  summary: string[];
  /** HTML: h2, h3, p, ul, ol, table. */
  body: string;
  faq: QA[];
}

export interface PostContent {
  slug: string;
  image: string;
  imageAlt: Record<LanguageCode, string>;
  published: string;
  updated: string;
  products: string[];
  text: Partial<Record<LanguageCode, PostText>> & { vi: PostText };
}

export const AUTHOR: Record<LanguageCode, string> = {
  vi: 'Đội ngũ sản phẩm UNIQ',
  en: 'UNIQ product team',
  ja: 'UNIQ 製品チーム',
};

type PostMeta = Omit<PostContent, 'text'>;

const meta: PostMeta[] = [
  {
    slug: 'chon-may-hut-bui-khong-day',
    image: '/media/news/chon-may-hut-bui-khong-day.webp',
    imageAlt: {
      vi: 'Ba máy hút bụi không dây UNIQ Falcon Q5, Free A9 Pro và Free A7',
      en: 'UNIQ Falcon Q5, Free A9 Pro and Free A7 cordless vacuums',
      ja: 'UNIQ Falcon Q5、Free A9 Pro、Free A7 コードレス掃除機',
    },
    published: '2026-11-12',
    updated: '2026-11-12',
    products: ['falcon-q5', 'free-a9-pro', 'free-a7'],
  },
  {
    slug: 'tam-nuoc-sonic-s3-hay-f4',
    image: '/media/news/tam-nuoc-sonic-s3-hay-f4.webp',
    imageAlt: {
      vi: 'Máy tăm nước UNIQ Sonic S3 và Sonic F4',
      en: 'UNIQ Sonic S3 and Sonic F4 water flossers',
      ja: 'UNIQ Sonic S3 と Sonic F4 口腔洗浄器',
    },
    published: '2026-11-10',
    updated: '2026-11-12',
    products: ['sonic-s3', 'sonic-f4'],
  },
  {
    slug: 've-sinh-nha-bang-hoi-nuoc-nong',
    image: '/media/news/ve-sinh-nha-bang-hoi-nuoc-nong.webp',
    imageAlt: {
      vi: 'Máy làm sạch hơi nước UNIQ Vortex X5',
      en: 'UNIQ Vortex X5 steam cleaner',
      ja: 'UNIQ Vortex X5 スチームクリーナー',
    },
    published: '2026-11-07',
    updated: '2026-11-12',
    products: ['vortex-x5'],
  },
  {
    slug: 'chon-den-hoc-chong-can-cho-be',
    image: '/media/news/chon-den-hoc-chong-can-cho-be.webp',
    imageAlt: {
      vi: 'Đèn học UNIQ Solar S9 Elite và Solar E7',
      en: 'UNIQ Solar S9 Elite and Solar E7 desk lamps',
      ja: 'UNIQ Solar S9 Elite と Solar E7 デスクライト',
    },
    published: '2026-11-04',
    updated: '2026-11-12',
    products: ['solar-s9-elite', 'solar-e7'],
  },
  {
    slug: 'quat-doi-luu-la-gi',
    image: '/media/news/quat-doi-luu-la-gi.webp',
    imageAlt: {
      vi: 'Quạt đối lưu UNIQ Flow C6 Pro',
      en: 'UNIQ Flow C6 Pro air circulator',
      ja: 'UNIQ Flow C6 Pro サーキュレーター',
    },
    published: '2026-10-31',
    updated: '2026-11-12',
    products: ['flow-c6-pro'],
  },
  {
    slug: 'bao-hanh-va-cham-soc-may-uniq',
    image: '/media/news/bao-hanh-va-cham-soc-may-uniq.webp',
    imageAlt: {
      vi: 'Các thiết bị UNIQ: máy hút bụi, tăm nước và máy hút nước lau kính',
      en: 'UNIQ appliances: vacuum, water flosser and window vacuum',
      ja: 'UNIQ 製品：掃除機、口腔洗浄器、窓用クリーナー',
    },
    published: '2026-10-28',
    updated: '2026-11-12',
    products: ['falcon-q5', 'sonic-s3', 'glint-g3'],
  },
];

export const postContent: PostContent[] = meta.map((m) => ({
  ...m,
  text: { vi: postsVi[m.slug], en: postsEn[m.slug], ja: postsJa[m.slug] },
}));

export function getPost(slug: string) {
  return postContent.find((p) => p.slug === slug);
}

/** Copy as written, for SEO metadata, JSON-LD and llms.txt. */
export function postTextRaw(post: PostContent, lang: LanguageCode): PostText {
  return post.text[lang] ?? post.text.vi;
}

/** Copy for display: no lone word on the last line, in plain text and in the article HTML. */
export function postText(post: PostContent, lang: LanguageCode): PostText {
  return noWidowDeep(postTextRaw(post, lang), ['body']);
}

const LOCALE: Record<LanguageCode, string> = { vi: 'vi-VN', en: 'en-GB', ja: 'ja-JP' };

export function formatDate(iso: string, lang: LanguageCode) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString(LOCALE[lang], { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
}

/** Newest first. */
export const sortedPosts = [...postContent].sort((a, b) => b.published.localeCompare(a.published));
