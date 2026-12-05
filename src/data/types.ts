export type CategoryId = 'all' | 'exam-news' | 'exam-paper' | 'results' | 'rajasthan' | 'test-series';

export interface CategoryMeta {
  id: CategoryId;
  label: string;
  description: string;
}

export const CATEGORIES: CategoryMeta[] = [
  { id: 'all', label: 'सभी खबरें', description: 'ताज़ा शिक्षा अपडेट, परीक्षा तिथियाँ और सरकारी सूचनाएँ' },
  { id: 'exam-news', label: 'परीक्षा न्यूज़', description: 'प्रवेश परीक्षा, आवेदन तिथि, सिलेबस और एडमिट कार्ड' },
  { id: 'exam-paper', label: 'एग्जाम पेपर', description: 'राजस्थान CET, RSSB और अन्य प्रमुख भर्ती परीक्षाओं के आधिकारिक प्रश्न पत्र व पीडीएफ लिंक' },
  { id: 'results', label: 'बोर्ड रिजल्ट्स', description: 'राजस्थान बोर्ड (RBSE) 10वीं व 12वीं परिणाम अपडेट' },
  { id: 'rajasthan', label: 'राजस्थान अपडेट', description: 'राज्य स्तरीय भर्ती, पंचायत चुनाव व नागरिक सूचनाएँ' },
  { id: 'test-series', label: 'फ्री टेस्ट सीरीज़', description: 'प्रतियोगी परीक्षाओं के लिए निशुल्क मॉक टेस्ट और PYQ' },
];

export type ContentBlock =
  | { type: 'paragraph'; text: string }
  | { type: 'heading'; id: string; level: 2 | 3; text: string }
  | { type: 'callout'; label: string; text: string; tone?: 'info' | 'important' | 'success' }
  | { type: 'table'; caption?: string; headers: string[]; rows: string[][] }
  | { type: 'list'; ordered?: boolean; items: { label?: string; text: string }[] }
  | { type: 'links'; heading?: string; items: { label: string; href: string; primary?: boolean }[] }
  | { type: 'faq'; items: { question: string; answer: string }[] }
  | { type: 'quote'; text: string }
  | { type: 'disclaimer'; text: string };

export interface Article {
  slug: string;
  title: string;
  shortTitle: string;
  excerpt: string;
  category: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  dateISO: string;
  dateDisplay: string;
  updatedDisplay?: string;
  author: string;
  authorHandle: string;
  readMinutes: number;
  image?: string;
  imageAlt?: string;
  imageCaption?: string;
  keywords: string[];
  legacyPaths?: string[];
  quickFacts: { label: string; value: string }[];
  blocks: ContentBlock[];
}
