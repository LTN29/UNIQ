import React from 'react';
import ReactDOM from 'react-dom/client';

import '@fontsource/be-vietnam-pro/latin-400.css';
import '@fontsource/be-vietnam-pro/vietnamese-400.css';
import '@fontsource/be-vietnam-pro/latin-500.css';
import '@fontsource/be-vietnam-pro/vietnamese-500.css';
import '@fontsource/be-vietnam-pro/latin-600.css';
import '@fontsource/be-vietnam-pro/vietnamese-600.css';
import '@fontsource/be-vietnam-pro/latin-700.css';
import '@fontsource/be-vietnam-pro/vietnamese-700.css';
import '@fontsource/be-vietnam-pro/latin-800.css';
import '@fontsource/be-vietnam-pro/vietnamese-800.css';
import '@fontsource/noto-serif/latin-400.css';
import '@fontsource/noto-serif/vietnamese-400.css';
import '@fontsource/noto-serif/latin-700.css';
import '@fontsource/noto-serif/vietnamese-700.css';

import { App } from '@/App';
import '@/styles/globals.css';
import i18n from '@/i18n/config';
import { detectSite } from '@/i18n/site';

// The URL decides the language: uniqvietnam.com → Vietnamese, /ja → Japanese, otherwise English.
const base = import.meta.env.BASE_URL.replace(/\/$/, '');
const pathname = window.location.pathname.slice(base.length) || '/';
const site = detectSite(window.location.hostname, pathname);
i18n.changeLanguage(site.lang);

// The prerendered HTML is replaced by the live app (same content, now interactive).
ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
  <React.StrictMode>
    <App basename={`${base}${site.prefix}`} />
  </React.StrictMode>,
);
