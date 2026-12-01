import React from 'react';
import ReactDOM from 'react-dom/client';

import '@fontsource/be-vietnam-pro/latin-400.css';
import '@fontsource/be-vietnam-pro/vietnamese-400.css';
import '@fontsource/be-vietnam-pro/latin-500.css';
import '@fontsource/be-vietnam-pro/vietnamese-500.css';
import '@fontsource/be-vietnam-pro/latin-600.css';
import '@fontsource/be-vietnam-pro/vietnamese-600.css';

import { App } from '@/App';
import '@/styles/globals.css';
import i18n from '@/i18n/config';
import { detectSite } from '@/i18n/site';

// The URL decides the language: uniqvietnam.com → Vietnamese, /ja → Japanese, otherwise English.
const base = import.meta.env.BASE_URL.replace(/\/$/, '');
const pathname = window.location.pathname.slice(base.length) || '/';
const site = detectSite(window.location.hostname, pathname);
i18n.changeLanguage(site.lang);

// Prerendered pages are hydrated (the HTML stays, React attaches to it); the dev server renders from scratch.
const rootElement = document.getElementById('root') as HTMLElement;
const app = (
  <React.StrictMode>
    <App basename={`${base}${site.prefix}`} />
  </React.StrictMode>
);
if (rootElement.hasChildNodes()) ReactDOM.hydrateRoot(rootElement, app);
else ReactDOM.createRoot(rootElement).render(app);
