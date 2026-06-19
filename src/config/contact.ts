export const WHATSAPP_NUMBER = '5541984832429';
export const WHATSAPP_DISPLAY = '+55 (41) 98483-2429';

export const DEFAULT_WHATSAPP_MESSAGE =
  'Olá! Vi o site da CodeCase e gostaria de solicitar um orçamento.';

export function getWhatsAppUrl(message = DEFAULT_WHATSAPP_MESSAGE) {
  const safeMessage = message
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .trim()
    .slice(0, 2000) || DEFAULT_WHATSAPP_MESSAGE;

  const url = new URL(`https://wa.me/${WHATSAPP_NUMBER}`);
  url.searchParams.set('text', safeMessage);
  return url.toString();
}
