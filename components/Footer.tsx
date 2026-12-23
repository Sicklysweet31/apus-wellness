import Image from "next/image";
import Link from "next/link";
import Logo from "./Logo";
import styles from "./Footer.module.css";
import CookieButton from "./CookieButton";
import { COMPANY, SAL_URL } from "@/lib/company";
import { CALL_HREF } from "@/lib/contact";
import { COPY, PRIVACY, type Lang } from "@/lib/copy";

export default function Footer({ lang }: { lang: Lang }) {
  const { footer: t, nav } = COPY[lang];

  return (
    <footer className={styles.footer}>
      <div className={styles.top}>
        {/* Left col */}
        <div className={styles.colLeft}>
          <Logo variant="full" className={styles.logo} />
          <p className={styles.tagline}>{t.tagline}</p>
        </div>

        {/* Right col */}
        <div className={styles.colRight}>
          <nav className={styles.footerNav}>
            {["#servicii", "#preturi", "#contact"].map((href, i) => (
              <a
                key={href}
                href={href}
                className={styles.navLink}
              >
                {[nav.services, nav.prices, nav.contact][i]}
              </a>
            ))}
          </nav>
        </div>
      </div>

      <div className={styles.company}>
        <address className={styles.companyData}>
          <strong>{COMPANY.name}</strong>
          <span>{t.register(COMPANY.cui, COMPANY.register)}</span>
          <span>{t.office} {COMPANY.office}</span>
          <span>
            {t.phone} <a href={CALL_HREF}>{COMPANY.phone}</a>
          </span>
        </address>
        <a href={SAL_URL} target="_blank" rel="noopener noreferrer" className={styles.sal}>
          <Image
            src="/images/anpc-sal.png"
            alt={t.sal}
            width={250}
            height={50}
            unoptimized
          />
        </a>
      </div>

      <div className={styles.bottom}>
        <span className={styles.copy}>
          © {new Date().getFullYear()} APUS Wellness & Spa · {t.place}
        </span>
        <span className={styles.legal}>
          <Link href={PRIVACY[lang]} className={styles.legalLink}>
            {t.privacy}
          </Link>
          <CookieButton lang={lang} className={styles.legalLink} />
        </span>
      </div>
    </footer>
  );
}
