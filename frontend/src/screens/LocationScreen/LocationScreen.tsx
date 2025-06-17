import { LocationList } from "../../components/LocationList/LocationList.tsx";
import { WelomeBanner } from "../../components/WelcomeBanner/WelcomeBanner.tsx";

export default function LocationScreen() {
    return (
        <>
            <WelomeBanner />
            <LocationList />
        </>
    );
}