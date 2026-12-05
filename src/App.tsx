import { useCallback, useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import {
  getArticleBySlug,
  SORTED_ARTICLES,
  type CategoryId,
} from './data/articles';
import { type StaticPageId } from './data/pages';
import {
  applyDocumentSeo,
  buildArticleSeo,
  buildHomeSeo,
  buildStaticPageSeo,
} from './utils/seo';
import { Header, type RouteState } from './components/Header';
import { FrontPage } from './components/FrontPage';
import { ArticleReader } from './components/ArticleReader';
import { StaticPage } from './components/StaticPage';
import { Footer } from './components/Footer';
import { SearchModal } from './components/SearchModal';

const VALID_CATEGORIES: CategoryId[] = ['all', 'exam-news', 'exam-paper', 'results', 'rajasthan', 'test-series'];
const VALID_PAGES: StaticPageId[] = ['about', 'contact', 'privacy-policy', 'terms'];

function resolveLegacySlug(pathname: string): string | undefined {
  let decoded = pathname;
  try {
    decoded = decodeURIComponent(pathname);
  } catch {
    decoded = pathname;
  }
  const normalized = decoded.toLowerCase().replace(/\/+$/, '');
  for (const article of SORTED_ARTICLES) {
    if (
      article.legacyPaths?.some(
        (legacy) => legacy.toLowerCase().replace(/\/+$/, '') === normalized
      )
    ) {
      return article.slug;
    }
    if (normalized.endsWith(`/${article.slug}.html`)) {
      return article.slug;
    }
  }
  if (normalized.endsWith('/janz-education.html')) {
    return 'janz-education-free-test-series';
  }
  return undefined;
}

function parseLocationToRoute(): { route: RouteState; category: CategoryId } {
  const legacySlug = resolveLegacySlug(window.location.pathname);
  if (legacySlug) {
    window.history.replaceState(null, '', `/post/${legacySlug}/`);
    return { route: { view: 'article', slug: legacySlug }, category: 'all' };
  }

  const cleanPath = window.location.pathname.replace(/^\/+|\/+$/g, '');
  const cleanHash = window.location.hash.replace(/^#\/?|\/+$/g, '');
  const target = cleanPath || cleanHash;

  if (!target) return { route: { view: 'home' }, category: 'all' };

  if (target.startsWith('post/')) {
    const slug = target.slice(5).replace(/\/+$/, '');
    if (getArticleBySlug(slug)) {
      return { route: { view: 'article', slug }, category: 'all' };
    }
  }

  if (target.startsWith('category/')) {
    const cat = target.slice(9).replace(/\/+$/, '') as CategoryId;
    if (VALID_CATEGORIES.includes(cat)) {
      return { route: { view: 'home', category: cat }, category: cat };
    }
  }

  if (VALID_PAGES.includes(target as StaticPageId)) {
    return { route: { view: 'page', pageId: target as StaticPageId }, category: 'all' };
  }

  return { route: { view: 'home' }, category: 'all' };
}

export default function App() {
  const initial = parseLocationToRoute();
  const [route, setRoute] = useState<RouteState>(initial.route);
  const [activeCategory, setActiveCategory] = useState<CategoryId>(initial.category);
  const [searchOpen, setSearchOpen] = useState(false);
  const [showBackTop, setShowBackTop] = useState(false);
  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      return localStorage.getItem('janz_theme') === 'dark';
    } catch {
      return false;
    }
  });

  // Sync dark class cleanly to <html>
  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('janz_theme', isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage failures in restricted contexts
    }
  }, [isDark]);

  // Listen for browser back/forward navigation (clean URLs + legacy hash fallback)
  useEffect(() => {
    const syncRoute = () => {
      const next = parseLocationToRoute();
      setRoute(next.route);
      if (next.route.view === 'home') {
        setActiveCategory(next.category);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('popstate', syncRoute);
    window.addEventListener('hashchange', syncRoute);
    return () => {
      window.removeEventListener('popstate', syncRoute);
      window.removeEventListener('hashchange', syncRoute);
    };
  }, []);

  // Keyboard shortcut Ctrl/Cmd + K for instant search
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Back-to-top visibility
  useEffect(() => {
    const onScroll = () => setShowBackTop(window.scrollY > 420);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Dynamically sync complete SEO metadata + Schema.org JSON-LD on every route change
  useEffect(() => {
    const origin = window.location.origin;
    if (route.view === 'article') {
      const art = getArticleBySlug(route.slug);
      if (art) {
        applyDocumentSeo(buildArticleSeo(origin, art));
        return;
      }
    } else if (route.view === 'page') {
      applyDocumentSeo(buildStaticPageSeo(origin, route.pageId));
      return;
    }
    applyDocumentSeo(buildHomeSeo(origin, activeCategory));
  }, [route, activeCategory]);

  const navigateHome = useCallback((category: CategoryId = 'all') => {
    setActiveCategory(category);
    setRoute({ view: 'home', category });
    const nextPath = category === 'all' ? '/' : `/category/${category}/`;
    if (window.location.pathname !== nextPath || window.location.hash) {
      window.history.pushState(null, '', nextPath);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const navigateArticle = useCallback((slug: string) => {
    setRoute({ view: 'article', slug });
    const nextPath = `/post/${slug}/`;
    if (window.location.pathname !== nextPath || window.location.hash) {
      window.history.pushState(null, '', nextPath);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const navigatePage = useCallback((pageId: StaticPageId) => {
    setRoute({ view: 'page', pageId });
    const nextPath = `/${pageId}/`;
    if (window.location.pathname !== nextPath || window.location.hash) {
      window.history.pushState(null, '', nextPath);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const activeArticle =
    route.view === 'article' ? getArticleBySlug(route.slug) : undefined;

  return (
    <div className="min-h-screen w-full flex flex-col bg-[#FAFAF9] text-stone-900 dark:bg-[#0F0F10] dark:text-zinc-100 transition-colors duration-200">
      <Header
        route={route}
        activeCategory={activeCategory}
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        onNavigateHome={navigateHome}
        onNavigatePage={navigatePage}
        onOpenSearch={() => setSearchOpen(true)}
      />

      <main className="flex-1 w-full">
        {route.view === 'article' && activeArticle ? (
          <ArticleReader
            article={activeArticle}
            onBack={navigateHome}
            onOpenArticle={navigateArticle}
          />
        ) : route.view === 'page' ? (
          <StaticPage
            pageId={route.pageId}
            onBackHome={() => navigateHome('all')}
          />
        ) : (
          <FrontPage
            activeCategory={activeCategory}
            onSelectCategory={navigateHome}
            onOpenArticle={navigateArticle}
          />
        )}
      </main>

      <Footer
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        onNavigateHome={navigateHome}
        onNavigatePage={navigatePage}
      />

      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectArticle={navigateArticle}
      />

      {showBackTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="ऊपर जाएं"
          className="fixed bottom-5 right-5 z-30 inline-flex items-center justify-center w-11 h-11 rounded-full bg-stone-900 dark:bg-zinc-100 text-white dark:text-zinc-950 shadow-lg hover:bg-red-700 dark:hover:bg-red-500 dark:hover:text-white transition-colors cursor-pointer"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}
