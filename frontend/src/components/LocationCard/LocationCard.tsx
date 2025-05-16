import "./LocationCard.css";
import type { LocationInfo } from "./locationInfo.ts";
import { Image } from "../Image/Image.tsx";


export function LocationCard({ location }: { location: LocationInfo }) {
    return (
        <div>
            <h2>{location.name}</h2>
            <p>{location.street}, {location.zip} {location.city}</p>
            <p>{location.description}</p>
            <Image url={location.imageUrl} alt={location.imageUrl} />
        </div>
    );
}