import { useState, type FormEvent } from 'react';
import { ArrowLeft, ArrowUpRight, CheckCircle2, Mail } from 'lucide-react';
import { SITE_INFO, STATIC_PAGES, type StaticPageId } from '../data/pages';
import { AutoLinkText } from './AutoLinkText';

interface StaticPageProps {
  pageId: StaticPageId;
  onBackHome: () => void;
}

export function StaticPage({ pageId, onBackHome }: StaticPageProps) {
  const page = STATIC_PAGES[pageId];
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  const mailtoHref = `mailto:${SITE_INFO.primaryEmail}?subject=${encodeURIComponent(
    `JANZ TALES Inquiry — ${name || 'Reader Message'}`
  )}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`)}`;

  return (
    <div lang="en" className="max-w-[900px] mx-auto px-4 sm:px-6 py-10 sm:py-14">
      <button
        type="button"
        onClick={onBackHome}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-stone-600 dark:text-zinc-400 hover:text-red-700 dark:hover:text-red-400 transition-colors cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Home
      </button>

      <header className="mt-6 pb-8 border-b border-stone-200 dark:border-zinc-800">
        <div className="flex items-center gap-2 text-xs text-stone-500 dark:text-zinc-400">
          <span className="font-semibold text-red-700 dark:text-red-400">{page.kicker}</span>
          <span aria-hidden="true">·</span>
          <span>Last Updated: {page.updatedAt}</span>
        </div>
        <h1 className="mt-2.5 headline-balance text-2xl sm:text-4xl font-bold text-stone-950 dark:text-zinc-50">
          {page.title}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-stone-600 dark:text-zinc-400">
          {page.subtitle}
        </p>
      </header>

      <div className="mt-8 space-y-8 text-base leading-[1.82] text-stone-700 dark:text-zinc-300 max-w-[72ch]">
        {page.sections.map((sec, i) => (
          <section key={i} className="space-y-3.5">
            {sec.heading && (
              <h2 className="text-xl font-bold text-stone-950 dark:text-zinc-100">
                {sec.heading}
              </h2>
            )}
            {sec.paragraphs.map((p, idx) => (
              <p key={idx} className="break-words">
                <AutoLinkText text={p} />
              </p>
            ))}
            {sec.list && (
              <ul className="space-y-2 pl-5 list-disc marker:text-red-700 dark:marker:text-red-500">
                {sec.list.map((item) => (
                  <li key={item} className="break-words">
                    <AutoLinkText text={item} />
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}

        {/* Interactive Contact Message Composer on Contact page */}
        {pageId === 'contact' && (
          <section className="pt-4">
            <div className="p-6 sm:p-8 rounded-lg bg-white dark:bg-[#18181B] border border-stone-200 dark:border-zinc-800">
              <h2 className="text-lg font-bold text-stone-950 dark:text-zinc-50">
                Send Us a Message
              </h2>
              <p className="mt-1 text-sm text-stone-600 dark:text-zinc-400">
                Compose your message below and send it directly via your email app to{' '}
                {SITE_INFO.primaryEmail}.
              </p>

              {submitted ? (
                <div className="mt-6 p-5 rounded-md bg-emerald-50/80 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/60 space-y-3">
                  <div className="flex items-center gap-2 text-emerald-900 dark:text-emerald-300 font-semibold text-sm">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    Your message is ready to send
                  </div>
                  <p className="text-sm text-stone-700 dark:text-zinc-300">
                    Click the button below to open your email client with your message pre-filled.
                  </p>
                  <div className="flex flex-wrap gap-3 pt-1">
                    <a
                      href={mailtoHref}
                      className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-md bg-red-700 text-white hover:bg-red-800 transition-colors"
                    >
                      <Mail className="w-4 h-4" />
                      Send via Email App
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setName('');
                        setEmail('');
                        setMessage('');
                      }}
                      className="px-4 py-2 text-sm font-medium rounded-md border border-stone-300 dark:border-zinc-700 text-stone-700 dark:text-zinc-300 hover:bg-stone-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
                    >
                      Write Another Message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-medium text-stone-700 dark:text-zinc-300 mb-1.5"
                      >
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g., Rahul Sharma"
                        className="w-full px-3.5 py-2.5 text-base sm:text-sm rounded-md bg-[#FAFAF9] dark:bg-[#0F0F10] border border-stone-200 dark:border-zinc-800 text-stone-900 dark:text-zinc-100 focus:outline-none focus:border-red-700 dark:focus:border-red-500"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-medium text-stone-700 dark:text-zinc-300 mb-1.5"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full px-3.5 py-2.5 text-base sm:text-sm rounded-md bg-[#FAFAF9] dark:bg-[#0F0F10] border border-stone-200 dark:border-zinc-800 text-stone-900 dark:text-zinc-100 focus:outline-none focus:border-red-700 dark:focus:border-red-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-medium text-stone-700 dark:text-zinc-300 mb-1.5"
                    >
                      Message / Inquiry
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Write your question, feedback, or correction details..."
                      className="w-full px-3.5 py-2.5 text-base sm:text-sm rounded-md bg-[#FAFAF9] dark:bg-[#0F0F10] border border-stone-200 dark:border-zinc-800 text-stone-900 dark:text-zinc-100 focus:outline-none focus:border-red-700 dark:focus:border-red-500"
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <button
                      type="submit"
                      className="px-5 py-2.5 text-sm font-medium rounded-md bg-stone-900 dark:bg-zinc-100 text-white dark:text-zinc-950 hover:bg-red-700 dark:hover:bg-red-500 dark:hover:text-white transition-colors cursor-pointer"
                    >
                      Prepare Message
                    </button>
                    <a
                      href={SITE_INFO.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-stone-600 dark:text-zinc-400 hover:text-red-700 dark:hover:text-red-400"
                    >
                      Connect on Instagram ({SITE_INFO.instagramHandle})
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </form>
              )}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
