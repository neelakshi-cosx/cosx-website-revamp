import { CUST } from "@/lib/data";

export default function TrustMarquee() {
  const set = [...CUST, ...CUST];

  return (
    <section className="py-12 pb-4 opacity-0 [animation:rise_.7s_var(--ease-expo)_.65s_forwards]">
      <div className="flex items-baseline justify-between gap-5 flex-wrap mb-6">
        <div className="text-xs font-medium tracking-[.12em] uppercase text-(--color-text-muted)">
          Trusted by <b className="text-primary font-medium">10+</b> teams shipping in production
        </div>
        <div className="text-[13px] font-normal text-(--color-text-muted)">From public companies to fast-moving founders.</div>
      </div>

      <div className="marquee">
        <div className="marquee-track">
          {set.map((c, i) => (
            <a
              key={i}
              className="flex items-center gap-3 px-[22px] py-[14px] mx-2 no-underline bg-white border border-(--color-border) rounded-lg shadow-hairline hover:-translate-y-0.5 hover:border-(--color-border-mid) hover:shadow-card transition-[box-shadow,border-color,transform] duration-200 [transition-timing-function:var(--ease-expo)]"
              href={c.u}
              target="_blank"
              rel="noopener"
              aria-hidden={i >= CUST.length ? "true" : undefined}
            >
              <span
                className="w-[42px] h-[42px] shrink-0 rounded-md grid place-items-center font-semibold text-base text-white"
                style={{ background: `linear-gradient(135deg,${c.c1},${c.c2})` }}
              >
                {c.m}
              </span>
              <span className="text-[15px] font-medium tracking-[-0.01em] text-(--color-text-primary) whitespace-nowrap">{c.n}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
