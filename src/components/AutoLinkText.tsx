import type { ReactNode } from 'react';

const TOKEN_REGEX =
  /(\[[^\]]+\]\((?:https?:\/\/|mailto:|\/(?!\/))[^)\s]+\)|https?:\/\/[^\s)<>]+|[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}|(?<![@\w/])(?:[a-z0-9-]+\.)+(?:gov\.in|nic\.in|ac\.in|org\.in|edu\.in|online|in)(?:\/[^\s),।]*)?)/gi;

function isSafeUrl(url: string): boolean {
  return /^https?:\/\//i.test(url) || /^mailto:/i.test(url) || /^\/(?!\/)/.test(url);
}

export function AutoLinkText({ text }: { text: string }): ReactNode {
  if (!text) return null;

  const nodes: ReactNode[] = [];
  let lastIndex = 0;

  for (const match of text.matchAll(TOKEN_REGEX)) {
    const raw = match[0];
    const start = match.index ?? 0;

    if (start > lastIndex) {
      nodes.push(text.slice(lastIndex, start));
    }

    // Markdown link [label](url) — supports https://, http://, mailto:, and safe root-relative /paths
    const mdMatch = raw.match(/^\[([^\]]+)\]\(((?:https?:\/\/|mailto:|\/(?!\/))[^)\s]+)\)$/i);
    if (mdMatch && isSafeUrl(mdMatch[2])) {
      const label = mdMatch[1];
      const href = mdMatch[2];
      const isMail = href.toLowerCase().startsWith('mailto:');
      nodes.push(
        <a
          key={`${start}-${href}`}
          href={href}
          target={isMail ? undefined : '_blank'}
          rel={isMail ? undefined : 'noopener noreferrer'}
          className="text-red-700 dark:text-red-400 underline underline-offset-2 decoration-red-700/40 hover:decoration-red-700 break-words font-medium"
        >
          {label}
        </a>
      );
      lastIndex = start + raw.length;
      continue;
    }

    // Strip trailing sentence punctuation if captured
    const cleaned = raw.replace(/[.,;:!?।]+$/, '');
    const trailing = raw.slice(cleaned.length);

    let href = '';
    let isMail = false;

    if (/^https?:\/\//i.test(cleaned)) {
      href = cleaned;
    } else if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned)) {
      href = `mailto:${cleaned}`;
      isMail = true;
    } else {
      href = `https://${cleaned}`;
    }

    nodes.push(
      <a
        key={`${start}-${href}`}
        href={href}
        target={isMail ? undefined : '_blank'}
        rel={isMail ? undefined : 'noopener noreferrer'}
        className="text-red-700 dark:text-red-400 underline underline-offset-2 decoration-red-700/40 hover:decoration-red-700 break-all sm:break-words font-medium"
      >
        {cleaned}
      </a>
    );

    if (trailing) {
      nodes.push(trailing);
    }

    lastIndex = start + raw.length;
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }

  return <>{nodes}</>;
}
