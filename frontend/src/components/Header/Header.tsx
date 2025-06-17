import { DarkModeSwitch } from '../DarkModeSwitch/DarkModeSwitch';
import { Logo } from '../Logo/Logo';
import styles from './Header.module.css';
import { NavButton } from '../NavButton/NavButton';
import { useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { LogoutButton } from '../LogoutButton/LogoutButton';
import { useLocalStorage } from '../../hooks/UseLocalStorage';
import { unknownUser } from '../../types/User.interface';

interface HeaderProps {
  title: string,
}

export function Header({ title }: HeaderProps) {
  const location = useLocation();
  const [showLoginAndRegister, setShowLoginAndRegister] = useState(true);
  const [showLogout, setShowLogout] = useState(false);
  const [user, setUser] = useLocalStorage("user", unknownUser);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  //const isLoggedIn = user.name !== "" && user.id !== unknownUser.id;

  useEffect(() => {
    const isUnknownUser = user.id == unknownUser.id;
    console.log("isUnknownUser=" + isUnknownUser);

    setShowLoginAndRegister(isUnknownUser);
    setShowLogout(!isUnknownUser);
    setIsLoggedIn(user.name !== "" || user.id !== unknownUser.id);
  }, [user, setUser]);



  return (
    <header className={styles.appHeader}>
      <div className={styles.logoTitle}>
        <Logo />
        <h1 className={styles.appTitle}>{title}</h1>
      </div>
      <div className={styles.menu}>
        <nav>
          {isLoggedIn && <NavButton title="Home" route="/" />}

          {!isLoggedIn && (
            <>
              <NavButton title="Login" route="/login" />
              <NavButton title="Register" route="/register" />
            </>
          )}

          {isLoggedIn && <LogoutButton />}
        </nav>
        <DarkModeSwitch />
      </div>
    </header>
  );
};
