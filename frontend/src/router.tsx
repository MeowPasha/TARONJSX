import { createBrowserRouter } from "react-router";
import App from "./App";
import AboutScreen from "./screens/AboutScreen/AboutScreen";
import WelcomeScreen from "./screens/WelcomScreen/WelcomScreen";
import ErrorScreen from "./screens/ErrorScreen/ErrorScreen";
import LoginScreen from "./screens/LoginScreen/LoginScreen";
import LocationDetailScreen from "./screens/LocationDetailScreen/LocationDetailScreen.tsx";
import LocationScreen from "./screens/LocationScreen/LocationScreen.tsx";
import RegisterScreen from "./screens/RegisterScreen/RegisterScreen.tsx";
import LegalNoticeScreen from "./screens/LegalNoticeScreen/LegalNoticeScreen.tsx";
import { LocationEditScreen } from "./screens/LocationEditScreen/LocationEditScreen.tsx";
import { LocationAddScreen } from "./screens/LocationAddScreen/LocationAddScreen.tsx";

export const router = createBrowserRouter([
    {
        path: "/",
        element: <App />,
        errorElement: <ErrorScreen />,
        children: [
            {
                path: "/login",
                element: <LoginScreen />
            },
            {
                path: "",
                element: <LocationScreen />
            },
            {
                path: "/welcome",
                element: <WelcomeScreen />
            },
            {
                path: "/about",
                element: <AboutScreen />
            },
            {
                path: "/register",
                element: <RegisterScreen />
            },
            {
                path: "/locations",
                element: <LocationScreen />
            },
            {
                path: "/locations/:id",
                element: <LocationDetailScreen />
            },
            {
                path: "/locations/edit/:id",
                element: <LocationEditScreen />
            },
            {
                path: "/locations/add",
                element: <LocationAddScreen />
            },
            {
                path: "/error",
                element: <ErrorScreen />
            },
            {
                path: "/legal",
                element: <LegalNoticeScreen />
            },


        ]
    },

])