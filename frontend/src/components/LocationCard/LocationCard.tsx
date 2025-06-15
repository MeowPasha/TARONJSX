import styles from './LocationCard.module.css';
import type { Location } from '../../model/Location.ts';
import { Image } from '../Image/Image.tsx';
import { LikeCounter } from '../LikeCounter/LikeCounter.tsx';
import { EditButton } from '../EditButton/EditButton.tsx';


export function LocationCard({ location, showEditButton = false, showLike = false }: { location: Location, showEditButton?: boolean, showLike?: boolean }) {
    return (
        <div className={styles.card}>
            <h2 className={styles.heading}>{location.name}</h2>
            <p className={styles.text}>{location.street} {location.zip} {location.city}</p>
            <p className={styles.text}>{location.description}</p>
            <Image url={location.imageUrl} alt={location.imageAlt} />

            <div className={styles.likeArea}>
                {showLike ?? <LikeCounter />}
                {showEditButton ?? <EditButton locationId={location.id} />}
            </div>
        </div>
    );
}