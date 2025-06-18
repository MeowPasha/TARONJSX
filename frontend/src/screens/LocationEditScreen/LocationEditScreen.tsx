import { useParams } from "react-router-dom";
import { useLocationFetched } from "../../hooks/useLocationFetched";
import { useState, type ChangeEvent, type FormEvent } from "react";
import { patchLocation } from "../../api/LocationApi";
import styles from "./LocationEditScreen.module.css";


interface Feedback {
    show: Boolean, success: Boolean, message: String
}

export default function LocationEditScreen() {
    const params = useParams<string>();
    const [location, setLocation] = useLocationFetched(params.id);
    const [feedback, setFeedback] = useState<Feedback>({ show: false, success: false, message: "" });

    async function submit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();
        const response = await patchLocation(location);
        if (response.success) {
            setFeedback({ show: true, success: true, message: "change saved!" });
        } else {
            setFeedback({ show: true, success: false, message: response.error ?? "somthing went wrong" });
        }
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
                {feedback.show && <h2>{`${feedback.message} ${feedback.success ? "💚" : "🚨"}`}</h2>}
            </form>
        </div>
    );
}