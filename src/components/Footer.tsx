import { ArrowUpRight, Moon, Sun } from 'lucide-react';
import type { CategoryId } from '../data/types';
import { SITE_INFO, type StaticPageId } from '../data/pages';

interface FooterProps {
  isDark: boolean;
  onToggleTheme: () => void;
  onNavigateHome: (category?: CategoryId) => void;
  onNavigatePage: (pageId: StaticPageId) => void;
}

export function Footer({
  isDark,
  onToggleTheme,
  onNavigateHome,
  onNavigatePage,
}: FooterProps) {
  return (
    <footer className="mt-16 border-t border-stone-200 dark:border-zinc-800 bg-white dark:bg-[#141416]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Column 1: Brand & Mission */}
          <div>
            <button
              type="button"
              onClick={() => onNavigateHome('all')}
              className="font-display text-xl font-bold tracking-tight text-stone-950 dark:text-zinc-50 cursor-pointer"
            >
              <span className="text-red-700 dark:text-red-500">JANZ</span> TALES
            </button>
            <p className="mt-3 text-sm leading-relaxed text-stone-600 dark:text-zinc-400">
              राजस्थान और भारत की परीक्षा न्यूज़, बोर्ड रिजल्ट्स, एडमिट कार्ड और शिक्षा से जुड़ी प्रमाणित हिंदी खबरें।
            </p>
            <p className="mt-3 text-xs text-stone-500 dark:text-zinc-500">
              संस्थापक: {SITE_INFO.founder}
            </p>
          </div>

          {/* Column 2: Working Categories (Zero 404s) */}
          <div>
            <h3 className="text-sm font-semibold text-stone-950 dark:text-zinc-100 mb-3.5">
              प्रमुख विभाग
            </h3>
            <ul className="space-y-2.5 text-sm text-stone-600 dark:text-zinc-400">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateHome('exam-news')}
                  className="hover:text-red-700 dark:hover:text-red-400 transition-colors cursor-pointer"
                >
                  परीक्षा न्यूज़
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateHome('exam-paper')}
                  className="hover:text-red-700 dark:hover:text-red-400 transition-colors cursor-pointer"
                >
                  एग्जाम पेपर
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateHome('results')}
                  className="hover:text-red-700 dark:hover:text-red-400 transition-colors cursor-pointer"
                >
                  बोर्ड रिजल्ट्स (RBSE)
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateHome('rajasthan')}
                  className="hover:text-red-700 dark:hover:text-red-400 transition-colors cursor-pointer"
                >
                  राजस्थान अपडेट
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateHome('test-series')}
                  className="hover:text-red-700 dark:hover:text-red-400 transition-colors cursor-pointer"
                >
                  फ्री टेस्ट सीरीज़
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Institutional Pages (English for AdSense clarity) */}
          <div>
            <h3 className="text-sm font-semibold text-stone-950 dark:text-zinc-100 mb-3.5">
              Site Info &amp; Policies
            </h3>
            <ul className="space-y-2.5 text-sm text-stone-600 dark:text-zinc-400">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigatePage('about')}
                  className="hover:text-red-700 dark:hover:text-red-400 transition-colors cursor-pointer"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigatePage('contact')}
                  className="hover:text-red-700 dark:hover:text-red-400 transition-colors cursor-pointer"
                >
                  Contact Us
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigatePage('privacy-policy')}
                  className="hover:text-red-700 dark:hover:text-red-400 transition-colors cursor-pointer"
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigatePage('terms')}
                  className="hover:text-red-700 dark:hover:text-red-400 transition-colors cursor-pointer"
                >
                  Terms &amp; Conditions
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Verified Real Links Only (No # dead links) */}
          <div>
            <h3 className="text-sm font-semibold text-stone-950 dark:text-zinc-100 mb-3.5">
              आधिकारिक चैनल
            </h3>
            <ul className="space-y-2.5 text-sm text-stone-600 dark:text-zinc-400">
              <li>
                <a
                  href={SITE_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-red-700 dark:hover:text-red-400 transition-colors"
                >
                  Instagram ({SITE_INFO.instagramHandle})
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </li>
              <li>
                <a
                  href={SITE_INFO.companionSite}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-red-700 dark:hover:text-red-400 transition-colors"
                >
                  Janz Education Test Portal
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE_INFO.primaryEmail}`}
                  className="hover:text-red-700 dark:hover:text-red-400 transition-colors"
                >
                  {SITE_INFO.primaryEmail}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-stone-200 dark:border-zinc-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-500 dark:text-zinc-500">
          <p>© {new Date().getFullYear()} JANZ TALES ({SITE_INFO.domain}). सर्वाधिकार सुरक्षित।</p>
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onToggleTheme}
              className="inline-flex items-center gap-1.5 font-medium text-stone-700 dark:text-zinc-300 hover:text-red-700 dark:hover:text-red-400 transition-colors whitespace-nowrap cursor-pointer"
              aria-label={isDark ? 'लाइट मोड चालू करें' : 'डार्क मोड चालू करें'}
            >
              {isDark ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
              <span>{isDark ? 'लाइट मोड' : 'डार्क मोड'}</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
