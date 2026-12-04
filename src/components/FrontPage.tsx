import { ArrowRight, ArrowUpRight } from 'lucide-react';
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
  const isAllView = activeCategory === 'all';
  const leadArticle = isAllView ? SORTED_ARTICLES[0] : undefined;

  // Strictly newest-to-oldest order with ZERO repetition of the Lead Story
  const remainingArticles = isAllView
    ? SORTED_ARTICLES.slice(1)
    : SORTED_ARTICLES.filter((a) => a.category === activeCategory);

  const activeCategoryMeta = CATEGORIES.find((c) => c.id === activeCategory);

  return (
    <div className="w-full max-w-[1200px] mx-auto px-4 sm:px-6 py-6 sm:py-10">
      {/* LEAD STORY (Newest post on top — Photo -> Title -> Short Description -> Read Full Article) */}
      {leadArticle && (
        <section
          aria-labelledby="lead-story-heading"
          className="pb-8 sm:pb-10 border-b border-stone-200 dark:border-zinc-800"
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
                    {leadArticle.categoryLabel}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-editorial-mono">{leadArticle.dateDisplay}</span>
                  <span aria-hidden="true">·</span>
                  <span>{leadArticle.readMinutes} मिनट पढ़ें</span>
                </div>

                <h1
                  id="lead-story-heading"
                  className="headline-balance text-2xl sm:text-3xl lg:text-[2.05rem] font-bold leading-[1.32] text-stone-950 dark:text-zinc-50 group-hover:text-red-700 dark:group-hover:text-red-400 transition-colors duration-150 break-words"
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

      {/* CATEGORY FILTER & CHRONOLOGICAL POSTS (Zero duplicates, single search in header) */}
      <section aria-labelledby="posts-feed-heading" className={leadArticle ? 'pt-8 sm:pt-10' : ''}>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-stone-200 dark:border-zinc-800">
          <div className="min-w-0">
            <h2
              id="posts-feed-heading"
              className="text-xl sm:text-2xl font-bold text-stone-950 dark:text-zinc-50"
            >
              {isAllView ? 'अन्य ताज़ा खबरें' : activeCategoryMeta?.label || 'खबरें'}
            </h2>
            {!isAllView && activeCategoryMeta?.description && (
              <p className="mt-1 text-sm text-stone-600 dark:text-zinc-400">
                {activeCategoryMeta.description}
              </p>
            )}
          </div>

          <div className="w-full sm:w-auto overflow-x-auto pb-1">
            <div
              role="tablist"
              aria-label="कैटेगरी फ़िल्टर"
              className="inline-flex items-center gap-1.5 p-1 rounded-lg bg-stone-100 dark:bg-zinc-900"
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
                    className={`px-3 py-1.5 text-xs sm:text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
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
        </div>

        {/* Chronological Grid — Each Post Appears Exactly Once */}
        <div className="mt-7 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {remainingArticles.map((article) => (
            <ArticleCard
              key={article.slug}
              article={article}
              onOpen={() => onOpenArticle(article.slug)}
            />
          ))}
        </div>

        {/* Companion Free Test Series Notice */}
        <div className="mt-12 p-5 sm:p-8 rounded-lg bg-white dark:bg-[#18181B] border border-stone-200 dark:border-zinc-800 flex flex-col md:flex-row md:items-center justify-between gap-5 sm:gap-6">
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

function ArticleCard({
  article,
  onOpen,
}: {
  article: Article;
  onOpen: () => void;
}) {
  return (
    <article
      onClick={onOpen}
      className="group flex flex-col justify-between bg-white dark:bg-[#18181B] border border-stone-200 dark:border-zinc-800 rounded-lg overflow-hidden cursor-pointer transition-colors duration-150 hover:border-stone-300 dark:hover:border-zinc-700 min-w-0"
    >
      <div>
        <EditorialImage
          src={article.image}
          alt={article.imageAlt || article.title}
          aspectClass="aspect-[16/10]"
          fallbackLabel={article.categoryLabel}
        />
        <div className="p-5">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-stone-500 dark:text-zinc-400 mb-2.5">
            <span className="font-semibold text-red-700 dark:text-red-400">
              {article.categoryLabel}
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-editorial-mono">{article.dateDisplay}</span>
          </div>

          <h3 className="headline-balance text-lg font-bold leading-snug text-stone-950 dark:text-zinc-50 group-hover:text-red-700 dark:group-hover:text-red-400 transition-colors duration-150 break-words">
            {article.title}
          </h3>

          <p className="mt-2.5 text-sm leading-relaxed text-stone-600 dark:text-zinc-400 line-clamp-3">
            {article.excerpt}
          </p>
        </div>
      </div>

      <div className="px-5 py-3.5 border-t border-stone-100 dark:border-zinc-800/80 flex items-center justify-between text-xs text-stone-500 dark:text-zinc-400">
        <span>{article.readMinutes} मिनट पढ़ें</span>
        <span className="inline-flex items-center gap-1 font-semibold text-red-700 dark:text-red-400 whitespace-nowrap">
          पूरा लेख पढ़ें
          <ArrowRight className="w-3.5 h-3.5" />
        </span>
      </div>
    </article>
  );
}
