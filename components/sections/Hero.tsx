import { ChevronDown, Instagram, MessageCircle } from "lucide-react";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import HeroBackground from "./HeroBackground";
import { hero, site } from "@/data/content";
import { INSTAGRAM_URL, WHATSAPP_GRUPO_URL } from "@/data/links";

export default function Hero() {
  return (
    <section
      id="topo"
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-28 pb-20"
    >
      <HeroBackground />

      <div className="relative mx-auto w-full max-w-5xl px-5 text-center sm:px-8">
        <Reveal>
          <Badge variant="silver">{hero.badge}</Badge>
        </Reveal>

        <Reveal delay={100}>
          <h1 className="mt-7 text-[2.6rem] font-bold uppercase leading-[0.98] sm:text-6xl lg:text-7xl">
            <span className="text-metal">{hero.titulo}</span>
            <br />
            <span className="bg-gradient-to-r from-brand-400 via-brand-300 to-brand-500 bg-clip-text text-transparent">
              {hero.tituloDestaque}
            </span>
          </h1>
        </Reveal>

        <Reveal delay={200}>
          <p className="mx-auto mt-7 max-w-2xl text-base leading-relaxed text-silver-300 sm:text-lg">
            {hero.subtitulo}
          </p>
        </Reveal>

        <Reveal delay={300}>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
            <Button
              href={INSTAGRAM_URL}
              variant="primary"
              size="lg"
              className="w-full sm:w-auto"
            >
              <Instagram className="size-5" aria-hidden="true" />
              {hero.ctaPrimario}
            </Button>
            <Button
              href={WHATSAPP_GRUPO_URL}
              variant="whatsapp"
              size="lg"
              className="w-full sm:w-auto"
            >
              <MessageCircle className="size-5" aria-hidden="true" />
              {hero.ctaSecundario}
            </Button>
          </div>
        </Reveal>

        <Reveal delay={400}>
          <p className="mt-8 text-sm text-silver-400">{site.tagline}</p>
        </Reveal>
      </div>

      {/* Indicador de rolagem */}
      <a
        href="#sobre"
        aria-label="Ir para a seção Sobre"
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 text-silver-400 transition-colors hover:text-brand-300 sm:block"
      >
        <ChevronDown className="size-7 animate-bounce" aria-hidden="true" />
      </a>
    </section>
  );
}
