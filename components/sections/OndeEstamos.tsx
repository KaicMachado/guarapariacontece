import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Reveal from "@/components/ui/Reveal";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { iconMap } from "@/components/ui/icon-map";
import { ondeEstamos } from "@/data/content";
import { INSTAGRAM_URL, WHATSAPP_GRUPO_URL } from "@/data/links";

/** Mapa canal → destino. Os links em si vivem em /data/links.ts. */
const hrefPorCanal: Record<string, string> = {
  instagram: INSTAGRAM_URL,
  whatsapp: WHATSAPP_GRUPO_URL,
};

export default function OndeEstamos() {
  return (
    <Section>
      <Reveal>
        <SectionHeading
          eyebrow={ondeEstamos.eyebrow}
          titulo={ondeEstamos.titulo}
          subtitulo={ondeEstamos.subtitulo}
        />
      </Reveal>

      <div className="mt-14 grid gap-6 md:grid-cols-2">
        {ondeEstamos.canais.map((canal, i) => {
          const Icone = iconMap[canal.icone];
          return (
            <Reveal key={canal.id} delay={i * 140}>
              <Card variant="glass" hoverable className="flex h-full flex-col p-8 sm:p-10">
                <span className="inline-flex size-14 items-center justify-center rounded-2xl border border-silver-300/20 bg-gradient-to-b from-white/10 to-white/[0.02] text-brand-300">
                  <Icone className="size-7" aria-hidden="true" />
                </span>

                <h3 className="mt-6 text-2xl font-bold uppercase text-white sm:text-3xl">
                  {canal.titulo}
                </h3>
                <p className="mt-4 grow leading-relaxed text-silver-400">
                  {canal.descricao}
                </p>

                <Button
                  href={hrefPorCanal[canal.id]}
                  variant={canal.variante}
                  className="mt-8 self-start"
                >
                  <Icone className="size-4" aria-hidden="true" />
                  {canal.cta}
                </Button>
              </Card>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
