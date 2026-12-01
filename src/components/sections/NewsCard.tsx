import { useTranslation } from 'react-i18next';
import { SiteLink } from '@/components/ui/SiteLink';
import { formatDate, postText, type PostContent } from '@/content/posts';
import { isLanguageCode, type LanguageCode } from '@/i18n/domainLocale';
import { cn } from '@/lib/cn';
import { img } from '@/lib/img';

/**
 * Article card. Cover images are 1600×900, so the frame is always 16:9: the whole picture shows,
 * nothing is cropped. The large card spans two columns and, on desktop, two rows, so the next two
 * cards stack beside it instead of leaving a gap.
 */
export function NewsCard({ post, large }: { post: PostContent; large?: boolean }) {
  const { i18n } = useTranslation();
  const lang: LanguageCode = isLanguageCode(i18n.language) ? i18n.language : 'en';
  const text = postText(post, lang);

  return (
    <SiteLink
      href={`/news/${post.slug}`}
      className={cn('group flex flex-col', large && 'md:col-span-2 lg:row-span-2')}
    >
      <div className="news-thumb-mask relative mb-5 aspect-[16/9] overflow-hidden bg-surface">
        <img
          {...img(
            post.image,
            large
              ? '(min-width: 1024px) 66vw, 100vw'
              : '(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw',
          )}
          alt={post.imageAlt[lang] ?? post.imageAlt.vi}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
      </div>
      <div className="mb-3 flex flex-wrap items-center gap-x-3 gap-y-1">
        <span className="text-xs font-medium text-brand-red">{text.category}</span>
        <span aria-hidden="true" className="h-1 w-1 rounded-full bg-silver" />
        <time
          dateTime={post.published}
          className="text-sm font-medium text-muted-foreground"
        >
          {formatDate(post.published, lang)}
        </time>
      </div>
      <h3
        className={cn(
          'font-display font-semibold tracking-tight text-graphite transition-colors group-hover:text-brand-red',
          large
            ? 'text-2xl leading-[1.25] lg:text-3xl lg:leading-[1.2]'
            : 'text-xl leading-[1.3] lg:text-2xl',
        )}
      >
        {text.title}
      </h3>
    </SiteLink>
  );
}
