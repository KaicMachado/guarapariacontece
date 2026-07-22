import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/cn";

export type CardVariant = "default" | "glass" | "highlight";

const variants: Record<CardVariant, string> = {
  default: "bg-navy-900/70 border-hairline",
  glass: "bg-white/[0.035] border-hairline backdrop-blur-sm",
  highlight:
    "bg-gradient-to-b from-brand-600/15 to-navy-900/60 border border-brand-500/30",
};

type CardProps = {
  children: ReactNode;
  variant?: CardVariant;
  /** Realce em azul + leve elevação no hover. */
  hoverable?: boolean;
  className?: string;
  as?: ElementType;
};

/**
 * Container base de conteúdo. Usado em timeline, missão/visão/valores,
 * canais e formulário — e reaproveitável em cards de notícia depois.
 */
export default function Card({
  children,
  variant = "default",
  hoverable = false,
  className,
  as: Tag = "div",
}: CardProps) {
  return (
    <Tag
      className={cn(
        "relative rounded-2xl p-6 sm:p-7 transition-all duration-300",
        variants[variant],
        hoverable &&
          "hover:-translate-y-1 hover:border-brand-500/50 hover:shadow-glow",
        className,
      )}
    >
      {children}
    </Tag>
  );
}
