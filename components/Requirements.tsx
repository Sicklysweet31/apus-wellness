"use client";

import { motion } from "framer-motion";
import styles from "./Requirements.module.css";
import { COPY, type Lang } from "@/lib/copy";

export default function Requirements({ lang }: { lang: Lang }) {
  const t = COPY[lang].needs;

  return (
    <section className={styles.section}>
      <div className={styles.inner}>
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

        <ol className={styles.list}>
          {t.list.map((req, i) => (
            <motion.li
              key={req}
              className={styles.item}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: 0.2 + i * 0.12 }}
            >
              <span className={styles.number}>{String(i + 1).padStart(2, "0")}</span>
              <span className={styles.text}>{req}</span>
            </motion.li>
          ))}
        </ol>

        <motion.p
          className={styles.footnote}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, delay: 0.55 }}
        >
          {t.note}
        </motion.p>
      </div>
    </section>
  );
}
