import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeftIcon } from "@phosphor-icons/react/dist/ssr";
import { blogs, getBlogBySlug, getAllSlugs } from "@/content/blogs";
import { BlockRenderer } from "@/components/blog/BlockRenderer";
import { BlogCard } from "@/components/blog/BlogCard";
import { BlogSidebar } from "@/components/blog/BlogSidebar";
import { BlogTOC } from "@/components/blog/BlogTOC";
import Nav from "@/components/Nav";
import ClosingSection from "@/components/ClosingSection";
import { BlogMobileTOC } from "@/components/blog/BlogMobileTOC";
import { getBlogPostingSchema, getBreadcrumbSchema } from "@/lib/structured-data";
import { slugifyHeading, stripInlineMarkdown, type TocItem } from "@/components/blog/utils/slugify";
import type { ContentBlock } from "@/content/blogs";

// ─── TOC helpers ──────────────────────────────────────────────────────────────

function extractTocFromHtml(html: string): TocItem[] {
  const pattern = /<h([1-3])[^>]*?(?:\s+id="([^"]*)")?[^>]*>([\s\S]*?)<\/h[1-3]>/gi;
  const items: TocItem[] = [];
  let m: RegExpExecArray | null;
  while ((m = pattern.exec(html)) !== null) {
    const level = parseInt(m[1]) as 1 | 2 | 3;
    const id = m[2];
    const text = m[3].replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
    if (!text) continue;
    items.push({ id: id || slugifyHeading(text), text, level });
  }
  return items;
}

// ─── ISR ─────────────────────────────────────────────────────────────────────

export const revalidate = 3600;

// ─── Static generation ───────────────────────────────────────────────────────

export function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

// ─── Metadata ────────────────────────────────────────────────────────────────

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  if (!post) return {};

  const url = `https://cosx.ai/blogs/${post.slug}`;
  const ogImage = post.coverImage
    ? `https://cosx.ai${post.coverImage}`
    : "https://cosx.ai/og-image.png";

  return {
    title: `${post.title} – CosX AI`,
    description: post.description,
    alternates: { canonical: url },
    openGraph: {
      title: post.title,
      description: post.description,
      url,
      siteName: "CosX AI",
      type: "article",
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt ?? post.publishedAt,
      authors: [post.author],
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: post.coverImageAlt ?? post.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      images: [ogImage],
    },
  };
}

// ─── Helpers ─────────────────────────────────────────────────────────────────

function extractTocItems(blocks: ContentBlock[]): TocItem[] {
  const htmlBlock = blocks.find(
    (b): b is Extract<ContentBlock, { type: "html" }> => b.type === "html"
  );
  if (htmlBlock) return extractTocFromHtml(htmlBlock.html);

  return blocks
    .filter((b): b is Extract<ContentBlock, { type: "heading" }> => b.type === "heading")
    .map((b) => ({
      id: slugifyHeading(b.text),
      text: stripInlineMarkdown(b.text),
      level: (b.level ?? 2) as 1 | 2 | 3,
    }));
}

// ─── Page ────────────────────────────────────────────────────────────────────

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogBySlug(slug);

  if (!post) notFound();

  const url = `https://cosx.ai/blogs/${post.slug}`;
  const tocItems = extractTocItems(post.content);
  const related = blogs.filter((b) => b.slug !== post.slug).slice(0, 3);

  const blogSchema = getBlogPostingSchema({
    title: post.title,
    description: post.description,
    image: post.coverImage
      ? `https://cosx.ai${post.coverImage}`
      : "https://cosx.ai/og-image.png",
    url,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt ?? post.publishedAt,
    author: post.author,
  });

  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Home", url: "https://cosx.ai" },
    { name: "Blogs", url: "https://cosx.ai/blogs" },
    { name: post.title, url },
  ]);

  return (
    <>
      <Nav />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <div className="bg-white min-h-screen pt-[88px]">

        {/* ── Article header (light lavender) ───────────────────────────── */}
        <div className="bg-white pb-5 md:px-5 px-4 max-w-[1440px] mx-auto w-full">
          <div className="rounded-card border border-(--color-border) px-6 md:px-12 lg:px-16 pt-10 pb-10 md:pt-14 md:pb-14 [background:radial-gradient(circle_at_78%_12%,rgba(255,255,255,0.55),transparent_52%),linear-gradient(150deg,#dde1fb_0%,#e6e0f5_50%,#f1e6f0_100%)]">
            <div className="max-w-[840px]">

              {/* Breadcrumb */}
              <Link
                href="/blogs"
                className="inline-flex items-center gap-1.5 text-[12px] font-normal text-(--color-text-muted) hover:text-primary transition-colors duration-200 mb-6 no-underline"
              >
                <ArrowLeftIcon size={12} weight="duotone" />
                <span>All articles</span>
              </Link>

              {/* Tags */}
              {post.tags && post.tags.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-5">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] font-medium uppercase tracking-[.08em] text-primary bg-primary/[0.08] border border-primary/20 px-2.5 py-1 rounded-md"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              {/* Title */}
              <h1 className="font-medium text-(--color-text-primary) tracking-[-0.03em] text-[28px] md:text-[38px] lg:text-[44px] leading-[1.1]">
                {post.title}
              </h1>
            </div>
          </div>
        </div>

        {/* ── Three-column reading area ─────────────────────────────────── */}
        <div className="max-w-[1400px] mx-auto px-4 md:px-8 xl:px-10 pt-8 pb-20">
          <div className="flex items-start gap-6 xl:gap-10">

            {/* ── Left sidebar (author / date / share) — lg+ ─────────────── */}
            <aside className="hidden lg:block w-[176px] xl:w-[196px] shrink-0 sticky top-[80px] self-start">
              <BlogSidebar
                post={{
                  author: post.author,
                  authorRole: post.authorRole,
                  authorLinkedIn: post.authorLinkedIn,
                  publishedAt: post.publishedAt,
                  readTime: post.readTime,
                  tags: post.tags,
                  title: post.title,
                }}
              />
            </aside>

            {/* ── Center: article content ────────────────────────────────── */}
            <article className="flex-1 min-w-0 max-w-[740px]">

              {/* Mobile meta strip */}
              <div className="lg:hidden flex flex-wrap items-center gap-x-5 gap-y-2 mb-5 pb-5 border-b border-(--color-border)">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
                    <span className="font-semibold text-[11px] text-primary select-none">
                      {post.author.charAt(0)}
                    </span>
                  </div>
                  <span className="font-medium text-[13px] text-(--color-text-primary)">{post.author}</span>
                </div>
                {post.readTime && (
                  <span className="font-normal text-[12px] text-(--color-text-muted)">{post.readTime}</span>
                )}
              </div>

              {/* Cover image — natural height, no cropping */}
              {post.coverImage && (
                <div className="w-full rounded-card overflow-hidden border border-(--color-border) bg-(--color-surface) mb-4">
                  <Image
                    src={post.coverImage}
                    alt={post.coverImageAlt ?? post.title}
                    width={0}
                    height={0}
                    sizes="(max-width: 768px) 100vw, 740px"
                    priority
                    className="w-full h-auto"
                  />
                </div>
              )}

              {/* Mobile TOC — xl hidden */}
              <div className="xl:hidden">
                <BlogMobileTOC items={tocItems} />
              </div>

              {/* Article content */}
              <BlockRenderer blocks={post.content} />

              {/* Mobile share strip */}
              <div className="lg:hidden mt-10 pt-8 border-t border-(--color-border)">
                <BlogSidebar
                  post={{
                    author: post.author,
                    authorRole: post.authorRole,
                    authorLinkedIn: post.authorLinkedIn,
                    publishedAt: post.publishedAt,
                    readTime: post.readTime,
                    tags: post.tags,
                    title: post.title,
                  }}
                />
              </div>
            </article>

            {/* ── Right sidebar (TOC) — xl+ ───────────────────────────────── */}
            <aside className="hidden xl:block w-[210px] shrink-0 sticky top-[80px] self-start">
              <BlogTOC items={tocItems} />
            </aside>

          </div>
        </div>

        {/* ── Related posts ──────────────────────────────────────────────── */}
        {related.length > 0 && (
          <section className="bg-(--color-surface) border-t border-(--color-border) py-12 md:py-16 px-4 md:px-8">
            <div className="max-w-[1400px] mx-auto">
              <p className="text-[11px] font-medium uppercase tracking-[.12em] text-(--color-text-muted) mb-6">
                More from CosX
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {related.map((relPost) => (
                  <BlogCard key={relPost.slug} post={relPost} />
                ))}
              </div>
            </div>
          </section>
        )}

      </div>
      <ClosingSection />
    </>
  );
}
