import styles from './LocationCard.module.css';
import type { LocationInfo } from './locationInfo.ts';
import { Image } from '../Image/Image.tsx';
import { useState } from 'react';
import { LikeCounter } from '../LikeCounter/LikeCounter.tsx';


export function LocationCard({ location }: { location: LocationInfo }) {

    const [locationLike, setLocationLike] = useState<number>(0);

    function increment() {
        setLocationLike(locationLike + 1);
    }

    return (
        <div className={styles.card}>
            <h2 className={styles.heading}>{location.name}</h2>
            <p className={styles.text}>{location.street} {location.zip} {location.city}</p>
            <p className={styles.text}>{location.description}</p>
            <Image url={location.imageUrl} alt={location.imageAlt} />

            <div className={styles.likeArea}>
                <LikeCounter/>
            </div>
        </div>
    );
}