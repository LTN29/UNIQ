import { useRef, useState } from 'react';
import { gsap } from '@/animations/gsap';
import { useGSAP } from '@gsap/react';
import { useTranslation } from 'react-i18next';
import { Container } from '@/components/ui/Container';
import { ExploreLink } from '@/components/ui/ExploreLink';
import { ProductStage } from '@/components/ui/ProductStage';
import { SiteLink } from '@/components/ui/SiteLink';
import {
  CATEGORY_ORDER,
  categories,
  modelMark,
  productContent,
  productText,
  type CategoryId,
  type ProductContent,
} from '@/content/products';
import { isLanguageCode, type LanguageCode } from '@/i18n/domainLocale';
import { cn } from '@/lib/cn';
import { noWidow } from '@/lib/typography';

type Filter = 'all' | CategoryId;

const pad = (n: number) => String(n).padStart(2, '0');

function LineupCard({ product, lang, featured }: { product: ProductContent; lang: LanguageCode; featured: boolean }) {
  const text = productText(product, lang);
  const [value, label] = text.stats[0] ?? [];
  return (
    <article className={cn('lineup-card group flex flex-col', featured && 'col-span-2 lg:row-span-2')}>
      <SiteLink
        href={`/products/${product.slug}`}
        aria-label={text.name}
        className={cn('relative block overflow-hidden bg-surface', featured ? 'aspect-square lg:aspect-auto lg:flex-1' : 'aspect-square lg:aspect-[4/3]')}
      >
        <span
          aria-hidden="true"
          className={cn(
            'pointer-events-none absolute left-3 -bottom-3 font-display font-semibold tracking-tight text-black/5 leading-none whitespace-nowrap select-none',
            featured ? 'text-[11rem] lg:text-[14rem]' : 'text-[5.5rem] lg:text-[7rem]',
          )}
        >
          {modelMark(product.model)}
        </span>
        <ProductStage
          srcs={product.cutouts}
          alt={text.name}
          className="absolute inset-0 bg-transparent transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
      </SiteLink>
      <h3
        className={cn(
          'mt-4 transition-colors duration-300 group-hover:text-brand-red',
          featured ? 'type-story text-graphite' : 'type-card text-graphite',
        )}
      >
        <SiteLink href={`/products/${product.slug}`}>{noWidow(product.model)}</SiteLink>
      </h3>
      {value && (
        <p className="mt-1.5 text-xs text-brand-red tabular-nums font-medium">
          {value} <span className="text-muted-foreground">· {label}</span>
        </p>
      )}
      {featured && <p className="mt-3 max-w-xl text-base text-muted-foreground leading-relaxed">{text.short}</p>}
    </article>
  );
}

/** The full UNIQ line-up on the home page: every product, filterable by category. */
export function ProductEcosystemSection() {
  const { t, i18n } = useTranslation();
  const lang: LanguageCode = isLanguageCode(i18n.language) ? i18n.language : 'en';
  const [filter, setFilter] = useState<Filter>('all');
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const shown = filter === 'all' ? productContent : productContent.filter((p) => p.category === filter);
  const filters: { id: Filter; label: string; count: number }[] = [
    { id: 'all', label: t('ecosystemSection.all'), count: productContent.length },
    ...CATEGORY_ORDER.map((c) => ({
      id: c,
      label: categories[c][lang],
      count: productContent.filter((p) => p.category === c).length,
    })),
  ];

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        if (headingRef.current) {
          gsap.fromTo(
            headingRef.current,
            { opacity: 0, y: 30 },
            { opacity: 1, y: 0, duration: 1.2, ease: 'power3.out', scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' } },
          );
        }
        if (gridRef.current) {
          gsap.fromTo(
            gridRef.current.querySelectorAll('.lineup-card'),
            { opacity: 0, y: 24 },
            {
              opacity: 1,
              y: 0,
              duration: 0.9,
              stagger: 0.06,
              ease: 'power3.out',
              scrollTrigger: { trigger: gridRef.current, start: 'top 85%' },
            },
          );
        }
      });
      return () => mm.revert();
    },
    { scope: sectionRef },
  );

  return (
    <section id="products" ref={sectionRef} className="py-20 md:py-24 lg:py-28 bg-pure-white scroll-mt-24">
      <Container>
        <div className="mb-10 md:mb-12 flex justify-between items-end border-b border-border/50 pb-8">
          <h2
            ref={headingRef}
            className="type-display text-graphite max-w-3xl"
          >
            {t('ecosystemSection.title1')}{' '}
            <span>{t('ecosystemSection.title2')}</span>
          </h2>
          <div className="hidden lg:block type-eyebrow tabular-nums mb-3">
            {t('pages.products')} · {pad(productContent.length)}
          </div>
        </div>

        <div
          role="group"
          aria-label={t('ecosystemSection.filterLabel')}
          className="-mx-5 sm:mx-0 mb-10 md:mb-14 flex gap-2 overflow-x-auto px-5 sm:px-0 [scrollbar-width:none]"
        >
          {filters.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setFilter(f.id)}
              aria-pressed={filter === f.id}
              className={cn(
                'inline-flex h-10 shrink-0 items-center gap-2 rounded-sm border px-4 text-sm font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-graphite/40 focus-visible:ring-offset-2',
                filter === f.id
                  ? 'border-graphite bg-graphite text-pure-white'
                  : 'border-graphite/15 text-graphite hover:border-graphite/40 hover:bg-surface',
              )}
            >
              {f.label}
              <span className={cn('text-xs tabular-nums font-medium', filter === f.id ? 'text-pure-white/60' : 'text-muted-foreground')}>
                {pad(f.count)}
              </span>
            </button>
          ))}
        </div>

        <div ref={gridRef} className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-10 md:gap-x-6 md:gap-y-14">
          {shown.map((product, i) => (
            <LineupCard key={product.slug} product={product} lang={lang} featured={filter === 'all' && i === 0} />
          ))}
        </div>

        <div className="mt-14 md:mt-16 flex justify-center">
          <ExploreLink href="/products">{t('ecosystemSection.viewAll')}</ExploreLink>
        </div>
      </Container>
    </section>
  );
}
