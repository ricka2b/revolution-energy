/**
 * Configuração central da landing — Hive Energy / Consultor de Energia.
 *
 * Tudo que depende de uma decisão comercial ou de infraestrutura fica aqui,
 * para não precisar caçar string espalhada pelos componentes.
 */

/** Âncora do formulário de aplicação. Todos os CTAs apontam para cá. */
export const CTA_ANCHOR = "#aplicacao";

/** Webhook do n8n que recebe os leads da bio e da Maratona Start. */
export const FORM_ENDPOINT =
  "https://n8n.a2baceleradora.com.br/webhook/campanha-energy-1b2144af2a9f60e648344798a972f87b";

/** Webhook exclusivo da carta de vendas, nas versões principal e estática. */
export const SALES_LETTER_FORM_ENDPOINT =
  "https://uraumxiqidvtfrwucwey.supabase.co/functions/v1/webhook-lead-carta?token=e0f2f562fe4fa6655d9f62964e78f5aaf291b3e414b3c109";

/** Webhook de captura usado no formulário da VSL Protocolo 10K. */
export const VSL_FORM_ENDPOINT =
  "https://uraumxiqidvtfrwucwey.supabase.co/functions/v1/webhook-lead-vsl?token=45fe1e211db9379220eec18c990f1bed4177e600d610f0b9";

/** Web App do Google Apps Script usado somente pela confirmação do evento. */
export const CONFIRMATION_FORM_ENDPOINT =
  "https://script.google.com/macros/s/AKfycbxiWMZ_XPwKxGaybTcWr_0pf-eIngeqYePTobF1xinAHKujH0m3di8AKcZbmS-JZ9sr/exec";

/** Método HTTP do formulário. */
export const FORM_METHOD = "POST";

/** Destino após o envio do formulário da VSL. */
export const VSL_FORM_SUCCESS_URL = "https://cheik.a2baceleradora.com.br/hive-energy-obrigado/";

/** Página exibida somente depois que o lead é entregue ao webhook. */
export const FORM_SUCCESS_PATH = "/obrigado/";

/** Container responsável pelo Pixel e pelos demais eventos de marketing. */
export const GTM_ID = "GTM-NDPR7DB7";

/** Links institucionais. PENDENTE: publicar as páginas reais. */
export const LINKS = {
  privacidade: "/politica-de-privacidade/",
  termos: "",
  site: "https://behive.global",
};

/** Metadados de SEO da página. */
export const SEO = {
  // Extraídos da própria carta (sobrancelha fixa + Hero).
  title:
    "Descubra como ganhar de 3 a 15 mil reais todos os meses | Consultor de Energia Hive",
  description:
    "Consultor de energia: a nova profissão que gera renda recorrente oferecendo apenas um benefício. Sem instalar placa solar. Sem precisar entender de energia.",
};
