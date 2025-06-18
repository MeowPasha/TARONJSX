import { type ChangeEvent, type FormEvent } from "react";
import { useLocation } from "../../hooks/UseLocation.ts";
import type { Location } from "../../model/Location.ts";



export interface LocationFormPrams {
    initLocation: Location,
    handelLocationForm: (location: Location) => void,
    submitButtonText: string,
}

export function LocationForm({ initLocation, handelLocationForm, submitButtonText = "Submit" }: LocationFormPrams) {
    const [location, setLocation] = useLocation(initLocation);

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
                <p>!{value}!</p>
            </div >
        ))}
    </>

    return (
        <>
            <form onSubmit={submit}>
                {labelValueList}
                <button type="submit">{submitButtonText}</button>
            </form>
        </>
    );

}