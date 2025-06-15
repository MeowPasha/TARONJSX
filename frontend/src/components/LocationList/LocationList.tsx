import styles from './LocationList.module.css';
import { LocationCard } from '../LocationCard/LocationCard.tsx';
import { useEffect, useState } from 'react';
import type { Location } from '../../model/Location.ts';
import fetchLocationInfos from './LocationList.ts';


export function LocationList() {

    const [locationInfos, setLocations] = useState<Location[]>([]);

    useEffect(() => {
        fetchLocationInfos().then((infos) => { setLocations(infos) })
    }, []);

    return (
        <>
            <h2>
                Available Locations
            </h2>
            <div className={styles.list}>
                {locationInfos.map((location) => (
                    <LocationCard key={location.id} location={location} />
                ))}
            </div>
        </>
    );
}