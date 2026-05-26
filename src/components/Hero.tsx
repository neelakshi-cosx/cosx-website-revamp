import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import HeroViz from "./HeroViz";

export default function Hero() {
  return (
    <section className="grid grid-cols-[0.95fr_1fr] gap-12 items-center py-20 pb-[72px] [background:linear-gradient(to_bottom,transparent_0%,rgba(91,92,246,0.04)_100%)] rounded-xl -mx-10 px-10 max-[920px]:grid-cols-1 max-[920px]:gap-8 max-[920px]:pt-28 max-[920px]:pb-12 max-[920px]:-mx-5 max-[920px]:px-5">
      <div>
        <h1>
          AI for <em>Business Operations</em>
        </h1>
        <p className="mt-5 max-w-[440px] text-base font-normal leading-[1.55] text-(--color-text-body) opacity-0 [animation:rise_.7s_var(--ease-expo)_.35s_forwards]">
          We embed AI engineers into your business to build production-grade agents, workflows,
          and platforms that compound operational advantage.
        </p>
        <div className="flex items-center gap-4 mt-7 opacity-0 [animation:rise_.7s_var(--ease-expo)_.45s_forwards]">
          <a href="#" className="inline-flex items-center gap-2 bg-(--color-text-primary) text-white border-none px-5 py-3 rounded-md text-sm font-medium no-underline hover:opacity-[0.82] hover:-translate-y-px transition-[opacity,transform] [transition-timing-function:var(--ease-expo)] cursor-pointer">
            Let&apos;s talk <ArrowRight size={16} weight="bold" className="arr" />
          </a>
        </div>
        <div className="flex gap-2.5 mt-9 flex-wrap opacity-0 [animation:rise_.7s_var(--ease-expo)_.55s_forwards]">
          <div className="border border-(--color-border-mid) rounded-xl px-[18px] py-3 bg-white shadow-hairline">
            <div className="text-lg font-medium tracking-[-0.02em] text-primary">−54%</div>
            <div className="text-[11px] font-normal text-(--color-text-muted) mt-0.5">dead stock, retail</div>
          </div>
          <div className="border border-(--color-border-mid) rounded-xl px-[18px] py-3 bg-white shadow-hairline">
            <div className="text-lg font-medium tracking-[-0.02em] text-primary">2,000+</div>
            <div className="text-[11px] font-normal text-(--color-text-muted) mt-0.5">sites unified, energy</div>
          </div>
          <div className="border border-(--color-border-mid) rounded-xl px-[18px] py-3 bg-white shadow-hairline">
            <div className="text-lg font-medium tracking-[-0.02em] text-primary">$80M+</div>
            <div className="text-[11px] font-normal text-(--color-text-muted) mt-0.5">loans deployed, fintech</div>
          </div>
        </div>
      </div>

      <HeroViz />
    </section>
  );
}
