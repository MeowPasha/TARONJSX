import { useEffect, useState } from 'react';
import styles from './DarkModeSwitch.module.css';

export function DarkModeSwitch() {
    const [isDarkMode, setIsDarkMode] = useState(true);

    function switchTheme() {
        setIsDarkMode(prev => !prev);
    }

    useEffect(() => {
        document.documentElement.classList.toggle('dark', isDarkMode);
        document.documentElement.classList.toggle('light', !isDarkMode);
    }, [isDarkMode]);

    return (
        <>
            <button
                className={styles.themeToggle}
                onClick={switchTheme}
                aria-label="Toggle theme"
            >
                {isDarkMode ? '☀️' : '🌙'}
            </button>
        </>
    );
};
