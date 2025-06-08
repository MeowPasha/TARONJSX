import { Link } from 'react-router-dom'
import styles from './Footer.module.css'

export function Footer() {
    return (
        <footer className={styles.appFooter}>
            <nav>
                <Link to="/about">About</Link>
                <span> | </span>
                <Link to="/legal">Legal Notice</Link>
            </nav>
        </footer>
    )
};