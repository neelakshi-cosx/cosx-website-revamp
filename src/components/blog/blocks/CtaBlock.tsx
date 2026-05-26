import Link from "next/link";
import { ArrowRightIcon, RocketLaunchIcon } from "@phosphor-icons/react/dist/ssr";
import { cn } from "@/lib/utils";

interface CtaBlockProps {
  title: string;
  description?: string;
  buttonText: string;
  link: string;
  className?: string;
}

export function CtaBlock({ title, description, buttonText, link, className }: CtaBlockProps) {
  return (
    <div
      className={cn(
        "my-10 rounded-card px-8 md:px-12 py-10 border border-(--color-border) shadow-card [background:radial-gradient(circle_at_78%_12%,rgba(255,255,255,0.55),transparent_52%),linear-gradient(150deg,#dde1fb_0%,#e6e0f5_50%,#f1e6f0_100%)]",
        className
      )}
    >
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        {/* Left: copy */}
        <div className="flex flex-col gap-4 max-w-[540px]">
          {/* Badge */}
          <div className="flex items-center gap-2">
            <RocketLaunchIcon size={14} weight="duotone" className="text-primary" />
            <span className="text-[11px] font-medium tracking-[.12em] uppercase text-primary">
              AI Transformation
            </span>
          </div>

          {/* Title */}
          <p className="font-medium text-(--color-text-primary) tracking-[-0.02em] text-[20px] md:text-[24px] leading-[1.3]">
            {title}
          </p>

          {/* Description */}
          {description && (
            <p className="font-normal text-(--color-text-body) text-[14px] leading-relaxed">
              {description}
            </p>
          )}
        </div>

        {/* Right: CTA button */}
        <Link
          href={link}
          className="inline-flex items-center gap-2 bg-(--color-text-primary) text-white text-sm font-medium px-5 py-3 rounded-md no-underline hover:opacity-[0.82] hover:-translate-y-px transition-[opacity,transform] [transition-timing-function:var(--ease-expo)] shrink-0"
        >
          <span>{buttonText}</span>
          <ArrowRightIcon size={14} weight="bold" />
        </Link>
      </div>
    </div>
  );
}
