import type { Metadata } from "next";
import { blogs } from "@/content/blogs";
import { BlogsClient } from "@/components/blog/BlogsClient";
import Nav from "@/components/Nav";
import ClosingSection from "@/components/ClosingSection";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Blogs – CosX AI",
  description:
    "Deep dives, engineering insights, and AI perspectives from the CosX AI team.",
  alternates: { canonical: "https://cosx.ai/blogs" },
  openGraph: {
    title: "Blogs – CosX AI",
    description:
      "Deep dives, engineering insights, and AI perspectives from the CosX AI team.",
    url: "https://cosx.ai/blogs",
    siteName: "CosX AI",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Blogs – CosX AI",
    description:
      "Deep dives, engineering insights, and AI perspectives from the CosX AI team.",
  },
};

const blogListSchema = {
  "@context": "https://schema.org",
  "@type": "Blog",
  "@id": "https://cosx.ai/blogs",
  name: "CosX AI Blog",
  description: "Engineering insights, AI perspectives, and deep dives from the CosX AI team.",
  url: "https://cosx.ai/blogs",
  publisher: {
    "@type": "Organization",
    name: "CosX AI",
    logo: { "@type": "ImageObject", url: "https://cosx.ai/Black.png" },
  },
};

export default function BlogsPage() {
  return (
    <>
      <Nav />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogListSchema) }}
      />
      <div className="pt-[88px]">
        <BlogsClient posts={blogs} />
      </div>
      <ClosingSection />
    </>
  );
}
