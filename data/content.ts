/**
 * Conteúdo textual do site.
 * -------------------------------------------------------------------
 * Nenhum texto institucional deve ser escrito dentro dos componentes.
 * Quando entrar um CMS (Sanity, Strapi, etc.), este arquivo é
 * substituído por chamadas de API — os componentes visuais não mudam.
 */

export const site = {
  nome: "Guarapari Acontece",
  desde: 2017,
  tagline: "O maior canal de informação e comunicação de Guarapari-ES",
  metaTitle: "Guarapari Acontece — Informação e comunicação local desde 2017",
  metaDescription:
    "O maior canal de informação de Guarapari-ES. Notícias, vagas de emprego, campanhas solidárias e utilidade pública para milhares de moradores desde 2017.",
} as const;

export const hero = {
  badge: `Desde ${site.desde}`,
  titulo: "O que acontece em Guarapari,",
  tituloDestaque: "você fica sabendo primeiro",
  subtitulo:
    "Desde 2017 conectando a cidade: notícias, vagas de emprego, campanhas solidárias e utilidade pública direto no seu WhatsApp e no seu Instagram.",
  ctaPrimario: "Seguir no Instagram",
  ctaSecundario: "Entrar no grupo de WhatsApp",
} as const;

export const sobre = {
  eyebrow: "Nossa história",
  titulo: "Nascemos de um grupo. Viramos referência.",
  paragrafos: [
    "O Guarapari Acontece nasceu em 2017 com um propósito muito claro: conectar pessoas por meio da informação. Nossa história começou com um grupo de WhatsApp criado para compartilhar notícias, oportunidades de emprego e informações úteis para a população de Guarapari. Desde o início, estabelecemos regras para manter o foco no que realmente importa, evitando conversas paralelas e garantindo um ambiente organizado e útil para todos.",
    "Com o crescimento da comunidade, passamos a administrar dois grupos de WhatsApp, ampliando nosso alcance e oferecendo um espaço onde milhares de moradores puderam encontrar informações confiáveis, divulgar vagas de emprego, pedir ajuda e fortalecer a rede de apoio da cidade.",
    "Ao longo dos anos, o Guarapari Acontece se tornou muito mais do que um grupo de mensagens. Transformou-se em um verdadeiro canal de utilidade pública, ajudando pessoas diariamente por meio da divulgação de campanhas solidárias, documentos perdidos, oportunidades de trabalho, serviços e acontecimentos importantes para a população.",
    "Hoje, nossa presença também está consolidada no Instagram, onde construímos uma das páginas mais conhecidas e acompanhadas de Guarapari. Com credibilidade, agilidade e compromisso com a informação, o Guarapari Acontece se tornou uma marca reconhecida pela população e uma referência quando o assunto é comunicação local.",
    "Nosso compromisso continua sendo o mesmo desde o primeiro dia: informar, conectar pessoas e fortalecer a comunidade de Guarapari.",
  ],
} as const;

/** Ícones referenciados por nome — o mapa nome → componente fica na UI. */
export type IconName =
  | "messageCircle"
  | "users"
  | "heartHandshake"
  | "instagram"
  | "shieldCheck"
  | "eye"
  | "scale"
  | "handshake"
  | "fileCheck"
  | "trendingUp"
  | "zap"
  | "store"
  | "calendar"
  | "radio"
  | "target";

export const timeline: {
  ano: string;
  titulo: string;
  descricao: string;
  icone: IconName;
}[] = [
  {
    ano: "2017",
    titulo: "O primeiro grupo",
    descricao:
      "Um grupo de WhatsApp criado para compartilhar notícias, vagas e informações úteis — com regras claras desde o primeiro dia.",
    icone: "messageCircle",
  },
  {
    ano: "Crescimento",
    titulo: "Dois grupos ativos",
    descricao:
      "A comunidade cresceu e passamos a administrar dois grupos, ampliando o alcance para milhares de moradores.",
    icone: "users",
  },
  {
    ano: "Consolidação",
    titulo: "Canal de utilidade pública",
    descricao:
      "Campanhas solidárias, documentos perdidos, vagas de emprego e serviços: informação que ajuda gente de verdade, todo dia.",
    icone: "heartHandshake",
  },
  {
    ano: "Hoje",
    titulo: "Referência no Instagram",
    descricao:
      "Uma das páginas mais conhecidas de Guarapari, com credibilidade, agilidade e compromisso com a informação.",
    icone: "instagram",
  },
];

export const missaoVisaoValores = {
  eyebrow: "Quem somos",
  titulo: "Missão, visão e valores",
  subtitulo:
    "O que nos move todos os dias, desde o primeiro grupo até hoje.",
  missao: {
    titulo: "Missão",
    icone: "target" as IconName,
    texto:
      "Levar informação de qualidade, divulgar oportunidades, apoiar causas importantes e aproximar empresas e moradores por meio de uma comunicação rápida, responsável e acessível.",
  },
  visao: {
    titulo: "Visão",
    icone: "eye" as IconName,
    texto:
      "Ser o principal canal de informação e divulgação de Guarapari, promovendo desenvolvimento, oportunidades e valorizando o comércio e a comunidade local.",
  },
  valores: {
    titulo: "Valores",
    icone: "shieldCheck" as IconName,
    lista: [
      { label: "Credibilidade", icone: "shieldCheck" as IconName },
      { label: "Transparência", icone: "eye" as IconName },
      { label: "Respeito à comunidade", icone: "handshake" as IconName },
      { label: "Responsabilidade com a informação", icone: "fileCheck" as IconName },
      {
        label: "Compromisso com o desenvolvimento de Guarapari",
        icone: "trendingUp" as IconName,
      },
      { label: "Agilidade na comunicação", icone: "zap" as IconName },
      { label: "Valorização do comércio local", icone: "store" as IconName },
    ],
  },
} as const;

export const ondeEstamos = {
  eyebrow: "Onde estamos",
  titulo: "Acompanhe por onde for mais fácil pra você",
  subtitulo:
    "Dois canais, a mesma informação de sempre: rápida, checada e útil.",
  canais: [
    {
      id: "instagram",
      icone: "instagram" as IconName,
      titulo: "Instagram",
      descricao:
        "Uma das páginas mais acompanhadas de Guarapari. Acontecimentos da cidade, campanhas, bastidores e o que a população precisa saber — em tempo real.",
      cta: "Seguir agora",
      variante: "primary" as const,
    },
    {
      id: "whatsapp",
      icone: "messageCircle" as IconName,
      titulo: "Grupos de WhatsApp",
      descricao:
        "Dois grupos ativos e organizados, com regras que mantêm o foco no que importa: notícias, vagas de emprego, avisos urgentes e utilidade pública.",
      cta: "Entrar no grupo",
      variante: "whatsapp" as const,
    },
  ],
} as const;

export const numeros = {
  eyebrow: "Nossos números",
  titulo: "Alcance que a cidade inteira conhece",
  // 🔴 Valores em [X] são placeholders — confirmar com o cliente.
  itens: [
    { valor: 8, sufixo: "+", label: "anos informando Guarapari" },
    { valor: 2, sufixo: "", label: "grupos de WhatsApp ativos" },
    { valor: 57, sufixo: "mil", label: "seguidores no Instagram" },
    { valor: 5, sufixo: "", label: "publicações por dia" },
  ] as { valor: number | null; sufixo: string; label: string }[],
};

export const anuncie = {
  eyebrow: "Para empresas",
  titulo: "Coloque sua empresa na frente de milhares de moradores de Guarapari",
  subtitulo:
    "Não é audiência genérica: é gente da cidade, que compra na cidade. Sua marca aparece no mesmo lugar onde o guarapariense já busca informação todo dia — com a credibilidade de quem está no ar desde 2017.",
  beneficios: [
    {
      icone: "target" as IconName,
      titulo: "Público 100% local",
      texto: "Moradores de Guarapari e região, prontos para comprar perto de casa.",
    },
    {
      icone: "shieldCheck" as IconName,
      titulo: "Credibilidade",
      texto: "Sua marca associada a um canal que a cidade acompanha e confia.",
    },
    {
      icone: "zap" as IconName,
      titulo: "Divulgação ágil",
      texto: "Do briefing ao ar rápido, no Instagram e nos grupos de WhatsApp.",
    },
  ],
  form: {
    titulo: "Fale com a gente",
    descricao:
      "Preencha os dados e continue a conversa direto no WhatsApp. Retornamos rápido.",
    cta: "Enviar pelo WhatsApp",
    nota: "Ao enviar, você será direcionado para o WhatsApp com a mensagem já preenchida.",
  },
} as const;

export const ctaFinal = {
  titulo: "Guarapari acontece todo dia. Fique por dentro.",
  subtitulo:
    "Entre nos canais oficiais e receba primeiro o que é importante para a cidade.",
  ctaPrimario: "Seguir no Instagram",
  ctaSecundario: "Entrar no grupo de WhatsApp",
} as const;

export const footer = {
  descricao:
    "Canal de informação e utilidade pública de Guarapari-ES. Informar, conectar pessoas e fortalecer a comunidade.",
  assinatura: `${site.nome} — Desde ${site.desde}`,
} as const;
