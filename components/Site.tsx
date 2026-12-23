import Measure from "@/components/Measure";
import { fontClasses } from "@/lib/fonts";
import { businessSchema } from "@/lib/meta";
import type { Lang } from "@/lib/copy";

// The whole document around a page, in one language: <html lang>, the fonts, the cookie card, the schema.
export default function Site({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return (
    <html lang={lang} className={fontClasses}>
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
