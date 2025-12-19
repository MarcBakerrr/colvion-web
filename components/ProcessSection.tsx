import { processSection } from "@/data/content";
import styles from "./ProcessSection.module.css";

export default function ProcessSection() {
  return (
    <section className={`section-dark ${styles.section}`}>
      <div className="container">
        <h2>{processSection.title}</h2>

        <div className={styles.steps}>
          {processSection.steps.map((step) => (
            <div key={step.number} className={styles.step}>
              <div className={styles.number}>{step.number}</div>
              <div className={styles.content}>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="tagline-box tagline-box-inverted">
          {processSection.tagline}
        </div>
      </div>
    </section>
  );
}
