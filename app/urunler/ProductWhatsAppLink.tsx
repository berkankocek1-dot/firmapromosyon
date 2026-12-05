"use client";

import { getProductWhatsAppHref, trackWhatsAppClick } from "./productWhatsApp";

type ProductWhatsAppLinkProps = {
  pathname: string;
  productName: string;
  position: "top" | "bottom";
  className: string;
};

export default function ProductWhatsAppLink({
  pathname,
  productName,
  position,
  className,
}: ProductWhatsAppLinkProps) {
  return (
    <a
      href={getProductWhatsAppHref(pathname, productName)}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      onClick={() => trackWhatsAppClick(`product_${position}_whatsapp_button`, pathname, productName)}
    >
      WhatsApp’tan Hızlı Teklif Al
    </a>
  );
}
