/**
 * ⚠️ PLACEHOLDERS — SUBSTITUIR PELOS LINKS REAIS DO CLIENTE
 * =========================================================
 * Todos os links externos do site vivem aqui. Basta trocar os valores
 * abaixo e o site inteiro (header, hero, cards, footer, CTA final)
 * passa a apontar para os endereços corretos.
 */

/** 🔴 TROCAR: URL do perfil oficial no Instagram */
export const INSTAGRAM_URL = "https://instagram.com/SUBSTITUIR_USUARIO";

/** 🔴 TROCAR: link de convite do grupo de WhatsApp (https://chat.whatsapp.com/...) */
export const WHATSAPP_GRUPO_URL = "https://chat.whatsapp.com/SUBSTITUIR_CONVITE";

/**
 * 🔴 TROCAR: número de WhatsApp comercial que recebe os contatos de anunciantes.
 * Formato internacional, apenas dígitos: 55 + DDD + número. Ex.: "5527999999999"
 */
export const WHATSAPP_ANUNCIANTE = "5527000000000";

/** 🔴 TROCAR (opcional): e-mail comercial exibido no rodapé */
export const EMAIL_CONTATO = "contato@guarapariacontece.com.br";

/** Domínio público do site — usado em metadata/Open Graph */
export const SITE_URL = "https://guarapariacontece.com.br";

/**
 * Redes sociais extras. Deixe `url` como `null` para ocultar o item
 * no rodapé até que o cliente defina o endereço.
 */
export const REDES_EXTRAS: { label: string; url: string | null }[] = [
  { label: "Facebook", url: null },
  { label: "YouTube", url: null },
];

/** Âncoras internas do menu — usadas pelo Header e pelo Footer. */
export const NAV_LINKS = [
  { label: "Sobre", href: "#sobre" },
  { label: "Missão e Valores", href: "#missao" },
  { label: "Anuncie", href: "#anuncie" },
  { label: "Contato", href: "#contato" },
] as const;

/**
 * Monta o link do WhatsApp do anunciante já com a mensagem preenchida.
 * Mantido aqui (e não no componente) para que a camada de dados
 * continue sendo o único ponto de troca de números/URLs.
 */
export function buildWhatsappAnuncianteUrl(mensagem: string): string {
  return `https://wa.me/${WHATSAPP_ANUNCIANTE}?text=${encodeURIComponent(mensagem)}`;
}
