import type { Location } from "../model/Location";

const host = import.meta.env.VITE_API_URL
const url = `api/location`


export async function patchtLocation(location: Location) {

    try {
        const response = await fetch(`${host}/${url}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json", },
            body: JSON.stringify(location),
        });
        if (!response.ok) {
            const error = await response.json();
            console.log(error);

            throw new Error(`${error.message}`);
        }
        const json = await response.json();
        console.log(json);
    } catch (error) {
        console.error(error);
    }
}