import { useRef } from 'react';
import { gsap } from '@/animations/gsap';
import { useGSAP } from '@gsap/react';
import { useTranslation } from 'react-i18next';
import { Container } from '@/components/ui/Container';
import { ExploreLink } from '@/components/ui/ExploreLink';
import { NewsCard } from '@/components/sections/NewsCard';
import { sortedPosts } from '@/content/posts';

export function NewsSection() {
  const { t } = useTranslation();
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        if (gridRef.current) {
          // Stagger articles
          const articles = gridRef.current.children;

          gsap.fromTo(
            articles,
            { y: 40, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.8,
              stagger: 0.15,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: sectionRef.current,
                start: 'top 75%',
              },
            },
          );

          // Mask reveal for thumbnails
          const thumbs = gridRef.current.querySelectorAll('.news-thumb-mask');
          gsap.fromTo(
            thumbs,
            { clipPath: 'inset(100% 0% 0% 0%)' },
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              duration: 1,
              stagger: 0.15,
              ease: 'power3.inOut',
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
      id="news"
      ref={sectionRef}
      className="py-20 md:py-24 lg:py-28 bg-pure-white scroll-mt-24"
    >
      <Container>
        <div className="flex justify-between items-end gap-6 mb-12 border-b border-border/50 pb-8">
          <h2 className="type-display text-graphite">
            {t('newsSection.sectionTitle')}
          </h2>
          <ExploreLink href="/news">{t('pages.allNews')}</ExploreLink>
        </div>

        <div ref={gridRef} className="grid md:grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-10 md:gap-x-6 md:gap-y-14">
          {sortedPosts.slice(0, 3).map((post, i) => (
            <NewsCard key={post.slug} post={post} large={i === 0} />
          ))}
        </div>
      </Container>
    </section>
  );
}
