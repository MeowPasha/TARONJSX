import { useLocalUser } from "../../hooks/UseLocalUser";
import { unknownUser } from "../../types/User.interface";

export function WelomeBanner() {
    const [user, _] = useLocalUser();

    return (
        <>
            {user.id !== unknownUser.id && <p>Welcome {user.name}</p>}
        </>
    );
}