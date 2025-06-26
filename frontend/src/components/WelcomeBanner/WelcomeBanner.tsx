import { useLocalUser } from "../../hooks/UseLocalUser";
import { unknownUser } from "../../types/User.interface";
import styles from "./WelcomeBanner.module.css";

export function WelcomeBanner() {
    const [user, _] = useLocalUser();

    return (
        <>
            {user.id !== unknownUser.id && (
                <div className={styles.banner}>
                    <p className={styles.message}>
                        Welcome back, <strong>{user.name}</strong>!
                    </p>
                </div>
            )}
        </>
    );
}
