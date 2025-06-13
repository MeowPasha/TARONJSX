import styles from './LegalNoticeScreen.module.css';

export default function LegalNoticeScreen() {
  return (
    <main className={styles.legalContainer}>
      <h1 className={styles.legalTitle}>Legal Notice</h1>

      <section className={styles.legalSection}>
        <h2>Site Owner & Responsibility</h2>
        <p>
          This website is a student project developed at a German university for academic purposes only.
          The responsible developers are:
          <br />
          <strong>Tarik Selcuk Balci</strong> & <strong>Leon Volbracht</strong>
          <br />
          Berlin, Germany
        </p>
      </section>

      <section className={styles.legalSection}>
        <h2>Project Purpose</h2>
        <p>
          TARONJSX is a solar-energy analysis tool created to support Berlin’s transition to renewable energy by identifying optimal rooftop locations
          for photovoltaic panel installation. This is a non-commercial, educational application.
        </p>
      </section>

      <section className={styles.legalSection}>
        <h2>Disclaimer</h2>
        <p>
          All content has been created with great care. However, we do not guarantee the accuracy, completeness, or timeliness of any information provided.
          This platform is provided "as is" without any warranties. External links are the responsibility of their respective owners.
        </p>
      </section>

      <section className={styles.legalSection}>
        <h2>Copyright</h2>
        <p>
          All content including text, images, and source code is protected by copyright unless otherwise stated.
          Unauthorized use or reproduction is not permitted.
        </p>
      </section>

      <section className={styles.legalSection}>
        <h2>Data Privacy</h2>
        <p>
          No personal data is collected, stored, or shared with third parties. This website does not use cookies or tracking services.
        </p>
      </section>

      <section className={styles.legalSection}>
        <h2>Contact</h2>
        <p>
          For inquiries related to this project, please contact:
          <br />
          <strong>tarik.balci@ email</strong>
          <br />
          <strong>leon.volbracht@ email</strong>
        </p>
      </section>
    </main>
  );
}
