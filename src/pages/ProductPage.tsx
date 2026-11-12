import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Navigate, useParams } from 'react-router-dom';
import { Container } from '@/components/ui/Container';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { ExploreLink } from '@/components/ui/ExploreLink';
import { ProductStage } from '@/components/ui/ProductStage';
import { SiteLink } from '@/components/ui/SiteLink';
import { NewsCard } from '@/components/sections/NewsCard';
import { categories, getProduct, productContent, productText } from '@/content/products';
import { postContent } from '@/content/posts';
import { siteConfig } from '@/config/site';
import { isLanguageCode, type LanguageCode } from '@/i18n/domainLocale';
import { cn } from '@/lib/cn';

const pad = (n: number) => String(n).padStart(2, '0');
/** The short model code drawn large behind the product: 'Flow C6 Pro' → 'C6'. */
const modelMark = (model: string) => model.split(' ').find((w) => /\d/.test(w)) ?? model.split(' ').pop();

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
  const others = productContent.filter((p) => p.category === product.category && p.slug !== product.slug).slice(0, 3);
  // The first highlights are told in large rows with a photo; the rest in a compact grid.
  const storyCount = Math.min(3, product.gallery.length, text.highlights.length);
  const story = text.highlights.slice(0, storyCount);
  const moreHighlights = text.highlights.slice(storyCount);
  const extraPhotos = product.gallery.slice(storyCount);
  const shownCutout = product.cutouts[angle] ?? product.cutouts[0];

  return (
    <main className="flex-1 bg-pure-white">
      {/* Hero */}
      <section className="relative overflow-hidden pt-28 md:pt-36 lg:pt-32 pb-16 lg:pb-20">
        <Container>
          <Breadcrumbs
            items={[
              { label: t('pages.home'), href: '/' },
              { label: t('pages.products'), href: '/products' },
              { label: `UNIQ ${product.model}` },
            ]}
          />
          <div className="grid md:grid-cols-12 gap-10 lg:gap-16 items-center">
            <div className="md:col-span-6 lg:col-span-7">
              <div className="relative aspect-square bg-surface overflow-hidden lg:aspect-auto lg:h-[clamp(24rem,calc(100svh-17rem),42rem)]">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-6 left-4 font-display font-bold tracking-tighter text-black/5 leading-none text-[28vw] md:text-[14vw] lg:text-[16rem] whitespace-nowrap select-none"
                >
                  {modelMark(product.model)}
                </span>
                <ProductStage srcs={[shownCutout]} alt={text.name} className="absolute inset-0 bg-transparent" />
              </div>
              {product.cutouts.length > 1 && (
                <div className="mt-4 flex gap-3">
                  {product.cutouts.map((src, i) => (
                    <button
                      key={src}
                      type="button"
                      onClick={() => setAngle(i)}
                      aria-label={`${text.name} ${i + 1}`}
                      aria-pressed={angle === i}
                      className={cn(
                        'size-20 bg-surface border transition-colors',
                        angle === i ? 'border-graphite' : 'border-transparent hover:border-border',
                      )}
                    >
                      <img src={src} alt="" loading="lazy" decoding="async" className="w-full h-full object-contain p-2" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="md:col-span-6 lg:col-span-5 flex flex-col">
              <div className="flex items-center gap-4 mb-6 lg:mb-8">
                <span className="text-brand-red font-mono font-medium text-xs tracking-widest uppercase">
                  UNIQ // {category}
                </span>
                <div className="w-12 h-[1px] bg-border" />
              </div>
              <h1 className="mb-6 lg:mb-8">
                <span className="block text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-display font-bold tracking-tighter text-graphite leading-[0.95]">
                  {product.model}
                </span>
                <span className="mt-4 lg:mt-5 block text-2xl lg:text-3xl font-editorial italic font-light text-graphite leading-snug">
                  {text.name}
                </span>
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed font-light mb-8 lg:mb-10">{text.desc}</p>
              <div className="flex flex-wrap items-center gap-3 mb-6">
                <a
                  href={product.simiUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center justify-center rounded-md bg-brand-red px-6 text-sm font-medium text-pure-white transition-colors hover:bg-brand-red-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-red focus-visible:ring-offset-2"
                >
                  {t('pages.buy')}
                </a>
                {product.warranty !== 'none' && (
                  <a
                    href={siteConfig.warrantyActivationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-12 items-center justify-center rounded-md border border-border px-6 text-sm font-medium text-graphite transition-colors hover:border-brand-red hover:text-brand-red"
                  >
                    {t('pages.activate')}
                  </a>
                )}
              </div>
              <p className="text-sm text-muted-foreground mb-8">{t(`pages.warranty.${product.warranty}`)}</p>
              {product.video && (
                <ExploreLink href={`https://www.youtube.com/watch?v=${product.video}`} external>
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
                <dt className="order-2 mt-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">{label}</dt>
                <dd className="order-1 text-3xl sm:text-4xl lg:text-6xl font-display font-bold tracking-tighter text-graphite">{value}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* Story: highlights with real photos, alternating like the home page ecosystem */}
      <section className="py-20 md:py-32 lg:py-40 overflow-hidden">
        <Container>
          <div className="mb-16 md:mb-24 lg:mb-28 flex justify-between items-end border-b border-border/50 pb-8">
            <h2 className="text-4xl md:text-5xl lg:text-7xl font-editorial italic font-light text-graphite leading-[1.1] tracking-tight">
              {t('pages.highlights')}
            </h2>
            <div className="hidden lg:block text-brand-red font-mono text-sm tracking-widest uppercase mb-3">
              {product.model} // {pad(text.highlights.length)}
            </div>
          </div>
          <div className="flex flex-col gap-20 md:gap-28 lg:gap-32">
            {story.map((h, index) => (
              <div
                key={h.title}
                className={cn('group flex flex-col lg:flex-row items-center gap-8 md:gap-12 lg:gap-20', index % 2 === 1 && 'lg:flex-row-reverse')}
              >
                <div className="w-full lg:w-1/2">
                  <div className="relative w-full overflow-hidden aspect-square bg-surface">
                    <img
                      src={product.gallery[index]}
                      alt={`${text.name} – ${h.title}`}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>
                </div>
                <div className="w-full lg:w-1/2 flex flex-col">
                  <div className="flex items-center gap-4 mb-6">
                    <span className="text-brand-red font-mono font-medium text-xs tracking-widest uppercase">{pad(index + 1)}</span>
                    <div className="w-12 h-[1px] bg-border" />
                  </div>
                  <h3 className="text-3xl md:text-4xl lg:text-5xl font-display font-semibold tracking-tight text-graphite mb-4 lg:mb-6 transition-colors duration-500 group-hover:text-brand-red">
                    {h.title}
                  </h3>
                  <p className="text-lg text-muted-foreground leading-relaxed font-light max-w-md">{h.text}</p>
                </div>
              </div>
            ))}
          </div>

          {moreHighlights.length > 0 && (
            <div className="mt-20 md:mt-28 grid md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-12 border-t border-border pt-16">
              {moreHighlights.map((h, i) => (
                <div key={h.title}>
                  <span className="block mb-4 font-mono text-sm text-brand-red">{pad(storyCount + i + 1)}</span>
                  <h3 className="text-xl font-display font-semibold text-graphite mb-3">{h.title}</h3>
                  <p className="text-muted-foreground leading-relaxed font-light">{h.text}</p>
                </div>
              ))}
            </div>
          )}

          {extraPhotos.length > 0 && (
            <div className="mt-16 md:mt-24 grid grid-cols-2 lg:grid-cols-4 gap-4">
              {extraPhotos.map((src) => (
                <div key={src} className="aspect-square overflow-hidden bg-surface">
                  <img src={src} alt={text.name} loading="lazy" decoding="async" className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          )}
        </Container>
      </section>

      {/* Specifications on black, like the technology section */}
      <section className="relative overflow-hidden bg-black text-pure-white py-20 md:py-28 lg:py-32">
        <div aria-hidden="true" className="absolute inset-y-0 right-0 hidden lg:flex w-1/3 items-center justify-center opacity-30">
          <img src={product.cutouts[0]} alt="" loading="lazy" decoding="async" className="max-h-[80%] w-auto object-contain" />
        </div>
        <Container className="relative z-10">
          <div className="max-w-3xl">
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-12 leading-tight">{t('pages.specs')}</h2>
            <dl>
              {text.specs.map(([label, value]) => (
                <div key={label} className="grid grid-cols-5 gap-6 border-t border-white/20 py-5">
                  <dt className="col-span-2 font-mono text-xs uppercase tracking-widest text-white/60 pt-1">{label}</dt>
                  <dd className="col-span-3 text-lg text-pure-white">{value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 text-sm text-white/60">{t('pages.source')}</p>
            {text.inBox && text.inBox.length > 0 && (
              <div className="mt-14">
                <h3 className="mb-5 font-mono text-xs uppercase tracking-widest text-brand-red">{t('pages.inBox')}</h3>
                <ul className="flex flex-wrap gap-2">
                  {text.inBox.map((item) => (
                    <li key={item} className="rounded-md border border-white/20 px-3 py-1.5 text-sm text-pure-white/90">{item}</li>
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
            <h2 className="text-4xl md:text-5xl font-editorial italic font-light text-graphite leading-[1.1]">{t('pages.faq')}</h2>
          </div>
          <div className="lg:col-span-8">
            {text.faq.map((item, i) => (
              <div key={item.q} className="flex gap-6 border-t border-border py-8">
                <span className="font-mono text-sm text-brand-red pt-1">{pad(i + 1)}</span>
                <div>
                  <h3 className="text-xl font-display font-semibold text-graphite mb-3">{item.q}</h3>
                  <p className="text-muted-foreground leading-relaxed font-light">{item.a}</p>
                </div>
              </div>
            ))}
            {text.notes && text.notes.length > 0 && (
              <div className="mt-6 bg-surface p-8">
                <h3 className="mb-4 font-mono text-xs uppercase tracking-widest text-brand-red">{t('pages.notes')}</h3>
                <ul className="list-disc pl-5 space-y-2 text-muted-foreground leading-relaxed">
                  {text.notes.map((note) => <li key={note}>{note}</li>)}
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
              <h2 className="text-3xl md:text-5xl font-display font-bold text-graphite">{t('pages.related')}</h2>
              <ExploreLink href="/news">{t('pages.allNews')}</ExploreLink>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {related.map((post) => <NewsCard key={post.slug} post={post} />)}
            </div>
          </Container>
        </section>
      )}

      {others.length > 0 && (
        <section className="pb-20 md:pb-28">
          <Container>
            <div className="flex justify-between items-end mb-12 border-b border-border pb-6">
              <h2 className="text-3xl md:text-5xl font-display font-bold text-graphite">{t('pages.otherProducts')}</h2>
              <ExploreLink href="/products">{t('pages.products')}</ExploreLink>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {others.map((p) => (
                <SiteLink key={p.slug} href={`/products/${p.slug}`} className="group flex flex-col">
                  <ProductStage srcs={p.cutouts} alt={productText(p, lang).name} className="aspect-square mb-6 transition-transform duration-700 group-hover:scale-[1.02]" />
                  <span className="mb-2 font-mono text-xs uppercase tracking-widest text-muted-foreground">{categories[p.category][lang]}</span>
                  <h3 className="text-2xl font-display font-semibold tracking-tight text-graphite group-hover:text-brand-red transition-colors">UNIQ {p.model}</h3>
                </SiteLink>
              ))}
            </div>
          </Container>
        </section>
      )}
    </main>
  );
}
