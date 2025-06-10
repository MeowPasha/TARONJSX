import type { LocationInfo } from '../LocationCard/locationInfo';

const HOST = import.meta.env.VITE_API_URL
const URL_LOCATION = HOST + '/api/location';

export default async function fetchLocationInfos(): Promise<LocationInfo[]> {
    try {
        const response = await fetch(URL_LOCATION);
        if (!response.ok) {
            throw new Error(`Response status: ${response.status}`);
        }
        const locations = await response.json() as LocationInfo[];
        console.log(locations);
        return locations;
    } catch (error) {
        console.error(error);
    }
    return [];
}
