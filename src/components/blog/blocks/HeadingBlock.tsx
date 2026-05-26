import { cn } from "@/lib/utils";
import { renderInlineText } from "@/components/blog/utils/renderInlineText";
import { slugifyHeading } from "@/components/blog/utils/slugify";

interface HeadingBlockProps {
  text: string;
  level?: 1 | 2 | 3;
  className?: string;
}

export function HeadingBlock({ text, level = 2, className }: HeadingBlockProps) {
  const id = slugifyHeading(text);

  const styles = {
    1: "font-medium text-(--color-text-primary) tracking-[-0.03em] text-[32px] md:text-[40px] leading-[1.1] mt-12 mb-5",
    2: "font-medium text-(--color-text-primary) tracking-[-0.03em] text-[22px] md:text-[26px] leading-[1.3] mt-10 mb-4",
    3: "font-medium text-(--color-text-primary) tracking-[-0.02em] text-[18px] md:text-[20px] leading-[1.4] mt-8 mb-3",
  } as const;

  const Tag = `h${level}` as "h1" | "h2" | "h3";

  return (
    <Tag id={id} className={cn(styles[level], "scroll-mt-24", className)}>
      {renderInlineText(text)}
    </Tag>
  );
}
