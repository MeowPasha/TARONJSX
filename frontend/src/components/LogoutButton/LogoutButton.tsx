import { useLocalStorage } from "../../hooks/UseLocalStorage";
import { unknownUser } from "../../types/User.interface";

export function LogoutButton() {
    const [_, setUser] = useLocalStorage("user", unknownUser);

    function logout() {
        setUser(unknownUser);
    }
    return (<>
        <button onClick={logout}>logout</button>
    </>);
}