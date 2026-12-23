import Testimonials from "./Testimonials";
import { reviews, GOOGLE_TOTAL, GOOGLE_AVERAGE, GOOGLE_PROFILE_URL } from "./reviews";
import { fetchLiveReviews } from "@/lib/featurable";
import type { Lang } from "@/lib/copy";

/*
 * Server: încearcă recenziile live (cu numele de pe Google), o dată pe zi.
 * Dacă sursa live lipsește sau dă eroare, arată recenziile copiate de pe Google.
 */
export default async function ReviewsSection({ lang }: { lang: Lang }) {
  const live = await fetchLiveReviews();
  const all = live?.reviews ?? reviews;
  // Pagina maghiară începe cu recenziile în maghiară; cea română păstrează ordinea de pe Google.
  const ordered =
    lang === "hu" ? [...all].sort((a, b) => Number(b.lang === "hu") - Number(a.lang === "hu")) : all;

  return (
    <Testimonials
      lang={lang}
      reviews={ordered}
      total={live?.total ?? GOOGLE_TOTAL}
      average={live?.average ?? GOOGLE_AVERAGE}
      profileUrl={live?.profileUrl ?? GOOGLE_PROFILE_URL}
    />
  );
}
