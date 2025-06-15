import { useEffect } from "react";
import type { Location } from "../model/Location";
import { useLocation } from "./UseLocation";


const HOST = import.meta.env.VITE_API_URL
const URL_LOCATION = HOST + '/api/location';

async function fetchLocation(id: string): Promise<Location> {
    try {
        const response = await fetch(`${URL_LOCATION}/${id}`);
        if (!response.ok) {
            throw new Error(`Response status: ${response.status}`);
        }
        return await response.json() as Location;
    } catch (error) {
        console.error(error);
    }
    return Promise.reject(`Location with id ${id} not found`);
}

/**
 * fetches a location by id and returns it inside a useState hook with default empty value.
 * 
 * @param id the id of the location to fetch
 * @returns tuple with the location and a function to set the location
 */
export function useLocationFetched(id: string | undefined): [Location, (value: Location) => void] {
    const [location, setLocation] = useLocation();

    useEffect(() => {
        if (!id) {
            throw new Error(`no id provided`);
        }
        fetchLocation(id)
            .then((fetchedLocation) => {
                setLocation(fetchedLocation);
            })
            .catch((error) => {
                console.error(error);
            });
    }, []);

    return [location, setLocation]
}