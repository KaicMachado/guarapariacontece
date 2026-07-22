import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type SectionProps = {
  id?: string;
  children: ReactNode;
  className?: string;
  /** Container interno mais estreito (texto corrido). */
  narrow?: boolean;
};

/** Wrapper de seção: espaçamento vertical e container responsivos. */
export default function Section({
  id,
  children,
  className,
  narrow = false,
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn("relative scroll-mt-24 py-20 sm:py-28", className)}
    >
      <div
        className={cn(
          "mx-auto w-full px-5 sm:px-8",
          narrow ? "max-w-4xl" : "max-w-6xl",
        )}
      >
        {children}
      </div>
    </section>
  );
}
