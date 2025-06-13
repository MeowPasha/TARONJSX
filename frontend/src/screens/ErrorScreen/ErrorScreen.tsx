import { Link, useRouteError } from "react-router-dom";
import styles from "./ErrorScreen.module.css";

export default function ErrorScreen() {
    const error = useRouteError();
    console.error(error);

    return (
        <div className={styles.container}>

            <img 
                src="../src/assets/solarPanelMaintenance.svg"
                alt="Solar Panel Doodle"
                className={styles.leftImage}
            />
            
            <h1 className={styles.title}>Ups, something went wrong! :(</h1>
            <p className={styles.message}>
                Don't worry, even the best solar panels sometimes short-circuit.
            </p>

            <div className={styles.errorBox}>
                <code>
                    {error instanceof Error
                        ? error.message
                        : "An unknown error occurred."}
                </code>
            </div>

            <Link className={styles.homeLink} to="/">🔙 Go back to Home</Link>
        </div>
    );
}