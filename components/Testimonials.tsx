"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import styles from "./Testimonials.module.css";
import type { Review } from "./reviews";
import { COPY, type Lang } from "@/lib/copy";

/*
 * RECENZII — toate recenziile cu text de pe profilul Google, nefiltrate,
 * în limba originală, pe o bandă care se derulează încet.
 * Datele vin din ReviewsSection.
 */

const langLabel = (lang: string) => (lang ? lang.slice(0, 2).toUpperCase() : "");

const LONG_TEXT = 260;

function Stars({ lang, count, size = 14 }: { lang: Lang; count: number; size?: number }) {
  return (
    <span className={styles.stars} aria-label={COPY[lang].reviews.stars(count)} role="img">
      {Array.from({ length: 5 }, (_, i) => (
        <svg
          key={i}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          aria-hidden="true"
          className={i < count ? styles.starOn : styles.starOff}
        >
          <path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6L2.5 9.4l6.6-.8L12 2.5z" />
        </svg>
      ))}
    </span>
  );
}

function ReviewCard({
  lang,
  review,
  hidden,
  onToggle,
}: {
  lang: Lang;
  review: Review;
  hidden?: boolean;
  onToggle: (open: boolean) => void;
}) {
  const t = COPY[lang].reviews;
  const [open, setOpen] = useState(false);
  const isLong = review.text.length > LONG_TEXT;

  return (
    <figure className={styles.card} aria-hidden={hidden || undefined}>
      <Stars lang={lang} count={review.stars} />
      <blockquote
        className={`${styles.text} ${isLong && !open ? styles.clamped : ""}`}
        lang={review.lang}
      >
        {review.text}
      </blockquote>
      {isLong && (
        <button
          type="button"
          className={styles.more}
          tabIndex={hidden ? -1 : 0}
          onClick={() => {
            setOpen(!open);
            onToggle(!open);
          }}
        >
          {open ? t.less : t.more}
        </button>
      )}
      <figcaption className={styles.source}>
        {review.avatar && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={review.avatar}
            alt=""
            width={28}
            height={28}
            className={styles.avatar}
            loading="lazy"
            referrerPolicy="no-referrer"
          />
        )}
        <span className={styles.sourceText}>
          {review.name && <span className={styles.name}>{review.name}</span>}
          <span className={styles.sourceMeta}>
            {[review.name ? "Google" : t.unnamed, langLabel(review.lang)]
              .filter(Boolean)
              .join(" · ")}
          </span>
        </span>
      </figcaption>
    </figure>
  );
}

export default function Testimonials({
  lang,
  reviews,
  total,
  average: averageRating,
  profileUrl,
}: {
  lang: Lang;
  reviews: Review[];
  total: number;
  average: number;
  profileUrl: string;
}) {
  const t = COPY[lang].reviews;
  const [openCount, setOpenCount] = useState(0);
  const [touchPaused, setTouchPaused] = useState(false);

  if (reviews.length === 0) return null;

  const paused = openCount > 0 || touchPaused;
  const onToggle = (open: boolean) => setOpenCount((c) => Math.max(0, c + (open ? 1 : -1)));
  const average = averageRating.toFixed(1).replace(".", ",");

  return (
    <section id="testimoniale" className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.header}>
          <motion.span
            className="label"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
          >
            {t.label}
          </motion.span>
          <motion.h2
            className={styles.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            {t.title}
          </motion.h2>
        </div>

        <motion.a
          href={profileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.rating}
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <span className={styles.ratingNumber}>{average}</span>
          <Stars lang={lang} count={Math.round(averageRating)} size={18} />
          <span className={styles.ratingCount}>{t.count(total)}</span>
        </motion.a>
      </div>

      <div
        className={`${styles.viewport} ${paused ? styles.paused : ""}`}
        onTouchStart={() => setTouchPaused(true)}
        onTouchEnd={() => setTimeout(() => setTouchPaused(false), 2500)}
      >
        <div
          className={styles.track}
          style={{ animationDuration: `${reviews.length * 9}s` }}
        >
          {reviews.map((r, i) => (
            <ReviewCard key={`a${i}`} lang={lang} review={r} onToggle={onToggle} />
          ))}
          {reviews.map((r, i) => (
            <ReviewCard key={`b${i}`} lang={lang} review={r} hidden onToggle={onToggle} />
          ))}
        </div>
      </div>

      <div className={styles.inner}>
        <p className={styles.note}>
          {t.note}{" "}
          <a href={profileUrl} target="_blank" rel="noopener noreferrer" className={styles.noteLink}>
            {t.see}
          </a>
        </p>
      </div>
    </section>
  );
}
