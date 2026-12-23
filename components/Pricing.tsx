"use client";

import { motion } from "framer-motion";
import styles from "./Pricing.module.css";
import { whatsappWith } from "@/lib/contact";
import { COPY, type Lang, type Tier } from "@/lib/copy";

const tierClass: Record<Tier, string> = {
  mat: styles.cardMat,
  featured: styles.cardFeatured,
  vip: styles.cardVip,
};

export default function Pricing({ lang }: { lang: Lang }) {
  const t = COPY[lang].pricing;

  return (
    <section id="preturi" className={styles.section} data-place="preturi">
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
          <motion.p
            className={styles.includesAll}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {t.includesAll}
          </motion.p>
        </div>

        <div className={styles.cards}>
          {t.plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              className={`${styles.card} ${tierClass[plan.tier]}`}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: i * 0.15 }}
            >
              {plan.topChip && (
                <span
                  className={`${styles.topChip} ${
                    plan.tier === "vip" ? styles.topChipVip : ""
                  }`}
                >
                  {plan.topChip}
                </span>
              )}

              <span className={styles.cardLabel}>{plan.name}</span>

              <div className={styles.priceRow}>
                <span className={styles.price}>{plan.price}</span>
                <span className={styles.unit}>RON</span>
              </div>

              <p className={styles.availability}>{plan.availability}</p>

              {plan.badge && <p className={styles.savingsBadge}>{plan.badge}</p>}

              <div className={styles.listBlock}>
                <span className={styles.listTitle}>{t.recommended}</span>
                <ul className={styles.featureList}>
                  {plan.recommended.map((r) => (
                    <li key={r} className={styles.featureItem}>
                      <span className={styles.dot} />
                      {r}
                    </li>
                  ))}
                </ul>
              </div>

              <div className={`${styles.listBlock} ${styles.listBlockGrow}`}>
                <span className={styles.listTitle}>{t.includes}</span>
                <ul className={styles.featureList}>
                  {plan.includes.map((f) => (
                    <li key={f} className={styles.featureItem}>
                      <span className={styles.dot} />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href={whatsappWith(plan.ask)}
                target="_blank"
                rel="noopener noreferrer"
                className={`${
                  plan.tier === "featured" ? "btn-filled-gold" : "btn-outline-gold"
                } ${styles.btn}`}
              >
                {t.ask}
              </a>
            </motion.div>
          ))}
        </div>

        <motion.p
          className={styles.note}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          {t.note}
        </motion.p>
      </div>
    </section>
  );
}
