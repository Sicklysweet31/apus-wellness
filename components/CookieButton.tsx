"use client";

import { OPEN_COOKIE_SETTINGS } from "@/lib/clarity";
import { COPY, type Lang } from "@/lib/copy";

// Lets a visitor change the cookie choice as easily as they made it.
export default function CookieButton({ lang, className }: { lang: Lang; className?: string }) {
  return (
    <button
      type="button"
      className={className}
      onClick={() => window.dispatchEvent(new Event(OPEN_COOKIE_SETTINGS))}
    >
      {COPY[lang].footer.cookies}
    </button>
  );
}
