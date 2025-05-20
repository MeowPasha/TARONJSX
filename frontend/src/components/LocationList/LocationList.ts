import type { LocationInfo } from '../LocationCard/locationInfo';

const host = import.meta.env.VITE_API_URL

export default async function fetchLocationInfos(): Promise<LocationInfo[]> {
    const url = host + '/api/location/all';
    try {
        const response = await fetch(url);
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
