import Badge from "@/components/ui/Badge";
import Reveal from "@/components/ui/Reveal";
import Section from "@/components/ui/Section";
import { iconMap } from "@/components/ui/icon-map";
import AnuncieForm from "./AnuncieForm";
import { anuncie } from "@/data/content";

export default function Anuncie() {
  return (
    <Section id="anuncie" className="relative overflow-hidden">
      {/* Brilho azul de fundo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-1/4 size-[34rem] rounded-full bg-brand-600/12 blur-[120px]"
      />

      <div className="relative grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
        {/* Coluna de argumentação */}
        <div>
          <Reveal>
            <Badge variant="brand">{anuncie.eyebrow}</Badge>
            <h2 className="mt-5 text-3xl font-bold uppercase leading-[1.05] sm:text-4xl lg:text-[2.75rem]">
              <span className="text-metal">{anuncie.titulo}</span>
            </h2>
            <p className="mt-5 leading-relaxed text-silver-400">
              {anuncie.subtitulo}
            </p>
          </Reveal>

          <ul className="mt-10 flex flex-col gap-6">
            {anuncie.beneficios.map((beneficio, i) => {
              const Icone = iconMap[beneficio.icone];
              return (
                <li key={beneficio.titulo}>
                  <Reveal delay={i * 110}>
                    <div className="flex items-start gap-4">
                      <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl border border-brand-500/35 bg-brand-600/15 text-brand-300">
                        <Icone className="size-5" aria-hidden="true" />
                      </span>
                      <div>
                        <h3 className="text-lg font-bold text-white">
                          {beneficio.titulo}
                        </h3>
                        <p className="mt-1 text-sm leading-relaxed text-silver-400">
                          {beneficio.texto}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Formulário (client component) */}
        <Reveal delay={150}>
          <AnuncieForm />
        </Reveal>
      </div>
    </Section>
  );
}
