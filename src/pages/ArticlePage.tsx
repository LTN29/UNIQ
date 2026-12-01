import { useTranslation } from 'react-i18next';
import { Navigate, useParams } from 'react-router-dom';
import { Container } from '@/components/ui/Container';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { ProductStage } from '@/components/ui/ProductStage';
import { SiteLink } from '@/components/ui/SiteLink';
import { NewsCard } from '@/components/sections/NewsCard';
import { getProduct, productText } from '@/content/products';
import { AUTHOR, formatDate, getPost, postText, sortedPosts } from '@/content/posts';
import { isLanguageCode, type LanguageCode } from '@/i18n/domainLocale';
import { noWidow } from '@/lib/typography';
import { img, PRIORITY } from '@/lib/img';

export function ArticlePage() {
  const { slug = '' } = useParams();
  const { t, i18n } = useTranslation();
  const lang: LanguageCode = isLanguageCode(i18n.language) ? i18n.language : 'en';
  const post = getPost(slug);

  if (!post) return <Navigate to="/news" replace />;

  const text = postText(post, lang);
  const products = post.products
    .map(getProduct)
    .filter((p): p is NonNullable<typeof p> => Boolean(p));
  const more = sortedPosts.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <main className="flex-1 pt-28 lg:pt-32 pb-20 md:pb-28 bg-pure-white">
      <Container>
        <article className="mx-auto max-w-3xl">
          <Breadcrumbs
            items={[
              { label: t('pages.home'), href: '/' },
              { label: t('pages.news'), href: '/news' },
              { label: text.category },
            ]}
          />
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2 mb-6">
            <span className="text-xs font-semibold text-brand-red">{text.category}</span>
            <span className="w-1 h-1 rounded-full bg-silver" />
            <time
              dateTime={post.published}
              className="text-sm text-muted-foreground font-medium"
            >
              {formatDate(post.published, lang)}
            </time>
            {post.updated !== post.published && (
              <span className="text-sm text-muted-foreground">
                · {t('pages.updated')}{' '}
                <time dateTime={post.updated}>{formatDate(post.updated, lang)}</time>
              </span>
            )}
            <span className="inline-flex items-center gap-3 text-sm text-muted-foreground">
              <span aria-hidden="true" className="w-1 h-1 rounded-full bg-silver" />
              {AUTHOR[lang]}
            </span>
          </div>
          <h1 className="text-3xl leading-[1.25] md:text-4xl md:leading-[1.2] lg:text-5xl font-display font-semibold tracking-tight text-graphite mb-12">
            {text.title}
          </h1>
        </article>

        <div className="mx-auto max-w-5xl relative overflow-hidden bg-surface aspect-[16/9] mb-16">
          <img
            {...img(post.image, '(min-width: 1024px) 1024px, 100vw')}
            {...PRIORITY}
            alt={post.imageAlt[lang] ?? post.imageAlt.vi}
            decoding="async"
            className="w-full h-full object-cover"
          />
        </div>

        <article className="mx-auto max-w-3xl">
          <section
            className="mb-16 border-y border-border py-8"
            aria-label={t('pages.summary')}
          >
            <h2 className="type-eyebrow mb-5">{t('pages.summary')}</h2>
            <ul className="space-y-3 text-lg leading-relaxed text-graphite [&_strong]:font-semibold">
              {text.summary.map((line) => (
                <li key={line} className="flex gap-4">
                  <span
                    aria-hidden="true"
                    className="mt-3 h-[1px] w-6 shrink-0 bg-brand-red"
                  />
                  <span dangerouslySetInnerHTML={{ __html: line }} />
                </li>
              ))}
            </ul>
          </section>

          <div className="article-body" dangerouslySetInnerHTML={{ __html: text.body }} />

          {text.faq.length > 0 && (
            <section className="mt-20">
              <h2 className="type-title text-graphite mb-6 border-b border-border/50 pb-6">
                {t('pages.faq')}
              </h2>
              {text.faq.map((item) => (
                <div key={item.q} className="border-b border-border py-6">
                  <h3 className="text-xl font-display font-semibold text-graphite mb-3">
                    {item.q}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">{item.a}</p>
                </div>
              ))}
            </section>
          )}
        </article>

        {products.length > 0 && (
          <section className="mt-20 md:mt-28">
            <h2 className="type-title text-graphite mb-12 border-b border-border/50 pb-6">
              {t('pages.inArticle')}
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {products.map((p) => (
                <SiteLink
                  key={p.slug}
                  href={`/products/${p.slug}`}
                  className="group flex flex-col"
                >
                  <ProductStage
                    srcs={p.cutouts}
                    alt={productText(p, lang).name}
                    className="aspect-square mb-6"
                  />
                  <h3 className="type-card text-graphite group-hover:text-brand-red transition-colors">
                    {noWidow(`UNIQ ${p.model}`)}
                  </h3>
                  <p className="mt-2 text-muted-foreground">
                    {productText(p, lang).short}
                  </p>
                </SiteLink>
              ))}
            </div>
          </section>
        )}

        {more.length > 0 && (
          <section className="mt-20 md:mt-28">
            <h2 className="type-title text-graphite mb-12 border-b border-border/50 pb-6">
              {t('pages.allNews')}
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {more.map((p) => (
                <NewsCard key={p.slug} post={p} />
              ))}
            </div>
          </section>
        )}
      </Container>
    </main>
  );
}
