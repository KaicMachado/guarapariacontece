import Card from "@/components/ui/Card";
import Reveal from "@/components/ui/Reveal";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { iconMap } from "@/components/ui/icon-map";
import { missaoVisaoValores as mvv } from "@/data/content";

export default function MissaoVisaoValores() {
  const IconeMissao = iconMap[mvv.missao.icone];
  const IconeVisao = iconMap[mvv.visao.icone];
  const IconeValores = iconMap[mvv.valores.icone];

  return (
    <Section id="missao" className="bg-navy-900/40">
      <Reveal>
        <SectionHeading
          eyebrow={mvv.eyebrow}
          titulo={mvv.titulo}
          subtitulo={mvv.subtitulo}
        />
      </Reveal>

      <div className="mt-14 grid gap-6 lg:grid-cols-3">
        {/* Missão */}
        <Reveal>
          <Card hoverable className="h-full">
            <span className="inline-flex size-12 items-center justify-center rounded-xl border border-brand-500/35 bg-brand-600/15 text-brand-300">
              <IconeMissao className="size-6" aria-hidden="true" />
            </span>
            <h3 className="mt-5 text-2xl font-bold uppercase text-white">
              {mvv.missao.titulo}
            </h3>
            <p className="mt-3 leading-relaxed text-silver-400">
              {mvv.missao.texto}
            </p>
          </Card>
        </Reveal>

        {/* Visão */}
        <Reveal delay={120}>
          <Card hoverable className="h-full">
            <span className="inline-flex size-12 items-center justify-center rounded-xl border border-brand-500/35 bg-brand-600/15 text-brand-300">
              <IconeVisao className="size-6" aria-hidden="true" />
            </span>
            <h3 className="mt-5 text-2xl font-bold uppercase text-white">
              {mvv.visao.titulo}
            </h3>
            <p className="mt-3 leading-relaxed text-silver-400">
              {mvv.visao.texto}
            </p>
          </Card>
        </Reveal>

        {/* Valores */}
        <Reveal delay={240}>
          <Card variant="highlight" className="h-full">
            <span className="inline-flex size-12 items-center justify-center rounded-xl border border-brand-400/50 bg-brand-500/20 text-brand-300">
              <IconeValores className="size-6" aria-hidden="true" />
            </span>
            <h3 className="mt-5 text-2xl font-bold uppercase text-white">
              {mvv.valores.titulo}
            </h3>

            <ul className="mt-4 flex flex-col gap-3">
              {mvv.valores.lista.map((valor) => {
                const IconeValor = iconMap[valor.icone];
                return (
                  <li key={valor.label} className="flex items-start gap-3">
                    <IconeValor
                      className="mt-0.5 size-4 shrink-0 text-brand-300"
                      aria-hidden="true"
                    />
                    <span className="text-sm leading-snug text-silver-200">
                      {valor.label}
                    </span>
                  </li>
                );
              })}
            </ul>
          </Card>
        </Reveal>
      </div>
    </Section>
  );
}
