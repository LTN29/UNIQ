import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useLocation } from 'react-router-dom';

import {
  getDomainProfile,
  isLanguageCode,
  languages,
  savePreferredLanguage,
  type LanguageCode,
} from '@/i18n/domainLocale';
import { languageHref } from '@/i18n/site';
import { cn } from '@/lib/cn';

export function LanguageSwitcher() {
  const { i18n } = useTranslation();
  const { pathname, hash } = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const availableLanguages = getDomainProfile().availableLanguages;
  const visibleLanguages = languages.filter((language) =>
    availableLanguages.includes(language.code),
  );

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  if (visibleLanguages.length <= 1) {
    return null;
  }

  // Each language has its own URL, so switching is a normal link (crawlable, shareable).
  const hrefFor = (lng: LanguageCode) =>
    languageHref(pathname, lng, window.location.hostname, import.meta.env.BASE_URL) + hash;

  const resolvedLanguage = i18n.resolvedLanguage ?? '';
  const activeLanguage = isLanguageCode(resolvedLanguage)
    ? resolvedLanguage
    : i18n.language;
  const currentLang =
    visibleLanguages.find((language) => language.code === activeLanguage) ??
    visibleLanguages[0];

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="inline-flex h-9 min-w-9 items-center justify-center rounded-md px-2.5 text-[13px] font-medium text-graphite/70 transition-colors hover:bg-black/[0.04] hover:text-graphite focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-red"
        aria-expanded={isOpen}
        aria-label={currentLang.label}
      >
        <span className="uppercase tracking-wide">{currentLang.code}</span>
      </button>

      {isOpen && (
        <div className="absolute right-0 z-50 mt-2 w-40 overflow-hidden rounded-lg border border-black/[0.06] bg-pure-white shadow-[0_16px_40px_-12px_rgb(23_25_28/0.18)]">
          <div className="p-1">
            {visibleLanguages.map((lang) => (
              <a
                key={lang.code}
                href={hrefFor(lang.code)}
                hrefLang={lang.code}
                lang={lang.code}
                onClick={() => savePreferredLanguage(lang.code)}
                className={cn(
                  'flex w-full items-center justify-between rounded-md px-3 py-2 text-left text-[13px] transition-colors',
                  activeLanguage === lang.code
                    ? 'font-medium text-graphite'
                    : 'text-graphite/70 hover:bg-surface hover:text-graphite',
                )}
              >
                {lang.label}
                {activeLanguage === lang.code && <span aria-hidden="true" className="size-1.5 rounded-full bg-brand-red" />}
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
