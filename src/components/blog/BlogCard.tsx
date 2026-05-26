import Link from "next/link";
import Image from "next/image";
import { CalendarDotsIcon, ClockIcon, ArrowUpRightIcon } from "@phosphor-icons/react/dist/ssr";
import type { BlogPost } from "@/content/blogs";

interface BlogCardProps {
  post: BlogPost;
}

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function BlogCard({ post }: BlogCardProps) {
  return (
    <Link
      href={`/blogs/${post.slug}`}
      className="group flex flex-col bg-white border border-(--color-border) rounded-card shadow-card overflow-hidden no-underline hover:-translate-y-0.5 hover:border-(--color-border-mid) hover:shadow-card-hover transition-[box-shadow,border-color,transform] duration-[250ms] [transition-timing-function:var(--ease-expo)]"
    >
      {/* ── Cover image ──────────────────────────────────────────────── */}
      <div className="relative aspect-[16/10] overflow-hidden shrink-0">
        {post.coverImage ? (
          <Image
            src={post.coverImage}
            alt={post.coverImageAlt ?? post.title}
            fill
            className="object-cover group-hover:scale-[1.03] transition-transform duration-500 ease-out"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        ) : (
          <div className="absolute inset-0 [background:radial-gradient(circle_at_78%_12%,rgba(255,255,255,0.55),transparent_52%),linear-gradient(150deg,#dde1fb_0%,#e6e0f5_50%,#f1e6f0_100%)]" />
        )}

        {/* Read time badge */}
        {post.readTime && (
          <div className="absolute top-3.5 right-3.5 flex items-center gap-1.5 bg-white/80 backdrop-blur-sm border border-(--color-border) px-2.5 py-1 rounded-pill">
            <ClockIcon size={11} weight="duotone" className="text-(--color-text-muted)" />
            <span className="font-normal text-[11px] text-(--color-text-secondary)">{post.readTime}</span>
          </div>
        )}

        {/* Arrow indicator — purple bg, slides up on hover */}
        <div className="absolute bottom-3.5 right-3.5 w-7 h-7 rounded-full bg-primary flex items-center justify-center opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 transition-all duration-300">
          <ArrowUpRightIcon size={12} weight="bold" className="text-white" />
        </div>
      </div>

      {/* ── Content below image ──────────────────────────────────────── */}
      <div className="p-5 flex flex-col gap-2.5 flex-1">
        {/* Tags */}
        {post.tags && post.tags.length > 0 && (
          <div className="flex flex-wrap gap-x-3 gap-y-1">
            {post.tags.slice(0, 2).map((tag) => (
              <span
                key={tag}
                className="text-[11px] font-medium tracking-[.08em] uppercase text-primary"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* Title */}
        <h2 className="font-medium text-(--color-text-primary) tracking-[-0.02em] text-[16px] md:text-[17px] leading-[1.4] group-hover:text-primary transition-colors duration-200">
          {post.title}
        </h2>

        {/* Description */}
        {post.description && (
          <p className="font-normal text-(--color-text-body) text-[13px] leading-[1.65] line-clamp-2">
            {post.description}
          </p>
        )}

        {/* Meta row */}
        <div className="flex items-center gap-2.5 mt-auto pt-1.5 text-(--color-text-muted)">
          <div className="flex items-center gap-1.5">
            <CalendarDotsIcon size={12} weight="duotone" />
            <span className="text-[12px]">{formatDate(post.publishedAt)}</span>
          </div>
          {post.author && (
            <>
              <span className="text-[10px] leading-none">·</span>
              <span className="text-[12px]">{post.author}</span>
            </>
          )}
        </div>
      </div>
    </Link>
  );
}
