import { useMemo, useState } from 'react';
import { ArrowRight, ArrowUpRight, Search } from 'lucide-react';
import {
  CATEGORIES,
  SORTED_ARTICLES,
  type Article,
  type CategoryId,
} from '../data/articles';
import { EditorialImage } from './EditorialImage';

interface FrontPageProps {
  activeCategory: CategoryId;
  onSelectCategory: (cat: CategoryId) => void;
  onOpenArticle: (slug: string) => void;
}

export function FrontPage({
  activeCategory,
  onSelectCategory,
  onOpenArticle,
}: FrontPageProps) {
  const [inlineQuery, setInlineQuery] = useState('');

  const leadArticle = SORTED_ARTICLES[0];
  const secondaryArticles = SORTED_ARTICLES.slice(1, 4);

  const filteredArticles = useMemo(() => {
    const q = inlineQuery.trim().toLowerCase();
    return SORTED_ARTICLES.filter((article) => {
      const matchesCat = activeCategory === 'all' || article.category === activeCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        article.categoryLabel.toLowerCase().includes(q) ||
        article.keywords.some((kw) => kw.toLowerCase().includes(q))
      );
    });
  }, [activeCategory, inlineQuery]);

  const showFrontPageTiers = activeCategory === 'all' && inlineQuery.trim() === '';

  return (
    <div className="w-full max-w-[1200px] mx-auto px-4 sm:px-6 py-6 sm:py-12">
      {/* TIER 1: Clean Lead Story (Photo -> Title -> Short Description -> Read Full Article) */}
      {showFrontPageTiers && leadArticle && (
        <section
          aria-labelledby="lead-story-heading"
          className="pb-8 sm:pb-12 border-b border-stone-200 dark:border-zinc-800"
        >
          <article
            onClick={() => onOpenArticle(leadArticle.slug)}
            className="group grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch cursor-pointer"
          >
            <div className="lg:col-span-7 flex min-w-0">
              <EditorialImage
                src={leadArticle.image}
                alt={leadArticle.imageAlt || leadArticle.title}
                aspectClass="aspect-[16/10] lg:aspect-auto w-full lg:h-full"
                className="rounded-lg border border-stone-200 dark:border-zinc-800"
                priority
              />
            </div>

            <div className="lg:col-span-5 flex flex-col justify-between min-w-0 py-1">
              <div>
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-stone-500 dark:text-zinc-400 mb-3">
                  <span className="font-semibold text-red-700 dark:text-red-400">
                    प्रमुख रिपोर्ट
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{leadArticle.categoryLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-editorial-mono">{leadArticle.dateDisplay}</span>
                  <span aria-hidden="true">·</span>
                  <span>{leadArticle.readMinutes} मिनट पढ़ें</span>
                </div>

                <h1
                  id="lead-story-heading"
                  className="headline-balance text-2xl sm:text-3xl lg:text-[2.1rem] font-bold leading-[1.32] text-stone-950 dark:text-zinc-50 group-hover:text-red-700 dark:group-hover:text-red-400 transition-colors duration-150 break-words"
                >
                  {leadArticle.title}
                </h1>

                <p className="mt-4 text-[15px] sm:text-base leading-relaxed text-stone-600 dark:text-zinc-400">
                  {leadArticle.excerpt}
                </p>
              </div>

              <div className="mt-6 pt-5 border-t border-stone-200 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-4">
                <span className="text-xs text-stone-500 dark:text-zinc-400">
                  लेखक:{' '}
                  <strong className="font-medium text-stone-800 dark:text-zinc-200">
                    {leadArticle.author}
                  </strong>
                </span>
                <span className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold rounded-md bg-red-700 text-white group-hover:bg-red-800 transition-colors duration-150 whitespace-nowrap shrink-0">
                  पूरा लेख पढ़ें
                  <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </div>
          </article>
        </section>
      )}

      {/* TIER 2: Secondary Editorial Features (3 structured cards) */}
      {showFrontPageTiers && (
        <section
          aria-labelledby="secondary-features-heading"
          className="py-8 sm:py-12 border-b border-stone-200 dark:border-zinc-800"
        >
          <div className="flex items-baseline justify-between gap-4 mb-6 sm:mb-7">
            <h2
              id="secondary-features-heading"
              className="text-xl sm:text-2xl font-bold text-stone-950 dark:text-zinc-50"
            >
              प्रमुख शिक्षा एवं परीक्षा खबरें
            </h2>
            <span className="hidden sm:inline text-xs text-stone-500 dark:text-zinc-400 font-editorial-mono whitespace-nowrap">
              ताज़ा सत्यापित अपडेट
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-7">
            {secondaryArticles.map((article) => (
              <SecondaryArticleCard
                key={article.slug}
                article={article}
                onOpen={() => onOpenArticle(article.slug)}
              />
            ))}
          </div>
        </section>
      )}

      {/* TIER 3: Interactive Category Filter & Full Archive List */}
      <section aria-labelledby="archive-heading" className={showFrontPageTiers ? 'pt-8 sm:pt-12' : ''}>
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 pb-6 border-b border-stone-200 dark:border-zinc-800">
          <div className="min-w-0">
            <h2
              id="archive-heading"
              className="text-xl sm:text-2xl font-bold text-stone-950 dark:text-zinc-50"
            >
              {CATEGORIES.find((c) => c.id === activeCategory)?.label || 'सभी खबरें'}
            </h2>
            <p className="mt-1 text-sm text-stone-600 dark:text-zinc-400">
              {CATEGORIES.find((c) => c.id === activeCategory)?.description}
            </p>
          </div>

          {/* Inline quick search (16px on mobile to prevent browser auto-zoom) */}
          <div className="relative w-full lg:w-72">
            <Search className="w-4 h-4 text-stone-400 dark:text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={inlineQuery}
              onChange={(e) => setInlineQuery(e.target.value)}
              placeholder="शीर्षक या परीक्षा खोजें..."
              aria-label="लेख सूची में खोजें"
              className="w-full pl-10 pr-4 py-2.5 text-base sm:text-sm rounded-lg bg-white dark:bg-[#18181B] border border-stone-200 dark:border-zinc-800 text-stone-900 dark:text-zinc-100 placeholder:text-stone-400 dark:placeholder:text-zinc-500 focus:outline-none focus:border-red-700 dark:focus:border-red-500 transition-colors"
            />
          </div>
        </div>

        {/* Interactive Category Segmented Control — safe mobile scrolling */}
        <div className="mt-5 w-full overflow-x-auto pb-1">
          <div
            role="tablist"
            aria-label="कैटेगरी फ़िल्टर"
            className="inline-flex items-center gap-1.5 p-1.5 rounded-lg bg-stone-100 dark:bg-zinc-900"
          >
            {CATEGORIES.map((cat) => {
              const active = activeCategory === cat.id;
              const count =
                cat.id === 'all'
                  ? SORTED_ARTICLES.length
                  : SORTED_ARTICLES.filter((a) => a.category === cat.id).length;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onSelectCategory(cat.id)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-white dark:bg-zinc-800 text-stone-950 dark:text-zinc-50 shadow-xs'
                      : 'text-stone-600 dark:text-zinc-400 hover:text-stone-950 dark:hover:text-zinc-100'
                  }`}
                >
                  {cat.label}{' '}
                  <span className="font-editorial-mono text-stone-400 dark:text-zinc-500 ml-1">
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Archive List */}
        {filteredArticles.length === 0 ? (
          <div className="my-10 p-8 sm:p-10 text-center rounded-lg border border-stone-200 dark:border-zinc-800 bg-white dark:bg-[#18181B]">
            <p className="text-base font-medium text-stone-900 dark:text-zinc-100">
              “{inlineQuery}” से संबंधित कोई खबर नहीं मिली।
            </p>
            <p className="mt-1.5 text-sm text-stone-500 dark:text-zinc-400">
              कृपया अन्य शब्द आज़माएं या सभी कैटेगरी देखें।
            </p>
            <button
              type="button"
              onClick={() => {
                setInlineQuery('');
                onSelectCategory('all');
              }}
              className="mt-5 px-4 py-2 text-sm font-medium rounded-md bg-stone-900 dark:bg-zinc-100 text-white dark:text-zinc-950 hover:bg-red-700 dark:hover:bg-red-500 dark:hover:text-white transition-colors cursor-pointer"
            >
              सभी खबरें दिखाएं
            </button>
          </div>
        ) : (
          <div className="mt-6 divide-y divide-stone-200 dark:divide-zinc-800 border-t border-b border-stone-200 dark:border-zinc-800">
            {filteredArticles.map((article, idx) => (
              <article
                key={article.slug}
                onClick={() => onOpenArticle(article.slug)}
                className="group py-6 grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-5 items-center cursor-pointer"
              >
                <div className="md:col-span-2 flex flex-wrap md:flex-col gap-x-2.5 gap-y-1 text-xs text-stone-500 dark:text-zinc-400">
                  <span className="font-editorial-mono text-stone-400 dark:text-zinc-500">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="font-medium text-red-700 dark:text-red-400">
                    {article.categoryLabel}
                  </span>
                  <span className="font-editorial-mono">{article.dateDisplay}</span>
                </div>

                <div className={`${article.image ? 'md:col-span-7' : 'md:col-span-10'} min-w-0`}>
                  <h3 className="headline-balance text-lg sm:text-xl font-bold leading-snug text-stone-950 dark:text-zinc-50 group-hover:text-red-700 dark:group-hover:text-red-400 transition-colors duration-150 break-words">
                    {article.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-stone-600 dark:text-zinc-400 line-clamp-2">
                    {article.excerpt}
                  </p>
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-stone-500 dark:text-zinc-400">
                    <div className="flex flex-wrap items-center gap-2">
                      <span>{article.author}</span>
                      <span aria-hidden="true">·</span>
                      <span>{article.readMinutes} मिनट पढ़ें</span>
                      {article.updatedDisplay && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>अपडेट: {article.updatedDisplay}</span>
                        </>
                      )}
                    </div>
                    <span className="inline-flex items-center gap-1 font-semibold text-red-700 dark:text-red-400">
                      पूरा लेख पढ़ें
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>

                {article.image && (
                  <div className="md:col-span-3 min-w-0">
                    <EditorialImage
                      src={article.image}
                      alt={article.imageAlt || article.title}
                      aspectClass="aspect-[16/10]"
                      className="rounded-md border border-stone-200 dark:border-zinc-800"
                    />
                  </div>
                )}
              </article>
            ))}
          </div>
        )}

        {/* Companion Free Test Series Editorial Notice */}
        <div className="mt-10 sm:mt-12 p-5 sm:p-8 rounded-lg bg-white dark:bg-[#18181B] border border-stone-200 dark:border-zinc-800 flex flex-col md:flex-row md:items-center justify-between gap-5 sm:gap-6">
          <div className="max-w-2xl min-w-0">
            <p className="text-xs font-medium text-red-700 dark:text-red-400">
              राजस्थान प्रतियोगी परीक्षा अभ्यास मंच
            </p>
            <h3 className="mt-1.5 text-lg sm:text-xl font-bold text-stone-950 dark:text-zinc-50">
              Janz Education — Lab Assistant, RUHS व BSTC के लिए 100% फ्री टेस्ट सीरीज़
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-stone-600 dark:text-zinc-400">
              ऑनलाइन मॉक टेस्ट, पिछले वर्षों के प्रश्न पत्र (PYQ) और तुरंत स्कोर विश्लेषण बिना किसी शुल्क के प्राप्त करें।
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onOpenArticle('janz-education-free-test-series')}
              className="px-4 py-2.5 text-sm font-medium rounded-md border border-stone-300 dark:border-zinc-700 text-stone-800 dark:text-zinc-200 hover:bg-stone-100 dark:hover:bg-zinc-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              पूरा लेख पढ़ें
            </button>
            <a
              href="https://janzeducation.online"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium rounded-md bg-red-700 text-white hover:bg-red-800 transition-colors whitespace-nowrap shrink-0"
            >
              पोर्टल खोलें
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

function SecondaryArticleCard({
  article,
  onOpen,
}: {
  article: Article;
  onOpen: () => void;
}) {
  return (
    <article
      onClick={onOpen}
      className="group flex flex-col justify-between bg-white dark:bg-[#18181B] border border-stone-200 dark:border-zinc-800 rounded-lg overflow-hidden cursor-pointer transition-colors duration-150 hover:border-stone-300 dark:hover:border-zinc-700"
    >
      <div>
        <EditorialImage
          src={article.image}
          alt={article.imageAlt || article.title}
          aspectClass="aspect-[4/3]"
        />
        <div className="p-5">
          <div className="flex items-center gap-2 text-xs text-stone-500 dark:text-zinc-400 mb-2.5">
            <span className="font-semibold text-red-700 dark:text-red-400">
              {article.categoryLabel}
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-editorial-mono">{article.dateDisplay}</span>
          </div>

          <h3 className="headline-balance text-lg font-bold leading-snug text-stone-950 dark:text-zinc-50 group-hover:text-red-700 dark:group-hover:text-red-400 transition-colors duration-150">
            {article.shortTitle}
          </h3>

          <p className="mt-2.5 text-sm leading-relaxed text-stone-600 dark:text-zinc-400 line-clamp-3">
            {article.excerpt}
          </p>
        </div>
      </div>

      <div className="px-5 py-3.5 border-t border-stone-100 dark:border-zinc-800/80 flex items-center justify-between text-xs text-stone-500 dark:text-zinc-400">
        <span>{article.readMinutes} मिनट पढ़ें</span>
        <span className="inline-flex items-center gap-1 font-semibold text-red-700 dark:text-red-400">
          पूरा लेख पढ़ें
          <ArrowRight className="w-3.5 h-3.5" />
        </span>
      </div>
    </article>
  );
}
