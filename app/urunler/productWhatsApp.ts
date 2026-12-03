export const SITE_URL = "https://www.firmapromosyon.com";

export function getWhatsAppHref(message: string) {
  return `https://wa.me/905350509128?text=${encodeURIComponent(message)}`;
}

export function getProductWhatsAppHref(pathname: string, title?: string) {
  const message = ["Merhaba, bu ürün için teklif almak istiyorum:", title, `${SITE_URL}${pathname}`]
    .filter(Boolean)
    .join("\n");

  return getWhatsAppHref(message);
}
