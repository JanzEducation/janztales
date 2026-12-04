import { useCallback, useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { getArticleBySlug, type CategoryId } from './data/articles';
import { STATIC_PAGES, type StaticPageId } from './data/pages';
import { Header, type RouteState } from './components/Header';
import { FrontPage } from './components/FrontPage';
import { ArticleReader } from './components/ArticleReader';
import { StaticPage } from './components/StaticPage';
import { Footer } from './components/Footer';
import { SearchModal } from './components/SearchModal';

function parseHashToRoute(): { route: RouteState; category: CategoryId } {
  const hash = window.location.hash.replace(/^#\/?/, '');
  if (!hash) return { route: { view: 'home' }, category: 'all' };

  if (hash.startsWith('post/')) {
    const slug = hash.slice(5);
    if (getArticleBySlug(slug)) {
      return { route: { view: 'article', slug }, category: 'all' };
    }
  }

  if (hash.startsWith('category/')) {
    const cat = hash.slice(9) as CategoryId;
    if (['all', 'exam-news', 'results', 'rajasthan', 'test-series'].includes(cat)) {
      return { route: { view: 'home', category: cat }, category: cat };
    }
  }

  if (['about', 'contact', 'privacy-policy', 'terms'].includes(hash)) {
    return { route: { view: 'page', pageId: hash as StaticPageId }, category: 'all' };
  }

  return { route: { view: 'home' }, category: 'all' };
}

export default function App() {
  const initial = parseHashToRoute();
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

  // Listen for browser back/forward hash navigation
  useEffect(() => {
    const onHashChange = () => {
      const next = parseHashToRoute();
      setRoute(next.route);
      if (next.route.view === 'home') {
        setActiveCategory(next.category);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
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

  // Sync dynamic document title for SEO & browser tabs
  useEffect(() => {
    if (route.view === 'article') {
      const art = getArticleBySlug(route.slug);
      document.title = art ? `${art.shortTitle} | JANZ TALES` : 'JANZ TALES';
    } else if (route.view === 'page') {
      const page = STATIC_PAGES[route.pageId];
      document.title = `${page.title} | JANZ TALES`;
    } else {
      document.title = 'JANZ TALES — शिक्षा, परीक्षा न्यूज़ और बोर्ड रिजल्ट्स';
    }
  }, [route]);

  const navigateHome = useCallback((category: CategoryId = 'all') => {
    setActiveCategory(category);
    setRoute({ view: 'home', category });
    const nextHash = category === 'all' ? '' : `#category/${category}`;
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash || window.location.pathname);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const navigateArticle = useCallback((slug: string) => {
    setRoute({ view: 'article', slug });
    const nextHash = `#post/${slug}`;
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const navigatePage = useCallback((pageId: StaticPageId) => {
    setRoute({ view: 'page', pageId });
    const nextHash = `#${pageId}`;
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const activeArticle =
    route.view === 'article' ? getArticleBySlug(route.slug) : undefined;

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAF9] text-stone-900 dark:bg-[#0F0F10] dark:text-zinc-100 transition-colors duration-200">
      <Header
        route={route}
        activeCategory={activeCategory}
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        onNavigateHome={navigateHome}
        onNavigatePage={navigatePage}
        onOpenSearch={() => setSearchOpen(true)}
      />

      <main className="flex-1">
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

      <Footer onNavigateHome={navigateHome} onNavigatePage={navigatePage} />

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
          className="fixed bottom-6 right-6 z-30 inline-flex items-center justify-center w-11 h-11 rounded-full bg-stone-900 dark:bg-zinc-100 text-white dark:text-zinc-950 shadow-lg hover:bg-red-700 dark:hover:bg-red-500 dark:hover:text-white transition-colors cursor-pointer"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}
