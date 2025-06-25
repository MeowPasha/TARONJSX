import { useState, type ChangeEvent, type FormEvent } from "react";
import { postLocation } from "../../api/LocationApi";
import styles from "./LocationAddScreen.module.css";
import { emptyLocation, useLocation } from "../../hooks/UseLocation";
import { useLocalUser } from "../../hooks/UseLocalUser";
import { unknownUser } from "../../types/User.interface";


interface Feedback {
    show: Boolean, success: Boolean, message: String
}

export default function LocationAddScreen() {
    const [user, _] = useLocalUser();
    const [location, setLocation] = useLocation();
    const [feedback, setFeedback] = useState<Feedback>({ show: false, success: false, message: "" });

    async function submit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();
        if (user.id == "" || user.id == unknownUser.id || user == null) {
            setFeedback({ show: true, success: false, message: "please login to Add Location" });
            return;
        }
        const response = await postLocation({ ...location, id: self.crypto.randomUUID(), creatorId: user.id });
        if (response.success) {
            setFeedback({ show: true, success: true, message: "change saved!" });
            setLocation(emptyLocation);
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
            <h1>Add new Location</h1>
            <form className={styles.form} onSubmit={submit}>
                {getLabeltInput("name", location.name)}
                {getLabeltInput("street", location.street)}
                {getLabeltInput("zip", location.zip)}
                {getLabeltInput("city", location.city)}
                {getLabeltInput("description", location.description)}
                {getLabeltInput("imageUrl", location.imageUrl ?? "")}
                {getLabeltInput("imageAlt", location.imageAlt ?? "")}
                <button type="submit">Save</button>
                {feedback.show && <h2>{`${feedback.message} ${feedback.success ? "💚" : "🚨"}`}</h2>}
            </form>
        </div>
    );
}