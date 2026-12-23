"use client";

import { useEffect, useState } from "react";
import styles from "./Nav.module.css";
import Logo from "./Logo";
import { COPY, HOME, type Lang } from "@/lib/copy";

// The pages that show the link to the other language. The Romanian one waits for Mark's yes.
const SWITCH_ON: Lang[] = ["hu"];

export default function Nav({ lang }: { lang: Lang }) {
  const t = COPY[lang].nav;
  const other: Lang = lang === "ro" ? "hu" : "ro";
  const links = [
    { href: "#servicii", text: t.services },
    { href: "#preturi", text: t.prices },
    { href: "#contact", text: t.contact },
  ];
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ""}`}>
        <a href="#" className={styles.wordmark}>
          <Logo variant="nav" />
        </a>
        <ul className={styles.links}>
          {links.map((l) => (
            <li key={l.href}><a href={l.href} className={styles.link}>{l.text}</a></li>
          ))}
          {SWITCH_ON.includes(lang) && (
            <li><a href={HOME[other]} lang={other} hrefLang={other} className={styles.link}>{t.other}</a></li>
          )}
        </ul>
        <button
          className={styles.hamburger}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={t.openMenu}
        >
          <span className={`${styles.bar} ${menuOpen ? styles.barOpen1 : ""}`} />
          <span className={`${styles.bar} ${menuOpen ? styles.barOpen2 : ""}`} />
          <span className={`${styles.bar} ${menuOpen ? styles.barOpen3 : ""}`} />
        </button>
      </nav>

      {/* Mobile overlay */}
      <div className={`${styles.overlay} ${menuOpen ? styles.overlayOpen : ""}`}>
        <div className={styles.overlayLogo}>
          <Logo variant="full" />
        </div>
        <ul className={styles.overlayLinks}>
          {links.map((l) => (
            <li key={l.href}><a href={l.href} className={styles.overlayLink} onClick={closeMenu}>{l.text}</a></li>
          ))}
          {SWITCH_ON.includes(lang) && (
            <li><a href={HOME[other]} lang={other} hrefLang={other} className={styles.overlayLink}>{t.other}</a></li>
          )}
        </ul>
      </div>
    </>
  );
}
