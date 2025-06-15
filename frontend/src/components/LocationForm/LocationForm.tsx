import { useLocation } from "../../hooks/UseLocation.ts";



export function LocationForm() {
    const [location, setlocation] = useLocation();

    function handleForm(formData: FormData) {
        console.log(formData);
        console.log(formData.get("id"));
    }

    return (
        <>
            <h1>LocationForm</h1>
            <form action={handleForm}>
                <input type="text" name="id" value={location.id} />
                <button type="submit">Search</button>
            </form>
        </>
    );
}