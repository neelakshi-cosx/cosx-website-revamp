"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import type { TocItem } from "@/components/blog/utils/slugify";

interface BlogTOCProps {
  items: TocItem[];
}

export function BlogTOC({ items }: BlogTOCProps) {
  const [activeId, setActiveId] = useState<string>(items[0]?.id ?? "");

  useEffect(() => {
    if (!items.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        // Pick the topmost intersecting heading
        const intersecting = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (intersecting.length > 0) {
          setActiveId(intersecting[0].target.id);
        }
      },
      {
        rootMargin: "-76px 0% -68% 0%",
        threshold: 0,
      }
    );

    items.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [items]);

  if (!items.length) return null;

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    window.scrollTo({
      top: el.getBoundingClientRect().top + window.scrollY - 88,
      behavior: "smooth",
    });
  };

  return (
    <nav aria-label="Table of contents">
      <p className="text-[11px] font-medium uppercase tracking-[.12em] text-(--color-text-muted) mb-4">
        On this page
      </p>

      <ul className="border-l-2 border-(--color-border) flex flex-col gap-0">
        {items.map((item) => {
          const isActive = activeId === item.id;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo(item.id);
                }}
                className={cn(
                  "block py-1.5 text-[12.5px] leading-snug transition-all duration-200",
                  item.level === 3 ? "pl-6" : "pl-4",
                  isActive
                    ? "font-medium text-(--color-text-primary) border-l-2 border-primary -ml-[2px] pl-[14px]"
                    : "font-normal text-(--color-text-muted) hover:text-(--color-text-primary)"
                )}
              >
                {item.text}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
