import Hero from "@/components/sections/Hero";
import Sobre from "@/components/sections/Sobre";
import MissaoVisaoValores from "@/components/sections/MissaoVisaoValores";
import OndeEstamos from "@/components/sections/OndeEstamos";
import Numeros from "@/components/sections/Numeros";
import Anuncie from "@/components/sections/Anuncie";
import CtaFinal from "@/components/sections/CtaFinal";

/**
 * Landing page institucional.
 * A página apenas monta as seções — todo o conteúdo vem de /data/content.ts
 * e os links de /data/links.ts.
 */
export default function Home() {
  return (
    <>
      <Hero />
      <Sobre />
      <MissaoVisaoValores />
      <OndeEstamos />
      <Numeros />
      <Anuncie />
      <CtaFinal />
    </>
  );
}
