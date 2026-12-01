import { useTranslation } from 'react-i18next';
import { Container } from '@/components/ui/Container';
import { EditorialHeading } from '@/components/ui/EditorialHeading';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { NewsCard } from '@/components/sections/NewsCard';
import { sortedPosts } from '@/content/posts';

export function NewsPage() {
  const { t } = useTranslation();

  return (
    <main className="flex-1 pt-28 lg:pt-32 pb-20 md:pb-28 bg-pure-white">
      <Container>
        <Breadcrumbs items={[{ label: t('pages.home'), href: '/' }, { label: t('pages.news') }]} />
        <EditorialHeading as="h1" light={t('pages.newsTitle1')} bold={t('pages.newsTitle2')} label={`${t('pages.news')} · ${String(sortedPosts.length).padStart(2, '0')}`} />
        <p className="mt-10 mb-16 text-lg text-muted-foreground leading-relaxed max-w-2xl">{t('pages.newsIntro')}</p>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-10 md:gap-x-6 md:gap-y-14">
          {sortedPosts.map((post, i) => (
            <NewsCard key={post.slug} post={post} large={i === 0} />
          ))}
        </div>
      </Container>
    </main>
  );
}
