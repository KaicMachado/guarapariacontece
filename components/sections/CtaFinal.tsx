import { Instagram, MessageCircle } from "lucide-react";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import Section from "@/components/ui/Section";
import { ctaFinal } from "@/data/content";
import { INSTAGRAM_URL, WHATSAPP_GRUPO_URL } from "@/data/links";

export default function CtaFinal() {
  return (
    <Section>
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl border border-brand-500/30 bg-gradient-to-br from-brand-700/45 via-navy-900 to-navy-950 px-6 py-16 text-center sm:px-12 sm:py-20">
          {/* Halo azul */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-0 size-[32rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-500/25 blur-[110px]"
          />

          <div className="relative">
            <h2 className="mx-auto max-w-3xl text-3xl font-bold uppercase leading-[1.05] sm:text-4xl lg:text-5xl">
              <span className="text-metal">{ctaFinal.titulo}</span>
            </h2>
            <p className="mx-auto mt-5 max-w-xl leading-relaxed text-silver-300">
              {ctaFinal.subtitulo}
            </p>

            <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
              <Button
                href={INSTAGRAM_URL}
                variant="primary"
                size="lg"
                className="w-full sm:w-auto"
              >
                <Instagram className="size-5" aria-hidden="true" />
                {ctaFinal.ctaPrimario}
              </Button>
              <Button
                href={WHATSAPP_GRUPO_URL}
                variant="whatsapp"
                size="lg"
                className="w-full sm:w-auto"
              >
                <MessageCircle className="size-5" aria-hidden="true" />
                {ctaFinal.ctaSecundario}
              </Button>
            </div>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
