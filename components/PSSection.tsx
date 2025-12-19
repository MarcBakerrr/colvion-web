import { psSection } from "@/data/content";
import styles from "./PSSection.module.css";

export default function PSSection() {
  return (
    <section className={styles.section}>
      <div className="container">
        {psSection.items.map((item, index) => (
          <div key={index} className={styles.item}>
            <p>
              <strong>{item.label}</strong> {item.text}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
