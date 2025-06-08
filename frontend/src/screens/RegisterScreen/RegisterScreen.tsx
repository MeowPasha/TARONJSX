import { useState } from "react";

//import styles from './LoginScreen.module.css'
export default function LoginScreen() {

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const register = () => {
        console.log("Logging in with:");
        console.log("Username:", username);
        console.log("Password:", password);
    };

    return (
        <>
            <h1>Register</h1>
            <form action={register}>
                <label htmlFor="username">username</label>
                <input
                    type="text"
                    value={username}
                    onChange={(event) => setUsername(event.target.value)}
                    required
                />
                <label htmlFor="password">password</label>
                <input
                    type="password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    required
                />
                <button type="submit">login</button>
            </form>
        </>
    );
}