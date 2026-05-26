"use client";

import { useState } from "react";
import { CaretDownIcon } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";
import type { TocItem } from "@/components/blog/utils/slugify";

interface BlogMobileTOCProps {
  items: TocItem[];
}

export function BlogMobileTOC({ items }: BlogMobileTOCProps) {
  const [open, setOpen] = useState(false);

  if (!items.length) return null;

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    setOpen(false);
    window.scrollTo({
      top: el.getBoundingClientRect().top + window.scrollY - 88,
      behavior: "smooth",
    });
  };

  return (
    <div className="border border-(--color-border) rounded-md overflow-hidden my-6">
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex items-center justify-between w-full px-4 py-3 bg-(--color-surface) hover:bg-(--color-surface-mid) transition-colors cursor-pointer"
        aria-expanded={open}
      >
        <span className="text-[12px] font-medium uppercase tracking-[.1em] text-(--color-text-muted)">
          On this page
        </span>
        <CaretDownIcon
          size={14}
          weight="duotone"
          className={cn(
            "text-(--color-text-muted) transition-transform duration-200",
            open && "rotate-180"
          )}
        />
      </button>

      {open && (
        <ul className="px-4 py-3 flex flex-col gap-0 border-t border-(--color-border)">
          {items.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo(item.id);
                }}
                className={cn(
                  "block py-2 text-[13px] font-normal text-(--color-text-muted) hover:text-(--color-text-primary) transition-colors leading-snug",
                  item.level === 3 && "pl-4"
                )}
              >
                {item.text}
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
