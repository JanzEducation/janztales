import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import { defineConfig } from 'vite';
import { CATEGORIES } from './src/data/types';
import { SITE_INFO, STATIC_PAGES, type StaticPageId } from './src/data/pages';
import { parseMarkdownPost, toSortableDateKey } from './src/utils/markdown';
import {
  buildArticleSeo,
  buildHomeSeo,
  buildStaticPageSeo,
  type SeoPayload,
} from './src/utils/seo';

function loadSortedPostsFromDisk(rootDir: string) {
  const postsDir = path.join(rootDir, 'posts');
  if (!fs.existsSync(postsDir)) return [];
  return fs
    .readdirSync(postsDir)
    .filter((file) => file.endsWith('.md') && file.toLowerCase() !== 'readme.md')
    .map((file) => {
      const raw = fs.readFileSync(path.join(postsDir, file), 'utf8');
      return parseMarkdownPost(file, raw);
    })
    .sort((a, b) => {
      const dateCmp = toSortableDateKey(b.dateISO).localeCompare(toSortableDateKey(a.dateISO));
      if (dateCmp !== 0) return dateCmp;
      return b.slug.localeCompare(a.slug);
    });
}

function escapeAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function injectSeoIntoHtml(baseHtml: string, seo: SeoPayload, noscriptBody?: string): string {
  let html = baseHtml;

  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(seo.title)}</title>`);
  html = html.replace(
    /<meta\s+name="description"[\s\S]*?\/>/i,
    `<meta name="description" content="${escapeAttr(seo.description)}" />`
  );
  html = html.replace(
    /<link\s+rel="canonical"[\s\S]*?\/>/i,
    `<link rel="canonical" href="${escapeAttr(seo.canonicalUrl)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:title"[\s\S]*?\/>/i,
    `<meta property="og:title" content="${escapeAttr(seo.title)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"[\s\S]*?\/>/i,
    `<meta property="og:description" content="${escapeAttr(seo.description)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:type"[\s\S]*?\/>/i,
    `<meta property="og:type" content="${escapeAttr(seo.ogType)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:url"[\s\S]*?\/>/i,
    `<meta property="og:url" content="${escapeAttr(seo.canonicalUrl)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:image"[\s\S]*?\/>/i,
    `<meta property="og:image" content="${escapeAttr(seo.ogImage)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:title"[\s\S]*?\/>/i,
    `<meta name="twitter:title" content="${escapeAttr(seo.title)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"[\s\S]*?\/>/i,
    `<meta name="twitter:description" content="${escapeAttr(seo.description)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:image"[\s\S]*?\/>/i,
    `<meta name="twitter:image" content="${escapeAttr(seo.ogImage)}" />`
  );

  const extraMetas: string[] = [];
  if (seo.keywords) {
    extraMetas.push(`<meta name="keywords" content="${escapeAttr(seo.keywords)}" />`);
  }
  if (seo.publishedTime) {
    extraMetas.push(
      `<meta property="article:published_time" content="${escapeAttr(seo.publishedTime)}" />`
    );
  }
  if (extraMetas.length > 0) {
    html = html.replace('</head>', `    ${extraMetas.join('\n    ')}\n  </head>`);
  }

  const ldJsonString = JSON.stringify(
    seo.jsonLd.length === 1 ? seo.jsonLd[0] : seo.jsonLd
  ).replace(/</g, '\\u003c');

  html = html.replace(
    /<script\s+id="janz-jsonld"[^>]*>[\s\S]*?<\/script>/i,
    `<script id="janz-jsonld" type="application/ld+json">${ldJsonString}</script>`
  );

  if (noscriptBody) {
    html = html.replace(
      '<div id="root"></div>',
      `<div id="root"></div>\n    <noscript>${noscriptBody}</noscript>`
    );
  }

  return html;
}

function writePageFile(distDir: string, relativeRoute: string, html: string) {
  const clean = relativeRoute.replace(/^\/+|\/+$/g, '');
  const targetDir = clean ? path.join(distDir, clean) : distDir;
  fs.mkdirSync(targetDir, { recursive: true });
  fs.writeFileSync(path.join(targetDir, 'index.html'), html, 'utf8');
}

function buildRedirectHtml(targetUrl: string, targetPath: string, title: string): string {
  const safeUrl = escapeAttr(targetUrl);
  const safePath = escapeAttr(targetPath);
  const safeTitle = escapeHtml(title);
  return `<!doctype html>
<html lang="hi">
  <head>
    <meta charset="UTF-8" />
    <title>${safeTitle}</title>
    <meta name="robots" content="noindex, follow" />
    <link rel="canonical" href="${safeUrl}" />
    <meta http-equiv="refresh" content="0; url=${safeUrl}" />
    <script>window.location.replace(${JSON.stringify(targetPath)});</script>
  </head>
  <body>
    <p>आपको नए पृष्ठ पर भेजा जा रहा है: <a href="${safePath}">${safeTitle}</a></p>
  </body>
</html>
`;
}

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, { recursive: true, force: true });
          }
        },
      },
      // Automatically generates per-article & per-page SEO HTML files,
      // legacy Jekyll URL redirects, sitemap.xml, robots.txt, and 404.html on every build.
      {
        name: 'auto-seo-static-pages',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) return;
          const distDir = path.resolve(__dirname, 'dist');
          const indexPath = path.join(distDir, 'index.html');
          if (!fs.existsSync(indexPath)) return;

          const sortedArticles = loadSortedPostsFromDisk(__dirname);
          const baseHtml = fs.readFileSync(indexPath, 'utf8');
          const origin = SITE_INFO.siteUrl;
          const latestDate = (sortedArticles[0]?.dateISO || '2026-12-05').slice(0, 10);

          // 1. Enrich root index.html with fallback article & legal page links for bots
          const homeLinksHtml = sortedArticles
            .map(
              (a) =>
                `<li><a href="/post/${escapeAttr(a.slug)}/">${escapeHtml(a.title)}</a> — ${escapeHtml(a.excerpt)}</li>`
            )
            .join('');
          const policyNavHtml =
            '<nav><a href="/about/">About Us</a> | <a href="/contact/">Contact Us</a> | <a href="/privacy-policy/">Privacy Policy</a> | <a href="/terms/">Terms &amp; Conditions</a></nav>';
          const homeHtml = injectSeoIntoHtml(
            baseHtml,
            buildHomeSeo(origin, 'all'),
            `<main><h1>JANZ TALES</h1><ul>${homeLinksHtml}</ul>${policyNavHtml}</main>`
          );
          fs.writeFileSync(indexPath, homeHtml, 'utf8');

          // 2. Generate static SEO HTML for every article + redirects for legacy Jekyll URLs
          const sitemapEntries: { loc: string; lastmod: string; priority: string }[] = [
            { loc: `${origin}/`, lastmod: latestDate, priority: '1.0' },
          ];

          for (const article of sortedArticles) {
            const seo = buildArticleSeo(origin, article);
            const noscriptHtml = `<article><h1>${escapeHtml(article.title)}</h1><p>${escapeHtml(article.excerpt)}</p><p>लेखक: ${escapeHtml(article.author)} · ${escapeHtml(article.dateDisplay)}</p></article>`;
            writePageFile(
              distDir,
              `post/${article.slug}`,
              injectSeoIntoHtml(baseHtml, seo, noscriptHtml)
            );
            sitemapEntries.push({
              loc: `${origin}/post/${article.slug}/`,
              lastmod: article.dateISO.slice(0, 10),
              priority: '0.9',
            });

            // Emit static canonical redirect HTML at every old Google-indexed Jekyll URL
            if (article.legacyPaths) {
              const targetPath = `/post/${article.slug}/`;
              const targetUrl = `${origin}${targetPath}`;
              const redirectHtml = buildRedirectHtml(targetUrl, targetPath, seo.title);
              for (const legacyPath of article.legacyPaths) {
                const relFile = legacyPath.replace(/^\/+/, '');
                const fullFilePath = path.join(distDir, relFile);
                fs.mkdirSync(path.dirname(fullFilePath), { recursive: true });
                fs.writeFileSync(fullFilePath, redirectHtml, 'utf8');
              }
            }
          }

          // 3. Generate static SEO HTML for every category
          for (const cat of CATEGORIES) {
            if (cat.id === 'all') continue;
            const seo = buildHomeSeo(origin, cat.id);
            writePageFile(distDir, `category/${cat.id}`, injectSeoIntoHtml(baseHtml, seo));
            sitemapEntries.push({
              loc: `${origin}/category/${cat.id}/`,
              lastmod: latestDate,
              priority: '0.7',
            });
          }

          // 4. Generate static SEO HTML for every English institutional page with full fallback body
          for (const pageId of Object.keys(STATIC_PAGES) as StaticPageId[]) {
            const seo = buildStaticPageSeo(origin, pageId);
            const page = STATIC_PAGES[pageId];
            const sectionsHtml = page.sections
              .map((sec) => {
                const headingHtml = sec.heading ? `<h2>${escapeHtml(sec.heading)}</h2>` : '';
                const parasHtml = sec.paragraphs
                  .map((p) => `<p>${escapeHtml(p)}</p>`)
                  .join('');
                const listHtml = sec.list
                  ? `<ul>${sec.list.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</ul>`
                  : '';
                return `<section>${headingHtml}${parasHtml}${listHtml}</section>`;
              })
              .join('');
            const enBaseHtml = baseHtml.replace(/<html\s+lang="hi"/i, '<html lang="en"');
            writePageFile(
              distDir,
              pageId,
              injectSeoIntoHtml(
                enBaseHtml,
                seo,
                `<main><h1>${escapeHtml(page.title)}</h1><p>${escapeHtml(page.subtitle)}</p>${sectionsHtml}</main>`
              )
            );
            sitemapEntries.push({
              loc: `${origin}/${pageId}/`,
              lastmod: latestDate,
              priority: '0.5',
            });
          }

          // 5. SPA fallback 404.html for GitHub Pages
          fs.writeFileSync(path.join(distDir, '404.html'), homeHtml, 'utf8');

          // 6. Auto-generate sitemap.xml
          const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapEntries
            .map(
              (entry) =>
                `  <url>\n    <loc>${entry.loc}</loc>\n    <lastmod>${entry.lastmod}</lastmod>\n    <priority>${entry.priority}</priority>\n  </url>`
            )
            .join('\n')}\n</urlset>\n`;
          fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf8');

          // 7. Auto-generate robots.txt
          const robotsTxt = `User-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap.xml\n`;
          fs.writeFileSync(path.join(distDir, 'robots.txt'), robotsTxt, 'utf8');
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
