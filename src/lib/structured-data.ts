/**
 * JSON-LD structured data helpers for blog SEO.
 */

interface BlogPostingSchemaOpts {
  title: string;
  description: string;
  image: string;
  url: string;
  datePublished: string;
  dateModified: string;
  author: string;
}

export function getBlogPostingSchema(opts: BlogPostingSchemaOpts): object {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": opts.url,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": opts.url,
    },
    headline: opts.title,
    description: opts.description,
    image: opts.image,
    url: opts.url,
    datePublished: opts.datePublished,
    dateModified: opts.dateModified,
    author: {
      "@type": "Person",
      name: opts.author,
    },
    publisher: {
      "@type": "Organization",
      name: "CosX AI",
      logo: {
        "@type": "ImageObject",
        url: "https://www.cosx.ai/cosxlogo.png",
      },
    },
  };
}

export function getBreadcrumbSchema(
  items: { name: string; url: string }[]
): object {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}
