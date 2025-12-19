import { problemsSection } from "@/data/content";
import styles from "./ProblemsSection.module.css";

export default function ProblemsSection() {
  return (
    <section className={styles.section}>
      <div className="container">
        <h2>{problemsSection.title}</h2>

        <div className={styles.cards}>
          {problemsSection.problems.map((problem, index) => (
            <article key={index} className={`card card-accent-left ${styles.card}`}>
              <h3>{problem.title}</h3>
              <p>{problem.description}</p>
            </article>
          ))}
        </div>

        <div className="quote-block">
          {problemsSection.quote}
        </div>
      </div>
    </section>
  );
}
