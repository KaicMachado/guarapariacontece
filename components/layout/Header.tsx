"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Instagram, Menu, X } from "lucide-react";
import Button from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import { INSTAGRAM_URL, NAV_LINKS } from "@/data/links";
import { site } from "@/data/content";

/**
 * Header fixo que compacta e ganha fundo/blur ao rolar.
 * Client component por causa do listener de scroll e do menu mobile.
 */
export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuAberto, setMenuAberto] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Trava o scroll do body enquanto o menu mobile estiver aberto.
  useEffect(() => {
    document.body.style.overflow = menuAberto ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuAberto]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-white/10 bg-navy-950/85 backdrop-blur-lg"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <div
        className={cn(
          "mx-auto flex max-w-6xl items-center justify-between px-5 transition-all duration-300 sm:px-8",
          scrolled ? "h-16" : "h-20 sm:h-24",
        )}
      >
        {/* Logo */}
        <a href="#topo" className="flex items-center" aria-label={`${site.nome} — início`}>
          <Image
            /* /public/logo.png — recortada e com fundo transparente.
               O original enviado pelo cliente está em /public/logo-original.png */
            src="/logo.png"
            alt={site.nome}
            width={1055}
            height={812}
            priority
            quality={95}
            sizes="(max-width: 640px) 160px, 240px"
            className={cn(
              "w-auto transition-all duration-300",
              scrolled ? "h-10 sm:h-11" : "h-12 sm:h-16",
            )}
          />
        </a>

        {/* Navegação desktop */}
        <nav aria-label="Navegação principal" className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="relative text-sm font-medium text-silver-300 transition-colors hover:text-white
                             after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-0 after:bg-brand-500
                             after:transition-all after:duration-300 hover:after:w-full"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Button
            href={INSTAGRAM_URL}
            variant="primary"
            size="sm"
            className="hidden sm:inline-flex"
          >
            <Instagram className="size-4" aria-hidden="true" />
            Seguir no Instagram
          </Button>

          {/* Botão do menu mobile */}
          <button
            type="button"
            onClick={() => setMenuAberto((v) => !v)}
            aria-expanded={menuAberto}
            aria-controls="menu-mobile"
            aria-label={menuAberto ? "Fechar menu" : "Abrir menu"}
            className="rounded-full p-2 text-silver-200 transition-colors hover:bg-white/5 hover:text-white lg:hidden"
          >
            {menuAberto ? (
              <X className="size-6" aria-hidden="true" />
            ) : (
              <Menu className="size-6" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Painel mobile */}
      <div
        id="menu-mobile"
        hidden={!menuAberto}
        className="border-t border-white/10 bg-navy-950/97 backdrop-blur-lg lg:hidden"
      >
        <nav aria-label="Navegação principal (mobile)" className="px-5 py-6">
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMenuAberto(false)}
                  className="block rounded-lg px-3 py-3 text-lg font-medium text-silver-200 transition-colors hover:bg-white/5 hover:text-white"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <Button
            href={INSTAGRAM_URL}
            variant="primary"
            className="mt-5 w-full"
            onClick={() => setMenuAberto(false)}
          >
            <Instagram className="size-4" aria-hidden="true" />
            Seguir no Instagram
          </Button>
        </nav>
      </div>
    </header>
  );
}
