import Image from "next/image";
import { Instagram, Mail, MessageCircle } from "lucide-react";
import { footer, site } from "@/data/content";
import {
  EMAIL_CONTATO,
  INSTAGRAM_URL,
  NAV_LINKS,
  REDES_EXTRAS,
  WHATSAPP_GRUPO_URL,
} from "@/data/links";

export default function Footer() {
  const ano = new Date().getFullYear();

  return (
    <footer
      id="contato"
      className="scroll-mt-24 border-t border-white/10 bg-navy-950"
    >
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-3">
        {/* Marca */}
        <div className="flex flex-col gap-4">
          <Image
            /* Mesma logo de /public/logo.png, em tamanho reduzido */
            src="/logo.png"
            alt={site.nome}
            width={1055}
            height={812}
            quality={95}
            sizes="200px"
            /* self-start impede que o flex-col estique a largura e deforme a logo */
            className="h-14 w-auto self-start"
          />
          <p className="max-w-xs text-sm leading-relaxed text-silver-400">
            {footer.descricao}
          </p>
        </div>

        {/* Navegação */}
        <nav aria-label="Rodapé">
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-[0.16em] text-silver-300">
            Navegue
          </h2>
          <ul className="flex flex-col gap-2.5">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm text-silver-400 transition-colors hover:text-brand-300"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Canais */}
        <div>
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-[0.16em] text-silver-300">
            Onde estamos
          </h2>
          <ul className="flex flex-col gap-2.5">
            <li>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-silver-400 transition-colors hover:text-brand-300"
              >
                <Instagram className="size-4" aria-hidden="true" />
                Instagram
              </a>
            </li>
            <li>
              <a
                href={WHATSAPP_GRUPO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-silver-400 transition-colors hover:text-brand-300"
              >
                <MessageCircle className="size-4" aria-hidden="true" />
                Grupos de WhatsApp
              </a>
            </li>
            <li>
              <a
                href={`mailto:${EMAIL_CONTATO}`}
                className="inline-flex items-center gap-2 text-sm text-silver-400 transition-colors hover:text-brand-300"
              >
                <Mail className="size-4" aria-hidden="true" />
                {EMAIL_CONTATO}
              </a>
            </li>

            {/* Redes adicionais aparecem assim que ganharem uma URL em links.ts */}
            {REDES_EXTRAS.filter((rede) => rede.url).map((rede) => (
              <li key={rede.label}>
                <a
                  href={rede.url as string}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-silver-400 transition-colors hover:text-brand-300"
                >
                  {rede.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-6 text-xs text-silver-400 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>{footer.assinatura}</p>
          <p>
            © {ano} {site.nome}. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
