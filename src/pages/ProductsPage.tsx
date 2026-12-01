import { useTranslation } from 'react-i18next';
import { Container } from '@/components/ui/Container';
import { EditorialHeading } from '@/components/ui/EditorialHeading';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { ExploreLink } from '@/components/ui/ExploreLink';
import { ProductStage } from '@/components/ui/ProductStage';
import { SiteLink } from '@/components/ui/SiteLink';
import { categories, productContent, productText, type CategoryId, type ProductContent } from '@/content/products';
import { isLanguageCode, type LanguageCode } from '@/i18n/domainLocale';
import { cn } from '@/lib/cn';
import { noWidow } from '@/lib/typography';

const ORDER: CategoryId[] = ['cleaning', 'personal-care', 'living'];
const pad = (n: number) => String(n).padStart(2, '0');
/** The short model code drawn large behind the product: 'Flow C6 Pro' → 'C6'. */
const modelMark = (model: string) => model.split(' ').find((w) => /\d/.test(w)) ?? '';

function ProductCard({ product, lang, index }: { product: ProductContent; lang: LanguageCode; index: number }) {
  const { t } = useTranslation();
  const text = productText(product, lang);
  return (
    <article className="group flex flex-col">
      <SiteLink href={`/products/${product.slug}`} aria-label={text.name} className="block mb-6">
        <ProductStage srcs={product.cutouts} alt={text.name} className="aspect-square transition-transform duration-700 group-hover:scale-[1.02]" />
      </SiteLink>
      <div className="flex items-center gap-4 mb-4">
        <span className="text-brand-red font-medium text-xs tabular-nums">{pad(index)}</span>
        <div className="w-12 h-[1px] bg-border" />
        <span className="text-xs text-muted-foreground tabular-nums font-medium">{text.stats[0]?.join(' · ')}</span>
      </div>
      <h3 className="type-card text-graphite mb-3 transition-colors duration-500 group-hover:text-brand-red">
        <SiteLink href={`/products/${product.slug}`}>{noWidow(`UNIQ ${product.model}`)}</SiteLink>
      </h3>
      <p className="text-base text-muted-foreground leading-relaxed mb-6">{text.short}</p>
      <div className="mt-auto">
        <ExploreLink href={`/products/${product.slug}`}>{t('pages.explore')}</ExploreLink>
      </div>
    </article>
  );
}

/** The first product of a category, told large: photo, numbers and description. */
function FeaturedProduct({ product, lang, index, reverse }: { product: ProductContent; lang: LanguageCode; index: number; reverse: boolean }) {
  const { t } = useTranslation();
  const text = productText(product, lang);
  return (
    <article className={cn('group flex flex-col lg:flex-row items-center gap-12 lg:gap-24 mb-24', reverse && 'lg:flex-row-reverse')}>
      <SiteLink href={`/products/${product.slug}`} aria-label={text.name} className="block w-full lg:w-1/2">
        <div className="relative aspect-square bg-surface overflow-hidden">
          <span aria-hidden="true" className="pointer-events-none absolute -bottom-4 left-4 font-display font-semibold tracking-tight text-black/5 leading-none text-[30vw] lg:text-[13rem] whitespace-nowrap">
            {modelMark(product.model)}
          </span>
          <ProductStage srcs={product.cutouts} alt={text.name} className="absolute inset-0 bg-transparent transition-transform duration-700 group-hover:scale-[1.03]" />
        </div>
      </SiteLink>
      <div className="w-full lg:w-1/2 flex flex-col">
        <div className="flex items-center gap-4 mb-6">
          <span className="text-brand-red font-medium text-xs tabular-nums">{pad(index)}</span>
          <div className="w-12 h-[1px] bg-border" />
        </div>
        <h3 className="text-5xl lg:text-7xl font-display font-semibold tracking-tight text-graphite mb-6 transition-colors duration-500 group-hover:text-brand-red">
          <SiteLink href={`/products/${product.slug}`}>{noWidow(product.model)}</SiteLink>
        </h3>
        <p className="text-lg text-muted-foreground leading-relaxed max-w-md mb-10">{text.desc}</p>
        <dl className="grid grid-cols-2 gap-x-8 border-t border-border mb-10 max-w-md">
          {text.stats.slice(0, 4).map(([value, label]) => (
            <div key={label} className="flex flex-col border-b border-border py-4">
              <dt className="order-2 mt-1 text-xs text-muted-foreground tabular-nums font-medium">{label}</dt>
              <dd className="order-1 text-2xl font-display font-semibold tracking-tight text-graphite">{value}</dd>
            </div>
          ))}
        </dl>
        <ExploreLink href={`/products/${product.slug}`}>{t('pages.explore')}</ExploreLink>
      </div>
    </article>
  );
}

export function ProductsPage() {
  const { t, i18n } = useTranslation();
  const lang: LanguageCode = isLanguageCode(i18n.language) ? i18n.language : 'en';
  let counter = 0;

  return (
    <main className="flex-1 pt-28 lg:pt-32 pb-16 bg-pure-white">
      <Container>
        <Breadcrumbs items={[{ label: t('pages.home'), href: '/' }, { label: t('pages.products') }]} />
        <EditorialHeading as="h1" light={t('pages.productsTitle1')} bold={t('pages.productsTitle2')} label={`${t('pages.products')} · ${pad(productContent.length)}`} />
        <div className="mt-10 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
          <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl">{t('pages.productsIntro')}</p>
          <nav aria-label={t('pages.products')} className="flex flex-wrap gap-2">
            {ORDER.map((c) => (
              <a
                key={c}
                href={`#${c}`}
                className="inline-flex h-10 items-center rounded-full border border-graphite/15 px-4 text-sm font-medium text-graphite transition-colors duration-200 hover:border-graphite/40 hover:bg-surface"
              >
                {categories[c][lang]}
              </a>
            ))}
          </nav>
        </div>
      </Container>

      {ORDER.map((category, ci) => {
        const items = productContent.filter((p) => p.category === category);
        const [featured, ...rest] = items;
        const featuredIndex = ++counter;
        return (
          <section key={category} id={category} className={cn('scroll-mt-24 py-24 md:py-32', ci % 2 === 1 && 'bg-warm-white')}>
            <Container>
              <div className="mb-12 md:mb-16 lg:mb-20 flex items-end justify-between border-b border-border/50 pb-6">
                <h2 className="type-title text-graphite">{categories[category][lang]}</h2>
                <span className="text-sm text-brand-red tabular-nums font-medium">
                  {pad(ci + 1)} / {pad(items.length)}
                </span>
              </div>
              <FeaturedProduct product={featured} lang={lang} index={featuredIndex} reverse={ci % 2 === 1} />
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
                {rest.map((product) => (
                  <ProductCard key={product.slug} product={product} lang={lang} index={++counter} />
                ))}
              </div>
            </Container>
          </section>
        );
      })}
    </main>
  );
}
