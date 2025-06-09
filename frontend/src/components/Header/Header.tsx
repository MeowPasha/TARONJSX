import { DarkModeSwitch } from '../DarkModeSwitch/DarkModeSwitch';
import { Logo } from '../Logo/Logo';
import styles from './Header.module.css';
import { NavButton } from '../NavButton/NavButton';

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
      <div className={styles.menu}>
        <nav>
          <NavButton title={'login'} route={'/login'} />
        </nav>
        <DarkModeSwitch />
      </div>
    </header>
  );
};
