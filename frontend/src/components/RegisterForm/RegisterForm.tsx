import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useLocalStorage } from "../../hooks/UseLocalStorage";
import { unknownUser, type User } from "../../types/User.interface";
import styles from "../../screens/LoginScreen/LoginScreen.module.css";
import type { ErrorDetails } from "../../types/ErrorDetails.interface";

const HOST = import.meta.env.VITE_API_URL
const URL_LOGIN = `${HOST}/auth/register`;

export default function RegisterForm() {
    const navigate = useNavigate();
    const [_, setUser] = useLocalStorage("user", unknownUser);
    const [usernameInputValue, setUsername] = useState("");
    const [passwordInputValue, setPassword] = useState("");

    const register = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const username = usernameInputValue;
        const password = passwordInputValue;
        setUsername("");
        setPassword("");

        try {
            const response = await fetch(`${URL_LOGIN}?username=${username}&password=${password}`, {
                method: "POST",
                redirect: "follow"
            });

            if (response.status === 200) {
                const data: User = await response.json();
                setUser(data);
                navigate("/login")
            } else {
                const ErrorDetails: ErrorDetails = await response.json();
                alert(ErrorDetails.message); //TODO replace alert
            }
        } catch (error) {
            navigate("/error")
        }
    };

    return (
        <>
            <form onSubmit={register} className={styles.form}>
                <label htmlFor="username" className={styles.label}>Username</label>
                <input
                    type="text"
                    value={usernameInputValue}
                    onChange={(event) => setUsername(event.target.value)}
                    required
                    className={styles.input}
                />
                <label htmlFor="password" className={styles.label}>Password</label>
                <input
                    type="password"
                    value={passwordInputValue}
                    onChange={(event) => setPassword(event.target.value)}
                    required
                    className={styles.input}
                />
                <button type="submit" className={styles.button}>Register</button>
            </form>
        </>
    );
}