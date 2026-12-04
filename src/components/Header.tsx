import { useState } from 'react';
import { Menu, Moon, Search, Sun, X } from 'lucide-react';
import type { CategoryId } from '../data/articles';
import type { StaticPageId } from '../data/pages';

export type RouteState =
  | { view: 'home'; category?: CategoryId }
  | { view: 'article'; slug: string }
  | { view: 'page'; pageId: StaticPageId };

interface HeaderProps {
  route: RouteState;
  activeCategory: CategoryId;
  isDark: boolean;
  onToggleTheme: () => void;
  onNavigateHome: (category?: CategoryId) => void;
  onNavigatePage: (pageId: StaticPageId) => void;
  onOpenSearch: () => void;
}

const NAV_ITEMS: { label: string; action: 'home' | 'exam-news' | 'results' | 'rajasthan' | 'about' }[] = [
  { label: 'होम', action: 'home' },
  { label: 'परीक्षा न्यूज़', action: 'exam-news' },
  { label: 'रिजल्ट्स', action: 'results' },
  { label: 'राजस्थान', action: 'rajasthan' },
  { label: 'परिचय', action: 'about' },
];

export function Header({
  route,
  activeCategory,
  isDark,
  onToggleTheme,
  onNavigateHome,
  onNavigatePage,
  onOpenSearch,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const todayHindi = new Intl.DateTimeFormat('hi-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date());

  const handleNavClick = (action: (typeof NAV_ITEMS)[number]['action']) => {
    setMobileMenuOpen(false);
    if (action === 'about') {
      onNavigatePage('about');
    } else if (action === 'home') {
      onNavigateHome('all');
    } else {
      onNavigateHome(action);
    }
  };

  const isNavActive = (action: (typeof NAV_ITEMS)[number]['action']) => {
    if (action === 'about') return route.view === 'page' && route.pageId === 'about';
    if (route.view !== 'home') return false;
    if (action === 'home') return activeCategory === 'all';
    return activeCategory === action;
  };

  return (
    <>
      <header className="sticky top-0 z-40 bg-[#FAFAF9]/95 dark:bg-[#0F0F10]/95 backdrop-blur-sm border-b border-stone-200 dark:border-zinc-800">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            className="font-display text-xl sm:text-2xl font-bold tracking-tight text-stone-900 dark:text-zinc-50 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red-700"
          >
            <span className="text-red-700 dark:text-red-500">JANZ</span> TALES
          </button>

          {/* Zone 2: 5 concise single-line text navigation links */}
          <nav
            aria-label="मुख्य नेविगेशन"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-stone-600 dark:text-zinc-400"
          >
            {NAV_ITEMS.map((item) => {
              const active = isNavActive(item.action);
              return (
                <button
                  key={item.action}
                  type="button"
                  onClick={() => handleNavClick(item.action)}
                  className={`py-1 whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 border-b-2 ${
                    active
                      ? 'text-stone-950 dark:text-zinc-50 border-red-700 dark:border-red-500 font-semibold'
                      : 'border-transparent hover:text-stone-950 dark:hover:text-zinc-100 hover:border-stone-300 dark:hover:border-zinc-700'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary action (Search) + mobile menu trigger */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenSearch}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-md bg-stone-900 text-white dark:bg-zinc-100 dark:text-zinc-950 hover:bg-red-700 dark:hover:bg-red-500 dark:hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              aria-label="खबरें खोजें"
            >
              <Search className="w-4 h-4 shrink-0" />
              <span>खोजें</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-md border border-stone-200 dark:border-zinc-800 text-stone-700 dark:text-zinc-300 hover:bg-stone-100 dark:hover:bg-zinc-900 transition-colors cursor-pointer"
              aria-label={mobileMenuOpen ? 'मेन्यू बंद करें' : 'मेन्यू खोलें'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label="मोबाइल नेविगेशन"
            className="md:hidden border-t border-stone-200 dark:border-zinc-800 bg-white dark:bg-[#141416] px-4 py-3"
          >
            <div className="flex flex-col divide-y divide-stone-100 dark:divide-zinc-800/80">
              {NAV_ITEMS.map((item) => {
                const active = isNavActive(item.action);
                return (
                  <button
                    key={item.action}
                    type="button"
                    onClick={() => handleNavClick(item.action)}
                    className={`w-full text-left py-3 px-2 text-base font-medium transition-colors cursor-pointer ${
                      active
                        ? 'text-red-700 dark:text-red-400 font-semibold'
                        : 'text-stone-700 dark:text-zinc-300 hover:text-stone-950 dark:hover:text-zinc-50'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onNavigatePage('contact');
                }}
                className="w-full text-left py-3 px-2 text-base font-medium text-stone-700 dark:text-zinc-300 hover:text-stone-950 dark:hover:text-zinc-50 cursor-pointer"
              >
                संपर्क करें
              </button>
            </div>
          </nav>
        )}
      </header>

      {/* Editorial Utility Ribbon (non-sticky so mobile sticky height stays strictly under 15%) */}
      <div className="border-b border-stone-200 dark:border-zinc-800 bg-white dark:bg-[#141416]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-3 text-xs text-stone-600 dark:text-zinc-400">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="font-medium text-stone-800 dark:text-zinc-200 whitespace-nowrap">
              राजस्थान शिक्षा संस्करण
            </span>
            <span aria-hidden="true" className="text-stone-300 dark:text-zinc-700">
              ·
            </span>
            <span className="font-editorial-mono truncate">{todayHindi}</span>
            <span aria-hidden="true" className="hidden sm:inline text-stone-300 dark:text-zinc-700">
              ·
            </span>
            <span className="hidden sm:inline truncate">janztales.online</span>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <button
              type="button"
              onClick={() => onNavigatePage('contact')}
              className="hover:text-stone-950 dark:hover:text-zinc-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              संपर्क व सुझाव
            </button>
            <span aria-hidden="true" className="text-stone-300 dark:text-zinc-700">
              /
            </span>
            <button
              type="button"
              onClick={onToggleTheme}
              className="inline-flex items-center gap-1.5 font-medium text-stone-700 dark:text-zinc-300 hover:text-red-700 dark:hover:text-red-400 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              aria-label={isDark ? 'लाइट मोड चालू करें' : 'डार्क मोड चालू करें'}
            >
              {isDark ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
              <span>{isDark ? 'लाइट मोड' : 'डार्क मोड'}</span>
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
