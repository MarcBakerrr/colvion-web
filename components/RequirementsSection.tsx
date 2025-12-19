import { requirementsSection } from "@/data/content";
import styles from "./RequirementsSection.module.css";

export default function RequirementsSection() {
  return (
    <section className={styles.section}>
      <div className="container">
        <h2>{requirementsSection.title}</h2>

        <div className={styles.list}>
          {requirementsSection.items.map((item, index) => (
            <div key={index} className={styles.item}>
              <div className={styles.check}>✓</div>
              <span className={styles.text}>{item}</span>
            </div>
          ))}
        </div>

        <div className={styles.warning}>
          {requirementsSection.warning}
        </div>
      </div>
    </section>
  );
}
