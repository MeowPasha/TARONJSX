import styles from './AboutScreen.module.css';

export default function AboutScreen() {
  return (
    <main className={styles.aboutContainer}>
      <h1 className={styles.aboutTitle}>About TARONJSX</h1>
      <p className={styles.aboutText}>
        TARONJSX is an innovative, <strong>solar-focused</strong> application developed as a university project by two dedicated students,
        aiming to support the transition to renewable energy. This app assists Berlin residents in identifying the most suitable rooftops for solar panel installations
        by analyzing various environmental and structural factors.

        Renewable energy, especially solar power, plays a crucial role in combating climate change and reducing dependency on fossil fuels.
        By facilitating easier access to solar energy options, TARONJSX empowers individuals to contribute actively to a greener and more sustainable future.

        We would like to acknowledge the contributions of the two developers behind TARONJSX, <strong>Leon Volbracht</strong> and <strong>Tarik Selcuk Balci</strong> whose 
        passion for clean energy and sustainable technology brought this project to life.
      </p>
    </main>
  );
}
