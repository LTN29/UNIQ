import { useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { gsap } from '@/animations/gsap';
import { useGSAP } from '@gsap/react';
import { useTranslation } from 'react-i18next';
import { Container } from '@/components/ui/Container';
import { supportData } from '@/data';

export function SupportSection() {
  const { t } = useTranslation();
  const sectionRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        if (listRef.current) {
          const items = listRef.current.children;
          gsap.fromTo(
            items,
            { y: 40, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 1,
              stagger: 0.15,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: sectionRef.current,
                start: 'top 75%',
              },
            },
          );
        }
      });

      return () => mm.revert();
    },
    { scope: sectionRef },
  );

  return (
    <section
      id="support"
      ref={sectionRef}
      className="py-16 md:py-24 lg:py-32 bg-pure-white scroll-mt-24"
    >
      <Container>
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 md:mb-20 lg:mb-24 gap-8">
          <div>
            <p className="type-eyebrow mb-6">{t('supportSection.subtitle')}</p>
            <h2 className="type-display text-graphite max-w-3xl">
              {t('supportSection.title1')}
              {t('supportSection.title2')}
            </h2>
          </div>
        </div>

        <div ref={listRef} className="flex flex-col">
          {supportData.map((item, index) => {
            return (
              <a
                key={item.id}
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                className={`group flex flex-col md:flex-row md:items-center justify-between py-10 md:py-12 border-t border-border/50 transition-colors duration-500 hover:bg-surface/50 ${index === supportData.length - 1 ? 'border-b' : ''}`}
              >
                <div className="flex items-baseline gap-6 md:gap-8 mb-4 md:mb-0 md:w-1/2">
                  <span className="type-index">
                    0{index + 1}
                  </span>
                  <h3
                    className="type-item text-graphite transition-colors group-hover:text-brand-red"
                  >
                    {t(item.title)}
                  </h3>
                </div>

                <div className="pl-14 md:pl-0 md:w-1/3 md:pr-8">
                  <p className="text-muted-foreground text-base md:text-lg">
                    {t(item.description)}
                  </p>
                </div>

                <div className="mt-6 md:mt-0 pl-14 md:pl-0 flex md:justify-end md:w-1/6">
                  <span
                    aria-hidden="true"
                    className="inline-flex size-11 items-center justify-center rounded-full border border-graphite/15 text-graphite transition-colors duration-200 group-hover:border-brand-red group-hover:bg-brand-red group-hover:text-pure-white"
                  >
                    <ArrowUpRight className="size-5" strokeWidth={1.75} />
                  </span>
                </div>
              </a>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
