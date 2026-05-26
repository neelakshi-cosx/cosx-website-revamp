import { cn } from "@/lib/utils";
import { renderInlineText } from "@/components/blog/utils/renderInlineText";

interface ParagraphBlockProps {
  text: string;
  className?: string;
}

export function ParagraphBlock({ text, className }: ParagraphBlockProps) {
  return (
    <p
      className={cn(
        "font-normal text-[16px] leading-[1.8] text-(--color-text-body) my-4",
        className
      )}
    >
      {renderInlineText(text)}
    </p>
  );
}
