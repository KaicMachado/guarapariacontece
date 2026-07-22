import Reveal from "@/components/ui/Reveal";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import Counter from "./Counter";
import { numeros } from "@/data/content";

export default function Numeros() {
  return (
    <Section className="bg-navy-900/40">
      <Reveal>
        <SectionHeading eyebrow={numeros.eyebrow} titulo={numeros.titulo} />
      </Reveal>

      <dl className="mt-14 grid grid-cols-2 gap-6 lg:grid-cols-4">
        {numeros.itens.map((item, i) => (
          <Reveal key={item.label} delay={i * 100}>
            <div className="flex h-full flex-col items-center rounded-2xl border-hairline bg-white/[0.03] px-4 py-8 text-center">
              <dd className="text-4xl font-bold text-metal sm:text-5xl">
                {/* valor null = placeholder ainda não confirmado pelo cliente */}
                {item.valor !== null ? (
                  <Counter to={item.valor} sufixo={item.sufixo} />
                ) : (
                  <span className="text-brand-300">{item.sufixo}</span>
                )}
              </dd>
              <dt className="mt-3 text-sm leading-snug text-silver-400">
                {item.label}
              </dt>
            </div>
          </Reveal>
        ))}
      </dl>
    </Section>
  );
}
