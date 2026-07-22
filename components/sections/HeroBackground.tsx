"use client";

/**
 * Fundo animado do Hero: gradientes azuis em deriva lenta + grade sutil.
 * Puramente decorativo (aria-hidden) e isolado como client component
 * para manter o restante do Hero renderizado no servidor.
 */
export default function HeroBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Halo azul principal */}
      <div className="absolute left-1/2 top-[-18%] size-[46rem] -translate-x-1/2 rounded-full bg-brand-600/25 blur-[120px] animate-drift" />
      {/* Halo secundário, deriva em sentido oposto */}
      <div
        className="absolute -right-32 top-1/3 size-[32rem] rounded-full bg-brand-500/15 blur-[110px] animate-drift"
        style={{ animationDirection: "alternate-reverse", animationDuration: "28s" }}
      />
      {/* Brilho prata frio na base */}
      <div className="absolute -left-40 bottom-0 size-[28rem] rounded-full bg-silver-300/[0.06] blur-[100px]" />

      {/* Grade técnica */}
      <div
        className="absolute inset-0 opacity-[0.045]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.9) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.9) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage:
            "radial-gradient(ellipse 70% 60% at 50% 35%, #000 30%, transparent 75%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 70% 60% at 50% 35%, #000 30%, transparent 75%)",
        }}
      />

      {/* Vinheta para garantir contraste do texto */}
      <div className="absolute inset-0 bg-gradient-to-b from-navy-950/40 via-transparent to-navy-950" />
    </div>
  );
}
