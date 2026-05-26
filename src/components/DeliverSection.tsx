const cards = [
  {
    num: "01",
    label: "Opportunity Map",
    title: "Find where AI pays off.",
    desc: "In 2 weeks we map your operations and show exactly where AI cuts cost or unlocks revenue.",
    tags: ["2-week sprint", "ROI roadmap"],
    icon: (
      <svg viewBox="0 0 32 32" aria-hidden="true" className="w-8 h-8 overflow-visible">
        <polyline className="g-stroke g-dash" points="4,24 11,17 16,21 26,8" />
        <circle className="g-filla g-pulse" cx="26" cy="8" r="2.6" />
        <circle className="g-stroke g-acc" cx="13" cy="18" r="7.5" />
        <line className="g-stroke g-acc" x1="18.4" y1="23.4" x2="24" y2="29" />
      </svg>
    ),
  },
  {
    num: "02",
    label: "First Agent",
    title: "Ship your first AI agent.",
    desc: "One AI agent live in production in ~40 days, proving real value on a real workflow.",
    tags: ["~40 days", "Live in production"],
    icon: (
      <svg viewBox="0 0 32 32" aria-hidden="true" className="w-8 h-8 overflow-visible">
        <line className="g-stroke" x1="16" y1="4" x2="16" y2="8" />
        <circle className="g-filla g-pulse" cx="16" cy="3.5" r="2" />
        <rect className="g-stroke" x="6" y="8" width="20" height="16" rx="5" />
        <circle className="g-fillp g-node n2" cx="12" cy="16" r="2" />
        <circle className="g-fillp g-node n3" cx="20" cy="16" r="2" />
        <line className="g-stroke" x1="3" y1="14" x2="3" y2="18" />
        <line className="g-stroke" x1="29" y1="14" x2="29" y2="18" />
        <line className="g-stroke g-acc" x1="12" y1="28" x2="20" y2="28" />
      </svg>
    ),
  },
  {
    num: "03",
    label: "The Platform",
    title: "Unify it into one platform.",
    desc: "Your tools, data, and agents become one intelligent system that turns decisions into action.",
    tags: ["Unified data", "Compounds over time"],
    icon: (
      <svg viewBox="0 0 32 32" aria-hidden="true" className="w-8 h-8 overflow-visible">
        <circle className="g-fillp g-node" cx="6" cy="6" r="2.2" />
        <circle className="g-fillp g-node n2" cx="16" cy="5" r="2.2" />
        <circle className="g-fillp g-node n3" cx="26" cy="6" r="2.2" />
        <path className="g-stroke g-acc g-dash" d="M6 8 V13 H16 M16 7 V13 M26 8 V13 H16 M16 13 V16" />
        <rect className="g-stroke" x="6" y="16" width="20" height="4.5" rx="1.6" />
        <rect className="g-stroke" x="6" y="22.5" width="20" height="4.5" rx="1.6" />
        <circle className="g-filla g-pulse" cx="10.5" cy="18.25" r="1.3" />
        <circle className="g-filla g-pulse" cx="10.5" cy="24.75" r="1.3" />
      </svg>
    ),
  },
  {
    num: "04",
    label: "Embedded Team",
    title: "Embed engineers in your team.",
    desc: "Senior AI engineers embed in your team and evolve your platform as your business grows.",
    tags: ["Embedded engineers", "Daily operations"],
    icon: (
      <svg viewBox="0 0 32 32" aria-hidden="true" className="w-8 h-8 overflow-visible">
        <g className="g-orbit">
          <circle className="g-fillp g-node" cx="6" cy="16" r="2" />
          <circle className="g-fillp g-node n2" cx="26" cy="16" r="2" />
          <circle className="g-fillp g-node n3" cx="16" cy="6" r="2" />
        </g>
        <circle className="g-stroke g-acc g-pulse" cx="16" cy="18" r="4" />
        <path className="g-stroke g-acc" d="M9.5 28c.6-4 3.2-6 6.5-6s5.9 2 6.5 6" />
        <path className="g-stroke g-dash" d="M16 8 V14 M8 16.5 L12.5 17.6 M24 16.5 L19.5 17.6" />
      </svg>
    ),
  },
];

export default function DeliverSection() {
  return (
    <section className="py-24 pb-5 max-[920px]:py-12" id="deliver">
      <div className="flex justify-between items-end gap-10 flex-wrap reveal">
        <div>
          <h2 className="text-[clamp(32px,3.5vw,48px)] font-medium leading-none tracking-[-0.03em] text-(--color-text-primary) mt-3">
            Turn AI into <em className="not-italic font-medium text-primary">business outcomes</em>
          </h2>
        </div>
        <p className="text-[15px] font-normal leading-[1.5] text-(--color-text-body) max-w-none whitespace-nowrap max-[920px]:whitespace-normal">
          Four offerings that build on one another — start with one, and each compounds the rest.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 mt-10 max-[920px]:grid-cols-1">
        {cards.map((card) => (
          <div key={card.num} className="dcard group relative border border-(--color-border) rounded-card p-6 pb-[22px] bg-white overflow-hidden shadow-card hover:-translate-y-0.5 hover:border-(--color-border-mid) hover:shadow-card-hover transition-[box-shadow,border-color,transform] duration-[250ms] [transition-timing-function:var(--ease-expo)] reveal">
            <div className="absolute inset-y-0 left-0 w-[3px] bg-primary scale-y-0 origin-top group-hover:scale-y-100 transition-transform duration-300 [transition-timing-function:var(--ease-expo)]" />
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 shrink-0 rounded-md bg-primary/[0.06] grid place-items-center group-hover:bg-primary/10 group-hover:scale-[1.04] transition-[background,transform] duration-[250ms] [transition-timing-function:var(--ease-expo)]">
                {card.icon}
              </div>
              <div className="text-xs font-medium tracking-[.06em] text-(--color-text-muted)">
                <b className="text-primary font-medium">{card.num}</b> / {card.label}
              </div>
            </div>
            <h3 className="text-xl font-medium leading-[1.15] tracking-[-0.025em] text-(--color-text-primary) mt-[18px]">{card.title}</h3>
            <p className="text-sm font-normal leading-[1.55] text-(--color-text-body) mt-2.5">{card.desc}</p>
            <div className="flex gap-2.5 mt-5 flex-wrap items-center pt-3.5 border-t border-(--color-border)">
              {card.tags.map((tag) => (
                <span key={tag} className="text-xs font-medium text-(--color-text-muted) inline-flex items-center gap-1.5 before:content-[''] before:w-1 before:h-1 before:rounded-full before:bg-(--color-primary-100) before:shrink-0 [&+span]:pl-2.5 [&+span]:border-l [&+span]:border-(--color-border)">
                  {tag}
                </span>
              ))}
              <a href="#" className="text-xs font-medium text-primary ml-auto opacity-0 -translate-x-[5px] group-hover:opacity-100 group-hover:translate-x-0 transition-[opacity,transform] duration-[250ms] [transition-timing-function:var(--ease-expo)] whitespace-nowrap no-underline">
                Talk to us &rarr;
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
