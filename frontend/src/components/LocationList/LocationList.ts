import type { Location } from "../../model/Location";

const HOST = import.meta.env.VITE_API_URL
const URL_LOCATION = HOST + '/api/location';

export default async function fetchLocationInfos(): Promise<Location[]> {
    try {
        const response = await fetch(URL_LOCATION);
        if (!response.ok) {
            throw new Error(`Response status: ${response.status}`);
        }
        const locations = await response.json() as Location[];
        console.log(locations);
        return locations;
    } catch (error) {
        console.error(error);
    }
    return [];
}
