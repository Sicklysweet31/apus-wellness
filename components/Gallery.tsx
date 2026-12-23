"use client";

import { useCallback, useEffect, useRef, useState, type MouseEvent, type TouchEvent } from "react";
import Image, { type StaticImageData } from "next/image";
import { motion, MotionConfig } from "framer-motion";
import styles from "./Gallery.module.css";
import { track } from "@/lib/clarity";
import { COPY, type Copy, type Lang } from "@/lib/copy";
import drumPadureImg from "@/public/images/story-drum.webp";
import searaAlbastraImg from "@/public/images/album/seara-albastra.webp";
import cabanaToamnaImg from "@/public/images/album/cabana-toamna.webp";
import drumMunteImg from "@/public/images/album/drum-munte.webp";
import varaCampImg from "@/public/images/album/vara-camp.webp";
import sosireCabanaImg from "@/public/images/album/sosire-cabana.webp";
import artarRosuImg from "@/public/images/album/artar-rosu.webp";
import searaBraziImg from "@/public/images/album/seara-brazi.webp";
import buleUmbrelaImg from "@/public/images/album/bule-umbrela.webp";
import apusPergolaImg from "@/public/images/album/apus-pergola.webp";
import searaFelinarImg from "@/public/images/album/seara-felinar.webp";
import varaBuleImg from "@/public/images/album/vara-bule.webp";

// Real photos from the APUS album (apus-album/inbox): no faces, plates blurred.
// One rental in three chapters. Each chapter shows one big photo (Mark's pick) and
// the others as small thumbnails that slide in when the chapter comes into view;
// any photo opens the full-screen viewer, which browses all of them.

// The words are in lib/copy.ts, by chapter and by the picture's key.

type Shot = { img: StaticImageData; key: keyof Copy["gallery"]["alt"] };

type Chapter = {
  numeral: string;
  shape: "portrait" | "landscape";
  lead: Shot;
  rest: Shot[];
};

const chapters: Chapter[] = [
  {
    numeral: "I",
    shape: "portrait",
    lead: { img: searaAlbastraImg, key: "searaAlbastra" },
    rest: [
      { img: apusPergolaImg, key: "apusPergola" },
      { img: searaFelinarImg, key: "searaFelinar" },
      { img: searaBraziImg, key: "searaBrazi" },
    ],
  },
  {
    numeral: "II",
    shape: "landscape",
    lead: { img: cabanaToamnaImg, key: "cabanaToamna" },
    rest: [
      { img: varaCampImg, key: "varaCamp" },
      { img: buleUmbrelaImg, key: "buleUmbrela" },
      { img: varaBuleImg, key: "varaBule" },
    ],
  },
  {
    numeral: "III",
    shape: "portrait",
    lead: { img: artarRosuImg, key: "artarRosu" },
    rest: [
      { img: drumMunteImg, key: "drumMunte" },
      { img: sosireCabanaImg, key: "sosireCabana" },
      { img: drumPadureImg, key: "drumPadure" },
    ],
  },
];

// The viewer's list: chapter by chapter, the big photo first.
const all = chapters.flatMap((c, i) => [c.lead, ...c.rest].map((shot) => ({ ...shot, chapter: i })));
const firstOf = chapters.map((_, i) =>
  chapters.slice(0, i).reduce((n, c) => n + 1 + c.rest.length, 0),
);

const thumbsIn = {
  hidden: {},
  shown: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
};

const thumbIn = {
  hidden: { opacity: 0, y: 18 },
  shown: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const } },
};

function Arrow({ flip }: { flip?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={flip ? styles.flipped : undefined}>
      <path d="M15 5l-7 7 7 7" />
    </svg>
  );
}

export default function Gallery({ lang }: { lang: Lang }) {
  const t = COPY[lang].gallery;
  const [current, setCurrent] = useState<number | null>(null);
  const viewer = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const touchX = useRef<number | null>(null);

  const open = (index: number) => (e: MouseEvent<HTMLButtonElement>) => {
    opener.current = e.currentTarget;
    setCurrent(index);
    track("galerie_poza");
  };

  const step = useCallback(
    (by: number) => setCurrent((i) => (i === null ? i : (i + by + all.length) % all.length)),
    [],
  );

  const close = () => viewer.current?.close();

  useEffect(() => {
    const dialog = viewer.current;
    if (current !== null && dialog && !dialog.open) {
      dialog.showModal();
      document.documentElement.style.overflow = "hidden";
    }
  }, [current]);

  const onClosed = () => {
    document.documentElement.style.overflow = "";
    setCurrent(null);
    opener.current?.focus();
  };

  const onTouchStart = (e: TouchEvent) => {
    touchX.current = e.touches[0].clientX;
  };

  const onTouchEnd = (e: TouchEvent) => {
    if (touchX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchX.current;
    touchX.current = null;
    if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
  };

  const shot = current === null ? null : all[current];

  return (
    <MotionConfig reducedMotion="user">
      <section className={styles.section}>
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
              {t.title} <em>{t.titleEm}</em>
            </motion.h2>
          </div>

          <div className={styles.chapters}>
            {chapters.map((chapter, i) => (
              <article
                key={chapter.numeral}
                className={`${styles.chapter} ${
                  chapter.shape === "portrait" ? styles.portrait : styles.landscape
                } ${i % 2 === 1 ? styles.flip : ""}`}
              >
                <header className={styles.words}>
                  <span className={styles.numeral} aria-hidden="true">
                    {chapter.numeral}
                  </span>
                  <h3 className={styles.chapterTitle}>{t.chapters[i].title}</h3>
                  <span className={styles.rule} aria-hidden="true" />
                  <p className={styles.line}>{t.chapters[i].line}</p>
                </header>

                <div className={styles.media}>
                  <button
                    type="button"
                    className={styles.lead}
                    onClick={open(firstOf[i])}
                    aria-haspopup="dialog"
                  >
                    <Image
                      src={chapter.lead.img}
                      alt={t.alt[chapter.lead.key]}
                      fill
                      placeholder="blur"
                      sizes="(max-width: 768px) 100vw, 620px"
                      className={styles.img}
                    />
                  </button>

                  <motion.ul
                    className={styles.thumbs}
                    variants={thumbsIn}
                    initial="hidden"
                    whileInView="shown"
                    viewport={{ once: true, margin: "-60px" }}
                  >
                    {chapter.rest.map((thumb, j) => (
                      <motion.li key={thumb.img.src} variants={thumbIn}>
                        <button
                          type="button"
                          className={styles.thumb}
                          onClick={open(firstOf[i] + 1 + j)}
                          aria-haspopup="dialog"
                        >
                          <Image
                            src={thumb.img}
                            alt={t.alt[thumb.key]}
                            fill
                            placeholder="blur"
                            sizes="(max-width: 768px) 30vw, 200px"
                            className={styles.img}
                          />
                        </button>
                      </motion.li>
                    ))}
                  </motion.ul>
                </div>
              </article>
            ))}
          </div>
        </div>

        <dialog
          ref={viewer}
          className={styles.viewer}
          aria-label={t.viewer}
          onClose={onClosed}
          onClick={(e) => {
            const target = e.target as HTMLElement;
            if (target === e.currentTarget || target.dataset.backdrop) close();
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") step(1);
            if (e.key === "ArrowLeft") step(-1);
          }}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          {shot && (
            <>
              <button type="button" className={styles.close} onClick={close} aria-label={t.close}>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
              <div className={styles.stage} data-backdrop="true">
                <Image
                  key={shot.img.src}
                  src={shot.img}
                  alt={t.alt[shot.key]}
                  placeholder="blur"
                  sizes="92vw"
                  className={styles.full}
                />
              </div>
              <button
                type="button"
                className={`${styles.nav} ${styles.prev}`}
                onClick={() => step(-1)}
                aria-label={t.prev}
              >
                <Arrow />
              </button>
              <button
                type="button"
                className={`${styles.nav} ${styles.next}`}
                onClick={() => step(1)}
                aria-label={t.next}
              >
                <Arrow flip />
              </button>
              <p className={styles.foot}>
                <span className={styles.where}>{t.chapters[shot.chapter].title}</span>
                <span className={styles.count}>
                  {t.count((current ?? 0) + 1, all.length)}
                </span>
              </p>
            </>
          )}
        </dialog>
      </section>
    </MotionConfig>
  );
}
