import styles from './LocationList.module.css';
import { LocationCard } from '../LocationCard/LocationCard.tsx';
import { useEffect, useState } from 'react';
import type { LocationInfo } from '../LocationCard/locationInfo.ts';
import fetchLocationInfos from './LocationList.ts';


export function LocationList() {

    const [locationInfos, setLocations] = useState<LocationInfo[]>([]);

    useEffect(() => {
        async function fetch() {
            const fetcht = await fetchLocationInfos();
            setLocations(fetcht);
        }
        fetch();
    }, []);

    return (
        <>
            <h2>Available Locations</h2>
            <div className={styles.list}>
                {locationInfos.map((location) => (
                    <LocationCard key={location.id} location={location} />
                ))}
            </div>
        </>
    );
}