const quotes = [
  {
    text: "[ Replace with a real client quote — short and specific, ideally about an outcome or a way of working. Two to three sentences. ]",
    name: "[ Name ]",
    role: "[ Role · Company ]",
    avatar: "A",
    gradient: "linear-gradient(135deg,#5b5cf6,#2021f3)",
  },
  {
    text: "[ Replace with a real client quote — short and specific, ideally about an outcome or a way of working. Two to three sentences. ]",
    name: "[ Name ]",
    role: "[ Role · Company ]",
    avatar: "B",
    gradient: "linear-gradient(135deg,#06b6d4,#058ea5)",
  },
  {
    text: "[ Replace with a real client quote — short and specific, ideally about an outcome or a way of working. Two to three sentences. ]",
    name: "[ Name ]",
    role: "[ Role · Company ]",
    avatar: "C",
    gradient: "linear-gradient(135deg,#7d72ff,#06b6d4)",
  },
];

export default function TestimonialsSection() {
  return (
    <section className="py-24 pb-5 max-[920px]:py-12" id="voices">
      <div className="flex justify-between items-end gap-10 flex-wrap reveal">
        <div>
          <h2 className="text-[clamp(32px,3.5vw,48px)] font-medium leading-none tracking-[-0.03em] text-(--color-text-primary) mt-3">
            What our <em className="not-italic font-medium text-primary">clients say</em>
          </h2>
        </div>
        <p className="text-[15px] font-normal leading-[1.5] text-(--color-text-body) max-w-none whitespace-nowrap max-[920px]:whitespace-normal">
          The operators who trusted us with their hardest problems, in their own words.
        </p>
      </div>

      <div className="grid grid-cols-3 gap-4 mt-10 items-stretch max-[920px]:grid-cols-1">
        {quotes.map((q, i) => (
          <figure key={i} className="bg-white border border-(--color-border) rounded-card px-6 py-[26px] pb-[22px] flex flex-col shadow-card hover:-translate-y-0.5 hover:border-(--color-border-mid) hover:shadow-card-hover transition-[box-shadow,border-color,transform] duration-[250ms] [transition-timing-function:var(--ease-expo)] reveal">
            <div className="text-[48px] leading-[0.65] h-[22px] text-primary/20 font-medium">&ldquo;</div>
            <blockquote className="text-[15px] font-normal leading-[1.6] text-(--color-text-primary) mt-3.5 flex-1">{q.text}</blockquote>
            <figcaption className="flex items-center gap-3 mt-5 pt-[18px] border-t border-(--color-border)">
              <span
                className="w-[38px] h-[38px] shrink-0 rounded-full grid place-items-center font-semibold text-sm text-white"
                style={{ background: q.gradient }}
              >
                {q.avatar}
              </span>
              <span className="leading-[1.35]">
                <span className="block text-sm font-medium text-(--color-text-primary)">{q.name}</span>
                <br />
                <span className="text-xs font-normal text-(--color-text-muted)">{q.role}</span>
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
