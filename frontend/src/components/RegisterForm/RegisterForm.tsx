import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useLocalStorage } from "../../hooks/UseLocalStorage";
import type { User } from "../../types/User.interface";
import type { ErrorDetails } from "../../types/ErrorDetails.interface";

const HOST = import.meta.env.VITE_API_URL
const URL_LOGIN = `${HOST}/auth/register`;
const noUser: User = { id: "0", name: "", role: "NORMAL" };

export default function RegisterForm() {
    const navigate = useNavigate();
    const [_, setUser] = useLocalStorage("user", noUser);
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
                navigate("/")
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
            <form onSubmit={register}>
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
                <button type="submit">register</button>
            </form>
        </>
    );
}