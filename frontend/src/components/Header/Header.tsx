import { Link } from 'react-router-dom';
import { DarkModeSwitch } from '../DarkModeSwitch/DarkModeSwitch';
import { Logo } from '../Logo/Logo';
import styles from './Header.module.css';

interface HeaderProps {
  title: string,
}

export function Header({ title }: HeaderProps) {
  return (
    <header className={styles.appHeader}>
      <div className={styles.logoTitle}>
        <Logo />
        <h1 className={styles.appTitle}>{title}</h1>
      </div>
      <nav>
        <Link to="login">login</Link>
      </nav>
      <DarkModeSwitch />
    </header>
  );
};
