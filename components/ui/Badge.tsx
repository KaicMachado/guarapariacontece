import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export type BadgeVariant = "silver" | "brand" | "outline";

const variants: Record<BadgeVariant, string> = {
  silver:
    "bg-gradient-to-b from-silver-100/95 to-silver-300/85 text-navy-950 border border-white/60",
  brand:
    "bg-brand-600/15 text-brand-300 border border-brand-500/40 shadow-[inset_0_0_12px_-6px_rgba(42,111,240,0.9)]",
  outline: "bg-transparent text-silver-300 border border-silver-300/25",
};

type BadgeProps = {
  children: ReactNode;
  variant?: BadgeVariant;
  icon?: ReactNode;
  className?: string;
};

/** Selo compacto — usado no "Desde 2017" e nos eyebrows das seções. */
export default function Badge({
  children,
  variant = "brand",
  icon,
  className,
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1",
        "text-xs font-semibold uppercase tracking-[0.14em]",
        variants[variant],
        className,
      )}
    >
      {icon}
      {children}
    </span>
  );
}
