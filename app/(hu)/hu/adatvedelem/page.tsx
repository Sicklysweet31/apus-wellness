import type { Metadata } from "next";
import Link from "next/link";
import CookieButton from "@/components/CookieButton";
import styles from "@/components/TextPage.module.css";
import { COMPANY } from "@/lib/company";
import { CALL_HREF } from "@/lib/contact";
import { HOME, PRIVACY } from "@/lib/copy";
import { languages } from "@/lib/meta";

// The Hungarian of app/(ro)/confidentialitate/page.tsx: the same facts, block by block.

export const metadata: Metadata = {
  title: "Adatvédelem | APUS Wellness & Spa",
  description:
    "Milyen adatokat gyűjt az APUS Wellness & Spa honlapja, miért, és hogyan változtathatjátok meg a választásotokat.",
  alternates: { canonical: PRIVACY.hu, languages: languages(PRIVACY) },
};

export default function PrivacyHungarian() {
  return (
    <main className={styles.page}>
      <Link href={HOME.hu} className={styles.back}>
        Vissza a főoldalra
      </Link>

      <h1 className={styles.title}>Adatvédelem</h1>
      <p className={styles.updated}>Frissítve: 2026. december 23.</p>

      <section className={styles.block}>
        <h2>Kik vagyunk</h2>
        <p>
          A honlap az {COMPANY.name} (APUS Wellness &amp; Spa) tulajdona. Adószám (CUI):{" "}
          {COMPANY.cui}, cégjegyzékszám: {COMPANY.register}, székhely: {COMPANY.office}, törzstőke:{" "}
          {COMPANY.capital.replace("lei", "lej")}. A cég felel azokért az adatokért, amelyeket
          elküldtök nekünk. Telefonon és WhatsAppon itt értek el minket:{" "}
          <a href={CALL_HREF}>{COMPANY.phone}</a>.
        </p>
      </section>

      <section className={styles.block}>
        <h2>A foglalási űrlap</h2>
        <p>
          Amikor elkülditek az űrlapot, e-mailben megkapjuk a nevet, a telefonszámot, a helységet és
          a napot, amelyeket beírtatok. Az üzenet a Web3Forms szolgáltatáson keresztül jut el hozzánk.
          Ezeket az adatokat csak arra használjuk, hogy válaszoljunk nektek, és megszervezzük a
          foglalást.
        </p>
      </section>

      <section className={styles.block}>
        <h2>Statisztika a honlapról</h2>
        <p>
          A Microsoft Clarity segítségével látjuk, hogyan használják a honlapot: melyik részeket
          nézik meg, hova kattintanak, meddig görgetnek le, milyen eszközről és milyen böngészőből.
          Amit az űrlapba írtok, az nem látszik ezeken a felvételeken.
        </p>
        <p>
          A Clarity csak akkor használ sütiket (cookie-kat), ha az „Elfogadom” gombra kattintotok. Ha
          elutasítjátok, csak sütik nélküli adatokat gyűjt. A Microsoft ezeket az adatokat a saját{" "}
          <a href="https://privacy.microsoft.com/privacystatement" target="_blank" rel="noopener noreferrer">
            adatvédelmi nyilatkozata
          </a>{" "}
          szerint kezeli.
        </p>
        <p>
          A választásotokat a böngésző őrzi meg, hogy ne kelljen minden látogatáskor megkérdeznünk.
          Bármikor megváltoztathatjátok: <CookieButton lang="hu" className={styles.inline} />.
        </p>
      </section>

      <section className={styles.block}>
        <h2>A jogaitok</h2>
        <p>
          Kérhetitek, hogy megnézhessétek vagy kijavíthassátok az űrlapon elküldött adatokat, vagy
          hogy töröljük őket: hívjatok fel, vagy írjatok WhatsAppon. Panaszt is tehettek a romániai
          adatvédelmi hatóságnál (Autoritatea Națională de Supraveghere a Prelucrării Datelor cu
          Caracter Personal, ANSPDCP).
        </p>
      </section>
    </main>
  );
}
