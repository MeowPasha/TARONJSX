import { DarkModeSwitch } from '../DarkModeSwitch/DarkModeSwitch';
import { Logo } from '../Logo/Logo';
import styles from './Header.module.css';
import { NavLink } from 'react-router-dom';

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

      <nav className={styles.navLinks}>
        <NavLink
          to="/"
          className={({ isActive }: { isActive: boolean }) =>
            isActive ? `${styles.navLink} ${styles.active}` : styles.navLink
          }
        >
          Home
        </NavLink>
        <NavLink
          to="/about"
          className={({ isActive }: { isActive: boolean }) =>
            isActive ? `${styles.navLink} ${styles.active}` : styles.navLink
          }
        >
          About
        </NavLink>
      </nav>

      <DarkModeSwitch />
    </header>
  );
};
