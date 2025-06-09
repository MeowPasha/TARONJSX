import { DarkModeSwitch } from '../DarkModeSwitch/DarkModeSwitch';
import { Logo } from '../Logo/Logo';
import styles from './Header.module.css';
import { NavButton } from '../NavButton/NavButton';
import { useLocation } from 'react-router-dom';

interface HeaderProps {
  title: string,
}

export function Header({ title }: HeaderProps) {
  const location = useLocation();

  return (
    <header className={styles.appHeader}>
      <div className={styles.logoTitle}>
        <Logo />
        <h1 className={styles.appTitle}>{title}</h1>
      </div>
      <div className={styles.menu}>
        <nav>
          {location.pathname !== "/" &&
            <NavButton title={'home'} route={'/'} />
          }
          <NavButton title={'login'} route={'/login'} />
          <NavButton title={'register'} route={'/register'} />
        </nav>
        <DarkModeSwitch />
      </div>
    </header>
  );
};
