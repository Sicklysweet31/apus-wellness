import Cursor from "@/components/Cursor";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import WhatWeDo from "@/components/WhatWeDo";
import Gallery from "@/components/Gallery";
import ReviewsSection from "@/components/ReviewsSection";
import Pricing from "@/components/Pricing";
import Requirements from "@/components/Requirements";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import CallBar from "@/components/CallBar";
import type { Lang } from "@/lib/copy";

// The one page of the site, in the language it gets; every text is in lib/copy.ts.
export default function Home({ lang }: { lang: Lang }) {
  return (
    <>
      <Cursor />
      <Nav lang={lang} />
      <main>
        <Hero lang={lang} />
        <WhatWeDo lang={lang} />
        <Gallery lang={lang} />
        <ReviewsSection lang={lang} />
        <Pricing lang={lang} />
        <Requirements lang={lang} />
        <Contact lang={lang} />
      </main>
      <Footer lang={lang} />
      <CallBar lang={lang} />
    </>
  );
}
