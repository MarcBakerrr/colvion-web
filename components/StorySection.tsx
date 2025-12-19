import { storySection } from "@/data/content";
import styles from "./StorySection.module.css";

export default function StorySection() {
  return (
    <section className={styles.section}>
      <div className="container">
        <h2>
          {storySection.title} <span className={styles.highlight}>{storySection.titleHighlight}</span>
        </h2>

        <div className={styles.storyBox}>
          <p>
            <span className={styles.time}>{storySection.story.time}</span>{" "}
            {storySection.story.content}
          </p>
          <p className={styles.conclusion}>
            {storySection.story.conclusion}{" "}
            <span className="highlight-text">{storySection.story.highlight}</span>.
          </p>
        </div>
      </div>
    </section>
  );
}
