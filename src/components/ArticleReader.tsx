import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Copy,
  Printer,
  Share2,
} from 'lucide-react';
import {
  getRelatedArticles,
  type Article,
  type CategoryId,
  type ContentBlock,
} from '../data/articles';
import { EditorialImage } from './EditorialImage';
import { AutoLinkText } from './AutoLinkText';

interface ArticleReaderProps {
  article: Article;
  onBack: (category?: CategoryId) => void;
  onOpenArticle: (slug: string) => void;
}

type FontScale = 'sm' | 'md' | 'lg';

export function ArticleReader({
  article,
  onBack,
  onOpenArticle,
}: ArticleReaderProps) {
  const [readProgress, setReadProgress] = useState(0);
  const [fontScale, setFontScale] = useState<FontScale>('md');
  const [copied, setCopied] = useState(false);

  const headings = useMemo(
    () =>
      article.blocks.filter(
        (b): b is Extract<ContentBlock, { type: 'heading' }> =>
          b.type === 'heading' && b.level === 2
      ),
    [article]
  );

  const related = useMemo(
    () => getRelatedArticles(article.slug, article.category, 3),
    [article]
  );

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - window.innerHeight;
      if (scrollable <= 0) {
        setReadProgress(0);
        return;
      }
      const pct = Math.min(100, Math.max(0, (window.scrollY / scrollable) * 100));
      setReadProgress(pct);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [article.slug]);

  const shareUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/post/${article.slug}/`
      : `https://janztales.online/post/${article.slug}/`;

  const whatsappShareHref = `https://wa.me/?text=${encodeURIComponent(
    `${article.title}\n\nपूरी खबर पढ़ें: ${shareUrl}`
  )}`;

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const proseSizeClass =
    fontScale === 'sm'
      ? 'text-[15px] leading-[1.78]'
      : fontScale === 'lg'
        ? 'text-[18px] leading-[1.88]'
        : 'text-[16.5px] leading-[1.82]';

  return (
    <>
      {/* Thin editorial reading depth bar */}
      <div
        aria-hidden="true"
        className="fixed top-16 left-0 right-0 h-[2px] z-30 bg-stone-200/60 dark:bg-zinc-800/60 pointer-events-none"
      >
        <div
          className="h-full bg-red-700 dark:bg-red-500 origin-left transition-transform duration-100"
          style={{ transform: `scaleX(${readProgress / 100})` }}
        />
      </div>

      <article className="w-full max-w-[1200px] mx-auto px-4 sm:px-6 py-6 sm:py-12">
        {/* Top Breadcrumb & Reading Comfort Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-stone-200 dark:border-zinc-800">
          <div className="flex items-center gap-2 text-xs sm:text-sm text-stone-500 dark:text-zinc-400 min-w-0">
            <button
              type="button"
              onClick={() => onBack('all')}
              className="inline-flex items-center gap-1.5 font-medium text-stone-800 dark:text-zinc-200 hover:text-red-700 dark:hover:text-red-400 transition-colors cursor-pointer whitespace-nowrap"
            >
              <ArrowLeft className="w-4 h-4 shrink-0" />
              सभी खबरें
            </button>
            <span aria-hidden="true">/</span>
            <button
              type="button"
              onClick={() => onBack(article.category)}
              className="hover:text-red-700 dark:hover:text-red-400 transition-colors cursor-pointer truncate"
            >
              {article.categoryLabel}
            </button>
          </div>

          {/* Font Size Switcher for comfortable Hindi reading */}
          <div
            className="flex items-center gap-1 p-1 rounded-md bg-stone-100 dark:bg-zinc-900 border border-stone-200 dark:border-zinc-800 shrink-0"
            role="group"
            aria-label="अक्षर का आकार बदलें"
          >
            {(
              [
                { id: 'sm', label: 'अ-' },
                { id: 'md', label: 'अ' },
                { id: 'lg', label: 'अ+' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setFontScale(opt.id)}
                className={`px-2.5 py-1 text-xs font-medium rounded transition-colors cursor-pointer ${
                  fontScale === opt.id
                    ? 'bg-white dark:bg-zinc-800 text-stone-950 dark:text-zinc-50 shadow-xs'
                    : 'text-stone-600 dark:text-zinc-400 hover:text-stone-950 dark:hover:text-zinc-100'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Asymmetric 70/30 Editorial Reading Grid */}
        <div className="mt-7 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Main Reading Column (Optimal 65-72ch measure) */}
          <div className="lg:col-span-8 min-w-0 max-w-full lg:max-w-[72ch]">
            {/* Unboxed Metadata */}
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs sm:text-sm text-stone-500 dark:text-zinc-400">
              <span className="font-semibold text-red-700 dark:text-red-400">
                {article.categoryLabel}
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-editorial-mono">{article.dateDisplay}</span>
              {article.updatedDisplay && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>अपडेट: {article.updatedDisplay}</span>
                </>
              )}
              <span aria-hidden="true">·</span>
              <span>{article.readMinutes} मिनट पढ़ें</span>
            </div>

            <h1 className="mt-3.5 headline-balance text-2xl sm:text-3xl lg:text-[2.25rem] font-bold leading-[1.3] text-stone-950 dark:text-zinc-50 break-words">
              {article.title}
            </h1>

            <p className="mt-4 text-base sm:text-lg leading-relaxed text-stone-600 dark:text-zinc-400">
              {article.excerpt}
            </p>

            {/* Author & Share Action Row */}
            <div className="mt-6 py-4 border-y border-stone-200 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-4">
              <div className="text-sm text-stone-600 dark:text-zinc-400">
                लेखक:{' '}
                <a
                  href={article.authorHandle}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-stone-900 dark:text-zinc-100 hover:text-red-700 dark:hover:text-red-400 transition-colors"
                >
                  {article.author}
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={whatsappShareHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border border-stone-200 dark:border-zinc-800 text-stone-700 dark:text-zinc-300 hover:border-stone-400 dark:hover:border-zinc-600 transition-colors whitespace-nowrap"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  WhatsApp शेयर
                </a>
                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border border-stone-200 dark:border-zinc-800 text-stone-700 dark:text-zinc-300 hover:border-stone-400 dark:hover:border-zinc-600 transition-colors whitespace-nowrap cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                      लिंक कॉपी हुआ
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      लिंक कॉपी करें
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border border-stone-200 dark:border-zinc-800 text-stone-700 dark:text-zinc-300 hover:border-stone-400 dark:hover:border-zinc-600 transition-colors whitespace-nowrap cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" />
                  प्रिंट
                </button>
              </div>
            </div>

            {/* Hero Editorial Figure */}
            {article.image && (
              <figure className="mt-7">
                <EditorialImage
                  src={article.image}
                  alt={article.imageAlt || article.title}
                  aspectClass="aspect-[16/9]"
                  className="rounded-lg border border-stone-200 dark:border-zinc-800"
                  priority
                />
                {article.imageCaption && (
                  <figcaption className="mt-2.5 text-xs leading-relaxed text-stone-500 dark:text-zinc-400">
                    {article.imageCaption}
                  </figcaption>
                )}
              </figure>
            )}

            {/* Structured Article Body */}
            <div className={`mt-8 space-y-6 text-stone-800 dark:text-zinc-200 ${proseSizeClass}`}>
              {article.blocks.map((block, index) => (
                <ArticleBlock key={index} block={block} />
              ))}
            </div>
          </div>

          {/* Sticky Right Margin Rail (Quick Facts + TOC + Related) */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-7">
            {/* Quick Summary Definition List */}
            {article.quickFacts.length > 0 && (
              <section className="p-5 rounded-lg bg-white dark:bg-[#18181B] border border-stone-200 dark:border-zinc-800">
                <h2 className="text-sm font-bold text-stone-950 dark:text-zinc-50 pb-3 border-b border-stone-200 dark:border-zinc-800">
                  मुख्य विवरण (एक नज़र में)
                </h2>
                <dl className="mt-3.5 divide-y divide-stone-100 dark:divide-zinc-800/80 text-sm">
                  {article.quickFacts.map((fact) => (
                    <div key={fact.label} className="py-2.5 first:pt-0 last:pb-0">
                      <dt className="text-xs text-stone-500 dark:text-zinc-400">
                        {fact.label}
                      </dt>
                      <dd className="mt-0.5 font-medium text-stone-900 dark:text-zinc-100 font-editorial-mono break-words">
                        <AutoLinkText text={fact.value} />
                      </dd>
                    </div>
                  ))}
                </dl>
              </section>
            )}

            {/* Table of Contents */}
            {headings.length > 1 && (
              <nav
                aria-label="लेख की विषय-सूची"
                className="p-5 rounded-lg bg-white dark:bg-[#18181B] border border-stone-200 dark:border-zinc-800"
              >
                <h2 className="text-sm font-bold text-stone-950 dark:text-zinc-50 pb-3 border-b border-stone-200 dark:border-zinc-800">
                  इस लेख में
                </h2>
                <ol className="mt-3.5 space-y-2.5 text-sm">
                  {headings.map((h, i) => (
                    <li key={h.id} className="flex items-baseline gap-2.5">
                      <span className="font-editorial-mono text-xs text-stone-400 dark:text-zinc-500 shrink-0">
                        {String(i + 1).padStart(2, '0')}.
                      </span>
                      <a
                        href={`#${h.id}`}
                        className="text-stone-700 dark:text-zinc-300 hover:text-red-700 dark:hover:text-red-400 transition-colors leading-snug"
                      >
                        {h.text}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            )}

            {/* Related Articles (Strict non-duplicate list) */}
            <section className="p-5 rounded-lg bg-white dark:bg-[#18181B] border border-stone-200 dark:border-zinc-800">
              <h2 className="text-sm font-bold text-stone-950 dark:text-zinc-50 pb-3 border-b border-stone-200 dark:border-zinc-800">
                संबंधित खबरें
              </h2>
              <div className="mt-3.5 divide-y divide-stone-100 dark:divide-zinc-800/80">
                {related.map((item) => (
                  <button
                    key={item.slug}
                    type="button"
                    onClick={() => onOpenArticle(item.slug)}
                    className="group w-full text-left py-3 first:pt-0 last:pb-0 cursor-pointer"
                  >
                    <div className="flex items-center gap-1.5 text-xs text-stone-500 dark:text-zinc-400">
                      <span className="text-red-700 dark:text-red-400 font-medium">
                        {item.categoryLabel}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-editorial-mono">{item.dateDisplay}</span>
                    </div>
                    <h3 className="mt-1 text-sm font-semibold leading-snug text-stone-900 dark:text-zinc-100 group-hover:text-red-700 dark:group-hover:text-red-400 transition-colors">
                      {item.shortTitle}
                    </h3>
                  </button>
                ))}
              </div>
            </section>
          </aside>
        </div>

        {/* Bottom Next Story Bar */}
        {related[0] && (
          <div className="mt-14 pt-8 border-t border-stone-200 dark:border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-xs text-stone-500 dark:text-zinc-400">अगली महत्वपूर्ण रिपोर्ट</p>
              <p className="mt-1 text-base sm:text-lg font-bold text-stone-950 dark:text-zinc-50">
                {related[0].shortTitle}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onOpenArticle(related[0].slug)}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-md bg-stone-900 dark:bg-zinc-100 text-white dark:text-zinc-950 hover:bg-red-700 dark:hover:bg-red-500 dark:hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              रिपोर्ट पढ़ें
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </article>
    </>
  );
}

function ArticleBlock({ block }: { block: ContentBlock }) {
  switch (block.type) {
    case 'paragraph':
      return (
        <p className="break-words">
          <AutoLinkText text={block.text} />
        </p>
      );

    case 'heading':
      if (block.level === 2) {
        return (
          <h2
            id={block.id}
            className="scroll-mt-24 pt-4 text-xl sm:text-2xl font-bold leading-snug text-stone-950 dark:text-zinc-50 border-t border-stone-200 dark:border-zinc-800"
          >
            {block.text}
          </h2>
        );
      }
      return (
        <h3
          id={block.id}
          className="scroll-mt-24 pt-2 text-lg font-bold text-stone-900 dark:text-zinc-100"
        >
          {block.text}
        </h3>
      );

    case 'callout': {
      const toneStyles =
        block.tone === 'important'
          ? 'bg-amber-50/70 dark:bg-amber-950/30 border-amber-200 dark:border-amber-900/60'
          : block.tone === 'success'
            ? 'bg-emerald-50/70 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-900/60'
            : 'bg-stone-100/80 dark:bg-zinc-900 border-stone-200 dark:border-zinc-800';

      const labelColor =
        block.tone === 'important'
          ? 'text-amber-900 dark:text-amber-300'
          : block.tone === 'success'
            ? 'text-emerald-900 dark:text-emerald-300'
            : 'text-stone-900 dark:text-zinc-200';

      return (
        <div className={`p-5 rounded-lg border ${toneStyles}`}>
          <p className={`text-xs font-bold mb-1.5 ${labelColor}`}>{block.label}</p>
          <p className="text-[15px] leading-relaxed text-stone-800 dark:text-zinc-200 break-words">
            <AutoLinkText text={block.text} />
          </p>
        </div>
      );
    }

    case 'table':
      return (
        <div className="w-full overflow-x-auto rounded-lg border border-stone-200 dark:border-zinc-800 bg-white dark:bg-[#18181B]">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-stone-200 dark:border-zinc-800 bg-stone-50 dark:bg-zinc-900/70">
                {block.headers.map((header) => (
                  <th
                    key={header}
                    className="py-3 px-4 font-semibold text-stone-900 dark:text-zinc-100"
                  >
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100 dark:divide-zinc-800/80">
              {block.rows.map((row, rowIdx) => (
                <tr key={rowIdx}>
                  {row.map((cell, cellIdx) => (
                    <td
                      key={cellIdx}
                      className={`py-3 px-4 font-editorial-mono break-words ${
                        cellIdx === 0
                          ? 'font-medium text-stone-900 dark:text-zinc-100'
                          : 'text-stone-700 dark:text-zinc-300'
                      }`}
                    >
                      <AutoLinkText text={cell} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );

    case 'list':
      if (block.ordered) {
        return (
          <ol className="space-y-3 pl-5 list-decimal marker:font-editorial-mono marker:text-stone-500 dark:marker:text-zinc-400">
            {block.items.map((item, idx) => (
              <li key={idx} className="pl-1 break-words">
                {item.label && (
                  <strong className="font-semibold text-stone-950 dark:text-zinc-50">
                    {item.label}{' '}
                  </strong>
                )}
                <AutoLinkText text={item.text} />
              </li>
            ))}
          </ol>
        );
      }
      return (
        <ul className="space-y-3 pl-5 list-disc marker:text-red-700 dark:marker:text-red-500">
          {block.items.map((item, idx) => (
            <li key={idx} className="pl-1 break-words">
              {item.label && (
                <strong className="font-semibold text-stone-950 dark:text-zinc-50">
                  {item.label}{' '}
                </strong>
              )}
              <AutoLinkText text={item.text} />
            </li>
          ))}
        </ul>
      );

    case 'links':
      return (
        <div className="p-5 rounded-lg bg-white dark:bg-[#18181B] border border-stone-200 dark:border-zinc-800 space-y-3">
          {block.heading && (
            <p className="text-xs font-semibold text-stone-500 dark:text-zinc-400">
              {block.heading}
            </p>
          )}
          <div className="flex flex-col gap-2.5">
            {block.items.map((link) => (
              <a
                key={link.href + link.label}
                href={link.href}
                target={link.href.startsWith('mailto:') ? undefined : '_blank'}
                rel={link.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                className={`inline-flex items-center justify-between gap-3 px-4 py-3 text-sm font-semibold rounded-md transition-colors break-words ${
                  link.primary
                    ? 'bg-red-700 text-white hover:bg-red-800'
                    : 'bg-stone-100 dark:bg-zinc-900 text-stone-900 dark:text-zinc-100 border border-stone-200 dark:border-zinc-700 hover:border-red-700 dark:hover:border-red-500'
                }`}
              >
                <span className="min-w-0 break-words">{link.label}</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" />
              </a>
            ))}
          </div>
        </div>
      );

    case 'faq':
      return <FaqAccordion items={block.items} />;

    case 'quote':
      return (
        <blockquote className="py-6 my-6 border-y border-stone-200 dark:border-zinc-800 text-center font-display italic text-xl sm:text-2xl text-stone-900 dark:text-zinc-100">
          {block.text}
        </blockquote>
      );

    case 'disclaimer':
      return (
        <p className="pt-5 border-t border-stone-200 dark:border-zinc-800 text-xs sm:text-sm leading-relaxed text-stone-500 dark:text-zinc-400 break-words">
          <AutoLinkText text={block.text} />
        </p>
      );
  }
}

function FaqAccordion({ items }: { items: { question: string; answer: string }[] }) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="divide-y divide-stone-200 dark:divide-zinc-800 border border-stone-200 dark:border-zinc-800 rounded-lg bg-white dark:bg-[#18181B]">
      {items.map((item, idx) => {
        const isOpen = openIdx === idx;
        return (
          <div key={item.question}>
            <button
              type="button"
              onClick={() => setOpenIdx(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left text-sm sm:text-base font-semibold text-stone-950 dark:text-zinc-100 hover:text-red-700 dark:hover:text-red-400 transition-colors cursor-pointer"
            >
              <span>{item.question}</span>
              <ChevronDown
                className={`w-4 h-4 shrink-0 text-stone-400 transition-transform duration-150 ${
                  isOpen ? 'rotate-180' : ''
                }`}
              />
            </button>
            {isOpen && (
              <div className="px-5 pb-4 text-sm sm:text-[15px] leading-relaxed text-stone-600 dark:text-zinc-300 break-words">
                <AutoLinkText text={item.answer} />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
