import { useTranslation } from 'react-i18next';
import { SiteLink } from '@/components/ui/SiteLink';
import { formatDate, postText, type PostContent } from '@/content/posts';
import { isLanguageCode, type LanguageCode } from '@/i18n/domainLocale';
import { cn } from '@/lib/cn';

/** Article card in the style of the home page news section. */
export function NewsCard({ post, large }: { post: PostContent; large?: boolean }) {
  const { i18n } = useTranslation();
  const lang: LanguageCode = isLanguageCode(i18n.language) ? i18n.language : 'en';
  const text = postText(post, lang);

  return (
    <SiteLink
      href={`/news/${post.slug}`}
      className={cn('group flex flex-col', large ? 'md:col-span-2 lg:col-span-2' : '')}
    >
      <div className="news-thumb-mask relative overflow-hidden mb-6 bg-surface">
        <div
          className={cn(
            'w-full transition-transform duration-700 ease-out group-hover:scale-105',
            large ? 'aspect-[16/9] md:aspect-[2/1]' : 'aspect-[4/3]',
          )}
        >
          <img src={post.image} alt={post.imageAlt[lang] ?? post.imageAlt.vi} loading="lazy" decoding="async" className="w-full h-full object-cover" />
        </div>
      </div>
      <div className="flex items-center gap-3 mb-4">
        <span className="text-xs font-bold uppercase tracking-widest text-brand-red">{text.category}</span>
        <span className="w-1 h-1 rounded-full bg-silver" />
        <time dateTime={post.published} className="text-sm text-muted-foreground font-medium">
          {formatDate(post.published, lang)}
        </time>
      </div>
      <h3
        className={cn(
          'font-editorial font-normal italic text-graphite group-hover:text-brand-red transition-colors',
          large ? 'text-3xl md:text-4xl line-clamp-2' : 'text-2xl line-clamp-3',
        )}
      >
        {text.title}
      </h3>
    </SiteLink>
  );
}
