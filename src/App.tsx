import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { DocumentHead } from '@/components/seo/DocumentHead';
import { ScrollProgress } from '@/components/ui/ScrollProgress';
import { HomePage } from '@/pages/HomePage';

// Pages other than home are separate chunks, fetched when visited (the prerender waits for them).
const ProductsPage = lazy(() =>
  import('@/pages/ProductsPage').then((m) => ({ default: m.ProductsPage })),
);
const ProductPage = lazy(() =>
  import('@/pages/ProductPage').then((m) => ({ default: m.ProductPage })),
);
const NewsPage = lazy(() =>
  import('@/pages/NewsPage').then((m) => ({ default: m.NewsPage })),
);
const ArticlePage = lazy(() =>
  import('@/pages/ArticlePage').then((m) => ({ default: m.ArticlePage })),
);

/** On navigation: go to the #section if there is one, otherwise to the top. */
function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      // Home sections below the fold load lazily; try again once they are there.
      const scroll = () => document.getElementById(hash.slice(1))?.scrollIntoView();
      scroll();
      const timer = window.setTimeout(scroll, 400);
      return () => window.clearTimeout(timer);
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

/** Everything inside the router: BrowserRouter in the browser, StaticRouter when prerendering. */
export function AppShell() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <DocumentHead />
      <ScrollManager />
      <ScrollProgress />
      <SiteHeader />
      <Suspense fallback={<main className="flex-1" />}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/products/:slug" element={<ProductPage />} />
          <Route path="/news" element={<NewsPage />} />
          <Route path="/news/:slug" element={<ArticlePage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
      <SiteFooter />
    </div>
  );
}

export function App({ basename }: { basename: string }) {
  return (
    <BrowserRouter basename={basename}>
      <AppShell />
    </BrowserRouter>
  );
}
