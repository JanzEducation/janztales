import type { Article, CategoryId, ContentBlock } from '../data/types';

const HINDI_MONTHS = [
  'जनवरी',
  'फरवरी',
  'मार्च',
  'अप्रैल',
  'मई',
  'जून',
  'जुलाई',
  'अगस्त',
  'सितंबर',
  'अक्टूबर',
  'नवंबर',
  'दिसंबर',
];

const CATEGORY_LABELS: Record<Exclude<CategoryId, 'all'>, string> = {
  'exam-news': 'परीक्षा न्यूज़',
  'exam-paper': 'एग्जाम पेपर',
  results: 'बोर्ड रिजल्ट्स',
  rajasthan: 'राजस्थान अपडेट',
  'test-series': 'फ्री टेस्ट सीरीज़',
};

export function formatHindiDate(dateISO: string): string {
  const match = dateISO.trim().match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (!match) return dateISO;
  const [, year, monthStr, dayStr] = match;
  const monthIdx = Number(monthStr) - 1;
  const monthName = HINDI_MONTHS[monthIdx] || monthStr;
  return `${dayStr} ${monthName} ${year}`;
}

export function toSortableDateKey(dateISO: string): string {
  const cleaned = dateISO.trim().replace(' ', 'T');
  const m = cleaned.match(/^(\d{4}-\d{2}-\d{2})(?:T(\d{2}:\d{2})(?::(\d{2}))?)?/);
  if (!m) return cleaned;
  const datePart = m[1];
  const hmPart = m[2] || '00:00';
  const secPart = m[3] || '00';
  return `${datePart}T${hmPart}:${secPart}`;
}

function stripQuotes(val: string): string {
  const trimmed = val.trim();
  if (
    (trimmed.startsWith('"') && trimmed.endsWith('"')) ||
    (trimmed.startsWith("'") && trimmed.endsWith("'"))
  ) {
    return trimmed.slice(1, -1).trim();
  }
  return trimmed;
}

function normalizeCategory(raw?: string): Exclude<CategoryId, 'all'> {
  const v = (raw || '').trim().toLowerCase();
  if (v === 'exam-paper' || v === 'exam-papers' || v === 'paper' || v === 'papers') {
    return 'exam-paper';
  }
  if (v === 'results' || v === 'result') return 'results';
  if (v === 'rajasthan' || v === 'jobs' || v === 'update') return 'rajasthan';
  if (v === 'test-series' || v === 'test') return 'test-series';
  return 'exam-news';
}

interface ParsedFrontmatter {
  scalars: Record<string, string>;
  lists: Record<string, string[]>;
  body: string;
}

function parseFrontmatter(raw: string): ParsedFrontmatter {
  const normalized = raw.replace(/\r\n/g, '\n');
  const match = normalized.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!match) {
    return { scalars: {}, lists: {}, body: normalized.trim() };
  }

  const fmBlock = match[1];
  const body = match[2].trim();
  const scalars: Record<string, string> = {};
  const lists: Record<string, string[]> = {};
  let currentListKey: string | null = null;

  for (const rawLine of fmBlock.split('\n')) {
    const trimmed = rawLine.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;

    if (trimmed.startsWith('- ') && currentListKey) {
      lists[currentListKey] = lists[currentListKey] || [];
      lists[currentListKey].push(stripQuotes(trimmed.slice(2)));
      continue;
    }

    const kv = rawLine.match(/^([A-Za-z0-9_]+)\s*:\s*(.*)$/);
    if (kv) {
      const key = kv[1];
      const val = kv[2].trim();
      if (!val) {
        currentListKey = key;
        lists[key] = lists[key] || [];
      } else {
        currentListKey = null;
        scalars[key] = stripQuotes(val);
      }
    }
  }

  return { scalars, lists, body };
}

function slugifyHeading(text: string, idx: number): string {
  const ascii = text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return ascii ? `sec-${ascii}-${idx}` : `section-${idx}`;
}

function parseMarkdownBody(body: string): ContentBlock[] {
  const lines = body.split('\n');
  const blocks: ContentBlock[] = [];
  let i = 0;
  let headingCounter = 0;

  while (i < lines.length) {
    const line = lines[i].trim();

    if (!line || line === '---') {
      i++;
      continue;
    }

    // Headings
    if (line.startsWith('## ')) {
      headingCounter++;
      const text = line.slice(3).trim();
      blocks.push({
        type: 'heading',
        id: slugifyHeading(text, headingCounter),
        level: 2,
        text,
      });
      i++;
      continue;
    }

    if (line.startsWith('### ')) {
      headingCounter++;
      const text = line.slice(4).trim();
      blocks.push({
        type: 'heading',
        id: slugifyHeading(text, headingCounter),
        level: 3,
        text,
      });
      i++;
      continue;
    }

    // Callouts: > [!IMPORTANT] Label  or  > [!INFO] Label  or  > [!SUCCESS] Label
    const calloutHeader = line.match(/^>\s*\[!(IMPORTANT|INFO|SUCCESS)\]\s*(.*)$/i);
    if (calloutHeader) {
      const toneRaw = calloutHeader[1].toLowerCase();
      const tone: 'important' | 'info' | 'success' =
        toneRaw === 'important' ? 'important' : toneRaw === 'success' ? 'success' : 'info';
      const label = calloutHeader[2].trim() || 'महत्वपूर्ण सूचना';
      const textLines: string[] = [];
      i++;
      while (i < lines.length && lines[i].trim().startsWith('>')) {
        textLines.push(lines[i].trim().replace(/^>\s?/, ''));
        i++;
      }
      blocks.push({
        type: 'callout',
        label,
        tone,
        text: textLines.join(' ').trim(),
      });
      continue;
    }

    // Plain blockquote
    if (line.startsWith('> ')) {
      const quoteLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith('>')) {
        quoteLines.push(lines[i].trim().replace(/^>\s?/, ''));
        i++;
      }
      blocks.push({
        type: 'quote',
        text: quoteLines.join(' ').trim(),
      });
      continue;
    }

    // Official CTA link group: [BTN: Label](url) or [BTN-PRIMARY: Label](url)
    if (/^\[BTN(-PRIMARY)?:/i.test(line)) {
      const items: { label: string; href: string; primary?: boolean }[] = [];
      while (i < lines.length && /^\[BTN(-PRIMARY)?:/i.test(lines[i].trim())) {
        const m = lines[i].trim().match(/^\[BTN(-PRIMARY)?:\s*(.+?)\]\((.+?)\)$/i);
        if (m) {
          items.push({
            primary: Boolean(m[1]),
            label: m[2].trim(),
            href: m[3].trim(),
          });
        }
        i++;
      }
      if (items.length > 0) {
        blocks.push({
          type: 'links',
          heading: 'आधिकारिक लिंक',
          items,
        });
      }
      continue;
    }

    // Markdown table
    if (line.startsWith('|') && i + 1 < lines.length && /^\|[\s:-]+\|/.test(lines[i + 1].trim())) {
      const parseRow = (r: string) =>
        r
          .trim()
          .replace(/^\|/, '')
          .replace(/\|$/, '')
          .split('|')
          .map((c) => c.trim());

      const headers = parseRow(line);
      i += 2; // skip header and separator
      const rows: string[][] = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        rows.push(parseRow(lines[i]));
        i++;
      }
      blocks.push({ type: 'table', headers, rows });
      continue;
    }

    // FAQ entries: Q: Question followed by A: Answer
    if (/^Q\s*:/i.test(line)) {
      const faqItems: { question: string; answer: string }[] = [];
      while (i < lines.length) {
        const qLine = lines[i].trim();
        if (!/^Q\s*:/i.test(qLine)) break;
        const question = qLine.replace(/^Q\s*:\s*/i, '').trim();
        i++;
        const ansLines: string[] = [];
        while (
          i < lines.length &&
          lines[i].trim() &&
          !/^Q\s*:/i.test(lines[i].trim()) &&
          !lines[i].trim().startsWith('#')
        ) {
          ansLines.push(lines[i].trim().replace(/^A\s*:\s*/i, ''));
          i++;
        }
        faqItems.push({ question, answer: ansLines.join(' ').trim() });
        while (i < lines.length && !lines[i].trim()) i++;
      }
      if (faqItems.length > 0) {
        blocks.push({ type: 'faq', items: faqItems });
      }
      continue;
    }

    // Ordered list
    if (/^\d+\.\s+/.test(line)) {
      const items: { label?: string; text: string }[] = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        const content = lines[i].trim().replace(/^\d+\.\s+/, '');
        const boldPrefix = content.match(/^\*\*(.+?)\*\*\s*(.*)$/);
        if (boldPrefix && boldPrefix[2]) {
          items.push({ label: boldPrefix[1].trim(), text: boldPrefix[2].trim() });
        } else {
          items.push({ text: content.replace(/\*\*/g, '') });
        }
        i++;
      }
      blocks.push({ type: 'list', ordered: true, items });
      continue;
    }

    // Unordered list
    if (/^[-*]\s+/.test(line)) {
      const items: { label?: string; text: string }[] = [];
      while (i < lines.length && /^[-*]\s+/.test(lines[i].trim())) {
        const content = lines[i].trim().replace(/^[-*]\s+/, '');
        const boldPrefix = content.match(/^\*\*(.+?)\*\*\s*(.*)$/);
        if (boldPrefix && boldPrefix[2]) {
          items.push({ label: boldPrefix[1].trim(), text: boldPrefix[2].trim() });
        } else {
          items.push({ text: content.replace(/\*\*/g, '') });
        }
        i++;
      }
      blocks.push({ type: 'list', ordered: false, items });
      continue;
    }

    // Disclaimer line: *नोट: ...* or *अस्वीकरण: ...*
    if (line.startsWith('*') && line.endsWith('*') && line.length > 10 && !line.startsWith('**')) {
      blocks.push({ type: 'disclaimer', text: line.slice(1, -1).trim() });
      i++;
      continue;
    }

    // Regular paragraph (merge consecutive plain lines)
    const paraLines: string[] = [];
    while (
      i < lines.length &&
      lines[i].trim() &&
      !lines[i].trim().startsWith('#') &&
      !lines[i].trim().startsWith('>') &&
      !lines[i].trim().startsWith('|') &&
      !/^[-*]\s+/.test(lines[i].trim()) &&
      !/^\d+\.\s+/.test(lines[i].trim()) &&
      !/^Q\s*:/i.test(lines[i].trim()) &&
      !/^\[BTN(-PRIMARY)?:/i.test(lines[i].trim()) &&
      lines[i].trim() !== '---'
    ) {
      paraLines.push(lines[i].trim());
      i++;
    }
    if (paraLines.length > 0) {
      blocks.push({ type: 'paragraph', text: paraLines.join(' ') });
    }
  }

  return blocks;
}

export function parseMarkdownPost(filename: string, rawContent: string): Article {
  const baseName = filename.split('/').pop() || filename;
  const nameWithoutExt = baseName.replace(/\.md$/i, '');
  const dateFromFile = nameWithoutExt.match(/^(\d{4}-\d{2}-\d{2})-(.+)$/);

  const { scalars, lists, body } = parseFrontmatter(rawContent);

  const dateISO = scalars.date || (dateFromFile ? dateFromFile[1] : '2026-01-01');
  const slug =
    scalars.slug ||
    (dateFromFile ? dateFromFile[2] : nameWithoutExt)
      .toLowerCase()
      .replace(/[^a-z0-9-]+/g, '-')
      .replace(/^-+|-+$/g, '');

  const category = normalizeCategory(scalars.category);
  const title = scalars.title || slug;
  const shortTitle = scalars.shortTitle || title;
  const excerpt = scalars.excerpt || '';
  const author = scalars.author || 'MD AYUB JANZ';
  const authorHandle = scalars.authorHandle || 'https://instagram.com/md_ayub_janj';

  const keywords = scalars.keywords
    ? scalars.keywords
        .split(',')
        .map((k) => k.trim())
        .filter(Boolean)
    : [];

  const quickFacts = (lists.quickFacts || [])
    .map((entry) => {
      const idx = entry.indexOf('|');
      if (idx === -1) return null;
      return {
        label: entry.slice(0, idx).trim(),
        value: entry.slice(idx + 1).trim(),
      };
    })
    .filter((x): x is { label: string; value: string } => Boolean(x));

  const legacyPaths = lists.legacyPaths?.length ? lists.legacyPaths : undefined;

  const blocks = parseMarkdownBody(body);
  const wordCount = body.split(/\s+/).filter(Boolean).length;
  const readMinutes = Math.max(2, Math.round(wordCount / 160));

  return {
    slug,
    title,
    shortTitle,
    excerpt,
    category,
    categoryLabel: CATEGORY_LABELS[category],
    dateISO,
    dateDisplay: formatHindiDate(dateISO),
    updatedDisplay: scalars.updated || undefined,
    author,
    authorHandle,
    readMinutes,
    image: scalars.image || undefined,
    imageAlt: scalars.imageAlt || title,
    imageCaption: scalars.imageCaption || undefined,
    keywords,
    legacyPaths,
    quickFacts,
    blocks,
  };
}
