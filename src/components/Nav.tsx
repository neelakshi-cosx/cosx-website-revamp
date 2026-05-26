"use client";

import { useState, useEffect } from "react";
import { List, X, ArrowRight } from "@phosphor-icons/react/dist/ssr";

const LINKS = [
  { label: "What we do", href: "/#deliver" },
  { label: "Work", href: "/#work" },
  { label: "Industries", href: "/#" },
  { label: "Blog", href: "/blogs" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Close on Escape
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-50 pb-9 pointer-events-none [background:linear-gradient(#fff_0%,#fff_62%,transparent_100%)]">
        <nav className="pointer-events-auto flex items-center justify-between max-w-[1320px] mx-auto px-10 pt-[14px] opacity-0 -translate-y-2 [animation:rise_.6s_var(--ease-expo)_.05s_forwards] max-[920px]:px-5">
          <div className="flex items-center flex-1">
            <a href="/" className="flex items-center no-underline leading-none">
              <img src="/Black.svg" alt="CosX" width={80} height={26} style={{ display: "block" }} />
            </a>
            <div className="flex gap-0.5 ml-5 max-[1024px]:hidden">
              {LINKS.map((l) => (
                <a key={l.label} href={l.href} className="text-(--color-text-primary) no-underline text-xs font-normal px-3 py-2 rounded-lg hover:bg-(--color-surface) transition-colors duration-150">
                  {l.label}
                </a>
              ))}
            </div>
          </div>

          {/* Desktop CTAs */}
          <div className="flex items-center gap-0.5 max-[1024px]:hidden">
            <a href="#" className="text-(--color-text-secondary) no-underline text-xs font-normal px-3 py-2 rounded-lg hover:text-(--color-text-primary) hover:bg-(--color-surface) transition-[background,color] duration-150">Contact</a>
            <a href="#" className="inline-flex items-center gap-1.5 bg-white text-(--color-text-primary) border border-(--color-border-mid) px-[14px] py-2 rounded-lg font-normal text-xs no-underline hover:bg-(--color-surface) transition-[background,border-color] duration-150">
              Start a project <ArrowRight size={14} weight="bold" className="arr" />
            </a>
          </div>

          {/* Hamburger — tablet + mobile */}
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            aria-expanded={open}
            className="group hidden max-[1024px]:inline-flex items-center justify-center w-10 h-10 rounded-lg border border-(--color-border-mid) bg-white text-(--color-text-primary) hover:bg-(--color-surface) transition-colors"
          >
            <List size={20} weight="regular" className="origin-center group-hover:[animation:iBob_.6s_var(--ease-expo)]" />
          </button>
        </nav>
      </header>

      {/* Full-screen overlay menu */}
      <div
        role="dialog"
        aria-modal="true"
        aria-hidden={!open}
        className={
          "fixed inset-0 z-[100] flex flex-col bg-white transition-[opacity,transform] duration-300 [transition-timing-function:var(--ease-expo)] " +
          (open ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 -translate-y-3 pointer-events-none")
        }
      >
        <div className="flex items-center justify-between px-5 pt-[14px] pb-4 border-b border-(--color-border)">
          <a href="/" onClick={() => setOpen(false)} className="flex items-center no-underline leading-none">
            <img src="/Black.svg" alt="CosX" width={80} height={26} style={{ display: "block" }} />
          </a>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close menu"
            className="group inline-flex items-center justify-center w-10 h-10 rounded-lg border border-(--color-border-mid) bg-white text-(--color-text-primary) hover:bg-(--color-surface) transition-colors"
          >
            <X size={20} weight="regular" className="transition-transform duration-300 [transition-timing-function:var(--ease-expo)] group-hover:rotate-90" />
          </button>
        </div>

        <nav className="flex flex-col flex-1 px-6 py-8 gap-1 overflow-y-auto">
          {LINKS.map((l) => (
            <a
              key={l.label}
              href={l.href}
              onClick={() => setOpen(false)}
              className="text-[clamp(28px,8vw,40px)] font-medium tracking-[-0.03em] leading-tight text-(--color-text-primary) py-3 border-b border-(--color-border) hover:text-primary transition-colors"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#"
            onClick={() => setOpen(false)}
            className="text-[clamp(28px,8vw,40px)] font-medium tracking-[-0.03em] leading-tight text-(--color-text-primary) py-3 border-b border-(--color-border) hover:text-primary transition-colors"
          >
            Contact
          </a>
        </nav>

        <div className="px-6 pb-10 pt-2">
          <a
            href="#"
            onClick={() => setOpen(false)}
            className="flex items-center justify-center gap-2 w-full bg-(--color-text-primary) text-white text-sm font-medium no-underline px-5 py-3.5 rounded-md hover:opacity-[0.82] transition-opacity"
          >
            Start a project <ArrowRight size={16} weight="bold" className="arr" />
          </a>
        </div>
      </div>
    </>
  );
}
