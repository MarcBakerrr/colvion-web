"use client";

import { hero, getWhatsAppUrl } from "@/data/content";
import styles from "./Hero.module.css";

export default function Hero() {
  const handleCtaClick = () => {
    window.open(getWhatsAppUrl(), "_blank");
  };

  return (
    <section className={styles.hero}>
      <div className="container">
        <span className="badge badge-yellow">{hero.badge}</span>
        
        <h1 className={`${styles.title} animate-fade-in-up delay-100`}>
          {hero.title} <span className={styles.highlight}>{hero.titleHighlight}</span>
        </h1>
        
        <p className={`${styles.subtitle} animate-fade-in-up delay-200`}>
          {hero.subtitle}
        </p>
        
        <p className={`${styles.description} animate-fade-in-up delay-300`}>
          {hero.description}
        </p>
        
        <p className={`${styles.description} animate-fade-in-up delay-300`}>
          {hero.secondaryText}
        </p>

        <ul className={`${styles.checklist} animate-fade-in-up delay-400`}>
          {hero.checklist.map((item, index) => (
            <li key={index} className={styles.checkItem}>
              <span className={styles.checkIcon}>✓</span>
              {item}
            </li>
          ))}
        </ul>

        <div className="animate-fade-in-up delay-500">
          <button onClick={handleCtaClick} className="cta-primary">
            {hero.cta.text}
          </button>
          <span className={styles.scarcity}>{hero.scarcity}</span>
          <p className={styles.steps}>{hero.steps}</p>
        </div>
      </div>
    </section>
  );
}
