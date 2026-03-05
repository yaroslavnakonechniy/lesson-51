import { createBrowserRouter } from "react-router-dom";
import { Layout } from "../layout/Layout";
import { UseMemo } from "../components/useMemo/UseMemo";
import { Profile } from "../components/profile/Profile";

export const router = createBrowserRouter([
    {
        path: "/",
        Component: Layout,
        children: [
            {
                path: "/useMemo",
                Component: UseMemo,
            },
            {
                path: "/profile",
                Component: Profile,
            },

        ]
    }
])