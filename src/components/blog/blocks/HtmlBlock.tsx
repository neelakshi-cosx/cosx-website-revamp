interface HtmlBlockProps {
  html: string;
}

/**
 * Renders raw Ghost HTML inside a styled container.
 * The .ghost-html CSS class (defined in globals.css) matches
 * the visual style of the existing block components.
 */
export function HtmlBlock({ html }: HtmlBlockProps) {
  return (
    <div
      className="ghost-html"
      // Ghost export is a trusted internal source — not user-generated input.
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
