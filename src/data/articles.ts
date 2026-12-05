import { parseMarkdownPost, toSortableDateKey } from '../utils/markdown';
import { CATEGORIES, type Article, type CategoryId, type ContentBlock } from './types';

export { CATEGORIES, type Article, type CategoryId, type ContentBlock };

const rawPostModules = import.meta.glob('/posts/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

export const ARTICLES: Article[] = Object.entries(rawPostModules)
  .filter(([filePath]) => !filePath.toLowerCase().endsWith('/readme.md'))
  .map(([filePath, rawContent]) => parseMarkdownPost(filePath, rawContent));

export const SORTED_ARTICLES: Article[] = [...ARTICLES].sort((a, b) => {
  const dateCmp = toSortableDateKey(b.dateISO).localeCompare(toSortableDateKey(a.dateISO));
  if (dateCmp !== 0) return dateCmp;
  return b.slug.localeCompare(a.slug);
});

export function getArticleBySlug(slug: string): Article | undefined {
  return SORTED_ARTICLES.find((a) => a.slug === slug);
}

export function getRelatedArticles(
  currentSlug: string,
  category: Article['category'],
  limit = 3
): Article[] {
  const others = SORTED_ARTICLES.filter((a) => a.slug !== currentSlug);
  const sameCategory = others.filter((a) => a.category === category);
  const differentCategory = others.filter((a) => a.category !== category);
  return [...sameCategory, ...differentCategory].slice(0, limit);
}
