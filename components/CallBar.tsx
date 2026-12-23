import { CALL_HREF, whatsappHref } from "@/lib/contact";
import { COPY, type Lang } from "@/lib/copy";
import styles from "./CallBar.module.css";

// Fixed to the bottom on phones, so a call or a WhatsApp message is one tap away on every screen.
export default function CallBar({ lang }: { lang: Lang }) {
  return (
    <div className={styles.bar} data-place="bara">
      <a href={CALL_HREF} className={`btn-filled-gold ${styles.btn}`}>
        {COPY[lang].bar.call}
      </a>
      <a
        href={whatsappHref(lang)}
        className={`btn-outline-gold ${styles.btn}`}
        target="_blank"
        rel="noopener noreferrer"
      >
        WhatsApp
      </a>
    </div>
  );
}
