import { cn } from "@/lib/utils";

interface DividerBlockProps {
  className?: string;
}

export function DividerBlock({ className }: DividerBlockProps) {
  return (
    <div className={cn("my-10 flex items-center gap-4", className)}>
      <div className="flex-1 h-px bg-(--color-border)" />
      <div className="flex items-center gap-1.5">
        <span className="w-1 h-1 rounded-full bg-primary opacity-60" />
        <span className="w-1 h-1 rounded-full bg-primary opacity-40" />
        <span className="w-1 h-1 rounded-full bg-primary opacity-60" />
      </div>
      <div className="flex-1 h-px bg-(--color-border)" />
    </div>
  );
}

interface SpacerBlockProps {
  size?: "sm" | "md" | "lg";
}

const SPACER_SIZES = {
  sm: "h-4",
  md: "h-8",
  lg: "h-16",
} as const;

export function SpacerBlock({ size = "md" }: SpacerBlockProps) {
  return <div className={SPACER_SIZES[size]} aria-hidden />;
}
