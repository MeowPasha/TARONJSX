import { useNavigate } from "react-router-dom";

export function NavButton({ title, route }: { title: string, route: string }) {
    const navigate = useNavigate();

    return (
        <button onClick={() => navigate(route)}>{title}</button>
    );
}