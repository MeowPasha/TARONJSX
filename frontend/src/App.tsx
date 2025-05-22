import { Header } from './components/Header/Header.tsx';
import { Footer } from './components/Footer/Footer.tsx';
import { LocationList } from './components/LocationList/LocationList.tsx';
import { useState } from 'react';
import styles from './App.module.css';
import './theme.css'

export function App() {
  const [isDarkMode, setIsDarkMode] = useState(true);

  const toggleTheme = () => setIsDarkMode((prev) => !prev);

  return (
    <div className={`${styles.App} ${isDarkMode ? 'dark' : 'light'}`}>
      <Header title="TARONJSX" toggleTheme={toggleTheme} isDarkMode={isDarkMode} />
      <main className={styles.appContent}>
        
        <h1 className={`${styles.title} ${isDarkMode ? styles.darkText : styles.lightText}`}>
          Welcome to TARONJSX
        </h1>
        <p className={`${styles.description} ${isDarkMode ? styles.darkText : styles.lightText}`}>
          TARONJSX is a modern web application that helps you discover the most suitable rooftops and locations in Berlin
          for installing solar panels. By visualizing solar potential and accessibility, TARONJSX empowers you to make
          smart, eco-friendly energy decisions and support the transition to renewable power.
        </p>

        <LocationList isDarkMode={isDarkMode} />
      </main>

      <Footer />
    </div>
  );
}

export default App;
