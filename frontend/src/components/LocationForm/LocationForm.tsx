import { type ChangeEvent, type FormEvent } from "react";
import { useLocation } from "../../hooks/UseLocation.ts";
import type { Location } from "../../model/Location.ts";


export type HandelLocationFunction = (location: Location) => void;

export function LocationForm({ handelLocationForm }: { handelLocationForm: HandelLocationFunction }) {
    const [location, setLocation] = useLocation();

    function submit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();
        handelLocationForm(location);
    }

    function handleChange(e: ChangeEvent<HTMLInputElement>) {
        const { name, value } = e.target;
        setLocation({ ...location, [name]: value });
    };

    const labelValueList = <>
        {Object.entries(location).map(([key, value]) => (
            <div key={key}>
                <label>{key}</label>
                <input type="text" name={key} value={value} onChange={handleChange} />
            </div >
        ))};
    </>

    return (
        <>
            <form onSubmit={submit}>
                {labelValueList}
                <button type="submit">Search</button>
            </form>
        </>
    );

}