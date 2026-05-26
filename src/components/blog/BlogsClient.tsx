'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { MagnifyingGlass, X, ArrowRight } from '@phosphor-icons/react';
import { BlogCard } from './BlogCard';
import type { BlogPost } from '@/content/blogs';

interface BlogsClientProps {
  posts: BlogPost[];
}

export function BlogsClient({ posts }: BlogsClientProps) {
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return posts;
    return posts.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.description?.toLowerCase().includes(q) ||
        p.tags?.some((t) => t.toLowerCase().includes(q))
    );
  }, [posts, query]);

  return (
    <div className="bg-white flex flex-col">

      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section className="max-w-[1320px] mx-auto px-10 max-[920px]:px-5 w-full pt-4 pb-6">
        <div className="rounded-xl px-2 py-14 md:py-20 [background:linear-gradient(to_bottom,transparent_0%,rgba(91,92,246,0.04)_100%)]">
          <div className="flex flex-col gap-5 max-w-[640px] px-6 md:px-8">
            <p className="text-xs font-medium tracking-[.12em] uppercase text-primary">
              CosX Blog
            </p>
            <h1 className="font-medium text-(--color-text-primary) text-[clamp(36px,5vw,56px)] leading-[1.05] tracking-[-0.035em]">
              Ideas worth{' '}
              <em className="not-italic text-primary">reading.</em>
            </h1>
            <p className="font-normal text-(--color-text-body) text-[15px] md:text-[17px] leading-relaxed max-w-[480px]">
              Practical perspectives on AI for business operations — strategy,
              adoption, and the metrics that actually matter.
            </p>

            {/* Search bar */}
            <div className="relative mt-2 max-w-[480px]">
              <MagnifyingGlass
                size={15}
                weight="bold"
                className="absolute left-4 top-1/2 -translate-y-1/2 text-(--color-text-muted) pointer-events-none"
              />
              <input
                type="text"
                placeholder="Search articles, topics, tags…"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full bg-white border border-(--color-border-mid) rounded-md pl-11 pr-10 py-3 text-sm text-(--color-text-primary) placeholder:text-(--color-text-muted) outline-none focus:border-primary/40 focus:shadow-[0_0_0_4px_rgba(91,92,246,0.12)] transition-[border-color,box-shadow]"
              />
              {query && (
                <button
                  onClick={() => setQuery('')}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-(--color-text-muted) hover:text-(--color-text-primary) transition-colors"
                  aria-label="Clear search"
                >
                  <X size={13} weight="bold" />
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── Blog grid ────────────────────────────────────────────────────── */}
      {filtered.length > 0 ? (
        <section className="max-w-[1320px] mx-auto px-10 max-[920px]:px-5 w-full pt-6 pb-12 md:pb-20">
          {query.trim() && (
            <p className="text-[13px] text-(--color-text-muted) mb-8">
              {filtered.length} article{filtered.length !== 1 ? 's' : ''} for &ldquo;
              {query.trim()}&rdquo;
            </p>
          )}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-7">
            {filtered.map((post) => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </div>
        </section>
      ) : (
        <section className="max-w-[1320px] mx-auto px-10 max-[920px]:px-5 w-full py-20 text-center">
          <p className="font-normal text-(--color-text-body) text-[15px]">
            No articles match &ldquo;{query}&rdquo;.
          </p>
          <button
            onClick={() => setQuery('')}
            className="mt-3 text-[13px] text-primary underline underline-offset-2"
          >
            Clear search
          </button>
        </section>
      )}

      {/* ── CTA band ─────────────────────────────────────────────────────── */}
      <section className="max-w-[1320px] mx-auto px-10 max-[920px]:px-5 w-full pb-10 md:pb-16">
        <div className="rounded-card border border-(--color-border) shadow-card px-8 md:px-12 lg:px-16 py-10 md:py-12 [background:radial-gradient(circle_at_78%_12%,rgba(255,255,255,0.55),transparent_52%),linear-gradient(150deg,#dde1fb_0%,#e6e0f5_50%,#f1e6f0_100%)]">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div className="flex flex-col gap-3 max-w-[540px]">
              <p className="font-medium text-(--color-text-primary) tracking-[-0.02em] text-[20px] md:text-[24px] leading-[1.3]">
                Ready to transform your business with AI?
              </p>
              <p className="font-normal text-(--color-text-body) text-[14px] md:text-[15px] leading-relaxed">
                Join forward-thinking teams already working with CosX. Tell us your challenge
                and we&apos;ll map the highest-value workflows to automate first.
              </p>
              <p className="font-normal text-(--color-text-muted) text-[12px] tracking-wide mt-0.5">
                Works with your stack &nbsp;·&nbsp; Results in weeks &nbsp;·&nbsp; No long onboarding
              </p>
            </div>

            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-(--color-text-primary) text-white text-sm font-medium px-5 py-3 rounded-md no-underline hover:opacity-[0.88] hover:-translate-y-px transition-[opacity,transform] [transition-timing-function:var(--ease-expo)] shrink-0"
            >
              <span>Book a call today</span>
              <ArrowRight size={14} weight="bold" />
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
