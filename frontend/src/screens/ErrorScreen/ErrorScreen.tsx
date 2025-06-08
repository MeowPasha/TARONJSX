import { Link } from "react-router-dom";

export default function ErrorScreen() {
    return (
        <>
            <h1>Sorry for the Error</h1>
            <nav>
                <Link to="/">go home</Link>
            </nav>
        </>
    );
}