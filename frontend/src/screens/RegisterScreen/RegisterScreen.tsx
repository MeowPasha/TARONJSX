import RegisterForm from "../../components/RegisterForm/RegisterForm";
import styles from "../LoginScreen/LoginScreen.module.css"

export default function LoginScreen() {
    return (
        <div className={styles.container}>
            <h1>Register</h1>
            <RegisterForm />
        </div>
    );
}