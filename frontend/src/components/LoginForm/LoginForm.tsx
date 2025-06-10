import { useState } from "react";

export default function LoginForm() {

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const login = () => {
        console.log("Logging in with:");
        console.log("Username:", username);
        console.log("Password:", password);
    };

    return (
        <>
            <form action={login}>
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