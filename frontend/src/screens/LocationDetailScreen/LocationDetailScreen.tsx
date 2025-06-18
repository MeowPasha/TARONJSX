import { useParams } from "react-router";
import { useLocationFetched } from "../../hooks/useLocationFetched";
import { EditButton } from "../../components/EditButton/EditButton";

export default function LocationDetailScreen() {
    const params = useParams<string>();
    const [location, _] = useLocationFetched(params.id);

    const details = Object.keys(location).map((key) => (
        <li key={key}>
            <p>{key}: {location[key as keyof typeof location]}</p>
        </li >
    ))

    return (
        <>
            <h1>Details {location.name}</h1>
            {details}
            <EditButton locationId={location.id} />
        </>
    );
}