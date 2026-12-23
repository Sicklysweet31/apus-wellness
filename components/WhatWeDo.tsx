"use client";

import { motion } from "framer-motion";
import styles from "./WhatWeDo.module.css";
import { COPY, type Lang } from "@/lib/copy";

export default function WhatWeDo({ lang }: { lang: Lang }) {
  const t = COPY[lang].how;
  return (
    <section id="servicii" className={styles.section}>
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

      <div className={styles.grid}>
        {t.cards.map((card, i) => (
          <motion.div
            key={card.title}
            className={styles.card}
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, delay: i * 0.15 }}
            whileHover={{ y: -4 }}
          >
            <span className={styles.number}>{String(i + 1).padStart(2, "0")}</span>
            <span className="gold-rule" />
            <h3 className={styles.cardTitle}>{card.title}</h3>
            <p className={styles.cardBody}>{card.body}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
