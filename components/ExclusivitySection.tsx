import { exclusivitySection } from "@/data/content";
import styles from "./ExclusivitySection.module.css";

export default function ExclusivitySection() {
  return (
    <section className={styles.section}>
      <div className="container">
        <h2>{exclusivitySection.title}</h2>
        {exclusivitySection.lines.map((line, index) => (
          <p key={index} className={index === exclusivitySection.lines.length - 1 ? styles.bold : ""}>
            {line}
          </p>
        ))}
      </div>
    </section>
  );
}
