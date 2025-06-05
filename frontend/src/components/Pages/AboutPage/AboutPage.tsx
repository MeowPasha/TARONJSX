import styles from './AboutPage.module.css';
export function AboutPage() {
  return (
    <main className={styles.aboutContainer}>
      <h1 className={styles.aboutTitle}>About TARONJSX</h1>
      <p className={styles.aboutText}>
        TARONJSX is a <span className={styles.highlight}>solar-focused</span> application built to help Berlin residents
        identify optimal rooftop installations and contribute to a greener future.
      </p>
    </main>
  );
}
