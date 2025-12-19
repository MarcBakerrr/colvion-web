import { guaranteeSection } from "@/data/content";
import styles from "./GuaranteeSection.module.css";

export default function GuaranteeSection() {
  return (
    <section className={`section-dark ${styles.section}`}>
      <div className="container">
        <div className={styles.box}>
          <h2 className={styles.title}>{guaranteeSection.title}</h2>
          
          <p className={styles.description}>{guaranteeSection.description}</p>
          
          <p className={styles.intro}>{guaranteeSection.intro}</p>

          <div className={styles.numbers}>
            {guaranteeSection.numbers.map((item, index) => (
              <div key={index} className={styles.numberItem}>
                <span className={styles.num}>{item.value}</span>
                <span className={styles.label}>{item.label}</span>
              </div>
            ))}
          </div>

          <p className={styles.footer}>{guaranteeSection.footer}</p>
        </div>
      </div>
    </section>
  );
}
