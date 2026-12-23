// One source for the call and WhatsApp links (Mark's number, as in Contact.tsx).
// The WhatsApp message starts with "Am văzut site-ul" ("Láttam a honlapot" on the Hungarian page),
// so a lead from the site is easy to spot.
import { COPY, type Lang } from "@/lib/copy";

const MARK = "40744244255";

export const CALL_HREF = `tel:+${MARK}`;

// A WhatsApp link with its own first line (each price card says which package).
export const whatsappWith = (text: string) =>
  `https://wa.me/${MARK}?text=` + encodeURIComponent(text);

export const whatsappHref = (lang: Lang) => whatsappWith(COPY[lang].whatsapp);
