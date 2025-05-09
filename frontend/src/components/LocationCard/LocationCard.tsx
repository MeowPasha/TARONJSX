import "./LocationCard.css";
import type { LocationInfo } from "./locationInfo.ts";

export function LocationCard({ location }: { location: LocationInfo }) {
    return (
        <div>
            {location.imageUrl && (
                <img
                    src={location.imageUrl}
                    alt={location.name}
                />
            )}
            <h2>{location.name}</h2>
            <p>{location.street}, {location.zip} {location.city}</p>
            <p>{location.description}</p>
        </div>
    );
}