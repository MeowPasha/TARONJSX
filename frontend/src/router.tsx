import { createBrowserRouter } from "react-router";
import App from "./App";
import { AboutScreen } from "./screens/AboutScreen/AboutScreen";
import { WelcomeScreen } from "./screens/WelcomScreen/WelcomScreen";
import ErrorScreen from "./screens/ErrorScreen/ErrorScreen";
import LoginScreen from "./screens/LoginScreen/LoginScreen";

export const router = createBrowserRouter([
    {
        path: "/",
        element: <App />,
        errorElement: <ErrorScreen />,
        children: [
            {
                path: "",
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
        ]
    },

])