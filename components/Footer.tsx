import Image from "next/image";
import Link from "next/link";
import Logo from "./Logo";
import styles from "./Footer.module.css";
import CookieButton from "./CookieButton";
import { COMPANY, SAL_URL } from "@/lib/company";
import { CALL_HREF } from "@/lib/contact";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.top}>
        {/* Left col */}
        <div className={styles.colLeft}>
          <Logo variant="full" className={styles.logo} />
          <p className={styles.tagline}>Apusul, adus la tine.</p>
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
                {["Servicii", "Prețuri", "Contact"][i]}
              </a>
            ))}
          </nav>
        </div>
      </div>

      <div className={styles.company}>
        <address className={styles.companyData}>
          <strong>{COMPANY.name}</strong>
          <span>CUI {COMPANY.cui}, nr. registrul comerțului {COMPANY.register}</span>
          <span>Sediul social: {COMPANY.office}</span>
          <span>Capital social: {COMPANY.capital}</span>
          <span>
            Telefon: <a href={CALL_HREF}>{COMPANY.phone}</a>
          </span>
        </address>
        <a href={SAL_URL} target="_blank" rel="noopener noreferrer" className={styles.sal}>
          <Image
            src="/images/anpc-sal.png"
            alt="ANPC: soluționarea alternativă a litigiilor"
            width={250}
            height={50}
            unoptimized
          />
        </a>
      </div>

      <div className={styles.bottom}>
        <span className={styles.copy}>
          © {new Date().getFullYear()} APUS Wellness & Spa · Munții Apuseni, România
        </span>
        <span className={styles.legal}>
          <Link href="/confidentialitate" className={styles.legalLink}>
            Confidențialitate
          </Link>
          <CookieButton className={styles.legalLink} />
        </span>
      </div>
    </footer>
  );
}
