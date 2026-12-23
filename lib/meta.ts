import type { Metadata } from "next";
import { GOOGLE_PROFILE_URL } from "@/components/reviews";
import { COMPANY } from "@/lib/company";
import { COPY, HOME, type Lang } from "@/lib/copy";

export const SITE = "https://apuswellness.ro";

// A page's address in each language, for search engines. Who has neither language gets the Romanian page.
export const languages = (paths: Record<Lang, string>) => ({ ...paths, "x-default": paths.ro });

// The part of the page's head that changes with the language; the rest is in app/layout.tsx.
export function homeMetadata(lang: Lang): Metadata {
  const t = COPY[lang].meta;
  return {
    title: t.title,
    description: t.description,
    keywords: [...t.keywords],
    alternates: { canonical: HOME[lang], languages: languages(HOME) },
    openGraph: {
      title: t.ogTitle,
      description: t.description,
      url: HOME[lang],
      siteName: "APUS Wellness & Spa",
      locale: t.ogLocale,
      type: "website",
    },
  };
}

export const businessSchema = (lang: Lang) => ({
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "APUS Wellness & Spa",
  legalName: COMPANY.name,
  taxID: COMPANY.cui,
  url: SITE,
  description: COPY[lang].meta.schema,
  telephone: "+40744244255",
  priceRange: "800–1290 RON",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Huedin",
    addressRegion: "Cluj",
    addressCountry: "RO",
  },
  hasMap: GOOGLE_PROFILE_URL,
  sameAs: [
    "https://instagram.com/apuswellness",
    "https://facebook.com/apuswellness",
    GOOGLE_PROFILE_URL,
  ],
  image: `${SITE}/opengraph-image`,
  areaServed: [
    { "@type": "City", name: "Huedin" },
    { "@type": "AdministrativeArea", name: "Județul Cluj" },
    { "@type": "Place", name: "Munții Apuseni" },
  ],
});
