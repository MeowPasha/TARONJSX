import styles from './AboutPage.module.css';
export function AboutPage() {
  return (
    <main className={styles.aboutContainer}>
      <h1 className={styles.aboutTitle}>About TARONJSX</h1>
      <p className={styles.aboutText}>
        TARONJSX is a <strong>solar-focused</strong> application built to help Berlin residents
        identify optimal rooftop installations and contribute to a greener future.
      </p>
    </main>
  );
}
