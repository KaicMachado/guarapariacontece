import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/lib/cn";

export type ButtonVariant = "primary" | "outline" | "whatsapp" | "ghost";
export type ButtonSize = "sm" | "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold " +
  "transition-all duration-200 will-change-transform " +
  "hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] " +
  "disabled:pointer-events-none disabled:opacity-50";

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-brand-600 text-white shadow-[0_8px_24px_-10px_rgba(42,111,240,0.9)] " +
    "hover:bg-brand-500 hover:shadow-glow",
  outline:
    "border border-silver-300/25 bg-white/[0.03] text-silver-100 backdrop-blur-sm " +
    "hover:border-brand-400/70 hover:bg-brand-600/10 hover:shadow-glow",
  whatsapp:
    "bg-whats-500 text-navy-950 shadow-[0_8px_24px_-10px_rgba(37,211,102,0.8)] " +
    "hover:bg-whats-500/90 hover:shadow-[0_0_28px_-4px_rgba(37,211,102,0.55)]",
  ghost: "text-silver-300 hover:text-white hover:bg-white/5",
};

const sizes: Record<ButtonSize, string> = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-6 text-[0.95rem]",
  lg: "h-14 px-8 text-base sm:text-lg",
};

type StyleProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
};

type AnchorProps = StyleProps & {
  href: string;
  /** Força/desabilita abertura em nova aba (padrão: automático para http). */
  external?: boolean;
} & Omit<ComponentPropsWithoutRef<"a">, keyof StyleProps | "href">;

type NativeButtonProps = StyleProps & { href?: never } & Omit<
    ComponentPropsWithoutRef<"button">,
    keyof StyleProps
  >;

export type ButtonProps = AnchorProps | NativeButtonProps;

/**
 * Botão único do design system. Renderiza <button>, <a> externo ou <Link>
 * interno conforme as props — genérico o bastante para ser reaproveitado
 * nos cards do futuro portal de notícias.
 */
export default function Button(props: ButtonProps) {
  const { variant = "primary", size = "md", className, children } = props;
  const classes = cn(base, variants[variant], sizes[size], className);

  if (typeof props.href === "string") {
    const { href, external, ...rest } = props;
    const anchorProps = omitStyleProps(rest);
    const isExternal = external ?? /^https?:\/\//.test(href);

    return isExternal ? (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
        {...anchorProps}
      >
        {children}
      </a>
    ) : (
      <Link href={href} className={classes} {...anchorProps}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...omitStyleProps(props)}>
      {children}
    </button>
  );
}

/** Remove as props de estilo antes de repassar o resto ao elemento DOM. */
function omitStyleProps<T extends Record<string, unknown>>(props: T) {
  const clone = { ...props };
  delete clone.variant;
  delete clone.size;
  delete clone.className;
  delete clone.children;
  delete clone.href;
  return clone as Omit<T, keyof StyleProps | "href">;
}
