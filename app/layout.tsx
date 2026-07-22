import type { Metadata, Viewport } from "next";
import { Inter, Oswald } from "next/font/google";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { site } from "@/data/content";
import { SITE_URL } from "@/data/links";
import "./globals.css";

/* Títulos: condensada, com peso jornalístico. */
const oswald = Oswald({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-oswald",
  display: "swap",
});

/* Texto corrido: sans-serif limpa e legível. */
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: site.metaTitle,
    // Preparado para o futuro portal: /noticias/[slug] herda o sufixo
    template: `%s | ${site.nome}`,
  },
  description: site.metaDescription,
  keywords: [
    "Guarapari",
    "notícias Guarapari",
    "Guarapari Acontece",
    "vagas de emprego Guarapari",
    "Espírito Santo",
    "informação local",
  ],
  authors: [{ name: site.nome }],
  creator: site.nome,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: SITE_URL,
    siteName: site.nome,
    title: site.metaTitle,
    description: site.metaDescription,
    images: [
      {
        /* Gerada a partir da logo oficial — prévia de link no WhatsApp,
           Instagram e Facebook. */
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: site.nome,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: site.metaTitle,
    description: site.metaDescription,
    images: ["/og-image.png"],
  },
  icons: {
    icon: "/icon.png",
    apple: "/apple-icon.png",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0e1a",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={`${oswald.variable} ${inter.variable}`}>
      <head>
        {/* Sem JavaScript não há IntersectionObserver: garante que o conteúdo
            com animação de entrada apareça normalmente. */}
        <noscript>
          <style>{`[data-reveal]{opacity:1 !important;transform:none !important;}`}</style>
        </noscript>
      </head>
      <body className="antialiased">
        {/* Atalho de acessibilidade para pular direto ao conteúdo */}
        <a
          href="#conteudo"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100]
                     focus:rounded-full focus:bg-brand-600 focus:px-5 focus:py-2.5 focus:text-white"
        >
          Pular para o conteúdo
        </a>

        <Header />
        <main id="conteudo">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
