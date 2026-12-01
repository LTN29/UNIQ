import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import enTranslation from './locales/en/translation.json';
import jaTranslation from './locales/ja/translation.json';
import viTranslation from './locales/vi/translation.json';
import { getInitialLanguage } from './domainLocale';
import { noWidow } from '@/lib/typography';

const resources = {
  en: {
    translation: enTranslation,
  },
  ja: {
    translation: jaTranslation,
  },
  vi: {
    translation: viTranslation,
  },
};

// Every UI string: never leave one word alone on the last line (see src/lib/typography.ts).
i18n
  .use({
    type: 'postProcessor',
    name: 'noWidow',
    process: (value: string) => noWidow(value),
  })
  .use(initReactI18next)
  .init({
    postProcess: ['noWidow'],
    resources,
    lng: getInitialLanguage(),
    fallbackLng: 'en',
    supportedLngs: ['en', 'ja', 'vi'],
    interpolation: {
      escapeValue: false, // react already safes from xss
    },
  });

export default i18n;
