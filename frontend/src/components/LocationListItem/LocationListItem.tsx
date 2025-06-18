import { useNavigate } from "react-router-dom";
import type { Location } from "../../model/Location";

/**
 * reprsentation of location as list item
 * 
 * @param param0 location Object
 * @returns location as small display
 */
export function LocationListItem({ location }: { location: Location }) {
    const navigate = useNavigate();
    return (<>
        <li onClick={() => navigate(`/locations/${location.id}`)}>{location.name}</li>
    </>);
}