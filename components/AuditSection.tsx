import { auditSection } from "@/data/content";
import styles from "./AuditSection.module.css";

export default function AuditSection() {
  return (
    <section className={styles.section}>
      <div className="container">
        <h2>{auditSection.title}</h2>

        <div className={styles.cards}>
          {auditSection.cards.map((card, index) => (
            <article key={index} className={styles.card}>
              <h3>{card.title}</h3>
              <p>{card.description}</p>
            </article>
          ))}
        </div>

        <div className={styles.note}>
          {auditSection.note}
        </div>
      </div>
    </section>
  );
}
