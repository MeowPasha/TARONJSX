import styles from './LocationCard.module.css';
import type { Location } from '../../model/Location.ts';
import { Image } from '../Image/Image.tsx';
import { LikeCounter } from '../LikeCounter/LikeCounter.tsx';
import { EditButton } from '../EditButton/EditButton.tsx';
import { useEffect, useState } from 'react';
import { useLocalUser } from '../../hooks/UseLocalUser.ts';
import { unknownUser } from '../../types/User.interface.ts';


export function LocationCard({ location }: { location: Location }) {
    const [user, _] = useLocalUser();
    const [showLike, setShowLike] = useState(true);
    const [showEditButton, setShowEditButton] = useState(true);

    useEffect(() => {
        console.log(`LocationCard useEffect User:${user.id} ${location.creatorId}`);

        setShowEditButton(user.id == location.creatorId || user.role == "ADMIN");
        setShowLike(user.id != unknownUser.id);
        console.log(`LocationCard useEffect edit:${showEditButton} like:${showLike}`);
    },)

    return (
        <div className={styles.card}>
            <h2 className={styles.heading}>{location.name}</h2>
            <p className={styles.text}>{location.street} {location.zip} {location.city}</p>
            <p className={styles.text}>{location.description}</p>
            <Image url={location.imageUrl} alt={location.imageAlt} />

            <div className={styles.likeArea}>
                {showLike && <LikeCounter />}
                {showEditButton && <EditButton locationId={location.id} />}
            </div>
        </div>
    );
}