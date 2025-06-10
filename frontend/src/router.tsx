import { createBrowserRouter } from "react-router";
import App from "./App";
import AboutScreen from "./screens/AboutScreen/AboutScreen";
import WelcomeScreen from "./screens/WelcomScreen/WelcomScreen";
import ErrorScreen from "./screens/ErrorScreen/ErrorScreen";
import LoginScreen from "./screens/LoginScreen/LoginScreen";
import { LocationList } from "./components/LocationList/LocationList.tsx";
import LocationDetailScreen from "./screens/LocationDetailScreen/LocationDetailScreen.tsx";
import LocationScreen from "./screens/LocationScreen/LocationScreen.tsx";
import RegisterScreen from "./screens/RegisterScreen/RegisterScreen.tsx";

export const router = createBrowserRouter([
    {
        path: "/",
        element: <App />,
        errorElement: <ErrorScreen />,
        children: [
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
                path: "/login",
                element: <LoginScreen />
            },
            {
                path: "/register",
                element: <RegisterScreen />
            },
            {
                path: "/locations",
                element: <LocationList />
            },
            {
                path: "/locations/:id",
                element: <LocationDetailScreen />
            },
            {
                path: "/locations/edit/:id",
                element: <LocationDetailScreen />
            },
            {
                path: "/locations/add",
                element: <LocationDetailScreen />
            },
            {
                path: "/error",
                element: <ErrorScreen />
            },

        ]
    },

])