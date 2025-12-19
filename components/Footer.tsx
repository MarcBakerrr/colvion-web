import Link from "next/link";
import { siteConfig, footer } from "@/data/content";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <Link href="/" className={styles.logo}>
          <span className={styles.logoIcon}>⚙</span>
          {siteConfig.name}
        </Link>
        <p className={styles.tagline}>{siteConfig.tagline}</p>
        <p className={styles.copyright}>{footer.copyright}</p>
      </div>
    </footer>
  );
}
