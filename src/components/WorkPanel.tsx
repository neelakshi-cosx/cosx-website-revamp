"use client";

import { useState } from "react";
import { CASES } from "@/lib/data";
import MetricDisplay from "./MetricDisplay";
import {
  Storefront,
  Lightning,
  Buildings,
  CurrencyDollar,
  Sparkle,
  ImageSquare,
  ArrowRight,
} from "@phosphor-icons/react/dist/ssr";

const PAD = (n: number) => String(n + 1).padStart(2, "0");

const CASE_ICONS = [Storefront, Lightning, Buildings, CurrencyDollar];

export default function WorkPanel() {
  const [active, setActive] = useState(0);
  const [swapping, setSwapping] = useState(false);
  const [displayed, setDisplayed] = useState(0);

  function select(i: number) {
    if (i === active) return;
    setSwapping(true);
    setActive(i);
    // Swap content only after the fade-out has fully completed (matches the 200ms transition)
    setTimeout(() => {
      setDisplayed(i);
      setSwapping(false);
    }, 210);
  }

  const c = CASES[displayed];
  const CaseIcon = CASE_ICONS[displayed];

  return (
    <div className="mt-10 reveal">
      {/* Panel + integrated tab notch */}
      <div className="relative">
        {/* White notch — contains the tabs and carves the panel's top-left with rounded-br */}
        <div className="absolute top-0 left-0 z-20 max-w-full bg-white rounded-br-[12px] pr-3.5 pb-3 pl-0.5 max-[920px]:rounded-br-none">
          <div className="flex gap-1.5 flex-nowrap overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {CASES.map((cs, i) => (
              <button
                key={i}
                className={
                  i === active
                    ? "inline-flex items-center gap-2.5 border rounded-[12px] px-[14px] py-2 cursor-pointer backdrop-blur-sm bg-white border-[rgba(91,92,246,0.18)] transition-[background,border-color,box-shadow] duration-[180ms] [transition-timing-function:var(--ease-expo)]"
                    : "inline-flex items-center gap-2.5 border rounded-[12px] px-[14px] py-2 cursor-pointer backdrop-blur-sm bg-white/55 border-[rgba(91,92,246,0.12)] hover:bg-white/80 hover:border-[rgba(91,92,246,0.20)] transition-[background,border-color,box-shadow] duration-[180ms] [transition-timing-function:var(--ease-expo)]"
                }
                onClick={() => select(i)}
              >
                <span className={i === active ? "text-[13px] font-medium tabular-nums text-primary" : "text-[13px] font-medium tabular-nums text-(--color-text-muted)"}>{PAD(i)}</span>
                <span className={i === active ? "text-[13px] font-medium tracking-[-0.01em] whitespace-nowrap text-(--color-text-primary)" : "text-[13px] font-medium tracking-[-0.01em] whitespace-nowrap text-(--color-text-muted)"}>{cs.tab}</span>
              </button>
            ))}
          </div>
          {/* Convex corner-cut — rounds the purple rise's top-left corner at the notch's right edge */}
          <div className="absolute top-0 left-full w-3 h-3 [background:radial-gradient(circle_at_bottom_right,transparent_12px,#fff_12.5px)] pointer-events-none max-[920px]:hidden" />
        </div>

        {/* Convex corner-cut — radial mask rounds the gradient panel's top-left below the notch */}
        <div className="absolute left-0 top-[48px] z-10 w-3 h-3 [background:radial-gradient(circle_at_bottom_right,transparent_12px,#fff_12.5px)] pointer-events-none max-[920px]:hidden" />

        <div
          className={
            "grid grid-cols-[1fr_1fr] rounded-[14px] overflow-hidden min-h-[560px] transition-opacity duration-200 ease-out max-[920px]:grid-cols-1 max-[920px]:min-h-0 " +
            (swapping ? "opacity-0" : "opacity-100")
          }
        >
          {/* LEFT — every project detail (top padding clears the tab notch) */}
          <div className="group relative flex flex-col pt-[80px] px-9 pb-9 [background:radial-gradient(circle_at_78%_12%,rgba(255,255,255,0.55),transparent_52%),linear-gradient(150deg,#dde1fb_0%,#e6e0f5_50%,#f1e6f0_100%)] max-[920px]:px-5 max-[920px]:pb-7">
            <div className="flex items-center gap-2">
              <CaseIcon size={18} weight="regular" className="text-primary origin-center group-hover:[animation:iBob_.7s_var(--ease-expo)]" />
              <span className="text-[11px] font-medium tracking-[.12em] uppercase text-(--color-text-secondary)">
                {c.kicker}
              </span>
            </div>

            <h3 className="text-[clamp(24px,2.6vw,34px)] font-medium leading-[1.08] tracking-[-0.03em] text-(--color-text-primary) mt-5">
              {c.pre}<em className="not-italic text-primary">{c.em}</em>{c.post}
            </h3>

            <p className="text-sm font-normal leading-[1.55] text-(--color-text-body) mt-4">
              {c.desc}
            </p>

            <p className="text-[12.5px] font-normal italic leading-[1.5] text-(--color-text-muted) mt-3">
              Before — {c.before}
            </p>

            {/* Metrics */}
            <div className="grid grid-cols-3 gap-4 mt-6 pt-5 border-t border-[rgba(0,0,0,0.08)] max-[920px]:gap-2">
              {c.metrics.map((mt, idx) => (
                <div key={idx}>
                  <MetricDisplay value={mt.v} animate={mt.a} />
                  <div className="text-[11px] font-normal text-(--color-text-muted) mt-1.5 leading-[1.3]">{mt.l}</div>
                </div>
              ))}
            </div>

            {/* CTA + footer note */}
            <div className="mt-auto pt-7 flex items-center justify-between gap-4 flex-wrap">
              <a
                href="#"
                className="inline-flex items-center gap-2 bg-white/70 backdrop-blur-sm border border-[rgba(0,0,0,0.08)] text-(--color-text-primary) text-[13px] font-medium px-[18px] py-2.5 rounded-full no-underline hover:bg-white shadow-[0_1px_4px_rgba(0,0,0,0.05)] transition-[background,box-shadow] duration-200 [transition-timing-function:var(--ease-expo)]"
              >
                Talk to us <ArrowRight size={15} weight="bold" className="arr" />
              </a>
              <span className="flex items-center gap-2 text-[12px] font-normal text-(--color-text-secondary)">
                <Sparkle size={14} weight="fill" className="text-primary shrink-0 origin-center group-hover:[animation:iTwinkle_.7s_var(--ease-expo)]" />
                Operations rebuilt as one system
              </span>
            </div>
          </div>

          {/* RIGHT — placeholder for the client website image */}
          <div className="group relative flex items-center justify-center p-6 border-l border-[rgba(0,0,0,0.05)] [background:linear-gradient(135deg,#f4f4f7_0%,#eceef4_100%)] max-[920px]:border-l-0 max-[920px]:border-t max-[920px]:min-h-[260px]">
            <div className="flex flex-col items-center gap-3.5">
              <div className="w-16 h-16 rounded-2xl bg-white/70 border border-[rgba(0,0,0,0.06)] grid place-items-center shadow-[0_2px_10px_rgba(0,0,0,0.05)] transition-transform duration-300 [transition-timing-function:var(--ease-expo)] group-hover:scale-105">
                <ImageSquare size={28} weight="regular" className="text-(--color-text-muted) origin-center group-hover:[animation:iPop_.6s_var(--ease-expo)]" />
              </div>
              <span className="text-[13px] font-medium text-(--color-text-secondary)">Website preview</span>
              <span className="text-[11px] text-(--color-text-muted)">{c.tab} · drop image here</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
