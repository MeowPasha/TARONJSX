import logo from '../../assets/logo.svg';
import styles from './Header.module.css'

export function Header(props: { title: string }) {
    return (
        <header className={styles.appHeader}>
            <img className={styles.appLogo} src={logo} alt='App Logo' />
            <h1>{props.title}</h1>
        </header>
    )
};
