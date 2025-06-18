import styles from './LocationCard.module.css';
import type { Location } from '../../model/Location.ts';
import { Image } from '../Image/Image.tsx';
import { LikeCounter } from '../LikeCounter/LikeCounter.tsx';
import { useEffect, useState } from 'react';
import { useLocalUser } from '../../hooks/UseLocalUser.ts';
import { unknownUser } from '../../types/User.interface.ts';
import { NavButton } from '../NavButton/NavButton.tsx';


export function LocationCard({ location }: { location: Location }) {
    const [user, _] = useLocalUser();
    const [showLike, setShowLike] = useState(true);
    const [showDetailsButton, setShowDetailsButton] = useState(true);

    useEffect(() => {
        setShowDetailsButton(user.id == location.creatorId || user.role == "ADMIN");
        setShowLike(user.id != unknownUser.id);
    }, [user])

    return (
        <div className={styles.card}>
            <h2 className={styles.heading}>{location.name}</h2>
            <p className={styles.text}>{location.street} {location.zip} {location.city}</p>
            <p className={styles.text}>{location.description}</p>
            <Image url={location.imageUrl} alt={location.imageAlt} />

            <div className={styles.likeArea}>
                {showLike && <LikeCounter />}
                {showDetailsButton && <NavButton title='🔎' route={`/locations/${location.id}`} />}
            </div>
        </div>
    );
}