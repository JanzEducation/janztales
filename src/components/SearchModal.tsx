import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { SORTED_ARTICLES } from '../data/articles';

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
  onSelectArticle: (slug: string) => void;
}

export function SearchModal({ open, onClose, onSelectArticle }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      window.setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const trimmedQuery = query.trim();

  const results = useMemo(() => {
    const q = trimmedQuery.toLowerCase();
    if (!q) return [];
    return SORTED_ARTICLES.filter((a) => {
      const inMeta =
        a.title.toLowerCase().includes(q) ||
        a.excerpt.toLowerCase().includes(q) ||
        a.categoryLabel.toLowerCase().includes(q) ||
        a.keywords.some((kw) => kw.toLowerCase().includes(q));
      if (inMeta) return true;
      return a.blocks.some((b) => {
        if ('text' in b && typeof b.text === 'string') {
          return b.text.toLowerCase().includes(q);
        }
        return false;
      });
    });
  }, [trimmedQuery]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="खबरें खोजें"
      className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-stone-950/60 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-xl bg-white dark:bg-[#18181B] border border-stone-200 dark:border-zinc-800 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 sm:px-5 py-3.5 border-b border-stone-200 dark:border-zinc-800">
          <Search className="w-5 h-5 text-stone-400 dark:text-zinc-500 shrink-0" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="खबरें खोजें..."
            className="w-full bg-transparent text-base text-stone-950 dark:text-zinc-50 placeholder:text-stone-400 dark:placeholder:text-zinc-500 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="खोज बंद करें"
            className="inline-flex items-center justify-center w-9 h-9 rounded-md text-stone-500 dark:text-zinc-400 hover:bg-stone-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto divide-y divide-stone-100 dark:divide-zinc-800/80">
          {!trimmedQuery ? (
            <div className="py-10 px-6 text-center text-sm text-stone-500 dark:text-zinc-400">
              खोजने के लिए कोई शब्द या विषय लिखें।
            </div>
          ) : results.length === 0 ? (
            <div className="py-10 px-6 text-center text-sm text-stone-500 dark:text-zinc-400">
              “{trimmedQuery}” से संबंधित कोई खबर नहीं मिली।
            </div>
          ) : (
            results.map((article) => (
              <button
                key={article.slug}
                type="button"
                onClick={() => {
                  onSelectArticle(article.slug);
                  onClose();
                }}
                className="group w-full text-left px-5 py-4 hover:bg-stone-50 dark:hover:bg-zinc-900/70 transition-colors flex items-center justify-between gap-4 cursor-pointer"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2 text-xs text-stone-500 dark:text-zinc-400">
                    <span className="font-medium text-red-700 dark:text-red-400">
                      {article.categoryLabel}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-editorial-mono">{article.dateDisplay}</span>
                  </div>
                  <p className="mt-1 text-sm sm:text-base font-semibold text-stone-950 dark:text-zinc-100 group-hover:text-red-700 dark:group-hover:text-red-400 transition-colors truncate">
                    {article.title}
                  </p>
                </div>
                <ArrowRight className="w-4 h-4 text-stone-400 group-hover:text-red-700 dark:group-hover:text-red-400 shrink-0" />
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
