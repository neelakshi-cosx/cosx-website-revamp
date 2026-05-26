import { cn } from "@/lib/utils";
import { renderInlineText } from "@/components/blog/utils/renderInlineText";

interface ListBlockProps {
  items: string[];
  ordered?: boolean;
  className?: string;
}

export function ListBlock({ items, ordered = false, className }: ListBlockProps) {
  const Tag = ordered ? "ol" : "ul";

  return (
    <Tag
      className={cn(
        "my-5 pl-6 space-y-2",
        ordered ? "list-decimal" : "list-disc",
        className
      )}
    >
      {items.map((item, i) => (
        <li
          key={i}
          className="font-normal text-[16px] leading-[1.8] text-(--color-text-body) marker:text-primary"
        >
          {renderInlineText(item)}
        </li>
      ))}
    </Tag>
  );
}
