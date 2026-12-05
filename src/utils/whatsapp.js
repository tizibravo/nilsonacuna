const SALON_PHONE = '542477556733';

/**
 * Construye la URL oficial de WhatsApp con mensaje prearmado
 * y conserva parámetros UTM si el usuario llegó desde una campaña.
 */
export function buildWhatsAppUrl(customMessage = '') {
  const baseMessage =
    customMessage.trim() ||
    'Hola Nilson, vi tu web y me gustaría consultar por un turno y asesoramiento para mi cabello.';

  let utmSuffix = '';
  if (typeof window !== 'undefined') {
    const params = new URLSearchParams(window.location.search);
    const utmKeys = ['utm_source', 'utm_medium', 'utm_campaign'];
    const foundUtms = utmKeys
      .map((key) => {
        const val = params.get(key);
        return val ? `${key.replace('utm_', '')}: ${val}` : null;
      })
      .filter(Boolean);

    if (foundUtms.length > 0) {
      utmSuffix = `\n\n[Ref: ${foundUtms.join(' | ')}]`;
    }
  }

  const encodedText = encodeURIComponent(`${baseMessage}${utmSuffix}`);
  return `https://wa.me/${SALON_PHONE}?text=${encodedText}`;
}

/**
 * Hook ligero de medición listo para conectar a GA4 / Meta Pixel.
 */
export function trackConversionEvent(eventName, payload = {}) {
  if (typeof window === 'undefined') return;

  if (typeof window.gtag === 'function') {
    window.gtag('event', eventName, payload);
  }
  if (typeof window.fbq === 'function') {
    window.fbq('trackCustom', eventName, payload);
  }
}