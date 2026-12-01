import { useState, useRef, useEffect } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { gsap } from '@/animations/gsap';
import { useGSAP } from '@gsap/react';
import { useTranslation } from 'react-i18next';

import { Container } from '@/components/ui/Container';
import { mainNavigation } from '@/config/navigation';
import { siteConfig } from '@/config/site';
import { useLockBodyScroll } from '@/hooks/useLockBodyScroll';
import { cn } from '@/lib/cn';
import { SiteLink } from '@/components/ui/SiteLink';
import { buttonClass } from '@/components/ui/button-styles';
import { LanguageSwitcher } from '@/components/ui/LanguageSwitcher';
import { MobileProductsList, ProductsMegaPanel } from './ProductsMenu';

export function SiteHeader() {
  const { t } = useTranslation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const navRef = useRef<HTMLDivElement>(null);
  const menuToggleRef = useRef<HTMLButtonElement>(null);
  const [isProductsOpen, setIsProductsOpen] = useState(false);
  const [isMobileProductsOpen, setIsMobileProductsOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout>>();
  const { pathname } = useLocation();

  useLockBodyScroll(isMobileMenuOpen);

  // Products drop-down: opens on hover or click, closes shortly after the pointer leaves.
  const openProducts = () => {
    clearTimeout(closeTimer.current);
    setIsProductsOpen(true);
  };
  const closeProductsSoon = () => {
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setIsProductsOpen(false), 160);
  };
  const closeProducts = () => {
    clearTimeout(closeTimer.current);
    setIsProductsOpen(false);
  };

  useEffect(() => {
    setIsProductsOpen(false);
    setIsMobileProductsOpen(false);
  }, [pathname]);

  useEffect(() => () => clearTimeout(closeTimer.current), []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setIsProductsOpen(false);
      if (isMobileMenuOpen) {
        setIsMobileMenuOpen(false);
        menuToggleRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [isMobileMenuOpen]);

  useGSAP(
    () => {
      if (!headerRef.current) return;
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from(headerRef.current, {
          y: -100,
          duration: 1,
          ease: 'power3.out',
          clearProps: 'all',
        });

        if (navRef.current) {
          gsap.from(navRef.current.children, {
            y: -20,
            opacity: 0,
            duration: 0.8,
            stagger: 0.1,
            ease: 'power2.out',
            delay: 0.2,
            clearProps: 'all',
          });
        }
      });

      return () => mm.revert();
    },
    { scope: headerRef },
  );

  return (
    <header
      ref={headerRef}
      className={cn(
        'fixed top-0 left-0 z-50 w-full transition-all duration-300',
        // No backdrop-filter while a menu is open: it would make the fixed mobile
        // menu size itself to the header instead of the screen.
        isMobileMenuOpen || isProductsOpen
          ? 'bg-pure-white border-b border-black/[0.06] py-3'
          : isScrolled
            ? 'bg-white/80 backdrop-blur-xl border-b border-black/[0.06] py-3'
            : 'bg-transparent border-b border-transparent py-4 lg:py-5',
      )}
    >
      <Container
        as="nav"
        aria-label={t('nav.primaryLabel')}
        className="flex items-center justify-between gap-6 lg:grid lg:grid-cols-[1fr_auto_1fr]"
      >
        <SiteLink href="/" className="relative z-50 inline-flex items-center justify-self-start" aria-label={t('nav.homeLabel')}>
          <img
            src={`${import.meta.env.BASE_URL}media/brand/uniq-wordmark.webp`}
            alt="UNIQ"
            width={77}
            height={24}
            className="h-[22px] w-auto lg:h-6"
          />
        </SiteLink>

        <div ref={navRef} className="hidden items-center gap-8 lg:flex">
          {mainNavigation.map((item) => {
            const active = item.href.startsWith('/') && !item.href.includes('#') && pathname.startsWith(item.href);
            const linkClass = (on: boolean) =>
              cn(
                'group relative py-2 text-sm font-medium transition-colors duration-300',
                on ? 'text-graphite' : 'text-graphite/70 hover:text-graphite',
              );
            const underline = (on: boolean) => (
              <span
                aria-hidden="true"
                className={cn(
                  'absolute -bottom-px left-0 h-px w-full origin-left bg-brand-red transition-transform duration-300 group-hover:scale-x-100 group-focus-visible:scale-x-100',
                  on ? 'scale-x-100' : 'scale-x-0',
                )}
              />
            );
            return item.href === '/products' ? (
              <div key={item.href} className="flex items-center gap-1" onMouseEnter={openProducts} onMouseLeave={closeProductsSoon}>
                <SiteLink href={item.href} onClick={closeProducts} className={linkClass(active || isProductsOpen)}>
                  {t(item.label)}
                  {underline(active || isProductsOpen)}
                </SiteLink>
                <button
                  type="button"
                  onClick={() => (isProductsOpen ? closeProducts() : openProducts())}
                  aria-expanded={isProductsOpen}
                  aria-controls="products-menu"
                  aria-label={t('nav.productsMenu')}
                  className="inline-flex size-5 items-center justify-center rounded text-graphite/50 transition-colors hover:text-graphite focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-red"
                >
                  <ChevronDown size={13} strokeWidth={1.75} className={cn('transition-transform duration-300', isProductsOpen && 'rotate-180')} />
                </button>
                {isProductsOpen && <ProductsMegaPanel id="products-menu" onNavigate={closeProducts} />}
              </div>
            ) : (
              <SiteLink key={item.href} href={item.href} className={linkClass(active)}>
                {t(item.label)}
                {underline(active)}
              </SiteLink>
            );
          })}
        </div>

        <div className="hidden items-center justify-self-end gap-1 lg:flex">
          <LanguageSwitcher />
          <span aria-hidden="true" className="mx-2 h-4 w-px bg-black/10" />
          <a
            href={siteConfig.warrantyLookupUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonClass('ghost', 'sm', 'px-3')}
          >
            {t('nav.warranty')}
          </a>
          <SiteLink
            href="/products"
            className={buttonClass('primary', 'sm', 'ml-2')}
          >
            {t('nav.explore')}
          </SiteLink>
        </div>

        <div className="relative z-50 flex items-center gap-1 lg:hidden">
          <LanguageSwitcher />
          <button
            ref={menuToggleRef}
            type="button"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="inline-flex size-11 items-center justify-center rounded-full text-graphite transition-colors hover:bg-black/[0.04] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-red"
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-menu"
            aria-label={t(isMobileMenuOpen ? 'nav.menuClose' : 'nav.menuOpen')}
          >
            {isMobileMenuOpen ? <X size={22} strokeWidth={1.5} /> : <Menu size={22} strokeWidth={1.5} />}
          </button>
        </div>
      </Container>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div
          id="mobile-menu"
          className="fixed inset-0 top-[60px] z-40 bg-pure-white px-6 py-8 lg:hidden flex flex-col gap-6 overflow-y-auto"
        >
          {mainNavigation.map((item) =>
            item.href === '/products' ? (
              <div key={item.href} className="border-b border-border pb-4">
                <div className="flex items-center justify-between gap-4">
                  <SiteLink
                    href={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-2xl font-semibold text-graphite hover:text-brand-red transition-colors focus-visible:outline-none focus-visible:text-brand-red"
                  >
                    {t(item.label)}
                  </SiteLink>
                  <button
                    type="button"
                    onClick={() => setIsMobileProductsOpen((v) => !v)}
                    aria-expanded={isMobileProductsOpen}
                    aria-controls="mobile-products-menu"
                    aria-label={t('nav.productsMenu')}
                    className="inline-flex size-11 items-center justify-center rounded-full border border-border text-graphite focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-red"
                  >
                    <ChevronDown size={20} className={cn('transition-transform duration-300', isMobileProductsOpen && 'rotate-180')} />
                  </button>
                </div>
                {isMobileProductsOpen && (
                  <MobileProductsList id="mobile-products-menu" onNavigate={() => setIsMobileMenuOpen(false)} />
                )}
              </div>
            ) : (
              <SiteLink
                key={item.href}
                href={item.href}
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  menuToggleRef.current?.focus();
                }}
                className="text-2xl font-semibold text-graphite border-b border-border pb-4 hover:text-brand-red transition-colors focus-visible:outline-none focus-visible:text-brand-red"
              >
                {t(item.label)}
              </SiteLink>
            ),
          )}
          <div className="flex flex-col gap-3 mt-8 pb-10">
            <a
              href={siteConfig.warrantyLookupUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setIsMobileMenuOpen(false)}
              className={buttonClass('secondary', 'lg', 'w-full')}
            >
              {t('nav.warranty')}
            </a>
            <SiteLink
              href="/products"
              onClick={() => setIsMobileMenuOpen(false)}
              className={buttonClass('primary', 'lg', 'w-full')}
            >
              {t('nav.explore')}
            </SiteLink>
          </div>
        </div>
      )}
    </header>
  );
}
