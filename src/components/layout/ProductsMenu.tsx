import { useTranslation } from 'react-i18next';
import { Container } from '@/components/ui/Container';
import { ExploreLink } from '@/components/ui/ExploreLink';
import { SiteLink } from '@/components/ui/SiteLink';
import {
  CATEGORY_ORDER,
  categories,
  modelMark,
  productContent,
  productText,
} from '@/content/products';
import { isLanguageCode, type LanguageCode } from '@/i18n/domainLocale';
import { small } from '@/lib/img';

const pad = (n: number) => String(n).padStart(2, '0');

function useLang(): LanguageCode {
  const { i18n } = useTranslation();
  return isLanguageCode(i18n.language) ? i18n.language : 'en';
}

const byCategory = CATEGORY_ORDER.map((category) => ({
  category,
  items: productContent.filter((p) => p.category === category),
}));

/** Desktop drop-down under the header: every product by category, plus one featured product. */
export function ProductsMegaPanel({
  id,
  onNavigate,
}: {
  id: string;
  onNavigate: () => void;
}) {
  const { t } = useTranslation();
  const lang = useLang();
  const featured = productContent[0];
  const featuredText = productText(featured, lang);

  return (
    <div
      id={id}
      className="absolute inset-x-0 top-full bg-pure-white shadow-[0_32px_64px_-32px_rgb(23_25_28/0.25)]"
    >
      <Container className="grid grid-cols-12 gap-10 py-10">
        <div className="col-span-9 grid grid-cols-3 gap-10">
          {byCategory.map(({ category, items }, ci) => (
            <div key={category}>
              <div className="mb-4 flex items-center gap-3 border-b border-border pb-3">
                <span className="text-xs text-brand-red tabular-nums font-medium">
                  {pad(ci + 1)}
                </span>
                <SiteLink
                  href={`/products#${category}`}
                  onClick={onNavigate}
                  className="text-xs text-graphite hover:text-brand-red transition-colors tabular-nums font-medium"
                >
                  {categories[category][lang]}
                </SiteLink>
                <span className="ml-auto text-xs text-muted-foreground tabular-nums font-medium">
                  {pad(items.length)}
                </span>
              </div>
              <ul className="flex flex-col gap-1">
                {items.map((product) => {
                  const [value, label] = productText(product, lang).stats[0] ?? [];
                  return (
                    <li key={product.slug}>
                      <SiteLink
                        href={`/products/${product.slug}`}
                        onClick={onNavigate}
                        className="group/item -mx-2 flex items-center gap-3 rounded-md p-2 transition-colors hover:bg-surface"
                      >
                        <span className="flex size-12 shrink-0 items-center justify-center bg-surface transition-colors group-hover/item:bg-pure-white">
                          <img
                            src={small(product.cutouts[0])}
                            alt=""
                            loading="lazy"
                            decoding="async"
                            className="max-h-full max-w-full object-contain p-1"
                          />
                        </span>
                        <span className="flex min-w-0 flex-col">
                          <span className="text-sm font-semibold text-graphite transition-colors group-hover/item:text-brand-red">
                            {product.model}
                          </span>
                          {value && (
                            <span className="truncate text-xs text-muted-foreground">
                              {value} · {label}
                            </span>
                          )}
                        </span>
                      </SiteLink>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>

        <div className="col-span-3 flex flex-col">
          <SiteLink
            href={`/products/${featured.slug}`}
            onClick={onNavigate}
            className="group/feat relative block flex-1 min-h-[14rem] overflow-hidden bg-surface"
          >
            <span className="absolute left-4 top-4 z-10 text-xs text-brand-red tabular-nums font-medium">
              {t('nav.featured')}
            </span>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-3 left-3 font-display text-[7rem] font-semibold leading-none tracking-tight text-black/5"
            >
              {modelMark(featured.model)}
            </span>
            <img
              src={small(featured.cutouts[0])}
              alt={featuredText.name}
              loading="lazy"
              decoding="async"
              className="absolute inset-[10%] h-[80%] w-[80%] object-contain transition-transform duration-700 group-hover/feat:scale-105"
            />
          </SiteLink>
          <p className="mt-4 text-lg font-display font-semibold text-graphite">
            UNIQ {featured.model}
          </p>
          <p className="mt-1 mb-5 text-sm text-muted-foreground line-clamp-2">
            {featuredText.short}
          </p>
          <div onClickCapture={onNavigate}>
            <ExploreLink href="/products">
              {t('nav.allProducts')} ({pad(productContent.length)})
            </ExploreLink>
          </div>
        </div>
      </Container>
    </div>
  );
}

/** The same list inside the mobile menu, two columns per category. */
export function MobileProductsList({
  id,
  onNavigate,
}: {
  id: string;
  onNavigate: () => void;
}) {
  const { t } = useTranslation();
  const lang = useLang();
  return (
    <div id={id} className="mt-5 flex flex-col gap-6">
      {byCategory.map(({ category, items }) => (
        <div key={category}>
          <p className="mb-3 text-xs text-brand-red tabular-nums font-medium">
            {categories[category][lang]}
          </p>
          <ul className="grid grid-cols-2 gap-2">
            {items.map((product) => (
              <li key={product.slug}>
                <SiteLink
                  href={`/products/${product.slug}`}
                  onClick={onNavigate}
                  className="flex items-center gap-2.5 rounded-md bg-surface p-2 text-sm font-semibold text-graphite active:text-brand-red"
                >
                  <img
                    src={small(product.cutouts[0])}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className="size-10 shrink-0 object-contain"
                  />
                  <span className="leading-tight">{product.model}</span>
                </SiteLink>
              </li>
            ))}
          </ul>
        </div>
      ))}
      <SiteLink
        href="/products"
        onClick={onNavigate}
        className="text-xs text-graphite underline underline-offset-4 tabular-nums font-medium"
      >
        {t('nav.allProducts')} ({pad(productContent.length)})
      </SiteLink>
    </div>
  );
}
