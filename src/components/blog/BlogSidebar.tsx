"use client";

import { useState, useCallback } from "react";
import { XLogoIcon, LinkedinLogoIcon, LinkSimpleIcon, CheckIcon } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";
import type { BlogPost } from "@/content/blogs";

interface BlogSidebarProps {
  post: Pick<BlogPost, "author" | "authorRole" | "authorLinkedIn" | "publishedAt" | "readTime" | "tags" | "title">;
}

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export function BlogSidebar({ post }: BlogSidebarProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(() => {
    if (typeof window === "undefined") return;
    navigator.clipboard.writeText(window.location.href).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }, []);

  const handleShare = (platform: "twitter" | "linkedin") => {
    if (typeof window === "undefined") return;
    const url = encodeURIComponent(window.location.href);
    const title = encodeURIComponent(post.title);
    const urls = {
      twitter: `https://twitter.com/intent/tweet?text=${title}&url=${url}&via=cosx_official`,
      linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${url}`,
    };
    window.open(urls[platform], "_blank", "width=600,height=520,noopener,noreferrer");
  };

  return (
    <div className="flex flex-col gap-5 text-left">

      {/* Author */}
      <div className="flex flex-col gap-2">
        <p className="text-[11px] font-medium uppercase tracking-[.12em] text-(--color-text-muted)">
          Written by
        </p>
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
            <span className="font-semibold text-[12px] text-primary select-none">
              {post.author.charAt(0).toUpperCase()}
            </span>
          </div>
          <div>
            {post.authorLinkedIn ? (
              <a
                href={post.authorLinkedIn}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[13px] text-(--color-text-primary) leading-tight hover:text-primary transition-colors duration-150 flex items-center gap-1 group/author"
              >
                {post.author}
                <LinkedinLogoIcon
                  size={12}
                  weight="duotone"
                  className="text-(--color-text-muted) group-hover/author:text-primary transition-colors shrink-0"
                />
              </a>
            ) : (
              <p className="font-medium text-[13px] text-(--color-text-primary) leading-tight">{post.author}</p>
            )}
            {post.authorRole && (
              <p className="font-normal text-[11px] text-(--color-text-muted)">{post.authorRole}</p>
            )}
          </div>
        </div>
      </div>

      {/* Date */}
      <div className="flex flex-col gap-1">
        <p className="text-[11px] font-medium uppercase tracking-[.12em] text-(--color-text-muted)">
          Published
        </p>
        <p className="font-normal text-[13px] text-(--color-text-primary)">{formatDate(post.publishedAt)}</p>
      </div>

      {/* Read time */}
      {post.readTime && (
        <div className="flex flex-col gap-1">
          <p className="text-[11px] font-medium uppercase tracking-[.12em] text-(--color-text-muted)">
            Duration
          </p>
          <p className="font-normal text-[13px] text-(--color-text-primary)">{post.readTime}</p>
        </div>
      )}

      {/* Divider */}
      <div className="w-full h-px bg-(--color-border)" />

      {/* Share */}
      <div className="flex flex-col gap-2.5">
        <p className="text-[11px] font-medium uppercase tracking-[.12em] text-(--color-text-muted)">
          Share
        </p>

        {/* Twitter / X */}
        <button
          onClick={() => handleShare("twitter")}
          className={cn(
            "flex items-center gap-2 w-full px-3 py-2 rounded-md border border-(--color-border)",
            "text-[12px] font-medium text-(--color-text-primary) bg-white",
            "hover:bg-(--color-surface) hover:border-(--color-border-mid) transition-[background,border-color] duration-150 cursor-pointer"
          )}
        >
          <XLogoIcon size={14} weight="duotone" className="shrink-0" />
          <span>Post on X</span>
        </button>

        {/* LinkedIn */}
        <button
          onClick={() => handleShare("linkedin")}
          className={cn(
            "flex items-center gap-2 w-full px-3 py-2 rounded-md border border-(--color-border)",
            "text-[12px] font-medium text-(--color-text-primary) bg-white",
            "hover:bg-(--color-surface) hover:border-(--color-border-mid) transition-[background,border-color] duration-150 cursor-pointer"
          )}
        >
          <LinkedinLogoIcon size={14} weight="duotone" className="shrink-0" />
          <span>Share on LinkedIn</span>
        </button>

        {/* Copy link */}
        <button
          onClick={handleCopy}
          className={cn(
            "flex items-center gap-2 w-full px-3 py-2 rounded-md border transition-[background,border-color,color] duration-150 cursor-pointer",
            copied
              ? "border-primary/30 bg-primary/[0.06] text-primary"
              : "border-(--color-border) bg-white text-(--color-text-primary) hover:bg-(--color-surface) hover:border-(--color-border-mid)"
          )}
        >
          {copied ? (
            <CheckIcon size={14} weight="duotone" className="shrink-0" />
          ) : (
            <LinkSimpleIcon size={14} weight="duotone" className="shrink-0" />
          )}
          <span className="text-[12px] font-medium">
            {copied ? "Copied!" : "Copy link"}
          </span>
        </button>
      </div>

      {/* Tags */}
      {post.tags && post.tags.length > 0 && (
        <>
          <div className="w-full h-px bg-(--color-border)" />
          <div className="flex flex-col gap-2">
            <p className="text-[11px] font-medium uppercase tracking-[.12em] text-(--color-text-muted)">
              Tags
            </p>
            <div className="flex flex-wrap gap-1.5">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="font-medium text-[10px] uppercase tracking-[.08em] text-primary border border-primary/20 bg-primary/[0.06] px-2 py-1 rounded-md"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
