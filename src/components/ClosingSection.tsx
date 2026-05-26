import { ArrowRight } from "@phosphor-icons/react/dist/ssr";

const year = new Date().getFullYear();

const footerLinks = {
  platform: [
    { label: "AI Agents", href: "#" },
    { label: "Workflows", href: "#" },
    { label: "Integrations", href: "#" },
    { label: "AI Ops", href: "#" },
  ],
  solutions: [
    { label: "Retail", href: "#" },
    { label: "Energy", href: "#" },
    { label: "Finance", href: "#" },
    { label: "Public Sector", href: "#" },
  ],
  company: [
    { label: "What we do", href: "#deliver" },
    { label: "Work", href: "#work" },
    { label: "Industries", href: "#" },
    { label: "Careers", href: "#" },
  ],
  connect: [
    { label: "shreyak@cosx.ai", href: "mailto:shreyak@cosx.ai" },
    { label: "Start a project", href: "#" },
    { label: "LinkedIn", href: "#" },
    { label: "Twitter", href: "#" },
  ],
};

export default function ClosingSection() {
  return (
    <section className="relative overflow-hidden mt-20 bg-white border-t border-(--color-border) max-[920px]:mt-12">
      {/* Closing CTA */}
      <div className="relative text-center py-24 pb-20 max-w-[1320px] mx-auto px-10 max-[920px]:px-5 max-[920px]:py-14">
        <span className="block text-xs font-medium tracking-[.14em] uppercase text-(--color-text-muted) mb-5">Let&apos;s build yours</span>
        <h2 className="text-[clamp(36px,5vw,56px)] font-medium leading-[1.04] tracking-[-0.035em] text-(--color-text-primary) mx-auto max-w-[14ch]">
          Every business needs an <em className="not-italic text-primary">intelligence layer</em>
        </h2>
        <a href="mailto:shreyak@cosx.ai" className="inline-flex items-center gap-2 mt-9 bg-(--color-text-primary) text-white font-medium text-sm no-underline px-6 py-3 rounded-md hover:opacity-[0.82] transition-opacity">
          Start the conversation <ArrowRight size={16} weight="bold" className="arr" />
        </a>
        <span className="block mt-3.5 text-[13px] text-(--color-text-muted)">
          or email{" "}
          <a href="mailto:shreyak@cosx.ai" className="text-(--color-text-secondary) no-underline border-b border-(--color-border) pb-px hover:text-(--color-text-primary) transition-colors duration-150">shreyak@cosx.ai</a>
        </span>
      </div>

      {/* Footer grid */}
      <div className="grid grid-cols-5 gap-8 py-12 pb-10 border-t border-(--color-border) max-w-[1320px] mx-auto px-10 max-[920px]:grid-cols-2 max-[920px]:gap-7 max-[920px]:px-5">
        <div className="pt-0.5">
          <a href="/" className="inline-flex items-center no-underline leading-none">
            <img src="/Black.svg" alt="CosX" width={80} height={26} style={{display:"block"}} />
          </a>
        </div>

        <nav className="flex flex-col">
          <span className="text-[11px] font-medium tracking-[.08em] uppercase text-(--color-text-muted) mb-3.5 block">Platform</span>
          {footerLinks.platform.map((link) => (
            <a key={link.label} href={link.href} className="text-[13px] font-normal text-(--color-text-secondary) no-underline py-[5px] hover:text-(--color-text-primary) transition-colors duration-150">{link.label}</a>
          ))}
        </nav>

        <nav className="flex flex-col">
          <span className="text-[11px] font-medium tracking-[.08em] uppercase text-(--color-text-muted) mb-3.5 block">Solutions</span>
          {footerLinks.solutions.map((link) => (
            <a key={link.label} href={link.href} className="text-[13px] font-normal text-(--color-text-secondary) no-underline py-[5px] hover:text-(--color-text-primary) transition-colors duration-150">{link.label}</a>
          ))}
        </nav>

        <nav className="flex flex-col">
          <span className="text-[11px] font-medium tracking-[.08em] uppercase text-(--color-text-muted) mb-3.5 block">Company</span>
          {footerLinks.company.map((link) => (
            <a key={link.label} href={link.href} className="text-[13px] font-normal text-(--color-text-secondary) no-underline py-[5px] hover:text-(--color-text-primary) transition-colors duration-150">{link.label}</a>
          ))}
        </nav>

        <nav className="flex flex-col">
          <span className="text-[11px] font-medium tracking-[.08em] uppercase text-(--color-text-muted) mb-3.5 block">Connect</span>
          {footerLinks.connect.map((link) => (
            <a key={link.label} href={link.href} className="text-[13px] font-normal text-(--color-text-secondary) no-underline py-[5px] hover:text-(--color-text-primary) transition-colors duration-150">{link.label}</a>
          ))}
        </nav>
      </div>

      {/* Footer bottom */}
      <div className="flex items-center justify-between gap-4 py-5 pb-6 border-t border-(--color-border) text-xs text-(--color-text-muted) max-w-[1320px] mx-auto px-10 max-[920px]:px-5">
        <span>&copy; {year} CosX Inc. All rights reserved.</span>
        <span className="flex items-center gap-1.5 text-xs text-(--color-text-secondary)">
          <span className="w-[7px] h-[7px] rounded-full bg-[#33d54b] shrink-0" />
          All Systems Normal
        </span>
      </div>

      {/* Watermark */}
      <div
        className="text-[clamp(96px,18vw,220px)] font-bold tracking-[-0.05em] leading-[0.8] text-center overflow-hidden pointer-events-none select-none bg-[linear-gradient(to_bottom,rgba(0,0,0,0.13)_0%,rgba(0,0,0,0.02)_100%)] [background-clip:text] [-webkit-background-clip:text] text-transparent"
        aria-hidden="true"
      >CosX</div>
    </section>
  );
}
