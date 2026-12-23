"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import styles from "./Contact.module.css";
import { CALL_HREF, whatsappHref } from "@/lib/contact";
import { track } from "@/lib/clarity";
import { COPY, type Lang } from "@/lib/copy";

const contacts = (lang: Lang) => [
  { name: "Mark", number: "+40 744 244 255", tel: "tel:+40744244255" },
  { name: COPY[lang].contact.second, number: "+40 752 344 744", tel: "tel:+40752344744" },
];

const socials = (lang: Lang) => [
  {
    name: "WhatsApp",
    href: whatsappHref(lang),
    icon: (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
      </svg>
    ),
  },
  {
    name: "Instagram",
    href: "https://instagram.com/apuswellness",
    icon: (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
      </svg>
    ),
  },
  {
    name: "Facebook",
    href: "https://facebook.com/apuswellness",
    icon: (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    ),
  },
];

const fields = [
  { key: "name", type: "text" },
  { key: "phone", type: "tel" },
  { key: "location", type: "text" },
  { key: "period", type: "text" },
] as const;

type FormState = "idle" | "loading" | "success" | "error";

export default function Contact({ lang }: { lang: Lang }) {
  const { contact: t, call, write } = COPY[lang];
  const [values, setValues] = useState({
    name: "",
    phone: "",
    location: "",
    period: "",
    company: "", // honeypot — stays empty for real users
  });
  const [formState, setFormState] = useState<FormState>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    // Honeypot — a bot filled the hidden field. Fake success, send nothing.
    if (values.company) {
      setFormState("success");
      setValues({ name: "", phone: "", location: "", period: "", company: "" });
      return;
    }

    setFormState("loading");
    setErrorMsg("");

    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;
    if (!accessKey) {
      setErrorMsg(t.notSet);
      setFormState("error");
      return;
    }

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        // Mark reads this e-mail, so its field names stay in Romanian on both pages.
        body: JSON.stringify({
          access_key: accessKey,
          subject: t.subject(values.period),
          from_name: "APUS Wellness & Spa",
          Nume: values.name,
          Telefon: values.phone,
          Locație: values.location,
          Perioadă: values.period,
        }),
      });

      const data = await res.json();

      if (data.success) {
        setFormState("success");
        track("formular_trimis");
        setValues({ name: "", phone: "", location: "", period: "", company: "" });
      } else {
        setErrorMsg(t.failed);
        setFormState("error");
      }
    } catch {
      setErrorMsg(t.offline);
      setFormState("error");
    }
  }

  return (
    <section id="contact" className={styles.section} data-place="contact">
      <div className={styles.inner}>
        <motion.span
          className="label"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          style={{ display: "block", marginBottom: "1.5rem" }}
        >
          {t.label}
        </motion.span>

        <motion.h2
          className={styles.headline}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          {t.title}
        </motion.h2>

        <motion.p
          className={styles.sub}
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {t.sub[0]}
          <br />{t.sub[1]}
        </motion.p>

        <div className={styles.direct}>
          <a href={CALL_HREF} className="btn-filled-gold">
            {call}
          </a>
          <a
            href={whatsappHref(lang)}
            className="btn-outline-gold"
            target="_blank"
            rel="noopener noreferrer"
          >
            {write}
          </a>
        </div>

        <p className={styles.orForm}>{t.orForm}</p>

        <AnimatePresence mode="wait">
          {formState === "success" ? (
            <motion.div
              key="success"
              className={styles.successMsg}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span>{t.sent}</span>
            </motion.div>
          ) : (
            <motion.form
              key="form"
              className={styles.form}
              data-clarity-mask="true"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, delay: 0.3 }}
              onSubmit={handleSubmit}
            >
              {/* Honeypot — hidden from users, tempts bots */}
              <input
                type="text"
                name="company"
                className={styles.honeypot}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                value={values.company}
                onChange={(e) =>
                  setValues((prev) => ({ ...prev, company: e.target.value }))
                }
              />

              {fields.map((field) => (
                <div key={field.key} className={styles.field}>
                  <label className={styles.fieldLabel} htmlFor={`contact-${field.key}`}>
                    {t.fields[field.key].label}
                  </label>
                  <input
                    id={`contact-${field.key}`}
                    type={field.type}
                    placeholder={t.fields[field.key].placeholder}
                    className={styles.input}
                    value={values[field.key]}
                    onChange={(e) =>
                      setValues((prev) => ({ ...prev, [field.key]: e.target.value }))
                    }
                    required
                    disabled={formState === "loading"}
                  />
                </div>
              ))}

              {formState === "error" && (
                <p className={styles.errorMsg}>{errorMsg}</p>
              )}

              <button
                type="submit"
                className={`btn-filled-gold ${styles.submitBtn}`}
                disabled={formState === "loading"}
              >
                {formState === "loading" ? t.sending : t.submit}
              </button>

              <p className={styles.microCopy}>
                {t.micro}
              </p>
            </motion.form>
          )}
        </AnimatePresence>

        {/* Phone fallback */}
        <motion.div
          className={styles.phoneRow}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <span className={styles.phoneLabel}>{t.phones}</span>
          <div className={styles.phoneNumbers}>
            {contacts(lang).map((c) => (
              <div key={c.name} className={styles.phoneEntry}>
                <span className={styles.personName}>{c.name}</span>
                <a href={c.tel} className={styles.phone}>{c.number}</a>
              </div>
            ))}
          </div>

          <div className={styles.socials}>
            {socials(lang).map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialBtn}
                aria-label={social.name}
              >
                {social.icon}
              </a>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
}
