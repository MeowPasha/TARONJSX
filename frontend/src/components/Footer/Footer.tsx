
import styles from './Footer.module.css'

export function Footer() {
    return (
        <footer className={styles.appFooter}>
            <nav>
                <a href='/about'>About us</a>
                <span> | </span>
                <a href='/legal'>Legal Notice</a>
            </nav>
        </footer>
    )
};