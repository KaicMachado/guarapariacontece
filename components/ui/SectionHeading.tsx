import Badge from "./Badge";
import { cn } from "@/lib/cn";

type SectionHeadingProps = {
  eyebrow?: string;
  titulo: string;
  subtitulo?: string;
  align?: "left" | "center";
  className?: string;
};

/** Cabeçalho padrão das seções: eyebrow + título + subtítulo. */
export default function SectionHeading({
  eyebrow,
  titulo,
  subtitulo,
  align = "center",
  className,
}: SectionHeadingProps) {
  const centered = align === "center";

  return (
    <div
      className={cn(
        "flex flex-col gap-4",
        centered ? "items-center text-center" : "items-start text-left",
        className,
      )}
    >
      {eyebrow && <Badge variant="brand">{eyebrow}</Badge>}

      <h2 className="text-3xl font-bold uppercase leading-[1.05] sm:text-4xl lg:text-5xl">
        <span className="text-metal">{titulo}</span>
      </h2>

      {subtitulo && (
        <p
          className={cn(
            "max-w-2xl text-base leading-relaxed text-silver-400 sm:text-lg",
            centered && "mx-auto",
          )}
        >
          {subtitulo}
        </p>
      )}

      <span
        className={cn(
          "h-px w-24 bg-gradient-to-r from-transparent via-brand-500 to-transparent",
          !centered && "bg-gradient-to-r from-brand-500 to-transparent",
        )}
        aria-hidden="true"
      />
    </div>
  );
}
