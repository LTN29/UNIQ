import { Fragment } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Container } from '@/components/ui/Container';
import { footerNavigation } from '@/config/navigation';
import { SiteLink } from '@/components/ui/SiteLink';
import { siteConfig } from '@/config/site';
export function SiteFooter() {
  const { t } = useTranslation();
  const legalDisclosureParts = t('footer.legalDisclosure').split('SIMI.vn');
  const { contact, socialLinks } = siteConfig;
  const socials: [string, string][] = [
    ['Facebook', socialLinks.facebook],
    ['YouTube', socialLinks.youtube],
    ['TikTok', socialLinks.tiktok],
    ['Instagram', socialLinks.instagram],
  ];

  return (
    <footer className="bg-graphite text-silver py-16 md:py-20 border-t border-silver/10">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 mb-14 md:mb-20">
          <div className="col-span-1 lg:col-span-2">
            <SiteLink
              href="/"
              className="inline-block mb-6 transition-opacity hover:opacity-80"
            >
              <span className="text-3xl font-display font-semibold text-pure-white tracking-tight">
                UNIQ
              </span>
            </SiteLink>
            <p className="text-silver/70 max-w-sm text-sm leading-relaxed">
              {t('footer.desc')}
            </p>
            <ul className="mt-8 flex flex-col gap-2 text-sm text-silver/70">
              <li>
                {t('footer.hotline')}:{' '}
                <a href={contact.hotlineHref} className="font-medium text-pure-white hover:text-brand-red transition-colors">
                  {contact.hotline}
                </a>
              </li>
              <li>
                {t('footer.email')}:{' '}
                <a href={`mailto:${contact.email}`} className="font-medium text-pure-white hover:text-brand-red transition-colors">
                  {contact.email}
                </a>
              </li>
              <li>
                <a href={contact.zaloUrl} target="_blank" rel="noopener noreferrer" className="font-medium text-pure-white hover:text-brand-red transition-colors">
                  {t('footer.zalo')}
                </a>
                <span className="text-silver/50"> · {t('footer.hours')}</span>
              </li>
            </ul>
            <div className="mt-6">
              <h4 className="sr-only">{t('footer.follow')}</h4>
              <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
                {socials.map(([label, href]) => (
                  <li key={label}>
                    <a href={href} target="_blank" rel="noopener noreferrer" className="text-silver/70 hover:text-brand-red transition-colors">
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {footerNavigation.map((group) => (
            <div key={group.title}>
              <h4 className="text-pure-white font-semibold mb-6 text-xs">
                {t(group.title)}
              </h4>
              <ul className="flex flex-col gap-4">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <SiteLink
                      href={link.href}
                      className="text-silver/70 hover:text-brand-red text-sm transition-colors group inline-flex items-center gap-2"
                    >
                      {t(link.label)}
                      <ArrowUpRight
                        size={14}
                        className="opacity-0 -translate-y-1 translate-x-1 transition-all group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0"
                      />
                    </SiteLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <section className="mt-12 border-t border-silver/10 pt-8" aria-labelledby="footer-legal-title">
          <h2 id="footer-legal-title" className="text-pure-white text-sm font-semibold mb-3">
            {t('footer.legalTitle')}
          </h2>
          <p className="max-w-5xl text-sm leading-relaxed text-silver/70">
            {legalDisclosureParts.map((part, index) => (
              <Fragment key={index}>
                {part}
                {index < legalDisclosureParts.length - 1 && (
                  <a href={siteConfig.simiUrl} target="_blank" rel="noopener noreferrer" className="text-pure-white underline underline-offset-2">
                    {t('footer.simiLink')}
                  </a>
                )}
              </Fragment>
            ))}
          </p>
          <div className="mt-4 flex flex-col gap-2 text-xs text-silver/60 md:flex-row md:flex-wrap md:gap-x-6">
            <span>{t('footer.siteOperator')}: {siteConfig.legalEntity.name}</span>
            <span>{t('footer.taxCode')}: {siteConfig.legalEntity.taxId}</span>
            {siteConfig.legalEntity.address && <span>{t('footer.address')}: {siteConfig.legalEntity.address}</span>}
            {siteConfig.legalEntity.hotline && <span>{t('footer.hotline')}: {siteConfig.legalEntity.hotline}</span>}
            {siteConfig.legalEntity.email && <span>{t('footer.email')}: {siteConfig.legalEntity.email}</span>}
          </div>
          <div className="mt-2 mb-8 flex flex-col gap-2 text-xs text-silver/60 md:flex-row md:flex-wrap md:gap-x-6">
            {contact.stores.map((store) => (
              <span key={store.city}>
                {t('footer.store', { city: t(`footer.${store.city}`) })}: {store.address}
              </span>
            ))}
          </div>
        </section>

        <div className="pt-8 border-t border-silver/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-silver/50">
          <p>{t('footer.copyright')}</p>
          <div className="flex gap-6">
            <a href={siteConfig.privacyPolicyUrl} target="_blank" rel="noopener noreferrer" className="hover:text-pure-white transition-colors">
              {t('footer.privacy')}
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
