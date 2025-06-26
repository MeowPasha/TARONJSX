import { useNavigate } from "react-router-dom";

interface LocationDeleteButtonProps {
    locationId: string;
}

export function LocationDeleteButton({ locationId }: LocationDeleteButtonProps) {
    const navigate = useNavigate();

    const HOST = import.meta.env.VITE_API_URL
    const URL_DELETE_LOCATION = `${HOST}/api/location/${locationId}`;

    async function deleteLocation() {
        const confirmed = window.confirm("Are you sure you want to delete this location?");
        if (!confirmed) return;
        
        try {
            console.log(`URL_DELETE_LOCATION: ${URL_DELETE_LOCATION}`);
            const response = await fetch(`${URL_DELETE_LOCATION}`, {
                method: "DELETE",
                redirect: "follow",
            });

            if (response.status === 200) {
                navigate("/");
            };
        } catch (error) {
            alert(error);
            navigate("/error");
        }
    }

    return (<>
        <button onClick={deleteLocation}>Delete</button>
    </>);

}