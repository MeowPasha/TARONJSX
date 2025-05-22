import logo from '../../assets/logo.svg';
import styles from './Header.module.css';

type HeaderProps = {
  title: string;
  toggleTheme: () => void;
  isDarkMode: boolean;
};

export function Header({ title, toggleTheme, isDarkMode }: HeaderProps) {
  return (
    <header className={styles.appHeader}>
      <div className={styles.logoTitle}>
        <img className={styles.appLogo} src={logo} alt="App Logo" />
        <h1 className={styles.appTitle}>{title}</h1>
      </div>
      
      <button 
        className={styles.themeToggle} 
        onClick={toggleTheme} 
        aria-label="Toggle theme"
      >
        {isDarkMode ? '☀️' : '🌙'}
      </button>
    </header>
  );
};
