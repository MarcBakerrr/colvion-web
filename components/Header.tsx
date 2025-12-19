"use client";

import Link from "next/link";
import { siteConfig, getWhatsAppUrl } from "@/data/content";
import styles from "./Header.module.css";

export default function Header() {
  const handleCtaClick = () => {
    window.open(getWhatsAppUrl(), "_blank");
  };

  return (
    <header className={styles.header}>
      <div className="container">
        <div className={styles.content}>
          <Link href="/" className={styles.logo}>
            <span className={styles.logoIcon}>⚙</span>
            {siteConfig.name}
          </Link>
          <button onClick={handleCtaClick} className={styles.cta}>
            💬 Consultar disponibilidad
          </button>
        </div>
      </div>
    </header>
  );
}
