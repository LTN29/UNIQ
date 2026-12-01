/* eslint-disable react-refresh/only-export-components -- server entry, not hot-reloaded */
import { StrictMode } from 'react';
import { renderToPipeableStream } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import { Writable } from 'node:stream';
import { AppShell } from '@/App';
import i18n from '@/i18n/config';
import type { LanguageCode } from '@/i18n/domainLocale';

export { buildHead, allPaths } from '@/seo/head';
export { renderHeadTags } from '@/seo/render-head';
// Raw copy for llms.txt (no non-breaking spaces in plain-text output).
export { productContent, productTextRaw as productText } from '@/content/products';
export { postContent, postTextRaw as postText } from '@/content/posts';
export { canonicalUrl, LANGS, htmlLang } from '@/i18n/site';

/** Renders one page (path without language prefix) to HTML, waiting for lazy sections. */
export async function render(path: string, lang: LanguageCode, basename = ''): Promise<string> {
  await i18n.changeLanguage(lang);
  return new Promise((resolve, reject) => {
    let html = '';
    const sink = new Writable({
      write(chunk, _enc, done) {
        html += chunk.toString();
        done();
      },
      final(done) {
        resolve(html);
        done();
      },
    });
    const { pipe } = renderToPipeableStream(
      <StrictMode>
        <StaticRouter basename={basename || undefined} location={`${basename}${path}`}>
          <AppShell />
        </StaticRouter>
      </StrictMode>,
      {
        onAllReady() {
          pipe(sink);
        },
        onShellError: reject,
        onError(error) {
          reject(error);
        },
      },
    );
  });
}
