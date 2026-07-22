import Card from "@/components/ui/Card";
import Reveal from "@/components/ui/Reveal";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { iconMap } from "@/components/ui/icon-map";
import { sobre, timeline } from "@/data/content";

export default function Sobre() {
  return (
    <Section id="sobre">
      <Reveal>
        <SectionHeading eyebrow={sobre.eyebrow} titulo={sobre.titulo} />
      </Reveal>

      {/* Texto institucional */}
      <Reveal delay={100}>
        <div className="mx-auto mt-14 max-w-3xl space-y-5">
          {sobre.paragrafos.map((paragrafo, i) => (
            <p
              key={i}
              className={
                i === 0
                  ? "text-lg leading-relaxed text-silver-200"
                  : "leading-relaxed text-silver-400"
              }
            >
              {paragrafo}
            </p>
          ))}
        </div>
      </Reveal>

      {/* Linha do tempo */}
      <ol className="relative mt-20 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {/* Trilho horizontal (apenas em telas grandes) */}
        <span
          aria-hidden="true"
          className="absolute left-0 right-0 top-[3.25rem] hidden h-px bg-gradient-to-r from-transparent via-brand-500/40 to-transparent lg:block"
        />

        {timeline.map((etapa, i) => {
          const Icone = iconMap[etapa.icone];
          return (
            <li key={etapa.ano} className="relative">
              <Reveal delay={i * 120}>
                <Card variant="glass" hoverable className="h-full">
                  <span className="inline-flex size-12 items-center justify-center rounded-xl border border-brand-500/35 bg-brand-600/15 text-brand-300">
                    <Icone className="size-6" aria-hidden="true" />
                  </span>

                  <p className="mt-5 text-xs font-semibold uppercase tracking-[0.18em] text-brand-300">
                    {etapa.ano}
                  </p>
                  <h3 className="mt-2 text-xl font-bold text-white">
                    {etapa.titulo}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-silver-400">
                    {etapa.descricao}
                  </p>
                </Card>
              </Reveal>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
