import { InfoIcon, WarningIcon, CheckCircleIcon, LightbulbIcon } from "@phosphor-icons/react/dist/ssr";
import { cn } from "@/lib/utils";
import { renderInlineText } from "@/components/blog/utils/renderInlineText";

interface CalloutBlockProps {
  text: string;
  variant?: "info" | "warning" | "tip" | "success";
  className?: string;
}

const VARIANT_STYLES = {
  info: {
    wrapper: "bg-blue-50 border-l-4 border-blue-400",
    icon: <InfoIcon size={18} weight="duotone" className="text-blue-500 shrink-0 mt-0.5" />,
    text: "text-blue-900",
  },
  warning: {
    wrapper: "bg-amber-50 border-l-4 border-amber-400",
    icon: <WarningIcon size={18} weight="duotone" className="text-amber-500 shrink-0 mt-0.5" />,
    text: "text-amber-900",
  },
  success: {
    wrapper: "bg-emerald-50 border-l-4 border-emerald-400",
    icon: <CheckCircleIcon size={18} weight="duotone" className="text-emerald-500 shrink-0 mt-0.5" />,
    text: "text-emerald-900",
  },
  tip: {
    wrapper: "bg-primary/[0.06] border-l-4 border-primary",
    icon: <LightbulbIcon size={18} weight="duotone" className="text-primary shrink-0 mt-0.5" />,
    text: "text-(--color-text-body)",
  },
} as const;

export function CalloutBlock({ text, variant = "info", className }: CalloutBlockProps) {
  const styles = VARIANT_STYLES[variant];

  return (
    <div
      className={cn(
        "my-6 flex items-start gap-3 px-5 py-4 rounded-r-[6px]",
        styles.wrapper,
        className
      )}
    >
      {styles.icon}
      <p className={cn("font-normal text-[15px] leading-relaxed", styles.text)}>
        {renderInlineText(text)}
      </p>
    </div>
  );
}
