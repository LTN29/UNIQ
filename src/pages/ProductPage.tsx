import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Navigate, useParams } from 'react-router-dom';
import { Container } from '@/components/ui/Container';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { Button } from '@/components/ui/Button';
import { ExploreLink } from '@/components/ui/ExploreLink';
import { ProductStage } from '@/components/ui/ProductStage';
import { SiteLink } from '@/components/ui/SiteLink';
import { NewsCard } from '@/components/sections/NewsCard';
import { categories, getProduct, productContent, productText } from '@/content/products';
import { postContent } from '@/content/posts';
import { siteConfig } from '@/config/site';
import { isLanguageCode, type LanguageCode } from '@/i18n/domainLocale';
import { cn } from '@/lib/cn';
import { noWidow } from '@/lib/typography';
import { img, small } from '@/lib/img';

const pad = (n: number) => String(n).padStart(2, '0');
/** The short model code drawn large behind the product: 'Flow C6 Pro' → 'C6'. */
const modelMark = (model: string) => model.split(' ').find((w) => /\d/.test(w)) ?? '';

export function ProductPage() {
  const { slug = '' } = useParams();
  const { t, i18n } = useTranslation();
  const lang: LanguageCode = isLanguageCode(i18n.language) ? i18n.language : 'en';
  const product = getProduct(slug);
  const [angle, setAngle] = useState(0);

  if (!product) return <Navigate to="/products" replace />;

  const text = productText(product, lang);
  const category = categories[product.category][lang];
  const related = postContent.filter((p) => p.products.includes(product.slug));
  const others = productContent
    .filter((p) => p.category === product.category && p.slug !== product.slug)
    .slice(0, 3);
  // The first highlights are told in large rows with a photo; the rest in a compact grid.
  const storyCount = Math.min(3, product.gallery.length, text.highlights.length);
  const story = text.highlights.slice(0, storyCount);
  const moreHighlights = text.highlights.slice(storyCount);
  const extraPhotos = product.gallery.slice(storyCount);
  const shownCutout = product.cutouts[angle] ?? product.cutouts[0];
  const successor = product.successor ? getProduct(product.successor) : undefined;

  return (
    <main className="flex-1 bg-pure-white">
      {/* Hero */}
      <section className="relative overflow-hidden pt-28 lg:pt-32 pb-16 lg:pb-20">
        <Container>
          <Breadcrumbs
            items={[
              { label: t('pages.home'), href: '/' },
              { label: t('pages.products'), href: '/products' },
              { label: `UNIQ ${product.model}` },
            ]}
          />
          <div className="grid md:grid-cols-12 gap-10 lg:gap-16 items-center">
            <div className="min-w-0 md:col-span-6 lg:col-span-7">
              <div className="relative aspect-square bg-surface overflow-hidden lg:aspect-auto lg:h-[clamp(24rem,calc(100svh-17rem),42rem)]">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-6 left-4 font-display font-semibold tracking-tight text-black/5 leading-none text-[28vw] md:text-[14vw] lg:text-[16rem] whitespace-nowrap select-none"
                >
                  {modelMark(product.model)}
                </span>
                <ProductStage
                  srcs={[shownCutout]}
                  alt={text.name}
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  priority
                  className="absolute inset-0 bg-transparent"
                />
              </div>
              {product.cutouts.length > 1 && (
                <div className="mt-4 grid max-w-md grid-cols-5 gap-2 sm:gap-3">
                  {product.cutouts.map((src, i) => (
                    <button
                      key={src}
                      type="button"
                      onClick={() => setAngle(i)}
                      aria-label={`${text.name} ${i + 1}`}
                      aria-pressed={angle === i}
                      className={cn(
                        'aspect-square w-full bg-surface border transition-colors',
                        angle === i
                          ? 'border-graphite'
                          : 'border-transparent hover:border-border',
                      )}
                    >
                      <img
                        src={small(src)}
                        alt=""
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-contain p-2"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="min-w-0 md:col-span-6 lg:col-span-5 flex flex-col">
              <div className="flex items-center gap-4 mb-6 lg:mb-8">
                <span className="text-brand-red font-medium text-xs tabular-nums">
                  UNIQ · {category}
                </span>
                <div className="w-12 h-[1px] bg-border" />
              </div>
              <h1 className="mb-6 lg:mb-8">
                <span className="block text-5xl lg:text-6xl xl:text-7xl font-display font-semibold tracking-tight text-graphite leading-[1.05]">
                  {noWidow(product.model)}
                </span>
                <span className="mt-4 lg:mt-5 block text-2xl lg:text-3xl font-display font-normal text-graphite leading-snug">
                  {text.name}
                </span>
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8 lg:mb-10">
                {text.desc}
              </p>
              {successor && (
                <p className="mb-6 border-l-2 border-brand-red pl-4 text-base text-graphite">
                  {t('pages.replacedBy', { model: `UNIQ ${successor.model}` })}
                </p>
              )}
              <div className="flex flex-wrap items-center gap-3 mb-6">
                {successor ? (
                  <Button
                    href={`/products/${successor.slug}`}
                    variant="brand"
                    size="lg"
                    arrow
                  >
                    {t('pages.seeSuccessor', { model: successor.model })}
                  </Button>
                ) : (
                  <Button href={product.simiUrl} variant="brand" size="lg" external>
                    {t('pages.buy')}
                  </Button>
                )}
                {product.warranty !== 'none' && (
                  <Button
                    href={siteConfig.warrantyActivationUrl}
                    variant="secondary"
                    size="lg"
                    external
                  >
                    {t('pages.activate')}
                  </Button>
                )}
              </div>
              <p className="text-sm text-muted-foreground mb-8">
                {t(`pages.warranty.${product.warranty}`)}
              </p>
              {product.video && (
                <ExploreLink
                  href={`https://www.youtube.com/watch?v=${product.video}`}
                  external
                >
                  {t('pages.video')}
                </ExploreLink>
              )}
            </div>
          </div>
        </Container>
      </section>

      {/* Headline numbers */}
      <section className="relative border-y border-border">
        <div className="absolute top-0 left-0 w-full h-[1px] bg-brand-red opacity-10" />
        <Container>
          <dl className="grid grid-cols-2 lg:grid-cols-4">
            {text.stats.map(([value, label], i) => (
              <div
                key={label}
                className={cn(
                  'flex flex-col py-8 lg:py-12 px-4 lg:px-8',
                  i % 2 === 1 && 'border-l border-border',
                  i >= 2 && 'border-t lg:border-t-0 border-border',
                  i === 2 && 'lg:border-l',
                )}
              >
                <dt className="order-2 mt-2 text-sm text-muted-foreground">{label}</dt>
                <dd className="order-1 text-3xl sm:text-4xl lg:text-5xl font-display font-semibold tracking-tight text-graphite tabular-nums">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* Story: highlights with real photos, alternating like the home page ecosystem */}
      <section className="py-20 md:py-32 lg:py-40 overflow-hidden">
        <Container>
          <div className="mb-16 md:mb-24 lg:mb-28 flex justify-between items-end border-b border-border/50 pb-8">
            <h2 className="type-display text-graphite">{t('pages.highlights')}</h2>
            <div className="hidden lg:block text-brand-red text-sm mb-3 tabular-nums font-medium">
              {product.model} · {pad(text.highlights.length)}
            </div>
          </div>
          <div className="flex flex-col gap-20 md:gap-28 lg:gap-32">
            {story.map((h, index) => (
              <div
                key={h.title}
                className={cn(
                  'group flex flex-col lg:flex-row items-center gap-8 md:gap-12 lg:gap-20',
                  index % 2 === 1 && 'lg:flex-row-reverse',
                )}
              >
                <div className="w-full lg:w-1/2">
                  {/* SIMI.vn photos are square or 3:4 and carry text, so show them whole, never cropped. */}
                  <img
                    {...img(product.gallery[index], '(min-width: 1024px) 560px, 100vw')}
                    alt={`${text.name} – ${h.title}`}
                    loading="lazy"
                    decoding="async"
                    className="mx-auto block h-auto w-auto max-w-full max-h-[calc(100svh-7rem)] shadow-soft"
                  />
                </div>
                <div className="w-full lg:w-1/2 flex flex-col">
                  <div className="flex items-center gap-4 mb-6">
                    <span className="text-brand-red font-medium text-xs tabular-nums">
                      {pad(index + 1)}
                    </span>
                    <div className="w-12 h-[1px] bg-border" />
                  </div>
                  <h3 className="type-story text-graphite mb-4 lg:mb-6 transition-colors duration-500 group-hover:text-brand-red">
                    {h.title}
                  </h3>
                  <p className="text-lg text-muted-foreground leading-relaxed max-w-md">
                    {h.text}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {moreHighlights.length > 0 && (
            <div className="mt-20 md:mt-28 grid md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-12 border-t border-border pt-16">
              {moreHighlights.map((h, i) => (
                <div key={h.title}>
                  <span className="block mb-4 text-sm text-brand-red tabular-nums font-medium">
                    {pad(storyCount + i + 1)}
                  </span>
                  <h3 className="text-xl font-display font-semibold text-graphite mb-3">
                    {h.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">{h.text}</p>
                </div>
              ))}
            </div>
          )}

          {extraPhotos.length > 0 && (
            <div className="mt-16 md:mt-24 grid grid-cols-2 lg:grid-cols-4 gap-4">
              {extraPhotos.map((src) => (
                <div key={src} className="aspect-[3/4] overflow-hidden bg-surface">
                  <img
                    {...img(src, '(min-width: 1024px) 25vw, 50vw')}
                    alt={text.name}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-contain"
                  />
                </div>
              ))}
            </div>
          )}
        </Container>
      </section>

      {/* Specifications on black, like the technology section */}
      <section className="relative overflow-hidden bg-black text-pure-white py-20 md:py-28 lg:py-32">
        <div
          aria-hidden="true"
          className="absolute inset-y-0 right-0 hidden lg:flex w-1/3 items-center justify-center opacity-30"
        >
          <img
            src={small(product.cutouts[0])}
            alt=""
            loading="lazy"
            decoding="async"
            className="max-h-[80%] w-auto object-contain"
          />
        </div>
        <Container className="relative z-10">
          <div className="max-w-3xl">
            <h2 className="type-title mb-12">{t('pages.specs')}</h2>
            <dl>
              {text.specs.map(([label, value]) => (
                <div
                  key={label}
                  className="grid grid-cols-5 gap-6 border-t border-white/20 py-5"
                >
                  <dt className="col-span-2 text-xs text-white/60 pt-1 tabular-nums font-medium">
                    {label}
                  </dt>
                  <dd className="col-span-3 text-lg text-pure-white">{value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 text-sm text-white/60">{t('pages.source')}</p>
            {text.inBox && text.inBox.length > 0 && (
              <div className="mt-14">
                <h3 className="type-eyebrow mb-5">{t('pages.inBox')}</h3>
                <ul className="flex flex-wrap gap-2">
                  {text.inBox.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-white/20 px-3.5 py-1.5 text-sm text-pure-white/90"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </Container>
      </section>

      {/* FAQ */}
      <section className="py-20 md:py-28">
        <Container className="grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <h2 className="type-title text-graphite">{t('pages.faq')}</h2>
          </div>
          <div className="lg:col-span-8">
            {text.faq.map((item, i) => (
              <div key={item.q} className="flex gap-6 border-t border-border py-8">
                <span className="text-sm text-brand-red pt-1 tabular-nums font-medium">
                  {pad(i + 1)}
                </span>
                <div>
                  <h3 className="text-xl font-display font-semibold text-graphite mb-3">
                    {item.q}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">{item.a}</p>
                </div>
              </div>
            ))}
            {text.notes && text.notes.length > 0 && (
              <div className="mt-6 bg-surface p-8">
                <h3 className="type-eyebrow mb-4">{t('pages.notes')}</h3>
                <ul className="list-disc pl-5 space-y-2 text-muted-foreground leading-relaxed">
                  {text.notes.map((note) => (
                    <li key={note}>{note}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </Container>
      </section>

      {related.length > 0 && (
        <section className="pb-20 md:pb-28">
          <Container>
            <div className="flex justify-between items-end mb-12 border-b border-border pb-6">
              <h2 className="type-title text-graphite">{t('pages.related')}</h2>
              <ExploreLink href="/news">{t('pages.allNews')}</ExploreLink>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {related.map((post) => (
                <NewsCard key={post.slug} post={post} />
              ))}
            </div>
          </Container>
        </section>
      )}

      {others.length > 0 && (
        <section className="pb-20 md:pb-28">
          <Container>
            <div className="flex justify-between items-end mb-12 border-b border-border pb-6">
              <h2 className="type-title text-graphite">{t('pages.otherProducts')}</h2>
              <ExploreLink href="/products">{t('pages.products')}</ExploreLink>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {others.map((p) => (
                <SiteLink
                  key={p.slug}
                  href={`/products/${p.slug}`}
                  className="group flex flex-col"
                >
                  <ProductStage
                    srcs={p.cutouts}
                    alt={productText(p, lang).name}
                    className="aspect-square mb-6 transition-transform duration-700 group-hover:scale-[1.02]"
                  />
                  <span className="mb-2 text-xs text-muted-foreground tabular-nums font-medium">
                    {categories[p.category][lang]}
                  </span>
                  <h3 className="type-card text-graphite group-hover:text-brand-red transition-colors">
                    {noWidow(`UNIQ ${p.model}`)}
                  </h3>
                </SiteLink>
              ))}
            </div>
          </Container>
        </section>
      )}
    </main>
  );
}
