import { ArrowSquareOutIcon } from "@phosphor-icons/react/dist/ssr";
import { cn } from "@/lib/utils";

interface LinkEmbedBlockProps {
  url: string;
  title?: string;
  description?: string;
  className?: string;
}

export function LinkEmbedBlock({ url, title, description, className }: LinkEmbedBlockProps) {
  const hostname = (() => {
    try {
      return new URL(url).hostname.replace(/^www\./, "");
    } catch {
      return url;
    }
  })();

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "my-6 flex items-start gap-4 px-5 py-4 rounded-card border border-(--color-border) bg-(--color-surface) hover:border-primary/40 hover:bg-primary/[0.04] transition-[border-color,background-color] duration-[250ms] [transition-timing-function:var(--ease-expo)] group no-underline",
        className
      )}
    >
      <div className="flex-1 min-w-0">
        {title && (
          <p className="font-medium text-(--color-text-primary) text-[15px] leading-snug mb-1 group-hover:text-primary transition-colors truncate">
            {title}
          </p>
        )}
        {description && (
          <p className="font-normal text-[13px] text-(--color-text-muted) leading-relaxed line-clamp-2">
            {description}
          </p>
        )}
        <p className="mt-1.5 font-normal text-[12px] text-(--color-text-muted)">{hostname}</p>
      </div>
      <ArrowSquareOutIcon
        size={18}
        weight="duotone"
        className="shrink-0 text-(--color-text-muted) group-hover:text-primary transition-colors mt-0.5"
      />
    </a>
  );
}
