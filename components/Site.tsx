import { Cormorant_Garamond, Jost } from "next/font/google";
import Measure from "@/components/Measure";
import { businessSchema } from "@/lib/meta";
import type { Lang } from "@/lib/copy";

const serif = Cormorant_Garamond({
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "600"],
  style: ["normal", "italic"],
  display: "optional",
  variable: "--font-serif",
});

const sans = Jost({
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500"],
  display: "optional",
  variable: "--font-sans",
});

// The whole document around a page, in one language: <html lang>, the fonts, the cookie card, the schema.
export default function Site({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return (
    <html lang={lang} className={`${serif.variable} ${sans.variable}`}>
      <body>
        {children}
        <Measure lang={lang} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(businessSchema(lang)) }}
        />
      </body>
    </html>
  );
}
