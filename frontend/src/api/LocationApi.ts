import type { Location } from "../model/Location";
import type { ApiResponse, BackendErrorObject as BackendError } from "./ErrorApi";

const host = import.meta.env.VITE_API_URL
const url = `api/location`


export async function patchLocation(location: Location): Promise<ApiResponse<void>> {
    try {
        const response = await fetch(`${host}/${url}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json", },
            body: JSON.stringify(location),
        });
        if (response.ok) {
            return { success: true };
        } else {
            let errorData = `HTTP Error: ${response.status} ${response.statusText}`;
            const backendError = await response.json() as BackendError
            return { success: false, error: backendError.message ?? errorData };
        }
    } catch (networkError: any) {
        console.error("Network or Fetch Error:", networkError);
        return { success: false, error: `Network error: ${networkError.message || "Could not connect to server."}` };
    }
}

export async function postLocation(location: Location): Promise<ApiResponse<void>> {
    try {
        const response = await fetch(`${host}/${url}`, {
            method: "POST",
            headers: { "Content-Type": "application/json", },
            body: JSON.stringify(location),
        });
        if (response.ok) {
            return { success: true };
        } else {
            let errorData = `HTTP Error: ${response.status} ${response.statusText}`;
            const backendError = await response.json() as BackendError
            return { success: false, error: backendError.message ?? errorData };
        }
    } catch (networkError: any) {
        console.error("Network or Fetch Error:", networkError);
        return { success: false, error: `Network error: ${networkError.message || "Could not connect to server."}` };
    }
}