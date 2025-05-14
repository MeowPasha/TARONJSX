import { LocationCard } from "../LocationCard/LocationCard.tsx";
import { useEffect, useState } from "react";
import type { LocationInfo } from "../LocationCard/locationInfo.ts";
import fetchLocationInfos from "./LocationList.ts";


export function LocationList() {

    const [locationInfos, setLocations] = useState<LocationInfo[]>([]);

    useEffect(() => {
        async function fetch() {
            const fetcht = await fetchLocationInfos();
            console.log("fetcht:", fetch);
            setLocations(fetcht);
        }
        fetch();
    }, []);

    return (
        <div className="location-list">
            <h2>Available Locations</h2>
            <ul>
                {locationInfos.map((location) => (
                    <li key={location.id}>
                        <LocationCard location={location} />
                    </li>
                ))}
            </ul>
        </div>
    );
}