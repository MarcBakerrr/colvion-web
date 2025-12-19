import { demandSection } from "@/data/content";
import styles from "./DemandSection.module.css";

export default function DemandSection() {
  return (
    <section className={`section-dark ${styles.section}`}>
      <div className="container">
        <h2>
          {demandSection.title}{" "}
          <span className={styles.highlight}>{demandSection.titleHighlight}</span>
        </h2>

        <p>
          En Madrid, el <span className="stat-highlight">{demandSection.stat}</span>{" "}
          {demandSection.statContext}
        </p>

        <p>El problema es que:</p>
        
        {demandSection.problems.map((problem, index) => (
          <p key={index}>{problem}</p>
        ))}

        <p className={styles.conclusion}>{demandSection.conclusion}</p>
      </div>
    </section>
  );
}
