import { useParams } from "react-router";
import { useLocationFetched } from "../../hooks/useLocationFetched";
import { EditButton } from "../../components/EditButton/EditButton";
import { useLocalUser } from "../../hooks/UseLocalUser";
import styles from "./LocationDetailScreen.module.css";
import { LocationDeleteButton } from "../../components/LocationDeleteButton/LocationDeleteButton";

export default function LocationDetailScreen() {
    const params = useParams<string>();
    const [location] = useLocationFetched(params.id);
    const [user, _] = useLocalUser();

    const details = Object.keys(location).map((key) => (
        <li key={key}>
            <p>{key}: {location[key as keyof typeof location]}</p>
        </li >
    ))

    return (
        <div className={styles.details}>
            <h1>Details {location.name}</h1>
            <ul className={styles.detailList}>{details}</ul>
            {(user.id == location.creatorId || user.role == "ADMIN") && <>
                <EditButton locationId={location.id} />
                <LocationDeleteButton locationId={location.id} />
            </>}
        </div>
    );
}