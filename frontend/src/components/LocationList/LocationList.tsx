import styles from './LocationList.module.css';
import { LocationCard } from '../LocationCard/LocationCard.tsx';
import { useEffect, useState } from 'react';
import type { LocationInfo } from '../LocationCard/locationInfo.ts';
import fetchLocationInfos from './LocationList.ts';

type LocationListProps = {
  isDarkMode: boolean;
};

export function LocationList({ isDarkMode }: LocationListProps) {

    const [locationInfos, setLocations] = useState<LocationInfo[]>([]);

    useEffect(() => {
        fetchLocationInfos().then((infos) => { setLocations(infos) })
    }, []);

    return (
        <>
            <h2 className={`${styles.subtitle} ${isDarkMode ? styles.darkText : styles.lightText}`}>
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