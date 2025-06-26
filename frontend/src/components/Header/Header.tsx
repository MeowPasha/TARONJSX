import { DarkModeSwitch } from '../DarkModeSwitch/DarkModeSwitch';
import { Logo } from '../Logo/Logo';
import styles from './Header.module.css';
import { NavButton } from '../NavButton/NavButton';
import { useEffect, useState } from 'react';
import { LogoutButton } from '../LogoutButton/LogoutButton';
import { unknownUser } from '../../types/User.interface';
import { useLocalUser } from '../../hooks/UseLocalUser';
import { Link } from "react-router-dom";


interface HeaderProps {
  title: string,
}

export function Header({ title }: HeaderProps) {
  const [user, setUser] = useLocalUser();
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    setIsLoggedIn(user.name !== "" || user.id !== unknownUser.id);
  }, [user, setUser]);

  return (
    <header className={styles.appHeader}>
      <div className={styles.logoTitle}>
        <Logo />
        <h1 className={styles.appTitle}>
          <Link to="/" className={styles.titleLink}>{title}</Link>
        </h1>

      </div>
      <div className={styles.menu}>
        <nav>
          <NavButton title="Home" route="/" />

          {!isLoggedIn && (
            <>
              <NavButton title="Login" route="/login" />
              <NavButton title="Register" route="/register" />
            </>
          )}

          {isLoggedIn && (
            <>
              <NavButton title="New Location" route="/locations/add" />
              <LogoutButton />
            </>
          )}
        </nav>
        <DarkModeSwitch />
      </div>
    </header>
  );
};
