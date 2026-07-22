# Guarapari Acontece — Landing Page

Landing institucional do **Guarapari Acontece**, canal de informação e comunicação local de Guarapari-ES, no ar desde 2017.

Construída como base do futuro **portal de notícias**: a arquitetura já separa dados, UI e seções, de modo que adicionar `/noticias` e `/noticias/[slug]` depois não exige refatorar nada do que existe.

## Stack

- **Next.js 15** (App Router) + **React 19**
- **TypeScript** (strict)
- **Tailwind CSS v4** — design tokens em `app/globals.css` (`@theme`)
- **lucide-react** para ícones
- **next/font** (Oswald para títulos, Inter para texto) e **next/image**
- Sem backend/CMS: conteúdo em `/data`

## Rodando localmente

```bash
npm install
```

```bash
npm run dev
```

Acesse http://localhost:3000.

Outros comandos: `npm run build`, `npm start`, `npm run lint`.

> No Windows, não rode `npm run build` com o `npm run dev` ativo — os dois disputam a pasta `.next`.

## 🔴 O que precisa ser preenchido antes de publicar

| Onde | O quê |
| --- | --- |
| `data/links.ts` | `INSTAGRAM_URL`, `WHATSAPP_GRUPO_URL`, `WHATSAPP_ANUNCIANTE` (só dígitos, ex. `5527999999999`), `EMAIL_CONTATO`, `SITE_URL` |
| `data/content.ts` | Em `numeros.itens`, os valores marcados como `[X]` (seguidores, publicações/dia) |

A logo já está aplicada. Os arquivos de `/public` (logo, ícones, imagem de
compartilhamento) são **gerados** a partir de `design/logo-original.png` com
`npm run prepare-logo` — ver `public/README.md`.

Todos os placeholders de link estão marcados com `🔴 TROCAR` em `data/links.ts`.

## Estrutura

```
app/
  layout.tsx      fontes, metadata/SEO, Header + Footer
  page.tsx        monta as seções da landing
  globals.css     Tailwind + design tokens (cores, fontes, glows)

components/
  layout/         Header (fixo, compacta ao rolar), Footer
  sections/       Hero, Sobre, MissaoVisaoValores, OndeEstamos,
                  Numeros, Anuncie, CtaFinal
  ui/             Button, Card, Badge, SectionHeading, Section,
                  Reveal, Counter, icon-map

data/
  content.ts      todos os textos institucionais
  links.ts        todos os links externos e âncoras do menu

design/           logo original do cliente (fora de /public, não é servida)
scripts/          prepare-logo.js — gera logo/ícones/OG a partir do original
lib/cn.ts         helper de classes condicionais
```

### Regras de arquitetura

1. **Nenhum texto institucional dentro de componente visual.** Tudo vem de `data/content.ts`; links, de `data/links.ts`. Quando entrar um CMS (Sanity/Strapi), só essa camada é substituída por chamadas de API.
2. **Server Components por padrão.** Só é `"use client"` o que precisa de estado ou API do browser: `Header`, `HeroBackground`, `Reveal`, `Counter`, `AnuncieForm`.
3. **Ícones por nome.** `data/content.ts` referencia ícones como string (`"instagram"`), resolvidos em `components/ui/icon-map.ts` — a camada de dados fica serializável e pronta para vir de uma API.
4. **Variantes via props**, nunca estilos duplicados: `Button` (`primary` | `outline` | `whatsapp` | `ghost`), `Card` (`default` | `glass` | `highlight`), `Badge` (`silver` | `brand` | `outline`).

## Formulário "Anuncie"

Sem backend nesta fase. O `AnuncieForm` valida no cliente (nome, empresa, telefone com DDD, e-mail opcional, mensagem) e, ao enviar, abre `https://wa.me/<WHATSAPP_ANUNCIANTE>` com a mensagem já formatada. Trocar por uma API é só substituir o `window.open` no `onSubmit`.

## Deploy (Vercel)

Importe o repositório na Vercel. Framework detectado automaticamente, sem variáveis de ambiente. Após definir o domínio, atualize `SITE_URL` em `data/links.ts` (usado no `metadataBase` e no Open Graph).

## Acessibilidade

Link "pular para o conteúdo", foco visível, `alt` em imagens, `aria-invalid`/`aria-describedby` nos campos com erro, `role="status"` na confirmação de envio, decorativos com `aria-hidden`, e `prefers-reduced-motion` respeitado em todas as animações.
