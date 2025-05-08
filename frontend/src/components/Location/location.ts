

export interface Location {
    id: string,
    name: string,
    street: string,
    zip: string,
    city: string,
    description: string,
    imageUrl?: string
}

export function getLocation(id: string): Location {
    locationExample.id = id;
    return locationExample;
}

const locationExample: Location = {
    id: "id",
    name: "name",
    street: "street",
    zip: "zip",
    city: "city",
    description: "description",
    imageUrl: "imageUrl"
}