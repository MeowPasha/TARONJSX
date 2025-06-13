import LoginForm from "../../components/LoginForm/LoginForm";
import styles from "./LoginScreen.module.css"

export default function LoginScreen() {

    return (
        <div className={styles.container}>
            <h1>Login</h1>
            <LoginForm />
        </div>
    );
}