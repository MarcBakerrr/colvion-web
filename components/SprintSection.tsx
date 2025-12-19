import { sprintSection } from "@/data/content";
import styles from "./SprintSection.module.css";

export default function SprintSection() {
  return (
    <section className={styles.section}>
      <div className="container">
        <span className={styles.badge}>{sprintSection.badge}</span>
        
        <h2>{sprintSection.title}</h2>

        <div className={styles.highlight}>
          <p>{sprintSection.highlight}</p>
        </div>

        <p>
          <strong className={styles.white}>{sprintSection.guarantee.split(":")[0]}:</strong>
          {sprintSection.guarantee.split(":")[1]}
        </p>

        <p className={styles.vision}>{sprintSection.vision}</p>
      </div>
    </section>
  );
}
