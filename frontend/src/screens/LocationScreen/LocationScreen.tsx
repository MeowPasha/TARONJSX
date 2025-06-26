import { LocationList } from "../../components/LocationList/LocationList.tsx";
import { WelcomeBanner } from "../../components/WelcomeBanner/WelcomeBanner.tsx";

export default function LocationScreen() {
    return (
        <>
            <WelcomeBanner />
            <LocationList />
        </>
    );
}