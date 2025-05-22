import logo from '../../assets/logo.svg';
import styles from './Logo.module.css';

export function Logo() {
    return (
        <>
            <img className={styles.appLogo} src={logo} alt="App Logo" />
        </>
    );
}