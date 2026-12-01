import { Fragment, useRef } from 'react';
import { gsap } from '@/animations/gsap';
import { useGSAP } from '@gsap/react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { ExploreLink } from '@/components/ui/ExploreLink';
import { SiteLink } from '@/components/ui/SiteLink';
import { VisualPlaceholder } from '@/components/ui/VisualPlaceholder';
import { IMAGES } from '@/constants/images';

/** The three appliances in the hero photo, left to right. */
const PICTURED = [
  { slug: 'falcon-q5', model: 'Falcon Q5' },
  { slug: 'flow-c6-pro', model: 'Flow C6 Pro' },
  { slug: 'vortex-x5', model: 'Vortex X5' },
];

/**
 * Hero in the manner of Japanese appliance brands (Balmuda, Muji, Panasonic Design): the product photo
 * leads, the copy is small with generous line spacing and sits low beside it, a vertical label marks the
 * page edge, and the photo carries a numbered caption naming what is shown.
 */
export function HeroSection() {
  const { t } = useTranslation();
  const sectionRef = useRef<HTMLElement>(null);
  const textLinesRef = useRef<HTMLDivElement>(null);
  const visualRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

        // Photo first: a slow, quiet reveal from the bottom.
        tl.fromTo(
          visualRef.current,
          { clipPath: 'inset(100% 0% 0% 0%)' },
          { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.4, ease: 'expo.inOut' },
        );
        const img = visualRef.current?.querySelector('.visual-inner');
        if (img) {
          tl.fromTo(
            img,
            { scale: 1.06 },
            { scale: 1, duration: 1.6, ease: 'expo.out' },
            '-=1.4',
          );
        }

        // Then the copy, line by line, without rotation.
        if (textLinesRef.current) {
          const lines = textLinesRef.current.querySelectorAll('.reveal > *');
          tl.fromTo(
            lines,
            { y: '100%', opacity: 0 },
            { y: '0%', opacity: 1, duration: 1, stagger: 0.08 },
            '-=0.9',
          );
        }
      });

      return () => mm.revert();
    },
    { scope: sectionRef },
  );

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative overflow-hidden border-b border-border/50 bg-pure-white pt-24 pb-16 md:pt-32 md:pb-24 lg:pt-36 lg:pb-28 scroll-mt-24"
    >
      {/* Vertical label at the page edge (tategaki), desktop only. */}
      <p
        aria-hidden="true"
        className="pointer-events-none absolute left-6 top-36 hidden text-xs font-medium text-muted-foreground [writing-mode:vertical-rl] xl:block"
      >
        {t('hero.subtitle')}
      </p>

      <Container className="grid items-end gap-10 lg:grid-cols-12 lg:gap-8">
        {/* Photo: first on phones, the larger part on desktop. */}
        <figure className="order-first lg:order-last lg:col-span-7">
          <div
            ref={visualRef}
            className="relative aspect-[16/9] w-full overflow-hidden bg-surface"
          >
            <div className="visual-inner h-full w-full">
              <VisualPlaceholder
                variant="white"
                label="UNIQ Falcon Q5, Flow C6 Pro, Vortex X5"
                className="h-full w-full rounded-none border-none"
                src={IMAGES.bannerLight}
                sizes="(min-width: 1024px) 58vw, 100vw"
                priority
                imageMode="cover"
                assetSpec={{
                  type: 'studio',
                  aspectRatio: '16/9',
                  composition: 'premium minimalist studio shot',
                }}
              />
            </div>
          </div>
          <figcaption className="mt-4 flex items-center gap-4 text-xs text-muted-foreground">
            <span className="type-index w-auto">01</span>
            <span aria-hidden="true" className="h-px w-8 bg-brand-red" />
            <span>
              {PICTURED.map((p, i) => (
                <Fragment key={p.slug}>
                  {i > 0 && <span aria-hidden="true"> · </span>}
                  <SiteLink
                    href={`/products/${p.slug}`}
                    className="transition-colors hover:text-graphite"
                  >
                    {p.model}
                  </SiteLink>
                </Fragment>
              ))}
            </span>
          </figcaption>
        </figure>

        {/* Copy: small, airy, aligned to the bottom of the photo. */}
        <div ref={textLinesRef} className="relative z-10 lg:col-span-5 lg:pb-10 lg:pr-8">
          <div className="reveal mb-6 overflow-hidden xl:hidden">
            <p className="type-eyebrow">{t('hero.subtitle')}</p>
          </div>

          <h1 className="font-display text-3xl font-semibold leading-[1.45] text-graphite md:text-4xl lg:text-[2.5rem]">
            <span className="reveal block overflow-hidden">
              <span className="block">
                {t('hero.title1')} {t('hero.title2')}
              </span>
            </span>
            <span className="reveal block overflow-hidden">
              <span className="block">
                {t('hero.title3')} {t('hero.title4')}
              </span>
            </span>
          </h1>

          <div className="reveal mt-6 overflow-hidden md:mt-8">
            <p className="max-w-sm text-base leading-[1.9] text-muted-foreground">
              {t('hero.description')}
            </p>
          </div>

          <div className="reveal mt-8 overflow-hidden md:mt-10">
            <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
              <Button href="#products" size="lg" arrow>
                {t('hero.explore')}
              </Button>
              <ExploreLink href="#technology">{t('hero.tech')}</ExploreLink>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
