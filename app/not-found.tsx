import type { Metadata } from "next";
import Site from "@/components/Site";
import styles from "@/components/TextPage.module.css";
import { HOME } from "@/lib/copy";

export const metadata: Metadata = { title: "404 | APUS Wellness & Spa" };

// A wrong address can come from either language, so the page speaks both.
export default function NotFound() {
  return (
    <Site lang="ro">
      <main className={styles.page}>
        <h1 className={styles.title}>Pagina nu există.</h1>
        <section className={styles.block}>
          <p>
            <a href={HOME.ro}>Înapoi la pagina principală</a>
          </p>
        </section>
        <section className={styles.block} lang="hu">
          <h2>Ez az oldal nem létezik.</h2>
          <p>
            <a href={HOME.hu}>Vissza a főoldalra</a>
          </p>
        </section>
      </main>
    </Site>
  );
}
