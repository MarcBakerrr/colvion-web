import { robotflowSection } from "@/data/content";
import styles from "./RobotflowSection.module.css";

export default function RobotflowSection() {
  return (
    <section className={styles.section}>
      <div className="container">
        <span className="badge badge-blue">{robotflowSection.badge}</span>
        
        <h2>{robotflowSection.title}</h2>

        <p>{robotflowSection.intro}</p>

        <p><strong>{robotflowSection.listTitle}</strong></p>

        <ul className="symptom-list">
          {robotflowSection.symptoms.map((symptom, index) => (
            <li key={index}>{symptom}</li>
          ))}
        </ul>

        <p>
          {robotflowSection.outcome.split("oportunidad de intervención técnica")[0]}
          <strong>oportunidad de intervención técnica</strong>
          {robotflowSection.outcome.split("oportunidad de intervención técnica")[1]}
        </p>

        <div className="tagline-box">
          {robotflowSection.tagline}
        </div>
      </div>
    </section>
  );
}
