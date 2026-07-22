# /public — arquivos estáticos

**Todos os arquivos desta pasta são gerados** a partir da logo oficial em
`design/logo-original.png`. Não edite à mão — rode:

```bash
npm run prepare-logo
```

| Arquivo | Tamanho | Onde é usado |
| --- | --- | --- |
| `logo.png` | 1055×812, fundo transparente | `Header.tsx` e `Footer.tsx`, via `next/image` |
| `icon.png` | 512×512, fundo navy | favicon (`metadata.icons.icon`) |
| `apple-icon.png` | 180×180, fundo navy | ícone iOS (`metadata.icons.apple`) |
| `og-image.png` | 1200×630 | prévia de link no WhatsApp/Instagram/Facebook |

## O que o script faz

O arquivo enviado pelo cliente é um **quadrado 1254×1254 com fundo preto opaco**,
e a arte ocupa só ~65% da altura. Usado direto, o texto "GUARAPARI ACONTECE"
ficava minúsculo no header e o fundo preto aparecia como um retângulo sobre a
página. O script:

1. **Recorta as margens mortas** (35% da altura) → a marca renderiza bem maior
   na mesma altura de CSS.
2. **Remove o fundo.** Detalhe importante: a faixa navy do "ACONTECE" tem a
   *mesma luminância* do fundo (luma ~11 nos dois). Só o excesso de azul separa
   os dois — faixa `B−R` 31–46, fundo `B−R` 8–12. Por isso a opacidade é o
   máximo entre uma rampa de luminância e uma de azul; um limiar só de brilho
   apagaria a faixa junto com o fundo.
3. **Suaviza o canal alpha** para dissolver os blocos 8×8 de compressão JPEG
   que apareciam como serrilhado ao redor do microfone.
4. Gera os ícones e a imagem Open Graph.

## Trocando a logo

Substitua `design/logo-original.png` e rode `npm run prepare-logo`. Se a nova
arte vier com fundo claro ou já transparente, os limiares em
`scripts/prepare-logo.js` (seção 1) precisam ser revistos — eles assumem arte
clara sobre fundo escuro.

O ideal continua sendo receber a logo em **SVG ou PNG com transparência
nativa**; aí basta salvar como `public/logo.png` e o script fica desnecessário.
