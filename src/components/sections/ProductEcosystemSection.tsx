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
        className={cn('relative block overflow-hidden bg-surface', featured ? 'aspect-square lg:aspect-auto lg:flex-1' : 'aspect-square')}
      >
        <span
          aria-hidden="true"
          className={cn(
            'pointer-events-none absolute left-3 -bottom-3 font-display font-bold tracking-tighter text-black/5 leading-none whitespace-nowrap select-none',
            featured ? 'text-[11rem] lg:text-[14rem]' : 'text-[5.5rem] lg:text-[7rem]',
          )}
        >
          {modelMark(product.model)}
        </span>
        <span className="absolute left-4 top-4 z-10 font-mono text-[10px] tracking-widest uppercase text-muted-foreground">
          {categories[product.category][lang]}
        </span>
        <ProductStage
          srcs={product.cutouts}
          alt={text.name}
          className="absolute inset-0 bg-transparent transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
      </SiteLink>
      <h3
        className={cn(
          'mt-4 font-display font-semibold tracking-tight text-graphite transition-colors duration-300 group-hover:text-brand-red',
          featured ? 'text-3xl lg:text-4xl' : 'text-lg lg:text-xl',
        )}
      >
        <SiteLink href={`/products/${product.slug}`}>{product.model}</SiteLink>
      </h3>
      {value && (
        <p className="mt-1 truncate font-mono text-[11px] tracking-wider uppercase text-brand-red">
          {value} <span className="text-muted-foreground">· {label}</span>
        </p>
      )}
      <p className={cn('mt-2 text-muted-foreground leading-relaxed font-light', featured ? 'text-base max-w-xl' : 'text-sm line-clamp-2')}>
        {text.short}
      </p>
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
    <section id="products" ref={sectionRef} className="py-20 md:py-28 lg:py-36 bg-pure-white scroll-mt-24">
      <Container>
        <div className="mb-10 md:mb-12 flex justify-between items-end border-b border-border/50 pb-8">
          <h2
            ref={headingRef}
            className="text-4xl md:text-5xl lg:text-7xl font-editorial italic font-light text-graphite max-w-3xl leading-[1.1] tracking-tight"
          >
            {t('ecosystemSection.title1')}{' '}
            <span className="font-display not-italic font-bold tracking-tighter">{t('ecosystemSection.title2')}</span>
          </h2>
          <div className="hidden lg:block text-brand-red font-mono text-sm tracking-widest uppercase mb-3">
            Products // {pad(productContent.length)}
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
                'inline-flex h-10 shrink-0 items-center gap-2 rounded-md border px-4 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-red',
                filter === f.id
                  ? 'border-graphite bg-graphite text-pure-white'
                  : 'border-border text-graphite hover:border-brand-red hover:text-brand-red',
              )}
            >
              {f.label}
              <span className={cn('font-mono text-[11px]', filter === f.id ? 'text-pure-white/60' : 'text-muted-foreground')}>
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
