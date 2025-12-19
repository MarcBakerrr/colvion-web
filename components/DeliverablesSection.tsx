import { deliverablesSection } from "@/data/content";
import styles from "./DeliverablesSection.module.css";

export default function DeliverablesSection() {
  return (
    <section className={styles.section}>
      <div className="container">
        <h2>{deliverablesSection.title}</h2>
        <p><strong>{deliverablesSection.intro}</strong></p>

        <div className={styles.items}>
          {deliverablesSection.items.map((item, index) => (
            <div key={index} className={styles.item}>
              <div className={styles.icon}>{item.icon}</div>
              <div className={styles.content}>
                <h4>{item.title}</h4>
                <p>{item.description}</p>
              </div>
            </div>
          ))}
        </div>

        <p className={styles.footer}>{deliverablesSection.footer}</p>
      </div>
    </section>
  );
}
