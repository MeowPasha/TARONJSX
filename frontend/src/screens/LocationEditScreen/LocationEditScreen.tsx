import { LocationForm } from "../../components/LocationForm/LocationForm";
import { emptyLocation } from "../../hooks/UseLocation";
import type { Location } from "../../model/Location";

export default function LocationEditScreen() {

    function handleLocationForm(location: Location) {
        console.log("Location submitted:");
        console.log(location);

    };

    return (
        <>
            <h1>LocationEditScreen</h1>
            <LocationForm initLocation={emptyLocation} handelLocationForm={handleLocationForm} submitButtonText="Edit" />
        </>
    );
}