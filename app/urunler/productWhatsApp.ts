export const SITE_URL = "https://www.firmapromosyon.com";

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
  }
}

export function trackWhatsAppClick(eventLabel: string, pathname: string | null, productName?: string) {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: "whatsapp_click",
    event_category: "engagement",
    event_label: eventLabel,
    product_name: productName || null,
    page_path: pathname,
    value: 1,
  });
}

export function getWhatsAppHref(message: string) {
  return `https://wa.me/905350509128?text=${encodeURIComponent(message)}`;
}

export function getProductWhatsAppHref(pathname: string, title?: string) {
  const message = ["Merhaba, bu ürün için teklif almak istiyorum:", title, `${SITE_URL}${pathname}`]
    .filter(Boolean)
    .join("\n");

  return getWhatsAppHref(message);
}
