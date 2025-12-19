"use client";

import { finalCtaSection, getWhatsAppUrl } from "@/data/content";
import styles from "./FinalCTA.module.css";

export default function FinalCTA() {
  const handleCtaClick = () => {
    window.open(getWhatsAppUrl(), "_blank");
  };

  return (
    <section id="reservar" className={styles.section}>
      <div className="container">
        <h2>{finalCtaSection.title}</h2>
        <p className={styles.urgency}>{finalCtaSection.urgency}</p>

        <div className={styles.box}>
          <button onClick={handleCtaClick} className="cta-primary">
            {finalCtaSection.cta.text}
          </button>

          <ul className={styles.steps}>
            {finalCtaSection.steps.map((step, index) => (
              <li key={index}>{step}</li>
            ))}
          </ul>

          <p className={styles.meta}>{finalCtaSection.meta}</p>

          <div className={styles.badge}>
            {finalCtaSection.guaranteeBadge}
          </div>
        </div>
      </div>
    </section>
  );
}
