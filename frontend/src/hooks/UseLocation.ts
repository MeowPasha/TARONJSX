import { useState } from "react";
import type { Location } from "../model/Location";

export const emptyLocation: Location = {
    id: "",
    name: "",
    street: "",
    zip: "",
    city: "",
    description: "",
    imageUrl: "",
    imageAlt: "",
    creatorId: "",
}

/**
 * Custom hook to manage the state of a Location object.
 * 
 * @param inital - Initial value for the location state, defaults to an empty Location object.
 * @returns A tuple containing the current location and a function to update it.
 */
export function useLocation(inital: Location = emptyLocation): [Location, (value: Location) => void] {
    const [location, setLocation] = useState<Location>(inital);
    return [location, setLocation];
}