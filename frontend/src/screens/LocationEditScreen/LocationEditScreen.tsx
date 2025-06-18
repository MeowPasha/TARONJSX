import { LocationForm } from "../../components/LocationForm/LocationForm";
import type { Location } from "../../model/Location";

export default function LocationEditScreen() {

    function handleLocationForm(location: Location) {
        console.log("Location submitted:", location);
    };

    return (
        <>
            <h1>LocationEditScreen</h1>
            <LocationForm handelLocationForm={handleLocationForm} />
        </>
    );
}