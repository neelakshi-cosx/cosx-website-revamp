import React from "react";

/**
 * Parses simple inline markdown within a string and returns React nodes.
 * Supports: **bold**, *italic*, `code`, [link](url)
 */
export function renderInlineText(text: string): React.ReactNode {
  // Combined regex to capture all inline patterns
  const pattern = /(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g;

  const parts: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let key = 0;

  while ((match = pattern.exec(text)) !== null) {
    // Push plain text before this match
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }

    const token = match[0];

    if (token.startsWith("**")) {
      // Bold
      parts.push(
        <strong key={key++} className="font-semibold text-(--color-text-primary)">
          {token.slice(2, -2)}
        </strong>
      );
    } else if (token.startsWith("*")) {
      // Italic
      parts.push(
        <em key={key++} className="not-italic text-primary">
          {token.slice(1, -1)}
        </em>
      );
    } else if (token.startsWith("`")) {
      // Inline code
      parts.push(
        <code
          key={key++}
          className="font-mono text-[0.875em] bg-(--color-surface) text-(--color-text-primary) border border-(--color-border) rounded-md px-1.5 py-0.5"
        >
          {token.slice(1, -1)}
        </code>
      );
    } else if (token.startsWith("[")) {
      // Link
      const linkMatch = token.match(/\[([^\]]+)\]\(([^)]+)\)/);
      if (linkMatch) {
        const [, linkText, href] = linkMatch;
        const isExternal = href.startsWith("http");
        parts.push(
          <a
            key={key++}
            href={href}
            target={isExternal ? "_blank" : undefined}
            rel={isExternal ? "noopener noreferrer" : undefined}
            className="text-primary underline underline-offset-2 decoration-primary/40 hover:opacity-80 transition-opacity duration-200"
          >
            {linkText}
          </a>
        );
      }
    }

    lastIndex = match.index + token.length;
  }

  // Push any remaining plain text
  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }

  return parts.length === 1 ? parts[0] : <>{parts}</>;
}
