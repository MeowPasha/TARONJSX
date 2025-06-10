import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useLocalStorage } from "../../hooks/UseLocalStorage";
import type { User } from "../../types/User.interface";
import type { ErrorDetails } from "../../types/ErrorDetails.interface";

const HOST = import.meta.env.VITE_API_URL
const URL_LOGIN = `${HOST}/auth/login`;
const noUser: User = { id: "0", name: "", role: "NORMAL" };

export default function LoginForm() {
    const navigate = useNavigate();
    const [_, setUser] = useLocalStorage("user", noUser);
    const [usernameInputValue, setUsername] = useState("");
    const [passwordInputValue, setPassword] = useState("");

    const login = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        console.log("Logging in with:");
        console.log("Username:", usernameInputValue);
        console.log("Password:", passwordInputValue);

        const username = usernameInputValue;
        const password = passwordInputValue;
        setUsername("");
        setPassword("");

        try {
            const response = await fetch(`${URL_LOGIN}?username=${username}&password=${password}`, {
                method: "GET",
                redirect: "follow"
            });

            if (response.status === 200) {
                const data: User = await response.json();
                setUser(data);
                navigate("/")
            } else if (response.status === 401) {
                const ErrorDetails: ErrorDetails = await response.json();
                alert(ErrorDetails.message); //TODO replace alert
            } else {
                console.error("Unerwarteter Fehler:", response.status);
            }
        } catch (error) {
            navigate("/error")
        }
    };

    return (
        <>
            <form onSubmit={login}>
                <label htmlFor="username">username</label>
                <input
                    type="text"
                    value={usernameInputValue}
                    onChange={(event) => setUsername(event.target.value)}
                    required
                />
                <label htmlFor="password">password</label>
                <input
                    type="password"
                    value={passwordInputValue}
                    onChange={(event) => setPassword(event.target.value)}
                    required
                />
                <button type="submit">login</button>
            </form>
        </>
    );
}