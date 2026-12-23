import type { MetadataRoute } from "next";
import { HOME, PRIVACY, type Lang } from "@/lib/copy";
import { languages, SITE } from "@/lib/meta";

const full = (path: string) => (path === "/" ? SITE : SITE + path);
const both = (paths: Record<Lang, string>) => ({
  languages: languages({ ro: full(paths.ro), hu: full(paths.hu) }),
});

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: full(HOME.ro),
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
      alternates: both(HOME),
    },
    {
      url: full(HOME.hu),
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
      alternates: both(HOME),
    },
    {
      url: full(PRIVACY.ro),
      lastModified: new Date("2026-11-26"),
      changeFrequency: "yearly",
      priority: 0.2,
      alternates: both(PRIVACY),
    },
    {
      url: full(PRIVACY.hu),
      lastModified: new Date("2026-12-23"),
      changeFrequency: "yearly",
      priority: 0.2,
      alternates: both(PRIVACY),
    },
  ];
}
