import { useParams } from "react-router-dom";
import { useLocationFetched } from "../../hooks/useLocationFetched";
import type { ChangeEvent, FormEvent } from "react";
import { patchtLocation } from "../../api/LocationApi";
import styles from "./LocationEditScreen.module.css";


export default function LocationEditScreen() {
    const params = useParams<string>();
    const [location, setLocation] = useLocationFetched(params.id);

    function submit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();
        console.log("submit");
        console.log(location);
        patchtLocation(location);
    }

    function handleChange(e: ChangeEvent<HTMLInputElement>) {
        const { name, value } = e.target;
        setLocation({ ...location, [name]: value });
    };

    function getLabeltInput(name: string, value: string) {
        return (<>
            <label>{name}</label>
            <input type="text" name={name} value={value} onChange={handleChange} />
        </>);
    }

    return (
        <div className={styles.locationEditScreen}>
            <h1>Edit {location.name}</h1>
            <form className={styles.form} onSubmit={submit}>
                <label>location id</label>
                <p>{location.id}</p>
                <label>creator id</label>
                <p>{location.id}</p>
                {getLabeltInput("name", location.name)}
                {getLabeltInput("street", location.street)}
                {getLabeltInput("zip", location.zip)}
                {getLabeltInput("city", location.city)}
                {getLabeltInput("description", location.description)}
                {getLabeltInput("imageUrl", location.imageUrl ?? "")}
                {getLabeltInput("imageAlt", location.imageAlt ?? "")}
                <button type="submit">Edit</button>
            </form>
        </div>
    );
}