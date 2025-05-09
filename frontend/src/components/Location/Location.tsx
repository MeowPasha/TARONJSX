import type { Location } from "./location";

export function Location(props: { location: Location }) {
    return (
        <main>
            <h1>Location</h1>
            <p>props.location.name</p>
            <h2>name</h2>
            <p>street</p>
        </main>
    );
}